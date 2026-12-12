package com.hayat.oyunu;

import android.content.ContentValues;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.widget.Toast;

public class AppChrome extends WebChromeClient {
    private final MainActivity a;
    public AppChrome(MainActivity a) { this.a = a; }

    Intent cameraIntent() {
        try {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Images.Media.DISPLAY_NAME, "soru_" + System.currentTimeMillis() + ".jpg");
            v.put(MediaStore.Images.Media.MIME_TYPE, "image/jpeg");
            if (Build.VERSION.SDK_INT >= 29) v.put(MediaStore.Images.Media.RELATIVE_PATH, "Pictures/Hayat Oyunu");
            Uri u = a.getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
            if (u == null) return null;
            a.camUri = u;
            Intent i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
            i.putExtra(MediaStore.EXTRA_OUTPUT, u);
            i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            return i;
        } catch (Exception e) { a.camUri = null; return null; }
    }

    @Override
    public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, WebChromeClient.FileChooserParams p) {
        if (a.fileCb != null) a.fileCb.onReceiveValue(null);
        a.fileCb = cb;
        a.camUri = null;
        Intent cam = cameraIntent();
        Intent gal = new Intent(Intent.ACTION_GET_CONTENT);
        gal.addCategory(Intent.CATEGORY_OPENABLE);
        gal.setType("image/*");
        Intent go;
        if (p != null && p.isCaptureEnabled() && cam != null) go = cam;
        else {
            go = Intent.createChooser(gal, "Fotoğraf");
            if (cam != null) go.putExtra(Intent.EXTRA_INITIAL_INTENTS, new Intent[]{cam});
        }
        try { a.startActivityForResult(go, MainActivity.PICK); }
        catch (Exception e) {
            try { a.startActivityForResult(Intent.createChooser(gal, "Fotoğraf"), MainActivity.PICK); }
            catch (Exception e2) { a.fileCb = null; Toast.makeText(a, "Fotoğraf açılamadı", Toast.LENGTH_SHORT).show(); return false; }
        }
        return true;
    }
}
