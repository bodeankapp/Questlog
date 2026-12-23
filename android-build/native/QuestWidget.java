package app.lifequestlog;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Home-screen widget: level, streak and today's open habits, each with its own tick circle.
 * A tick is kept in TICKS until the app is opened; the app then counts it for the day it was made (app-day.js).
 */
public class QuestWidget extends AppWidgetProvider {
    static final String PREFS = "questlog_widget";
    static final String KEY = "data";
    static final String TICKS = "ticks";
    static final String ACTION_TICK = "app.lifequestlog.WIDGET_TICK";
    static final int[] ROWS = {R.id.w_row1, R.id.w_row2, R.id.w_row3};
    static final int[] CHECKS = {R.id.w_check1, R.id.w_check2, R.id.w_check3};
    static final int[] TEXTS = {R.id.w_text1, R.id.w_text2, R.id.w_text3};

    @Override
    public void onUpdate(Context ctx, AppWidgetManager mgr, int[] ids) {
        for (int id : ids) mgr.updateAppWidget(id, build(ctx, mgr, id));
    }

    @Override
    public void onAppWidgetOptionsChanged(Context ctx, AppWidgetManager mgr, int id, Bundle options) {
        mgr.updateAppWidget(id, build(ctx, mgr, id));
    }

    @Override
    public void onReceive(Context ctx, Intent intent) {
        if (ACTION_TICK.equals(intent.getAction())) {
            tick(ctx, intent.getStringExtra("id"), intent.getStringExtra("day"));
            refreshAll(ctx);
            return;
        }
        super.onReceive(ctx, intent);
    }

    static void refreshAll(Context ctx) {
        AppWidgetManager mgr = AppWidgetManager.getInstance(ctx);
        int[] ids = mgr.getAppWidgetIds(new ComponentName(ctx, QuestWidget.class));
        for (int id : ids) mgr.updateAppWidget(id, build(ctx, mgr, id));
    }

    static String todayKey() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    /** Moves one habit from "todo" to done in the saved summary and remembers the tick for the app. */
    static synchronized void tick(Context ctx, String habit, String day) {
        if (habit == null || day == null || !day.equals(todayKey())) return;
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        try {
            JSONObject d = new JSONObject(p.getString(KEY, "{}"));
            JSONArray todo = d.optJSONArray("todo"), left = new JSONArray();
            boolean found = false;
            for (int i = 0; todo != null && i < todo.length(); i++) {
                JSONObject h = todo.getJSONObject(i);
                if (habit.equals(h.optString("i"))) found = true; else left.put(h);
            }
            if (!found) return; // a second tap on a row that is already gone
            d.put("todo", left);
            d.put("done", d.optInt("done", 0) + 1);
            JSONArray ticks = new JSONArray(p.getString(TICKS, "[]"));
            ticks.put(new JSONObject().put("id", habit).put("d", day));
            p.edit().putString(KEY, d.toString()).putString(TICKS, ticks.toString()).commit();
        } catch (Exception ignored) {
            // an unreadable summary: the app writes a fresh one when it opens
        }
    }

    static RemoteViews build(Context ctx, AppWidgetManager mgr, int widgetId) {
        RemoteViews v = new RemoteViews(ctx.getPackageName(), R.layout.quest_widget);
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String title = "Life Questlog";
        String line = "Open the app to start your day.";
        int done = 0, total = 0, shown = 0;
        String today = todayKey();
        String json = p.getString(KEY, "");
        int height = mgr.getAppWidgetOptions(widgetId).getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT, 0);
        int fit = height <= 0 ? 3 : Math.max(1, Math.min(3, (height - 70) / 38));
        try {
            if (json != null && json.length() > 0) {
                JSONObject d = new JSONObject(json);
                title = d.optString("name", "Hero") + "  ·  Level " + d.optInt("lv", 1);
                int streak = d.optInt("streak", 0);
                String streakText = streak >= 2 ? "  ·  " + streak + "-day streak" : "";
                if (today.equals(d.optString("day"))) {
                    done = d.optInt("done", 0);
                    total = d.optInt("total", 0);
                    if (total == 0) line = "No habits due today" + streakText;
                    else if (done >= total) line = "All " + total + " habits done. Nice work!";
                    else line = done + " of " + total + " habits done" + streakText;
                    JSONArray todo = d.optJSONArray("todo");
                    for (int i = 0; todo != null && i < todo.length() && shown < fit; i++) {
                        JSONObject h = todo.getJSONObject(i);
                        v.setTextViewText(TEXTS[shown], h.optString("t"));
                        v.setContentDescription(CHECKS[shown], "Mark done: " + h.optString("t"));
                        Intent t = new Intent(ctx, QuestWidget.class).setAction(ACTION_TICK)
                            .setData(Uri.parse("questlog://tick/" + today + "/" + Uri.encode(h.optString("i"))))
                            .putExtra("id", h.optString("i")).putExtra("day", today);
                        v.setOnClickPendingIntent(CHECKS[shown], PendingIntent.getBroadcast(ctx, 0, t, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
                        shown++;
                    }
                } else {
                    line = "New day" + streakText + ". Tap to see today's habits.";
                }
            }
        } catch (Exception ignored) {
            // keep the default text if the saved summary cannot be read
        }
        v.setTextViewText(R.id.w_title, title);
        v.setTextViewText(R.id.w_line, line);
        for (int i = 0; i < ROWS.length; i++) v.setViewVisibility(ROWS[i], i < shown ? View.VISIBLE : View.GONE);
        v.setViewVisibility(R.id.w_bar, total > 0 ? View.VISIBLE : View.GONE);
        v.setProgressBar(R.id.w_bar, Math.max(total, 1), Math.min(done, Math.max(total, 1)), false);

        Intent open = new Intent(ctx, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        v.setOnClickPendingIntent(R.id.w_root, PendingIntent.getActivity(ctx, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE));
        return v;
    }
}
