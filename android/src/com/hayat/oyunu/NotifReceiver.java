package com.hayat.oyunu;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class NotifReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        Notif.show(c, i.getIntExtra("id", 1), i.getStringExtra("t"), i.getStringExtra("b"), i.getStringExtra("k"));
    }
}
