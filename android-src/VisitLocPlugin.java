package com.motors966.phbranding;

import android.Manifest;
import android.content.Intent;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/**
 * Visit tracking that saves battery (v0.8.1): one foreground location service with two modes.
 * lite = network/wifi position every few minutes (no GPS); precise = GPS, used only near a pharmacy of the day.
 * The web app decides the mode from the distance (5 km) and gets every position as the "loc" event.
 */
@CapacitorPlugin(
    name = "VisitLoc",
    permissions = {
        @Permission(alias = "location", strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION })
    }
)
public class VisitLocPlugin extends Plugin {

    static VisitLocPlugin inst;

    @Override
    public void load() {
        inst = this;
    }

    static void emit(JSObject o) {
        VisitLocPlugin p = inst;
        if (p != null) p.notifyListeners("loc", o, true);
    }

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("location") != PermissionState.GRANTED) {
            requestPermissionForAlias("location", call, "permCb");
            return;
        }
        doStart(call);
    }

    @PermissionCallback
    private void permCb(PluginCall call) {
        if (getPermissionState("location") == PermissionState.GRANTED) doStart(call);
        else call.reject("location permission denied", "NOT_AUTHORIZED");
    }

    private void doStart(PluginCall call) {
        try {
            VisitLocService s = VisitLocService.current;
            String title = call.getString("title", "966Ph");
            String text = call.getString("text", "");
            boolean precise = Boolean.TRUE.equals(call.getBoolean("precise", false));
            if (s != null) {
                s.setMode(precise, title, text);
            } else {
                Intent i = new Intent(getContext(), VisitLocService.class);
                i.putExtra("title", title);
                i.putExtra("text", text);
                i.putExtra("precise", precise);
                ContextCompat.startForegroundService(getContext(), i);
            }
            call.resolve();
        } catch (Exception e) {
            call.reject(String.valueOf(e.getMessage()), "START_FAILED");
        }
    }

    @PluginMethod
    public void setMode(PluginCall call) {
        VisitLocService s = VisitLocService.current;
        if (s == null) {
            call.reject("not running", "NOT_RUNNING");
            return;
        }
        s.setMode(Boolean.TRUE.equals(call.getBoolean("precise", false)), call.getString("title", null), call.getString("text", null));
        call.resolve();
    }

    @PluginMethod
    public void stop(PluginCall call) {
        try {
            getContext().stopService(new Intent(getContext(), VisitLocService.class));
        } catch (Exception e) {
            // already stopped
        }
        call.resolve();
    }

    @PluginMethod
    public void status(PluginCall call) {
        JSObject o = new JSObject();
        VisitLocService s = VisitLocService.current;
        o.put("running", s != null);
        o.put("precise", s != null && s.precise);
        call.resolve(o);
    }
}
