package com.motors966.phbranding;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.opengl.GLES11Ext;
import android.opengl.GLES20;
import android.opengl.GLSurfaceView;
import android.opengl.Matrix;
import android.os.Bundle;
import android.view.Gravity;
import android.view.HapticFeedbackConstants;
import android.view.View;
import android.view.WindowManager;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import com.google.ar.core.ArCoreApk;
import com.google.ar.core.Camera;
import com.google.ar.core.Config;
import com.google.ar.core.Coordinates2d;
import com.google.ar.core.Frame;
import com.google.ar.core.Pose;
import com.google.ar.core.Session;
import com.google.ar.core.TrackingState;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.FloatBuffer;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;
import javax.microedition.khronos.egl.EGLConfig;
import javax.microedition.khronos.opengles.GL10;

/**
 * Live height by guide (v1.0.6): + on the floor under the shelf, + on the top of the shelf (known height), + on the ceiling.
 * ARCore only tells where the phone is and where it looks; the sum is in MeasureMath. A tap takes the median of 15 frames.
 */
public class MeasureActivity extends Activity implements GLSurfaceView.Renderer {

    private static final int BASE = 0, REF = 1, TOP = 2, DONE = 3;
    private static final int SAMPLES = 15;
    private static final float ZOOM = 5f;

    private Session session;
    private boolean installAsked = false;
    private GLSurfaceView gl;
    private Marks marks;
    private TextView big, tip;
    private Button take, undo, ok;
    private double ref = 2.3, dep = 0;
    private int reps = 1, round = 1;
    private String warn = "";
    private long warnAt = 0;
    private final List<double[]> results = new ArrayList<>();

    // GL
    private int prog, aPos, aTex, tex;
    private final FloatBuffer ndc = buf(new float[] { -1, -1, 1, -1, -1, 1, 1, 1 });
    private final FloatBuffer uv = buf(new float[8]);
    private int vw = 1, vh = 1;
    private boolean geometry = false;

    // measuring (GL thread, guarded by lock)
    private final Object lock = new Object();
    private int step = BASE;
    private float[] floorRay, refRay, topRay;
    private boolean sampling = false;
    private final List<float[]> samples = new ArrayList<>();
    private String lastTip = "", lastBig = "";

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        ref = getIntent().getDoubleExtra("ref", 230) / 100;
        dep = getIntent().getDoubleExtra("dep", 0) / 100;
        reps = Math.max(1, Math.min(5, getIntent().getIntExtra("reps", 1)));
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        FrameLayout root = new FrameLayout(this);
        gl = new GLSurfaceView(this);
        gl.setPreserveEGLContextOnPause(true);
        gl.setEGLContextClientVersion(2);
        gl.setEGLConfigChooser(8, 8, 8, 8, 16, 0);
        gl.setRenderer(this);
        gl.setRenderMode(GLSurfaceView.RENDERMODE_CONTINUOUSLY);
        root.addView(gl, new FrameLayout.LayoutParams(-1, -1));
        marks = new Marks(this);
        root.addView(marks, new FrameLayout.LayoutParams(-1, -1));

        LinearLayout top = col();
        top.setPadding(dp(14), dp(40), dp(14), dp(10));
        top.setBackgroundColor(0x99000000);
        tip = text(17, false);
        big = text(34, true);
        top.addView(tip);
        top.addView(big);
        root.addView(top, new FrameLayout.LayoutParams(-1, -2, Gravity.TOP));

        LinearLayout bottom = col();
        bottom.setPadding(dp(14), dp(10), dp(14), dp(34));
        bottom.setBackgroundColor(0x99000000);
        take = btn("✚ علّم النقطة", 0xFFFFC107, 0xFF111111);
        take.setTextSize(20);
        take.setOnClickListener(v -> tap(v));
        bottom.addView(take, new LinearLayout.LayoutParams(-1, dp(60)));
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        ok = btn("✓ تمام", 0xFF1E8E4E, Color.WHITE);
        ok.setOnClickListener(v -> finishOk());
        undo = btn("↶ رجوع نقطة", 0xFF33415C, Color.WHITE);
        undo.setOnClickListener(v -> back());
        Button close = btn("✕ إلغاء", 0xFF33415C, Color.WHITE);
        close.setOnClickListener(v -> { setResult(RESULT_CANCELED); finish(); });
        for (Button x : new Button[] { ok, undo, close }) {
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, dp(52), 1);
            lp.setMargins(dp(4), dp(8), dp(4), 0);
            row.addView(x, lp);
        }
        bottom.addView(row, new LinearLayout.LayoutParams(-1, -2));
        root.addView(bottom, new FrameLayout.LayoutParams(-1, -2, Gravity.BOTTOM));
        setContentView(root);
        ui();
    }

    // ---------- life cycle ----------
    @Override
    protected void onResume() {
        super.onResume();
        if (session == null) {
            try {
                if (ArCoreApk.getInstance().requestInstall(this, !installAsked) == ArCoreApk.InstallStatus.INSTALL_REQUESTED) {
                    installAsked = true;
                    return;
                }
                Session s = new Session(this);
                Config c = new Config(s);
                c.setPlaneFindingMode(Config.PlaneFindingMode.DISABLED);
                c.setLightEstimationMode(Config.LightEstimationMode.DISABLED);
                c.setUpdateMode(Config.UpdateMode.LATEST_CAMERA_IMAGE);
                c.setFocusMode(Config.FocusMode.AUTO);
                s.configure(c);
                session = s;
            } catch (com.google.ar.core.exceptions.UnavailableUserDeclinedInstallationException e) {
                fail("INSTALL", e);
                return;
            } catch (com.google.ar.core.exceptions.UnavailableDeviceNotCompatibleException e) {
                fail("UNSUPPORTED", e);
                return;
            } catch (Throwable e) {
                fail("ERROR", e);
                return;
            }
        }
        try {
            session.resume();
        } catch (Throwable e) {
            session = null;
            fail("ERROR", e);
            return;
        }
        geometry = false;
        gl.onResume();
    }

    @Override
    protected void onPause() {
        super.onPause();
        gl.onPause();
        if (session != null) session.pause();
    }

    @Override
    protected void onDestroy() {
        if (session != null) {
            session.close();
            session = null;
        }
        super.onDestroy();
    }

    private void fail(String code, Throwable e) {
        Intent i = new Intent();
        i.putExtra("code", code);
        i.putExtra("err", code + ": " + e.getClass().getSimpleName());
        setResult(RESULT_CANCELED, i);
        finish();
    }

    private void finishOk() {
        Intent i = new Intent();
        synchronized (lock) {
            if (step != DONE) return;
            double[] r = MeasureMath.solve(floorRay, refRay, topRay, ref, dep);
            if (r == null) return;
            results.add(new double[] { r[0] * 100, r[1] * 100, r[2] * 100 });
            if (results.size() < reps) {
                // the next reading starts again from the floor, so it is really independent
                round = results.size() + 1;
                floorRay = refRay = topRay = null;
                step = BASE;
                i = null;
            }
        }
        if (i == null) { ui(); return; }
        String[] keys = { "hs", "cs", "ds" };
        for (int c = 0; c < keys.length; c++) {
            double[] a = new double[results.size()];
            for (int k = 0; k < a.length; k++) a[k] = results.get(k)[c];
            i.putExtra(keys[c], a);
        }
        setResult(RESULT_OK, i);
        finish();
    }

    // ---------- steps ----------
    private void tap(View v) {
        v.performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY);
        synchronized (lock) {
            if (step == DONE || sampling) return;
            samples.clear();
            sampling = true;
        }
        ui();
    }

    private void back() {
        synchronized (lock) {
            sampling = false;
            if (step > BASE) step--;
            topRay = null;
            if (step <= REF) refRay = null;
            if (step == BASE) floorRay = null;
        }
        ui();
    }

    private void say(String t) {
        warn = t;
        warnAt = System.currentTimeMillis();
    }

    /** 15 readings are in (UI thread). A point that cannot be right is refused, with the reason. */
    private void sampled(float[] p) {
        synchronized (lock) {
            if (step == BASE) {
                if (p[4] > -0.03f) say("العلامة مش على الأرض. نزّل الموبايل");
                else { floorRay = p; step = REF; }
            } else if (floorRay != null && MeasureMath.turn(floorRay, p) > 12) {
                say("النقطة بعيدة يمين أو شمال. خليك على نفس الخط");
            } else if (step == REF) {
                double[] r = MeasureMath.solve(floorRay, p, null, ref, dep);
                if (r == null) say("آخر الرف لازم يبقى أعلى من نقطة الأرض");
                else if (r[1] < 0.7 || r[1] > 2.1) say("ارتفاع الموبايل طالع " + cm(r[1]) + " سم، وده غلط. راجع الأرض وآخر الرف");
                else { refRay = p; step = TOP; }
            } else if (step == TOP) {
                double[] r = MeasureMath.solve(floorRay, refRay, p, ref, dep);
                if (r == null || !(r[0] > 0.3) || r[0] > 20) say("الارتفاع مش منطقي. جرّب النقطة تاني");
                else { topRay = p; step = DONE; }
            }
        }
        ui();
    }

    private void ui() {
        runOnUiThread(() -> {
            int s;
            boolean smp;
            synchronized (lock) { s = step; smp = sampling; lastTip = ""; lastBig = ""; }
            take.setVisibility(s == DONE ? View.GONE : View.VISIBLE);
            take.setText(smp ? "ثبّت الموبايل…" : "✚ علّم النقطة");
            ok.setVisibility(s == DONE ? View.VISIBLE : View.GONE);
            ok.setText(round < reps ? "✓ القراية اللي بعدها" : "✓ تمام");
            undo.setVisibility(s == BASE ? View.GONE : View.VISIBLE);
        });
    }

    private String stepTip(int s) {
        switch (s) {
            case BASE: return "١) وجّه + على الأرض تحت وش الرف";
            case REF: return "٢) ارفع على آخر الرف من فوق (" + cm(ref) + " سم)";
            case TOP: return "٣) كمّل لفوق على السقف عند الحيطة";
            default: return "قياس تقريبي. لو تمام اضغط «تمام»";
        }
    }

    private void show(String t, String b) {
        if (t.equals(lastTip) && b.equals(lastBig)) return;
        lastTip = t;
        lastBig = b;
        runOnUiThread(() -> { tip.setText(t); big.setText(b); big.setVisibility(b.isEmpty() ? View.GONE : View.VISIBLE); });
    }

    private static String cm(double m) { return String.format(Locale.US, "%.0f", m * 100); }

    // ---------- GL ----------
    @Override
    public void onSurfaceCreated(GL10 g, EGLConfig c) {
        int[] t = new int[1];
        GLES20.glGenTextures(1, t, 0);
        tex = t[0];
        GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, tex);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_S, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_WRAP_T, GLES20.GL_CLAMP_TO_EDGE);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MIN_FILTER, GLES20.GL_LINEAR);
        GLES20.glTexParameteri(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, GLES20.GL_TEXTURE_MAG_FILTER, GLES20.GL_LINEAR);
        int vs = shader(GLES20.GL_VERTEX_SHADER, "attribute vec4 p;attribute vec2 t;varying vec2 v;void main(){gl_Position=p;v=t;}");
        int fs = shader(GLES20.GL_FRAGMENT_SHADER, "#extension GL_OES_EGL_image_external : require\nprecision mediump float;varying vec2 v;uniform samplerExternalOES s;void main(){gl_FragColor=texture2D(s,v);}");
        prog = GLES20.glCreateProgram();
        GLES20.glAttachShader(prog, vs);
        GLES20.glAttachShader(prog, fs);
        GLES20.glLinkProgram(prog);
        aPos = GLES20.glGetAttribLocation(prog, "p");
        aTex = GLES20.glGetAttribLocation(prog, "t");
        geometry = false;
    }

    private static int shader(int type, String src) {
        int s = GLES20.glCreateShader(type);
        GLES20.glShaderSource(s, src);
        GLES20.glCompileShader(s);
        return s;
    }

    @Override
    public void onSurfaceChanged(GL10 g, int w, int h) {
        vw = w;
        vh = h;
        geometry = false;
    }

    @Override
    public void onDrawFrame(GL10 g) {
        GLES20.glViewport(0, 0, vw, vh);
        GLES20.glClearColor(0, 0, 0, 1);
        GLES20.glClear(GLES20.GL_COLOR_BUFFER_BIT | GLES20.GL_DEPTH_BUFFER_BIT);
        Session s = session;
        if (s == null) return;
        try {
            if (!geometry) {
                s.setDisplayGeometry(getWindowManager().getDefaultDisplay().getRotation(), vw, vh);
                geometry = true;
            }
            s.setCameraTextureName(tex);
            Frame f = s.update();
            if (f.getTimestamp() == 0) return;
            Camera cam = f.getCamera();
            quad(f, 1f);
            // magnifier around the +
            int z = (int) (Math.min(vw, vh) * 0.34f), zx = vw - z - dp(12), zy = (int) (vh * 0.60f);
            GLES20.glEnable(GLES20.GL_SCISSOR_TEST);
            GLES20.glScissor(zx, zy, z, z);
            GLES20.glViewport(zx + z / 2 - vw / 2, zy + z / 2 - vh / 2, vw, vh);
            quad(f, 1f / ZOOM);
            GLES20.glDisable(GLES20.GL_SCISSOR_TEST);
            GLES20.glViewport(0, 0, vw, vh);
            measure(s, f, cam, zx, vh - zy - z, z);
        } catch (com.google.ar.core.exceptions.SessionPausedException e) {
            // between two screens
        } catch (Throwable e) {
            android.util.Log.w("966measure", e);
        }
    }

    /** camera picture; part = share of the picture around its centre that fills the quad */
    private void quad(Frame f, float part) {
        float[] src = { -part, -part, part, -part, -part, part, part, part }, dst = new float[8];
        f.transformCoordinates2d(Coordinates2d.OPENGL_NORMALIZED_DEVICE_COORDINATES, src, Coordinates2d.TEXTURE_NORMALIZED, dst);
        uv.position(0);
        uv.put(dst).position(0);
        GLES20.glDisable(GLES20.GL_DEPTH_TEST);
        GLES20.glUseProgram(prog);
        GLES20.glActiveTexture(GLES20.GL_TEXTURE0);
        GLES20.glBindTexture(GLES11Ext.GL_TEXTURE_EXTERNAL_OES, tex);
        ndc.position(0);
        GLES20.glVertexAttribPointer(aPos, 2, GLES20.GL_FLOAT, false, 0, ndc);
        GLES20.glVertexAttribPointer(aTex, 2, GLES20.GL_FLOAT, false, 0, uv);
        GLES20.glEnableVertexAttribArray(aPos);
        GLES20.glEnableVertexAttribArray(aTex);
        GLES20.glDrawArrays(GLES20.GL_TRIANGLE_STRIP, 0, 4);
    }

    // ---------- geometry ----------
    private void measure(Session s, Frame f, Camera cam, int zx, int zy, int z) {
        if (cam.getTrackingState() != TrackingState.TRACKING) {
            show("حرّك الموبايل بالراحة يمين وشمال لحد ما يقرا المكان", "");
            marks.set(null, zx, zy, z, false);
            return;
        }
        float[] pr = new float[16], view = new float[16];
        cam.getProjectionMatrix(pr, 0, 0.05f, 60f);
        cam.getViewMatrix(view, 0);
        Pose pose = cam.getDisplayOrientedPose();
        // direction of the middle of the screen
        float[] d = pose.rotateVector(new float[] { pr[8] / pr[0], pr[9] / pr[5], -1f }), o = pose.getTranslation();
        norm(d);

        float[] now = { o[0], o[1], o[2], d[0], d[1], d[2] };
        int st;
        boolean smp;
        float[] fr, rr, tr;
        synchronized (lock) { st = step; smp = sampling; fr = floorRay; rr = refRay; tr = topRay; }
        boolean good = true;
        String b = "", t = stepTip(st);
        double[] sol = st >= TOP ? MeasureMath.solve(fr, rr, st == DONE ? tr : now, ref, dep) : null;
        if (sol != null && sol[0] > 0) b = cm(sol[0]) + " سم";
        if (fr != null && st != DONE) {
            if (MeasureMath.turn(fr, now) > 7) { t = "لفيت يمين أو شمال. ارجع على نفس الخط"; good = false; }
            else if (Math.hypot(o[0] - fr[0], o[2] - fr[2]) > 0.35) { t = "اتحركت من مكانك. ثبّت رجلك"; good = false; }
        } else if (st == BASE && d[1] > -0.03f) { t = "نزّل + على الأرض تحت وش الرف"; good = false; }
        if (System.currentTimeMillis() - warnAt < 3500) t = warn;
        show((reps > 1 ? "قراية " + round + " من " + reps + " · " : "") + t, b);

        if (smp) {
            float[] med = null;
            synchronized (lock) {
                if (sampling) {
                    samples.add(now);
                    if (samples.size() >= SAMPLES) { med = median(samples); sampling = false; }
                }
            }
            if (med != null) { final float[] m = med; runOnUiThread(() -> sampled(m)); }
        }

        // the measured line on the screen, once the shelf has given the scale
        List<float[]> pts = new ArrayList<>();
        if (sol != null) {
            float[] vp = new float[16];
            Matrix.multiplyMM(vp, 0, pr, 0, view, 0);
            double l = Math.hypot(fr[3], fr[5]);
            float x = (float) (fr[0] + fr[3] / l * sol[2]), z2 = (float) (fr[2] + fr[5] / l * sol[2]), y = (float) sol[3];
            pts.add(screen(vp, x, y, z2));
            pts.add(screen(vp, x, (float) (y + ref), z2));
            pts.add(screen(vp, (float) (x + fr[3] / l * dep), (float) (y + sol[0]), (float) (z2 + fr[5] / l * dep)));
        }
        marks.set(pts, zx, zy, z, good);
    }

    private float[] screen(float[] vp, float x, float y, float z) {
        float[] r = new float[4];
        Matrix.multiplyMV(r, 0, vp, 0, new float[] { x, y, z, 1 }, 0);
        if (r[3] <= 0.01f) return null;
        return new float[] { (r[0] / r[3] + 1) / 2 * vw, (1 - r[1] / r[3]) / 2 * vh };
    }

    private static float[] median(List<float[]> l) {
        float[] r = new float[6];
        for (int k = 0; k < 6; k++) {
            float[] a = new float[l.size()];
            for (int i = 0; i < a.length; i++) a[i] = l.get(i)[k];
            Arrays.sort(a);
            r[k] = a[a.length / 2];
        }
        return r;
    }

    private static void norm(float[] v) {
        float l = (float) Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
        v[0] /= l;
        v[1] /= l;
        v[2] /= l;
    }

    // ---------- small view helpers ----------
    private static FloatBuffer buf(float[] a) {
        FloatBuffer b = ByteBuffer.allocateDirect(a.length * 4).order(ByteOrder.nativeOrder()).asFloatBuffer();
        b.put(a).position(0);
        return b;
    }

    private int dp(float v) { return Math.round(v * getResources().getDisplayMetrics().density); }

    private LinearLayout col() {
        LinearLayout l = new LinearLayout(this);
        l.setOrientation(LinearLayout.VERTICAL);
        return l;
    }

    private TextView text(int sp, boolean bold) {
        TextView t = new TextView(this);
        t.setTextColor(Color.WHITE);
        t.setTextSize(sp);
        t.setGravity(Gravity.CENTER);
        t.setTextDirection(View.TEXT_DIRECTION_RTL);
        if (bold) t.setTypeface(Typeface.DEFAULT_BOLD);
        return t;
    }

    private Button btn(String s, int bg, int fg) {
        Button b = new Button(this);
        b.setText(s);
        b.setAllCaps(false);
        b.setTextColor(fg);
        b.setTextSize(14);
        b.setTypeface(Typeface.DEFAULT_BOLD);
        b.setPadding(dp(4), 0, dp(4), 0);
        GradientDrawable g = new GradientDrawable();
        g.setColor(bg);
        g.setCornerRadius(dp(14));
        b.setBackground(g);
        return b;
    }

    /** the + in the middle, the magnifier frame, and the measured points */
    private static class Marks extends View {
        private final Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
        private List<float[]> pts;
        private int zx, zy, z;
        private boolean good;

        Marks(Context c) { super(c); }

        void set(List<float[]> l, int x, int y, int size, boolean ok) {
            synchronized (this) { pts = l; zx = x; zy = y; z = size; good = ok; }
            postInvalidate();
        }

        private void cross(Canvas c, float x, float y, float r, float gap, float w) {
            for (int k = 0; k < 2; k++) {
                p.setStyle(Paint.Style.STROKE);
                p.setStrokeWidth(k == 0 ? w * 2.4f : w);
                p.setColor(k == 0 ? 0xCC000000 : good ? 0xFFFFC107 : 0xFFFF5252);
                c.drawLine(x - r, y, x - gap, y, p);
                c.drawLine(x + gap, y, x + r, y, p);
                c.drawLine(x, y - r, x, y - gap, p);
                c.drawLine(x, y + gap, x, y + r, p);
            }
        }

        @Override
        protected void onDraw(Canvas c) {
            float u = getResources().getDisplayMetrics().density;
            synchronized (this) {
                if (pts != null) {
                    float[] a = pts.isEmpty() ? null : pts.get(0);
                    for (float[] q : pts) {
                        if (q == null) continue;
                        if (a != null && q != a) {
                            p.setStyle(Paint.Style.STROKE);
                            p.setStrokeWidth(3 * u);
                            p.setColor(0xFF4FC3F7);
                            c.drawLine(a[0], a[1], q[0], q[1], p);
                        }
                    }
                    for (float[] q : pts) {
                        if (q == null) continue;
                        p.setStyle(Paint.Style.FILL);
                        p.setColor(Color.WHITE);
                        c.drawCircle(q[0], q[1], 7 * u, p);
                        p.setColor(0xFF1F6BFF);
                        c.drawCircle(q[0], q[1], 4.5f * u, p);
                    }
                }
                cross(c, getWidth() / 2f, getHeight() / 2f, 26 * u, 5 * u, 2.4f * u);
                if (z > 0) {
                    p.setStyle(Paint.Style.STROKE);
                    p.setStrokeWidth(3 * u);
                    p.setColor(Color.WHITE);
                    c.drawRect(zx, zy, zx + z, zy + z, p);
                    cross(c, zx + z / 2f, zy + z / 2f, z * 0.3f, z * 0.05f, 1.6f * u);
                }
            }
        }
    }
}
