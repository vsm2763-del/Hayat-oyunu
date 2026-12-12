package com.hayat.oyunu;

import android.content.Intent;
import android.os.Build;
import android.provider.Settings;

public class ChTask implements Runnable {
    private final MainActivity a; private final String k;
    public ChTask(MainActivity a, String k) { this.a = a; this.k = k; }
    public void run() {
        try {
            Intent i;
            if (Build.VERSION.SDK_INT >= 26) {
                i = new Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS);
                i.putExtra(Settings.EXTRA_APP_PACKAGE, a.getPackageName());
                i.putExtra(Settings.EXTRA_CHANNEL_ID, Notif.chId(k));
            } else {
                i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
                i.setData(android.net.Uri.parse("package:" + a.getPackageName()));
            }
            a.startActivity(i);
        } catch (Exception e) { }
    }
}
