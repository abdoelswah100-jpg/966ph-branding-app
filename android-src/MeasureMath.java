package com.motors966.phbranding;

/**
 * Height by guide (v1.0.6). Three rays from the phone {ox,oy,oz,dx,dy,dz}: the floor under the shelf, the top of the shelf
 * (known height), the ceiling on the wall behind it. The known height gives the distance, so no floor or wall has to be detected.
 */
final class MeasureMath {
    private MeasureMath() { }

    /** ref, dep in metres. Returns {height, phone height, distance, floor y} or null when the rays cannot be right. t may be null. */
    static double[] solve(float[] f, float[] r, float[] t, double ref, double dep) {
        double l = Math.hypot(f[3], f[5]);
        if (l < 1e-4) return null;
        double ax = f[3] / l, az = f[5] / l, e0 = tan(f, ax, az), e1 = tan(r, ax, az);
        if (Double.isNaN(e0) || Double.isNaN(e1) || e1 <= e0) return null;
        double d = (ref - r[1] + f[1] + along(r, f, ax, az) * e1) / (e1 - e0);
        if (!(d > 0.3) || d > 40) return null;
        double fl = f[1] + d * e0, h = Double.NaN;
        if (t != null) {
            double e = tan(t, ax, az);
            if (Double.isNaN(e)) return null;
            h = t[1] + (d + dep - along(t, f, ax, az)) * e - fl;
        }
        return new double[] { h, f[1] - fl, d, fl };
    }

    private static double tan(float[] q, double ax, double az) {
        double k = q[3] * ax + q[5] * az;
        return k > 0.05 ? q[4] / k : Double.NaN;
    }

    private static double along(float[] q, float[] f, double ax, double az) { return (q[0] - f[0]) * ax + (q[2] - f[2]) * az; }

    /** angle to the left or right between two rays, degrees */
    static double turn(float[] a, float[] b) {
        double c = (a[3] * b[3] + a[5] * b[5]) / (Math.hypot(a[3], a[5]) * Math.hypot(b[3], b[5]));
        return Math.toDegrees(Math.acos(Math.max(-1, Math.min(1, c))));
    }
}
