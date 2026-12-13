package com.affectui.showcase;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.IOException;
import java.io.InputStream;

/**
 * WebView 壳：站点打包在 assets/www 里，通过拦截请求映射到 https://affectui.local/，
 * 这样页面有一个正常的 https 源（模块脚本、localStorage 都能工作），并且完全离线。
 */
public class MainActivity extends Activity {
  private static final String HOST = "affectui.local";
  private static final String ORIGIN = "https://" + HOST + "/";
  private static final int DARK = Color.rgb(11, 12, 15);
  private static final int LIGHT = Color.rgb(246, 247, 248);

  private WebView webView;

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);
    webView = new WebView(this);
    webView.setBackgroundColor(DARK);
    setContentView(webView);
    applyBars(false);

    WebSettings s = webView.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setAllowFileAccess(false);
    s.setSupportZoom(false);
    s.setTextZoom(100);
    s.setMediaPlaybackRequiresUserGesture(false);

    webView.addJavascriptInterface(new Bridge(), "Android");
    webView.setWebViewClient(
        new WebViewClient() {
          @Override
          public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (HOST.equals(uri.getHost())) return false;
            try {
              startActivity(new Intent(Intent.ACTION_VIEW, uri));
            } catch (Exception ignored) {
            }
            return true;
          }

          @Override
          public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            String path = request.getUrl().getPath();
            if (path == null || path.equals("/")) path = "/index.html";
            if (path.contains("..")) return null;
            try (InputStream in = getAssets().open("www" + path)) {
              String mime = mime(path);
              return new WebResourceResponse(mime, mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json") ? "UTF-8" : null, in);
            } catch (IOException e) {
              return null;
            }
          }
        });
    webView.loadUrl(ORIGIN);
  }

  private static String mime(String path) {
    int dot = path.lastIndexOf('.');
    String ext = dot < 0 ? "" : path.substring(dot + 1).toLowerCase();
    switch (ext) {
      case "html": return "text/html";
      case "js": case "mjs": return "application/javascript";
      case "css": return "text/css";
      case "json": case "map": return "application/json";
      case "svg": return "image/svg+xml";
      case "png": return "image/png";
      case "jpg": case "jpeg": return "image/jpeg";
      case "webp": return "image/webp";
      case "ico": return "image/x-icon";
      case "woff": return "font/woff";
      case "woff2": return "font/woff2";
      case "txt": return "text/plain";
      default: return "application/octet-stream";
    }
  }

  /** 页面切换深浅色时同步系统栏颜色 */
  private void applyBars(boolean light) {
    int color = light ? LIGHT : DARK;
    getWindow().setStatusBarColor(color);
    getWindow().setNavigationBarColor(color);
    View decor = getWindow().getDecorView();
    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
      WindowInsetsController c = decor.getWindowInsetsController();
      if (c != null) {
        int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
        c.setSystemBarsAppearance(light ? mask : 0, mask);
      }
    } else {
      int flags = decor.getSystemUiVisibility();
      int mask = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
      decor.setSystemUiVisibility(light ? flags | mask : flags & ~mask);
    }
  }

  private final class Bridge {
    @JavascriptInterface
    public void setBars(final boolean light) {
      runOnUiThread(
          new Runnable() {
            @Override
            public void run() {
              applyBars(light);
            }
          });
    }
  }

  @Override
  public void onBackPressed() {
    if (webView != null && webView.canGoBack()) webView.goBack();
    else super.onBackPressed();
  }

  @Override
  protected void onDestroy() {
    if (webView != null) {
      webView.loadUrl("about:blank");
      webView.destroy();
    }
    super.onDestroy();
  }
}
