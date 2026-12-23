package app.lifequestlog;

import android.content.Context;
import android.content.SharedPreferences;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import org.json.JSONArray;

/** Receives a small JSON summary from the app (level, streak, today's habits), redraws the widget, and hands over the ticks made on it. */
@CapacitorPlugin(name = "WidgetBridge")
public class WidgetBridgePlugin extends Plugin {
    private SharedPreferences prefs() {
        return getContext().getSharedPreferences(QuestWidget.PREFS, Context.MODE_PRIVATE);
    }

    @PluginMethod
    public void update(PluginCall call) {
        prefs().edit().putString(QuestWidget.KEY, call.getString("json", "")).apply();
        QuestWidget.refreshAll(getContext());
        call.resolve();
    }

    @PluginMethod
    public void ticks(PluginCall call) {
        call.resolve(new JSObject().put("json", prefs().getString(QuestWidget.TICKS, "[]")));
    }

    /** Removes the first "count" ticks, the ones the app has just counted. */
    @PluginMethod
    public void clearTicks(PluginCall call) {
        synchronized (QuestWidget.class) {
            JSONArray left = new JSONArray();
            try {
                JSONArray all = new JSONArray(prefs().getString(QuestWidget.TICKS, "[]"));
                for (int i = call.getInt("count", 0); i < all.length(); i++) left.put(all.get(i));
            } catch (Exception ignored) {
                // an unreadable list is dropped
            }
            prefs().edit().putString(QuestWidget.TICKS, left.toString()).commit();
        }
        call.resolve();
    }
}
