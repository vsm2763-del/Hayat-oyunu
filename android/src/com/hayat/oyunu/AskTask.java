package com.hayat.oyunu;

import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;

public class AskTask implements Runnable {
    private final MainActivity a;
    public AskTask(MainActivity a) { this.a = a; }
    public void run() {
        if (Build.VERSION.SDK_INT >= 33 && a.checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED && !a.asked) {
            a.asked = true; a.requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 7); return;
        }
        try {
            Intent i = new Intent(Build.VERSION.SDK_INT >= 26 ? Settings.ACTION_APP_NOTIFICATION_SETTINGS : Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
            if (Build.VERSION.SDK_INT >= 26) i.putExtra(Settings.EXTRA_APP_PACKAGE, a.getPackageName()); else i.setData(Uri.parse("package:" + a.getPackageName()));
            a.startActivity(i);
        } catch (Exception e) { }
    }
}
