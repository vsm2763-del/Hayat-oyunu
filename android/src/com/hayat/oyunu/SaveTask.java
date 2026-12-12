package com.hayat.oyunu;

import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

public class SaveTask {
    /* writes a text file to Downloads; returns where it went, or "" on failure */
    static String save(MainActivity a, String name, String text) {
        try {
            name = name.replaceAll("[^A-Za-z0-9._-]", "_");
            byte[] data = text.getBytes("UTF-8");
            if (Build.VERSION.SDK_INT >= 29) {
                ContentValues v = new ContentValues();
                v.put(MediaStore.MediaColumns.DISPLAY_NAME, name);
                v.put(MediaStore.MediaColumns.MIME_TYPE, "application/json");
                v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/HayatRPG");
                Uri u = a.getContentResolver().insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
                if (u == null) return "";
                OutputStream o = a.getContentResolver().openOutputStream(u);
                o.write(data); o.close();
                return "İndirilenler/HayatRPG/" + name;
            }
            File d = a.getExternalFilesDir(Environment.DIRECTORY_DOWNLOADS);
            if (d == null) return "";
            d.mkdirs();
            File f = new File(d, name);
            FileOutputStream o = new FileOutputStream(f);
            o.write(data); o.close();
            return f.getAbsolutePath();
        } catch (Exception e) { return ""; }
    }
}
