package com.motors966.phbranding;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.location.Location;
import android.os.Build;
import android.os.IBinder;
import android.os.Looper;
import androidx.core.app.NotificationCompat;
import com.getcapacitor.JSObject;
import com.google.android.gms.location.FusedLocationProviderClient;
import com.google.android.gms.location.LocationCallback;
import com.google.android.gms.location.LocationRequest;
import com.google.android.gms.location.LocationResult;
import com.google.android.gms.location.LocationServices;
import com.google.android.gms.location.Priority;

/** Foreground location service of VisitLocPlugin (see there). */
public class VisitLocService extends Service {

    static VisitLocService current;
    static final int NID = 96681;
    static final String CH = "visitloc";

    FusedLocationProviderClient fc;
    LocationCallback cb;
    boolean precise = false;
    String title = "966Ph";
    String text = "";

    @Override
    public void onCreate() {
        super.onCreate();
        current = this;
        fc = LocationServices.getFusedLocationProviderClient(this);
        cb = new LocationCallback() {
            @Override
            public void onLocationResult(LocationResult r) {
                Location l = r.getLastLocation();
                if (l == null) return;
                JSObject o = new JSObject();
                o.put("latitude", l.getLatitude());
                o.put("longitude", l.getLongitude());
                o.put("accuracy", l.hasAccuracy() ? l.getAccuracy() : -1);
                o.put("time", l.getTime());
                o.put("precise", precise);
                VisitLocPlugin.emit(o);
            }
        };
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null) {
            if (intent.hasExtra("title")) title = intent.getStringExtra("title");
            if (intent.hasExtra("text")) text = intent.getStringExtra("text");
            precise = intent.getBooleanExtra("precise", precise);
        }
        Notification n = build();
        if (Build.VERSION.SDK_INT >= 29) startForeground(NID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION);
        else startForeground(NID, n);
        apply();
        return START_STICKY;
    }

    void setMode(boolean p, String t, String x) {
        precise = p;
        if (t != null) title = t;
        if (x != null) text = x;
        try {
            NotificationManager m = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
            if (m != null) m.notify(NID, build());
        } catch (Exception e) {
            // notification is cosmetic
        }
        apply();
    }

    void apply() {
        try {
            fc.removeLocationUpdates(cb);
            LocationRequest req = precise
                ? new LocationRequest.Builder(Priority.PRIORITY_HIGH_ACCURACY, 15000).setMinUpdateIntervalMillis(10000).setMinUpdateDistanceMeters(25).build()
                : new LocationRequest.Builder(Priority.PRIORITY_BALANCED_POWER_ACCURACY, 180000).setMinUpdateIntervalMillis(60000).setMaxUpdateDelayMillis(300000).build();
            fc.requestLocationUpdates(req, cb, Looper.getMainLooper());
        } catch (SecurityException e) {
            JSObject o = new JSObject();
            o.put("error", "NOT_AUTHORIZED");
            VisitLocPlugin.emit(o);
        }
    }

    Notification build() {
        NotificationManager m = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
        if (Build.VERSION.SDK_INT >= 26 && m != null && m.getNotificationChannel(CH) == null) {
            NotificationChannel c = new NotificationChannel(CH, "متابعة الزيارات", NotificationManager.IMPORTANCE_LOW);
            c.setShowBadge(false);
            m.createNotificationChannel(c);
        }
        Intent li = getPackageManager().getLaunchIntentForPackage(getPackageName());
        PendingIntent pi = li == null ? null : PendingIntent.getActivity(this, 0, li, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        NotificationCompat.Builder b = new NotificationCompat.Builder(this, CH)
            .setContentTitle(title)
            .setContentText(text)
            .setStyle(new NotificationCompat.BigTextStyle().bigText(text))
            .setSmallIcon(getApplicationInfo().icon)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setPriority(NotificationCompat.PRIORITY_LOW);
        if (pi != null) b.setContentIntent(pi);
        return b.build();
    }

    @Override
    public void onDestroy() {
        try {
            fc.removeLocationUpdates(cb);
        } catch (Exception e) {
            // ignore
        }
        if (current == this) current = null;
        super.onDestroy();
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }
}
