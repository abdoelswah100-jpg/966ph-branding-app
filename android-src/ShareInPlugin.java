package com.motors966.phbranding;

import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.provider.OpenableColumns;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

/** A file shared to the app (ACTION_SEND) or opened with it (ACTION_VIEW): read it and hand the text to the web app (event "file", kept until a listener reads it). */
@CapacitorPlugin(name = "ShareIn")
public class ShareInPlugin extends Plugin {
    private static final int MAX = 40 * 1024 * 1024;

    @Override
    public void load() {
        handle(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent intent) {
        super.handleOnNewIntent(intent);
        handle(intent);
    }

    private String nameOf(Uri u) {
        String n = null;
        try (Cursor c = getContext().getContentResolver().query(u, null, null, null, null)) {
            if (c != null && c.moveToFirst()) {
                int i = c.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (i >= 0) n = c.getString(i);
            }
        } catch (Exception ignored) {}
        if (n == null) n = u.getLastPathSegment();
        return n == null ? "shared-file.json" : n;
    }

    private void handle(Intent it) {
        if (it == null) return;
        String a = it.getAction();
        Uri u = null;
        String txt = null;
        if (Intent.ACTION_SEND.equals(a)) {
            Object o = it.getParcelableExtra(Intent.EXTRA_STREAM);
            if (o instanceof Uri) u = (Uri) o;
            else txt = it.getStringExtra(Intent.EXTRA_TEXT);
        } else if (Intent.ACTION_VIEW.equals(a)) {
            u = it.getData();
        } else return;
        getActivity().setIntent(new Intent(Intent.ACTION_MAIN));
        if (u == null && (txt == null || !txt.trim().startsWith("{"))) return;
        final Uri fu = u;
        final String ft = txt;
        new Thread(() -> {
            JSObject r = new JSObject();
            try {
                if (fu != null) {
                    InputStream in = getContext().getContentResolver().openInputStream(fu);
                    ByteArrayOutputStream bo = new ByteArrayOutputStream();
                    byte[] buf = new byte[65536];
                    int n, tot = 0;
                    while ((n = in.read(buf)) > 0) {
                        tot += n;
                        if (tot > MAX) throw new Exception("file too big");
                        bo.write(buf, 0, n);
                    }
                    in.close();
                    r.put("name", nameOf(fu));
                    r.put("text", new String(bo.toByteArray(), StandardCharsets.UTF_8));
                } else {
                    r.put("name", "shared-text.json");
                    r.put("text", ft);
                }
            } catch (Exception e) {
                r.put("error", String.valueOf(e.getMessage()));
            }
            notifyListeners("file", r, true);
        }).start();
    }

    @PluginMethod
    public void ping(PluginCall call) {
        call.resolve();
    }
}
