package app.lifequestlog;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.media.AudioAttributes;
import android.media.AudioFocusRequest;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioTrack;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * The rest timer of a workout. One moment is kept (AT); an exact alarm wakes the phone for it, also with the screen off or another app open.
 * While the app is in front a plain clock does it to the millisecond; whoever comes first takes the moment, so it never beeps twice.
 * The beeps go over the media sound (so also to a bluetooth speaker) and ask for "may duck": Android lowers the music of other apps
 * and puts it back as soon as the second beep is over. From Android 15 on only a visible app or a foreground service may ask that,
 * and Android 17 mutes everything else, so in the background RestTimerService plays them.
 */
public class RestTimer extends BroadcastReceiver {
    private static final String PREFS = "questlog_rest", AT = "at";
    private static final long TOO_LATE = 60000; // the phone was off: no beep long after
    private static final int RATE = 44100;
    private static final Handler CLOCK = new Handler(Looper.getMainLooper());
    private static final ExecutorService SOUND = Executors.newSingleThreadExecutor();
    static volatile boolean front = false;
    private static Runnable near;

    private static SharedPreferences prefs(Context app) {
        return app.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
    }

    private static PendingIntent alarm(Context app, long at) {
        Intent i = new Intent(app, RestTimer.class).putExtra(AT, at);
        return PendingIntent.getBroadcast(app, 7301, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static synchronized void cancel(Context ctx) {
        Context app = ctx.getApplicationContext();
        if (near != null) CLOCK.removeCallbacks(near);
        near = null;
        prefs(app).edit().putLong(AT, 0).commit();
        AlarmManager am = (AlarmManager) app.getSystemService(Context.ALARM_SERVICE);
        if (am != null) am.cancel(alarm(app, 0));
    }

    static synchronized void start(Context ctx, long at) {
        Context app = ctx.getApplicationContext();
        cancel(app);
        long left = at - System.currentTimeMillis();
        if (left <= 0) return;
        prefs(app).edit().putLong(AT, at).commit();
        near = () -> {
            if (front && take(app, at)) beep(app, null);
        };
        CLOCK.postDelayed(near, left);
        AlarmManager am = (AlarmManager) app.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return;
        try {
            if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || am.canScheduleExactAlarms()) {
                am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarm(app, at));
                return;
            }
        } catch (SecurityException ignored) {
            // exact alarms were switched off in the phone's settings
        }
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, alarm(app, at));
    }

    /** True for the first one that asks for this moment, and only while it is still the moment that is wanted. */
    private static synchronized boolean take(Context app, long at) {
        SharedPreferences p = prefs(app);
        if (at == 0 || p.getLong(AT, 0) != at) return false;
        p.edit().putLong(AT, 0).commit();
        return System.currentTimeMillis() - at < TOO_LATE;
    }

    @Override
    public void onReceive(Context ctx, Intent intent) {
        if (!take(ctx.getApplicationContext(), intent.getLongExtra(AT, 0))) return;
        if (!front) {
            try {
                Intent s = new Intent(ctx, RestTimerService.class);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) ctx.startForegroundService(s);
                else ctx.startService(s);
                return;
            } catch (RuntimeException ignored) {
                // not allowed right now: beep without it, the music may then stay as loud as it is
            }
        }
        PendingResult busy = goAsync();
        beep(ctx, busy::finish);
    }

    /** Beep beep, with the music of other apps lowered for as long as it lasts. done runs afterwards, whatever happened. */
    static void beep(Context ctx, Runnable done) {
        Context app = ctx.getApplicationContext();
        SOUND.execute(() -> {
            PowerManager.WakeLock wake = null;
            try {
                PowerManager pm = (PowerManager) app.getSystemService(Context.POWER_SERVICE);
                wake = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "herobit:rest");
                wake.acquire(5000);
            } catch (RuntimeException ignored) {
                // it only helps to finish the sound
            }
            try {
                play(app);
            } catch (Exception ignored) {
                // no sound on this phone right now
            } finally {
                try {
                    if (wake != null && wake.isHeld()) wake.release();
                } catch (RuntimeException ignored) {
                    // it had already run out
                }
                if (done != null) done.run();
            }
        });
    }

    @SuppressWarnings("deprecation")
    private static void play(Context app) throws InterruptedException {
        AudioManager am = (AudioManager) app.getSystemService(Context.AUDIO_SERVICE);
        AudioAttributes how = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_ASSISTANCE_NAVIGATION_GUIDANCE) // a short sound over music: media volume and media speaker, also when the ringer is off
            .setContentType(AudioAttributes.CONTENT_TYPE_SONIFICATION)
            .build();
        AudioManager.OnAudioFocusChangeListener none = change -> {};
        AudioFocusRequest ask = null;
        AudioTrack track = null;
        short[] pcm = sound();
        try {
            track = new AudioTrack.Builder()
                .setAudioAttributes(how)
                .setAudioFormat(new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT).setSampleRate(RATE).setChannelMask(AudioFormat.CHANNEL_OUT_MONO).build())
                .setTransferMode(AudioTrack.MODE_STATIC)
                .setBufferSizeInBytes(pcm.length * 2)
                .build();
            track.write(pcm, 0, pcm.length);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                ask = new AudioFocusRequest.Builder(AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK)
                    .setAudioAttributes(how)
                    .setOnAudioFocusChangeListener(none, CLOCK)
                    .build();
                am.requestAudioFocus(ask);
            } else {
                am.requestAudioFocus(none, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN_TRANSIENT_MAY_DUCK);
            }
            track.play();
            long until = SystemClock.elapsedRealtime() + pcm.length * 1000L / RATE + 400;
            while (track.getPlaybackHeadPosition() < pcm.length && SystemClock.elapsedRealtime() < until) Thread.sleep(15);
        } finally {
            if (ask != null) am.abandonAudioFocusRequest(ask);
            else am.abandonAudioFocus(none);
            if (track != null) track.release();
        }
    }

    /** A quarter of a second of nothing (the music goes down, a bluetooth speaker wakes up), beep, beep. */
    private static short[] sound() {
        int quiet = RATE / 4, on = RATE * 14 / 100, gap = RATE / 10, soft = RATE / 200;
        short[] pcm = new short[quiet + on + gap + on + RATE / 50];
        for (int b = 0; b < 2; b++) {
            int from = quiet + b * (on + gap);
            for (int i = 0; i < on; i++) {
                double edge = Math.min(1, Math.min(i, on - i) / (double) soft), w = 2 * Math.PI * 1175 * i / RATE;
                pcm[from + i] = (short) (26000 * edge * (Math.sin(w) + 0.3 * Math.sin(2 * w)) / 1.3);
            }
        }
        return pcm;
    }
}
