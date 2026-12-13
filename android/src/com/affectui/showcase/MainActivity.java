package com.affectui.showcase;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.DialogInterface;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStream;
import java.io.PrintWriter;
import java.io.StringWriter;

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
    installCrashReporter();

    try {
      webView = new WebView(this);
    } catch (Throwable t) {
      showError("无法初始化系统 WebView", t);
      return;
    }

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
    webView.setWebChromeClient(new WebChromeClient());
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
            // 流由 WebView 负责读取和关闭，这里不能提前关闭
            InputStream in;
            try {
              in = getAssets().open("www" + path);
            } catch (IOException e) {
              return null;
            }
            String mime = mime(path);
            boolean text = mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json") || mime.equals("image/svg+xml");
            return new WebResourceResponse(mime, text ? "UTF-8" : null, in);
          }

          @Override
          public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
            if (!request.isForMainFrame()) return;
            String msg = error.getDescription() + " (" + error.getErrorCode() + ")";
            view.loadDataWithBaseURL(
                null,
                "<html><body style=\"background:#0b0c0f;color:#f2f3f5;font-family:sans-serif;padding:24px;line-height:1.6\">"
                    + "<h3 style=\"margin:0 0 8px\">页面加载失败</h3>"
                    + "<p style=\"opacity:.8\">" + msg + "</p>"
                    + "<p style=\"opacity:.6;font-size:13px\">请把这个画面截图发给开发者。</p>"
                    + "</body></html>",
                "text/html",
                "UTF-8",
                null);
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

  /* ---------- 崩溃诊断：把堆栈写进文件，下次启动时显示，便于截图反馈 ---------- */

  private void installCrashReporter() {
    final File file = new File(getFilesDir(), "crash.txt");
    if (file.exists()) {
      String text = readFile(file);
      file.delete();
      if (!text.isEmpty()) showCrashDialog(text);
    }
    final Thread.UncaughtExceptionHandler previous = Thread.getDefaultUncaughtExceptionHandler();
    Thread.setDefaultUncaughtExceptionHandler(
        new Thread.UncaughtExceptionHandler() {
          @Override
          public void uncaughtException(Thread thread, Throwable throwable) {
            try {
              writeFile(file, stack(throwable) + "\n\n" + deviceInfo());
            } catch (Throwable ignored) {
            }
            if (previous != null) previous.uncaughtException(thread, throwable);
          }
        });
  }

  private void showCrashDialog(final String text) {
    android.widget.TextView tv = new android.widget.TextView(this);
    tv.setText(text);
    tv.setTextIsSelectable(true);
    tv.setTextSize(12);
    tv.setTypeface(Typeface.MONOSPACE);
    tv.setPadding(40, 24, 40, 24);
    tv.setTextColor(Color.rgb(242, 243, 245));
    android.widget.ScrollView sv = new android.widget.ScrollView(this);
    sv.addView(tv);
    new AlertDialog.Builder(this)
        .setTitle("上次启动时崩溃的原因（请截图发给开发者）")
        .setView(sv)
        .setPositiveButton(
            "复制",
            new DialogInterface.OnClickListener() {
              @Override
              public void onClick(DialogInterface dialog, int which) {
                ClipboardManager cm = (ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                if (cm != null) cm.setPrimaryClip(ClipData.newPlainText("crash", text));
              }
            })
        .setNegativeButton("关闭", null)
        .show();
  }

  private void showError(String title, Throwable t) {
    android.widget.TextView tv = new android.widget.TextView(this);
    tv.setText(title + "\n\n" + stack(t) + "\n\n" + deviceInfo());
    tv.setTextIsSelectable(true);
    tv.setTextSize(13);
    tv.setTypeface(Typeface.MONOSPACE);
    tv.setPadding(48, 96, 48, 48);
    tv.setTextColor(Color.rgb(242, 243, 245));
    tv.setBackgroundColor(DARK);
    android.widget.ScrollView sv = new android.widget.ScrollView(this);
    sv.setBackgroundColor(DARK);
    sv.addView(tv);
    setContentView(sv);
  }

  private String deviceInfo() {
    String wv = "?";
    try {
      if (WebView.getCurrentWebViewPackage() != null) wv = WebView.getCurrentWebViewPackage().versionName;
    } catch (Throwable ignored) {
    }
    String app = "?";
    try {
      app = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
    } catch (Throwable ignored) {
    }
    return "设备: " + Build.MANUFACTURER + " " + Build.MODEL + "\nAndroid " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")"
        + "\nWebView: " + wv + "\n应用版本: " + app;
  }

  private static String stack(Throwable t) {
    StringWriter sw = new StringWriter();
    PrintWriter pw = new PrintWriter(sw);
    t.printStackTrace(pw);
    pw.flush();
    return sw.toString();
  }

  private static String readFile(File f) {
    StringBuilder sb = new StringBuilder();
    try (BufferedReader r = new BufferedReader(new FileReader(f))) {
      String line;
      while ((line = r.readLine()) != null) sb.append(line).append('\n');
    } catch (IOException ignored) {
    }
    return sb.toString();
  }

  private static void writeFile(File f, String text) throws IOException {
    try (BufferedWriter w = new BufferedWriter(new FileWriter(f))) {
      w.write(text);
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
