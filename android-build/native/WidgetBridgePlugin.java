package app.lifequestlog;

import android.content.Context;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Receives a small JSON summary from the app (level, streak, today's habits) and redraws the widget. */
@CapacitorPlugin(name = "WidgetBridge")
public class WidgetBridgePlugin extends Plugin {
    @PluginMethod
    public void update(PluginCall call) {
        String json = call.getString("json", "");
        Context ctx = getContext();
        ctx.getSharedPreferences(QuestWidget.PREFS, Context.MODE_PRIVATE).edit().putString(QuestWidget.KEY, json).apply();
        QuestWidget.refreshAll(ctx);
        call.resolve();
    }
}
