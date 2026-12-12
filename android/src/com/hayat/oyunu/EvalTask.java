package com.hayat.oyunu;

public class EvalTask implements Runnable {
    private final MainActivity a; private final String js;
    public EvalTask(MainActivity a, String js) { this.a = a; this.js = js; }
    public void run() { if (a.web != null) a.web.evaluateJavascript(js, null); }
}
