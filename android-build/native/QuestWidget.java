package app.lifequestlog;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.view.View;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/** Home-screen widget: level, streak and what is still open today. Tapping it opens the app. */
public class QuestWidget extends AppWidgetProvider {
    static final String PREFS = "questlog_widget";
    static final String KEY = "data";

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) mgr.updateAppWidget(id, build(ctx));
    }

    static void refreshAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, QuestWidget.class));
        for (int id : ids) mgr.updateAppWidget(id, build(ctx));
    }

    static RemoteViews build(Context ctx) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.quest_widget);
        String title = "Life Questlog";
        String line = "Open the app to start your day.";
        String list = "";
        int done = 0, total = 0;
        boolean showBar = false;
        String json = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY, "");
        try {
            if (json != null && json.length() > 0) {
                JSONObject d = new JSONObject(json);
                title = d.optString("name", "Hero") + "  ·  Level " + d.optInt("lv", 1);
                int streak = d.optInt("streak", 0);
                String streakText = streak >= 2 ? "  ·  " + streak + "-day streak" : "";
                String today = new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
                if (today.equals(d.optString("day"))) {
                    done = d.optInt("done", 0);
                    total = d.optInt("total", 0);
                    if (total == 0) {
                        line = "No habits due today" + streakText;
                    } else {
                        showBar = true;
                        line = (done >= total ? "All " + total + " habits done" : done + " of " + total + " habits done") + streakText;
                    }
                    JSONArray next = d.optJSONArray("next");
                    StringBuilder b = new StringBuilder();
                    if (next != null) {
                        for (int i = 0; i < next.length(); i++) {
                            if (i > 0) b.append('\n');
                            b.append("•  ").append(next.optString(i));
                        }
                    }
                    list = total > 0 && done >= total ? "Nice work. See you tomorrow." : b.toString();
                } else {
                    line = "New day" + streakText;
                    list = "Tap to see today's habits.";
                }
            }
        } catch (Exception ignored) {
            // keep the default text if the saved summary cannot be read
        }
        v.setTextViewText(R.id.w_title, title);
        v.setTextViewText(R.id.w_line, line);
        v.setTextViewText(R.id.w_list, list);
        v.setViewVisibility(R.id.w_list, list.length() > 0 ? View.VISIBLE : View.GONE);
        v.setViewVisibility(R.id.w_bar, showBar ? View.VISIBLE : View.GONE);
        v.setProgressBar(R.id.w_bar, Math.max(total, 1), Math.min(done, Math.max(total, 1)), false);

        Intent open = new Intent(ctx, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        v.setOnClickPendingIntent(R.id.w_root, pi);
        return v;
    }
}
