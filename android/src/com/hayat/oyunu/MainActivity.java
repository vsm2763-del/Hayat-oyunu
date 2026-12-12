package com.hayat.oyunu;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.SystemClock;
import android.webkit.ValueCallback;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Toast;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;

public class MainActivity extends Activity {
    static final String REMOTE = "https://raw.githubusercontent.com/vsm2763-del/Hayat-oyunu/main/index.html";
    WebView web;
    ValueCallback<Uri[]> fileCb;
    Uri camUri;
    static final int PICK = 41;
    long started;
    boolean pending;
    boolean asked;

    File appFile() { return new File(getFilesDir(), "app.html"); }

    static String read(File f) throws Exception {
        FileInputStream in = new FileInputStream(f);
        ByteArrayOutputStream bo = new ByteArrayOutputStream();
        byte[] b = new byte[16384]; int n;
        while ((n = in.read(b)) > 0) bo.write(b, 0, n);
        in.close();
        return new String(bo.toByteArray(), "UTF-8");
    }

    volatile boolean ready;
    boolean onDownloaded;
    File badFile() { return new File(getFilesDir(), "app.bad"); }

    void loadApp() {
        File f = appFile();
        ready = false;
        if (f.exists() && f.length() > 20000) {
            onDownloaded = true;
            web.loadUrl("file://" + f.getAbsolutePath());
            web.postDelayed(new WatchTask(this), 15000);
        } else { onDownloaded = false; web.loadUrl("file:///android_asset/index.html"); }
    }

    /* the downloaded version did not finish starting: go back to the built-in version */
    void checkStarted() {
        if (ready || !onDownloaded) return;
        File f = appFile();
        try { File b = badFile(); if (b.exists()) b.delete(); f.renameTo(b); } catch (Exception e) { }
        onDownloaded = false;
        web.loadUrl("file:///android_asset/index.html");
        Toast.makeText(this, "Yeni sürüm açılamadı, güvenli sürüme dönüldü. Verilerin yerinde.", Toast.LENGTH_LONG).show();
    }

    void onUpdated() {
        if (SystemClock.elapsedRealtime() - started < 5000) { loadApp(); }
        else { pending = true; Toast.makeText(this, "Yeni sürüm indirildi, uygulamaya geri dönünce açılacak", Toast.LENGTH_SHORT).show(); }
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        started = SystemClock.elapsedRealtime();
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        web.addJavascriptInterface(new Bridge(this), "AndroidApp");
        web.setWebViewClient(new AppClient(this));
        web.setWebChromeClient(new AppChrome(this));
        setContentView(web);
        Notif.channel(this);
        if (android.os.Build.VERSION.SDK_INT >= 33 && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED) { asked = true; requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 7); }
        loadApp();
        if (REMOTE.startsWith("https://")) new Thread(new UpdateTask(this)).start();
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        if (req == PICK && fileCb != null) {
            Uri[] r = null;
            if (res == RESULT_OK) {
                if (data != null && data.getData() != null) r = new Uri[]{data.getData()};
                else if (camUri != null) r = new Uri[]{camUri};
            }
            if (r == null || (camUri != null && !camUri.equals(r[0]))) {
                if (camUri != null) { try { getContentResolver().delete(camUri, null, null); } catch (Exception e) { } }
            }
            camUri = null;
            fileCb.onReceiveValue(r);
            fileCb = null;
            return;
        }
        super.onActivityResult(req, res, data);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(function(){var m=document.getElementById('modal');if(m&&m.classList.contains('on')){var b=document.querySelector('#mbox [data-mb]');if(b){b.click();return 'x'}}var t=document.querySelector('#tabs button.on');if(t&&t.dataset.t!=='ana'){document.querySelector('#tabs [data-t=ana]').click();return 'x'}return ''})()", new BackCb(this));
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (web == null) return;
        web.onResume();
        if (pending) { pending = false; loadApp(); return; }
        web.evaluateJavascript("try{window.dispatchEvent(new Event('appresume'))}catch(e){}", null);
        if (REMOTE.startsWith("https://") && SystemClock.elapsedRealtime() - started > 60000) new Thread(new UpdateTask(this)).start();
    }
    @Override
    protected void onPause() { if (web != null) web.onPause(); super.onPause(); }
}
