package com.hayat.oyunu;

import android.content.ComponentName;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

public class BgTask implements Runnable {
    private final MainActivity a; private final String w;
    public BgTask(MainActivity a, String w) { this.a = a; this.w = w; }
    boolean tryStart(Intent i) { try { i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK); a.startActivity(i); return true; } catch (Exception e) { return false; } }
    public void run() {
        String p = a.getPackageName();
        if ("battery".equals(w)) {
            if (Build.VERSION.SDK_INT >= 23) {
                Intent i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS); i.setData(Uri.parse("package:" + p));
                if (tryStart(i)) return;
                if (tryStart(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS))) return;
            }
        } else if ("launch".equals(w)) {
            String[][] c = {
                {"com.huawei.systemmanager", "com.huawei.systemmanager.startupmgr.ui.StartupNormalAppListActivity"},
                {"com.huawei.systemmanager", "com.huawei.systemmanager.appcontrol.activity.StartupAppControlActivity"},
                {"com.huawei.systemmanager", "com.huawei.systemmanager.optimize.process.ProtectActivity"}
            };
            for (int k = 0; k < c.length; k++) { Intent i = new Intent(); i.setComponent(new ComponentName(c[k][0], c[k][1])); if (tryStart(i)) return; }
        }
        Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS); i.setData(Uri.parse("package:" + p)); tryStart(i);
    }
}
