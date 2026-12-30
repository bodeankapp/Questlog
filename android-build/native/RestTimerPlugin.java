package app.lifequestlog;

import android.content.Context;
import android.media.AudioManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/** The rest timer of a workout (app-workout.js): beeps twice at the moment the page asks for. The clock and the sound are in RestTimer. */
@CapacitorPlugin(name = "RestTimer")
public class RestTimerPlugin extends Plugin {
    @Override
    protected void handleOnResume() {
        RestTimer.front = true;
    }

    @Override
    protected void handleOnPause() {
        RestTimer.front = false;
    }

    /** at = when to beep, in milliseconds since 1970. A new start replaces the one before. */
    @PluginMethod
    public void start(PluginCall call) {
        RestTimer.start(getContext(), call.getData().optLong("at", 0));
        call.resolve();
    }

    @PluginMethod
    public void cancel(PluginCall call) {
        RestTimer.cancel(getContext());
        call.resolve();
    }

    /** The two beeps right now. */
    @PluginMethod
    public void beep(PluginCall call) {
        RestTimer.beep(getContext(), null);
        call.resolve();
    }

    /** Is any app playing music at this moment (this one too)? */
    @PluginMethod
    public void musicActive(PluginCall call) {
        AudioManager am = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        call.resolve(new JSObject().put("active", am != null && am.isMusicActive()));
    }
}
