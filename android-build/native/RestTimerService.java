package app.lifequestlog;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import androidx.core.app.NotificationCompat;

/** Lives for the second the two beeps of the rest timer last when the app is not in front (see RestTimer). Android wants a notification with it: a silent one, gone with the sound. */
public class RestTimerService extends Service {
    private static final String CHANNEL = "ql-rest";

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationManager nm = getSystemService(NotificationManager.class);
            NotificationChannel ch = new NotificationChannel(CHANNEL, "Rest timer", NotificationManager.IMPORTANCE_LOW);
            ch.setDescription("Shows for a moment while the rest timer beeps");
            ch.setShowBadge(false);
            nm.createNotificationChannel(ch);
        }
        Notification n = new NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_quest)
            .setContentTitle("Rest is over")
            .setPriority(NotificationCompat.PRIORITY_LOW)
            .setSilent(true)
            .build();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) startForeground(7302, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
        else startForeground(7302, n);
        RestTimer.beep(this, () -> new Handler(Looper.getMainLooper()).post(() -> {
            stopForeground(true);
            stopSelf(startId);
        }));
        return START_NOT_STICKY;
    }
}
