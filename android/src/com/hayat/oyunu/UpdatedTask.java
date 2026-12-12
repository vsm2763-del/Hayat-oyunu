package com.hayat.oyunu;

public class UpdatedTask implements Runnable {
    private final MainActivity a;
    public UpdatedTask(MainActivity a) { this.a = a; }
    public void run() { a.onUpdated(); }
}
