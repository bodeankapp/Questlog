package app.lifequestlog;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.media.AudioAttributes;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        // the app's own plugins: today's progress for the home-screen widget, screen-edge sizes, and the rest timer of a workout
        registerPlugin(WidgetBridgePlugin.class);
        registerPlugin(AppBarsPlugin.class);
        registerPlugin(RestTimerPlugin.class);
        super.onCreate(savedInstanceState);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            // use the whole screen, also beside the camera; the page keeps its content clear of it
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        hideStatusBar();
        timerChannel();
    }

    /** The channel timer alarms ring on: alarm sound on the alarm volume (also when the ringer is on vibrate or
     *  silent), vibration, high importance, shown in full on the lock screen. A channel can't change once made. */
    void timerChannel() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return;
        try {
            NotificationManager nm = getSystemService(NotificationManager.class);
            if (nm == null || nm.getNotificationChannel("ql-timer") != null) return;
            NotificationChannel ch = new NotificationChannel("ql-timer", "Timer alarms", NotificationManager.IMPORTANCE_HIGH);
            ch.setDescription("Rings when a timer reaches 0, also with the phone locked");
            ch.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
            ch.enableVibration(true);
            ch.setVibrationPattern(new long[] { 0, 700, 300, 700, 300, 1200 });
            AudioAttributes a = new AudioAttributes.Builder()
                .setUsage(AudioAttributes.USAGE_ALARM)
                .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
                .build();
            ch.setSound(Uri.parse("android.resource://" + getPackageName() + "/raw/ql_alarm"), a);
            nm.createNotificationChannel(ch);
        } catch (Exception e) {
            // no alarm channel: timer notifications fall back to the default channel
        }
    }

    @Override
    public void onResume() {
        super.onResume();
        hideStatusBar();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) hideStatusBar();
    }

    /** Full screen: the notification bar is hidden and only shows for a moment when you swipe down from the top. */
    void hideStatusBar() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.statusBars());
    }
}
