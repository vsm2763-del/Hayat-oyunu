package com.hayat.oyunu;

import android.content.Intent;
import android.net.Uri;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class AppClient extends WebViewClient {
    private final MainActivity a;
    public AppClient(MainActivity a) { this.a = a; }
    @Override
    public boolean shouldOverrideUrlLoading(WebView v, String url) {
        if (url.startsWith("file:")) return false;
        try { a.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) { }
        return true;
    }
    @Override
    public void onPageFinished(WebView v, String url) {
        v.evaluateJavascript("(function(){try{var c={writeText:function(t){AndroidApp.copy(String(t));return Promise.resolve();}};Object.defineProperty(navigator,'clipboard',{value:c,configurable:true});}catch(e){}})();", null);
    }
}
