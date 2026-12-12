package com.hayat.oyunu;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.webkit.JavascriptInterface;

public class Bridge {
    private final MainActivity a;
    public Bridge(MainActivity a) { this.a = a; }
    @JavascriptInterface
    public void openBg(String w) { a.runOnUiThread(new BgTask(a, w)); }
    @JavascriptInterface
    public boolean batteryFree() {
        try { if (android.os.Build.VERSION.SDK_INT < 23) return true; android.os.PowerManager pm = (android.os.PowerManager) a.getSystemService(Context.POWER_SERVICE); return pm.isIgnoringBatteryOptimizations(a.getPackageName()); } catch (Exception e) { return false; }
    }
    @JavascriptInterface
    public void setStrong(boolean on) { a.getSharedPreferences(Notif.PREF, Context.MODE_PRIVATE).edit().putBoolean("strong", on).apply(); Notif.restore(a); }
    @JavascriptInterface
    public boolean strong() { return a.getSharedPreferences(Notif.PREF, Context.MODE_PRIVATE).getBoolean("strong", true); }
    @JavascriptInterface
    public void ready() { a.ready = true; }
    @JavascriptInterface
    public String saveFile(String name, String text) { return SaveTask.save(a, name, text); }
    @JavascriptInterface
    public void copy(String text) { a.runOnUiThread(new CopyTask(a, text)); }
    @JavascriptInterface
    public void fetchIcs(String url) { new Thread(new IcsTask(a, url)).start(); }
    @JavascriptInterface
    public String version() { return "3.1"; }
    @JavascriptInterface
    public int setNotifs(String json) { return Notif.schedule(a, json); }
    @JavascriptInterface
    public void testNotif(String t, String b) { Notif.show(a, 4242, t, b, "ders"); }
    @JavascriptInterface
    public void testCh(String k, String t, String b) { Notif.show(a, 4243, t, b, k); }
    @JavascriptInterface
    public void openCh(String k) { a.runOnUiThread(new ChTask(a, k)); }
    @JavascriptInterface
    public int channels() { return 2; }
    @JavascriptInterface
    public boolean camera() { return true; }
    @JavascriptInterface
    public boolean notifAllowed() {
        if (android.os.Build.VERSION.SDK_INT >= 33 && a.checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) return false;
        android.app.NotificationManager nm = (android.app.NotificationManager) a.getSystemService(android.content.Context.NOTIFICATION_SERVICE);
        return nm.areNotificationsEnabled();
    }
    @JavascriptInterface
    public void askNotif() { a.runOnUiThread(new AskTask(a)); }
}
