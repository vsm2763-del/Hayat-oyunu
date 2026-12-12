package com.hayat.oyunu;

import android.webkit.ValueCallback;

@SuppressWarnings({"rawtypes"})
public class BackCb implements ValueCallback {
    private final MainActivity a;
    public BackCb(MainActivity a) { this.a = a; }
    public void onReceiveValue(Object v) { if (v == null || !String.valueOf(v).contains("x")) a.finish(); }
}
