package com.hayat.oyunu;

import org.json.JSONObject;

public class IcsTask implements Runnable {
    private final MainActivity a; private final String url;
    public IcsTask(MainActivity a, String url) { this.a = a; this.url = url; }
    public void run() {
        String js;
        try {
            String u = url.trim();
            if (u.startsWith("webcal://")) u = "https://" + u.substring(9);
            String t = Net.get(u, 10000);
            if (!t.contains("BEGIN:VCALENDAR")) js = "window.__icsDone&&window.__icsDone(false," + JSONObject.quote("Bu adres bir takvim döndürmedi") + ")";
            else js = "window.__icsDone&&window.__icsDone(true," + JSONObject.quote(t) + ")";
        } catch (Exception e) {
            js = "window.__icsDone&&window.__icsDone(false," + JSONObject.quote(String.valueOf(e.getMessage())) + ")";
        }
        a.runOnUiThread(new EvalTask(a, js));
    }
}
