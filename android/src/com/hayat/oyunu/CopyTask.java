package com.hayat.oyunu;

import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;

public class CopyTask implements Runnable {
    private final MainActivity a; private final String t;
    public CopyTask(MainActivity a, String t) { this.a = a; this.t = t; }
    public void run() {
        ClipboardManager cm = (ClipboardManager) a.getSystemService(Context.CLIPBOARD_SERVICE);
        cm.setPrimaryClip(ClipData.newPlainText("Hayat Oyunu", t));
    }
}
