package com.motors966.phbranding;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import androidx.activity.result.ActivityResult;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import com.google.ar.core.ArCoreApk;

/** Live measuring with the camera (v1.0.4). start({mode:'h'|'w'|'hw'|'b', reps}) -> {hs,ws,lo,ref}: every reading in cm, or {cancelled:true}. */
@CapacitorPlugin(name = "Measure", permissions = { @Permission(alias = "camera", strings = { Manifest.permission.CAMERA }) })
public class MeasurePlugin extends Plugin {

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("camera") != PermissionState.GRANTED) {
            requestPermissionForAlias("camera", call, "camCb");
            return;
        }
        open(call);
    }

    @PermissionCallback
    private void camCb(PluginCall call) {
        if (getPermissionState("camera") == PermissionState.GRANTED) open(call);
        else call.reject("camera permission denied", "PERM");
    }

    private void open(PluginCall call) {
        try {
            ArCoreApk.Availability a = ArCoreApk.getInstance().checkAvailability(getContext());
            if (a == ArCoreApk.Availability.UNSUPPORTED_DEVICE_NOT_CAPABLE) {
                call.reject("ARCore is not supported on this device", "UNSUPPORTED");
                return;
            }
        } catch (Throwable e) {
            call.reject("ARCore check failed: " + e.getMessage(), "UNSUPPORTED");
            return;
        }
        Intent i = new Intent(getContext(), MeasureActivity.class);
        i.putExtra("mode", call.getString("mode", "h"));
        i.putExtra("reps", call.getInt("reps", 1));
        startActivityForResult(call, i, "done");
    }

    private static JSArray list(double[] a) {
        JSArray j = new JSArray();
        if (a != null) for (double v : a) j.put(String.format(java.util.Locale.US, "%.2f", v));
        return j;
    }

    @ActivityCallback
    private void done(PluginCall call, ActivityResult r) {
        if (call == null) return;
        Intent d = r.getData();
        if (r.getResultCode() == Activity.RESULT_OK && d != null) {
            JSObject o = new JSObject();
            o.put("hs", list(d.getDoubleArrayExtra("hs")));
            o.put("ws", list(d.getDoubleArrayExtra("ws")));
            o.put("lo", list(d.getDoubleArrayExtra("lo")));
            o.put("ref", d.getDoubleExtra("ref", 0));
            call.resolve(o);
        } else if (d != null && d.getStringExtra("err") != null) {
            call.reject(d.getStringExtra("err"), d.getStringExtra("code"));
        } else {
            JSObject o = new JSObject();
            o.put("cancelled", true);
            call.resolve(o);
        }
    }
}
