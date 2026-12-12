package com.hayat.oyunu;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;
import org.json.JSONArray;
import org.json.JSONObject;

public class Notif {
    static final String CH = "hatirlatma";
    static final String PREF = "notif";

    static final String[][] CHS = {
        {"namaz", "Namaz vakitleri", "s_namaz"},
        {"ders", "Dersler ve görevler", "s_ders"},
        {"sabah", "Günün sözü (sabah)", "s_sabah"},
        {"aksam", "Akşam hatırlatması", "s_aksam"},
        {"seri", "Seri uyarısı", "s_seri"}
    };

    static String chId(String k) { return "v2_" + k; }

    static android.net.Uri snd(Context c, String raw) {
        int id = c.getResources().getIdentifier(raw, "raw", c.getPackageName());
        return android.net.Uri.parse("android.resource://" + c.getPackageName() + "/" + id);
    }

    static void channel(Context c) {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
            try { nm.deleteNotificationChannel(CH); } catch (Exception e) { }
            android.media.AudioAttributes aa = new android.media.AudioAttributes.Builder()
                .setUsage(android.media.AudioAttributes.USAGE_NOTIFICATION)
                .setContentType(android.media.AudioAttributes.CONTENT_TYPE_SONIFICATION).build();
            for (int i = 0; i < CHS.length; i++) {
                if (nm.getNotificationChannel(chId(CHS[i][0])) != null) continue;
                NotificationChannel ch = new NotificationChannel(chId(CHS[i][0]), CHS[i][1], NotificationManager.IMPORTANCE_HIGH);
                ch.setSound(snd(c, CHS[i][2]), aa);
                ch.enableVibration(true);
                nm.createNotificationChannel(ch);
            }
        }
    }

    static String rawFor(String k) { for (int i = 0; i < CHS.length; i++) if (CHS[i][0].equals(k)) return CHS[i][2]; return "s_ders"; }

    static int flags() { return PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0); }

    static void show(Context c, int id, String title, String text, String k) {
        if (k == null || k.length() == 0) k = "ders";
        channel(c);
        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 0, open, flags());
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, chId(k)) : new Notification.Builder(c);
        b.setSmallIcon(c.getResources().getIdentifier("ic_stat", "drawable", c.getPackageName())).setContentTitle(title).setContentText(text).setStyle(new Notification.BigTextStyle().bigText(text))
         .setAutoCancel(true).setContentIntent(pi).setColor(0xFF2F7D2B);
        if (Build.VERSION.SDK_INT < 26) b.setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_VIBRATE | Notification.DEFAULT_LIGHTS).setSound(snd(c, rawFor(k)));
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        try { nm.notify(id, b.build()); } catch (Exception e) { }
    }

    static PendingIntent pi(Context c, int req, String title, String text, int nid, String k) { return pi(c, req, title, text, nid, k, 0L); }
    static PendingIntent pi(Context c, int req, String title, String text, int nid, String k, long at) {
        Intent i = new Intent(c, NotifReceiver.class);
        i.setAction("com.hayat.oyunu.NOTIF." + req);
        i.putExtra("t", title); i.putExtra("b", text); i.putExtra("id", nid); i.putExtra("k", k); i.putExtra("at", at);
        return PendingIntent.getBroadcast(c, req, i, flags());
    }

    static int schedule(Context c, String json) {
        SharedPreferences sp = c.getSharedPreferences(PREF, Context.MODE_PRIVATE);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        int prev = sp.getInt("n", 0);
        for (int i = 0; i < prev; i++) { am.cancel(pi(c, 1000 + i, "", "", 0, "")); }
        int n = 0;
        try {
            JSONArray a = new JSONArray(json);
            long now = System.currentTimeMillis();
            boolean exact = Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms();
            boolean strong = sp.getBoolean("strong", true);
            for (int i = 0; i < a.length() && n < 400; i++) {
                JSONObject o = a.getJSONObject(i);
                long at = o.getLong("at");
                if (at <= now) continue;
                PendingIntent p = pi(c, 1000 + n, o.optString("t"), o.optString("b"), 5000 + n, o.optString("ch", "ders"), at);
                if (strong && exact && Build.VERSION.SDK_INT >= 21) {
                    /* alarm-clock alarms are delivered even when the phone's battery manager stops the app */
                    try { am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, openPi(c)), p); n++; continue; } catch (Exception e) { }
                }
                if (Build.VERSION.SDK_INT >= 23) {
                    if (exact) am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
                    else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
                } else am.setExact(AlarmManager.RTC_WAKEUP, at, p);
                n++;
            }
        } catch (Exception e) { }
        sp.edit().putInt("n", n).putString("json", json).apply();
        return n;
    }

    static PendingIntent openPi(Context c) {
        Intent open = new Intent(c, MainActivity.class);
        open.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 1, open, flags());
    }

    static void restore(Context c) {
        String j = c.getSharedPreferences(PREF, Context.MODE_PRIVATE).getString("json", null);
        if (j != null) schedule(c, j);
    }
}
