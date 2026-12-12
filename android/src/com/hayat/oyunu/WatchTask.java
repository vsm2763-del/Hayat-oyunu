package com.hayat.oyunu;

public class WatchTask implements Runnable {
    private final MainActivity a;
    public WatchTask(MainActivity a) { this.a = a; }
    public void run() { a.checkStarted(); }
}
