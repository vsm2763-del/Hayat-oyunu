package com.hayat.oyunu;

import java.io.File;
import java.io.FileOutputStream;

public class UpdateTask implements Runnable {
    private final MainActivity a;
    public UpdateTask(MainActivity a) { this.a = a; }
    public void run() {
        try {
            String html = Net.get(MainActivity.REMOTE + "?t=" + System.currentTimeMillis(), 8000);
            if (html.length() < 20000 || !(html.contains("Hayatım bir oyun") || html.contains("Hayat RPG")) || !html.contains("</html>")) return;
            File bad = a.badFile();
            if (bad.exists() && html.equals(MainActivity.read(bad))) return;
            File f = a.appFile();
            String old = f.exists() ? MainActivity.read(f) : null;
            if (html.equals(old)) return;
            File tmp = new File(f.getParentFile(), "app.tmp");
            FileOutputStream o = new FileOutputStream(tmp);
            o.write(html.getBytes("UTF-8")); o.close();
            if (!tmp.renameTo(f)) return;
            a.runOnUiThread(new UpdatedTask(a));
        } catch (Exception e) { }
    }
}
