package app.lifequestlog;

import android.view.View;
import android.webkit.WebView;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Tells the page how much of it sits under the camera cutout and the navigation bar (in CSS pixels),
 * so it can keep its content clear while its background fills the screen; and sets the colour of the
 * navigation-bar icons to suit the app's light or dark theme.
 */
@CapacitorPlugin(name = "AppBars")
public class AppBarsPlugin extends Plugin {
    @PluginMethod
    public void get(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            JSObject r = new JSObject();
            View decor = getActivity().getWindow().getDecorView();
            WebView web = getBridge().getWebView();
            WindowInsetsCompat w = ViewCompat.getRootWindowInsets(decor);
            float d = getActivity().getResources().getDisplayMetrics().density;
            int top = 0, bottom = 0, left = 0, right = 0;
            if (w != null && web != null) {
                Insets cut = w.getInsets(WindowInsetsCompat.Type.displayCutout());
                Insets nav = w.getInsets(WindowInsetsCompat.Type.navigationBars());
                int[] at = new int[2];
                int[] dat = new int[2];
                web.getLocationOnScreen(at);
                decor.getLocationOnScreen(dat);
                // only the part of each edge that the page actually lies under
                int topGap = at[1] - dat[1];
                int bottomGap = (dat[1] + decor.getHeight()) - (at[1] + web.getHeight());
                int leftGap = at[0] - dat[0];
                int rightGap = (dat[0] + decor.getWidth()) - (at[0] + web.getWidth());
                top = Math.max(0, cut.top - topGap);
                bottom = Math.max(0, Math.max(nav.bottom, cut.bottom) - bottomGap);
                left = Math.max(0, Math.max(nav.left, cut.left) - leftGap);
                right = Math.max(0, Math.max(nav.right, cut.right) - rightGap);
            }
            r.put("top", Math.round(top / d));
            r.put("bottom", Math.round(bottom / d));
            r.put("left", Math.round(left / d));
            r.put("right", Math.round(right / d));
            call.resolve(r);
        });
    }

    @PluginMethod
    public void info(PluginCall call) {
        JSObject r = new JSObject();
        try {
            r.put("versionName", getContext().getPackageManager().getPackageInfo(getContext().getPackageName(), 0).versionName);
        } catch (Exception e) {
            r.put("versionName", "");
        }
        call.resolve(r);
    }

    @PluginMethod
    public void style(PluginCall call) {
        final boolean light = Boolean.TRUE.equals(call.getBoolean("light", false));
        getActivity().runOnUiThread(() -> {
            WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getActivity().getWindow(), getActivity().getWindow().getDecorView());
            c.setAppearanceLightNavigationBars(light);
            c.setAppearanceLightStatusBars(light);
            call.resolve();
        });
    }
}
