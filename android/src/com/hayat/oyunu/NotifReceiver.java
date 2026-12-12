package com.hayat.oyunu;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class NotifReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        long at = i.getLongExtra("at", 0L);
        /* a reminder that arrives more than 20 minutes late is no longer useful: skip it */
        if (at > 0 && System.currentTimeMillis() - at > 20L * 60L * 1000L) return;
        Notif.show(c, i.getIntExtra("id", 1), i.getStringExtra("t"), i.getStringExtra("b"), i.getStringExtra("k"));
    }
}
