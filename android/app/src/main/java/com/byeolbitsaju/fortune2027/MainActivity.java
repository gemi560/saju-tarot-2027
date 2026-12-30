package com.byeolbitsaju.fortune2027;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.util.Base64;
import android.util.DisplayMetrics;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.content.FileProvider;
import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewClientCompat;

import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.AdSize;
import com.google.android.gms.ads.AdView;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;

public class MainActivity extends AppCompatActivity {

    private static final String APP_ENTRY_URL = "https://appassets.androidplatform.net/assets/www/index.html";

    private WebView webView;
    private FrameLayout adBannerContainer;
    private AdView bannerAdView;
    private RewardedAd rewardedAd;
    private boolean isLoadingRewardedAd = false;
    private boolean pendingShowRewardedAd = false;
    private long lastBackPressMs = 0L;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        setContentView(R.layout.activity_main);

        WindowInsetsControllerCompat insetsController =
                WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (insetsController != null) {
            insetsController.setAppearanceLightStatusBars(false);
            insetsController.setAppearanceLightNavigationBars(false);
        }

        View root = findViewById(R.id.rootContainer);
        ViewCompat.setOnApplyWindowInsetsListener(root, (v, windowInsets) -> {
            Insets bars = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return windowInsets;
        });

        webView = findViewById(R.id.webView);
        adBannerContainer = findViewById(R.id.adBannerContainer);

        setupWebView();
        setupBackNavigation();
        setupAdMob();
    }

    @SuppressLint("SetJavaScriptEnabled")
    private void setupWebView() {
        webView.setBackgroundColor(Color.parseColor("#080C1C"));
        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setMediaPlaybackRequiresUserGesture(false);

        final WebViewAssetLoader assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        webView.setWebViewClient(new WebViewClientCompat() {
            @Nullable
            @Override
            public WebResourceResponse shouldInterceptRequest(
                    @NonNull WebView view,
                    @NonNull WebResourceRequest request
            ) {
                return assetLoader.shouldInterceptRequest(request.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(
                    @NonNull WebView view,
                    @NonNull WebResourceRequest request
            ) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String host = uri.getHost();
                if ("appassets.androidplatform.net".equals(host)) {
                    return false;
                }
                openExternalUri(uri);
                return true;
            }
        });
        webView.setWebChromeClient(new WebChromeClient());
        webView.addJavascriptInterface(new AndroidAdBridge(), "AndroidAdBridge");
        webView.loadUrl(APP_ENTRY_URL);
    }

    private void openExternalUri(@NonNull Uri uri) {
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, uri);
            startActivity(intent);
        } catch (Exception ignored) {
            Toast.makeText(this, "외부 링크를 열 수 없습니다.", Toast.LENGTH_SHORT).show();
        }
    }

    private void setupBackNavigation() {
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack();
                    return;
                }
                webView.evaluateJavascript(
                        "(function(){ return window.__handleAndroidBack ? window.__handleAndroidBack() : 'exit'; })()",
                        result -> {
                            if (result != null && result.contains("handled")) {
                                return;
                            }
                            long now = System.currentTimeMillis();
                            if (now - lastBackPressMs < 2000L) {
                                finish();
                            } else {
                                lastBackPressMs = now;
                                Toast.makeText(MainActivity.this, "한 번 더 누르면 앱이 종료됩니다.", Toast.LENGTH_SHORT).show();
                            }
                        }
                );
            }
        });
    }

    private void setupAdMob() {
        MobileAds.initialize(this, initializationStatus -> {
            adBannerContainer.post(this::loadAdaptiveBanner);
            loadRewardedAd();
        });
    }

    private void loadAdaptiveBanner() {
        if (isFinishing() || isDestroyed()) return;
        adBannerContainer.removeAllViews();

        bannerAdView = new AdView(this);
        bannerAdView.setAdUnitId(BuildConfig.ADMOB_BANNER_ID);
        bannerAdView.setAdSize(computeAdaptiveBannerSize());
        adBannerContainer.addView(bannerAdView);

        AdRequest adRequest = new AdRequest.Builder().build();
        bannerAdView.loadAd(adRequest);
    }

    private AdSize computeAdaptiveBannerSize() {
        DisplayMetrics metrics = getResources().getDisplayMetrics();
        int widthPx = adBannerContainer.getWidth();
        if (widthPx <= 0) {
            widthPx = metrics.widthPixels;
        }
        int adWidthDp = Math.max(320, (int) (widthPx / metrics.density));
        return AdSize.getCurrentOrientationAnchoredAdaptiveBannerAdSize(this, adWidthDp);
    }

    private void loadRewardedAd() {
        if (isLoadingRewardedAd || rewardedAd != null) return;
        isLoadingRewardedAd = true;

        AdRequest adRequest = new AdRequest.Builder().build();
        RewardedAd.load(
                this,
                BuildConfig.ADMOB_REWARDED_ID,
                adRequest,
                new RewardedAdLoadCallback() {
                    @Override
                    public void onAdLoaded(@NonNull RewardedAd ad) {
                        isLoadingRewardedAd = false;
                        rewardedAd = ad;
                        if (pendingShowRewardedAd) {
                            pendingShowRewardedAd = false;
                            showLoadedRewardedAd();
                        }
                    }

                    @Override
                    public void onAdFailedToLoad(@NonNull LoadAdError loadAdError) {
                        isLoadingRewardedAd = false;
                        rewardedAd = null;
                        if (pendingShowRewardedAd) {
                            pendingShowRewardedAd = false;
                            notifyWebStatus("광고를 불러오지 못했습니다. 네트워크 연결 확인 후 다시 시도해 주세요.");
                        }
                    }
                }
        );
    }

    private void showLoadedRewardedAd() {
        if (rewardedAd == null) {
            pendingShowRewardedAd = true;
            notifyWebStatus("광고를 준비 중입니다. 잠시만 기다려 주세요...");
            loadRewardedAd();
            return;
        }

        final RewardedAd adToShow = rewardedAd;
        rewardedAd = null;

        adToShow.setFullScreenContentCallback(new FullScreenContentCallback() {
            @Override
            public void onAdDismissedFullScreenContent() {
                loadRewardedAd();
            }

            @Override
            public void onAdFailedToShowFullScreenContent(@NonNull AdError adError) {
                notifyWebStatus("광고를 표시할 수 없습니다. 잠시 후 다시 시도해 주세요.");
                loadRewardedAd();
            }
        });

        adToShow.show(this, rewardItem -> runOnUiThread(() -> {
            webView.evaluateJavascript(
                    "if(window.__onAndroidAdRewarded){ window.__onAndroidAdRewarded(); }",
                    null
            );
            Toast.makeText(MainActivity.this, "프리미엄 리포트가 무료 해제되었습니다!", Toast.LENGTH_SHORT).show();
        }));
    }

    private void notifyWebStatus(@NonNull String message) {
        runOnUiThread(() -> Toast.makeText(MainActivity.this, message, Toast.LENGTH_SHORT).show());
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (bannerAdView != null) bannerAdView.resume();
    }

    @Override
    protected void onPause() {
        if (bannerAdView != null) bannerAdView.pause();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        if (bannerAdView != null) bannerAdView.destroy();
        if (webView != null) webView.destroy();
        super.onDestroy();
    }

    public final class AndroidAdBridge {

        @JavascriptInterface
        public void showRewardedAd() {
            runOnUiThread(MainActivity.this::showLoadedRewardedAd);
        }

        @JavascriptInterface
        public void showToast(String message) {
            if (message == null || message.trim().isEmpty()) return;
            runOnUiThread(() -> Toast.makeText(MainActivity.this, message, Toast.LENGTH_SHORT).show());
        }

        @JavascriptInterface
        public void shareText(String title, String text) {
            runOnUiThread(() -> {
                Intent shareIntent = new Intent(Intent.ACTION_SEND);
                shareIntent.setType("text/plain");
                if (title != null) shareIntent.putExtra(Intent.EXTRA_SUBJECT, title);
                shareIntent.putExtra(Intent.EXTRA_TEXT, text != null ? text : "");
                startActivity(Intent.createChooser(shareIntent, "2027 운세 결과 공유하기"));
            });
        }

        @JavascriptInterface
        public void shareCardPng(String dataUrl, String fileName) {
            if (dataUrl == null || !dataUrl.contains(",")) return;
            runOnUiThread(() -> {
                try {
                    String base64 = dataUrl.substring(dataUrl.indexOf(',') + 1);
                    byte[] bytes = Base64.decode(base64, Base64.DEFAULT);

                    File cacheDir = new File(getCacheDir(), "shared_cards");
                    if (!cacheDir.exists()) {
                        //noinspection ResultOfMethodCallIgnored
                        cacheDir.mkdirs();
                    }
                    String safeName = (fileName != null && fileName.endsWith(".png"))
                            ? fileName.replaceAll("[^a-zA-Z0-9가-힣._-]", "_")
                            : "byeolbit-saju-2027.png";
                    File imageFile = new File(cacheDir, safeName);
                    try (FileOutputStream fos = new FileOutputStream(imageFile)) {
                        fos.write(bytes);
                    }

                    Uri contentUri = FileProvider.getUriForFile(
                            MainActivity.this,
                            BuildConfig.APPLICATION_ID + ".fileprovider",
                            imageFile
                    );
                    Intent shareIntent = new Intent(Intent.ACTION_SEND);
                    shareIntent.setType("image/png");
                    shareIntent.putExtra(Intent.EXTRA_STREAM, contentUri);
                    shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(Intent.createChooser(shareIntent, "사주 결과 카드 저장 · 공유"));
                } catch (IOException e) {
                    Toast.makeText(MainActivity.this, "공유 카드 생성에 실패했습니다.", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void printPage() {
            runOnUiThread(() -> {
                PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                if (printManager == null) {
                    Toast.makeText(MainActivity.this, "인쇄 기능을 사용할 수 없습니다.", Toast.LENGTH_SHORT).show();
                    return;
                }
                PrintDocumentAdapter adapter = webView.createPrintDocumentAdapter("별빛사주-2027-리포트");
                printManager.print("별빛사주 2027 리포트", adapter, new PrintAttributes.Builder().build());
            });
        }
    }
}
