const MU_L = "M6.8 7v12.2c0 2.2-1.2 3.4-2.9 3.4-1.2 0-2.1-.6-2.6-1.5";
const MU_B = "M6.8 7v4.2c0 4.4 2.3 6.8 5.2 6.8s5.2-2.4 5.2-6.8V7";

export function renderAccountPage() {
  return `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#1ed760">
  <title>حساب میو | آرشیو ابری</title>
  <meta name="description" content="ورود و ساخت حساب برای آرشیو ابری میو">
  <link rel="icon" href="/assets/brand/favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/brand/muify-icon-192.png">
  <link rel="preload" href="/assets/fonts/vazirmatn-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles/account.css">
</head>
<body class="acc theme-field">
  <svg class="visually-hidden" aria-hidden="true"><symbol id="i-mu" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${MU_L}"/><path d="${MU_B}"/></g></symbol></svg>

  <header class="acc-top">
    <a class="acc-brand" href="/" aria-label="میو" data-i18n-aria="brand">
      <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-mu"></use></svg>
      <span data-i18n="brand">میو</span>
    </a>
    <div class="acc-top__tools">
      <button type="button" class="acc-link-pill" id="lang-toggle">English</button>
      <a class="acc-link-pill" href="/" data-i18n="back">بازگشت به سایت</a>
    </div>
  </header>

  <main class="acc-main">
    <div class="acc-card theme-app" id="acc-card">
      <div class="acc-card__head">
        <img class="acc-card__icon" src="/assets/brand/muify-icon.svg" width="52" height="52" alt="">
        <div>
          <h1 data-i18n="title">حساب میو</h1>
          <p data-i18n="subtitle">ورود به آرشیو ابری میو</p>
        </div>
      </div>

      <div class="acc-banner acc-banner--error" id="banner" role="alert" hidden></div>
      <div class="acc-banner acc-banner--ok" id="ok-banner" role="status" hidden></div>

      <section class="acc-device" id="device-panel" hidden aria-labelledby="device-title">
        <p id="device-title" data-i18n="deviceTitle">اتصال دستگاه به حساب</p>
        <p><span data-i18n="deviceBody">تأیید می‌کنی که این دستگاه وارد حساب تو شود؟ کد دستگاه:</span> <code id="device-code"></code></p>
        <p id="device-hint" class="acc-hint" data-i18n="deviceHint">اگر خودت این درخواست را از اپ نساخته‌ای، آن را رد کن.</p>
        <div class="acc-device__actions">
          <button type="button" class="acc-device__ok" id="device-approve" data-i18n="deviceApprove">تأیید اتصال دستگاه</button>
          <button type="button" class="acc-device__cancel" id="device-cancel" data-i18n="deviceCancel">رد کردن</button>
        </div>
      </section>

      <div id="auth-view">
        <div class="acc-tabs" role="tablist" aria-label="ورود یا ساخت حساب">
          <button type="button" role="tab" class="acc-tab" id="tab-signin" aria-selected="true" data-i18n="signIn">ورود</button>
          <button type="button" role="tab" class="acc-tab" id="tab-signup" aria-selected="false" data-i18n="signUp">ساخت حساب</button>
        </div>

        <button type="button" class="acc-google" id="google-btn">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.46a5.52 5.52 0 0 1-2.4 3.62v3.01h3.88c2.27-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.91l-3.88-3.01c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.73-4.95H1.27v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.27 14.28a7.2 7.2 0 0 1 0-4.56V6.62H1.27a12 12 0 0 0 0 10.76l4-3.1z"/><path fill="#EA4335" d="M12 4.77c1.76 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.27 6.62l4 3.1C6.22 6.88 8.87 4.77 12 4.77z"/></svg>
          <span data-i18n="continueGoogle">ادامه با گوگل</span>
        </button>
        <div class="acc-divider"><span data-i18n="or">یا</span></div>

        <form class="acc-form" id="auth-form" novalidate>
          <div class="acc-field">
            <label for="email" data-i18n="emailLabel">ایمیل</label>
            <input class="acc-input" id="email" name="email" type="email" autocomplete="username" inputmode="email" placeholder="name@gmail.com" required>
          </div>
          <div class="acc-field">
            <label for="password" data-i18n="passwordLabel">رمز عبور</label>
            <div class="acc-input-wrap">
              <input class="acc-input acc-input--with-btn" id="password" name="password" type="password" autocomplete="current-password" minlength="10" required>
              <button type="button" class="acc-eye" id="eye-toggle" data-i18n="show" aria-label="نمایش رمز">نمایش</button>
            </div>
            <p class="acc-hint" id="password-hint" data-i18n="passwordHint" hidden>حداقل ۱۰ کاراکتر؛ یک عبارت کوتاه هم خوب است.</p>
          </div>
          <div class="acc-captcha" id="captcha-row" hidden>
            <div class="acc-field">
              <label for="captcha" data-i18n="captchaLabel">پاسخ سؤال امنیتی</label>
              <input class="acc-input" id="captcha" name="captcha" type="text" inputmode="numeric" autocomplete="off" dir="ltr">
            </div>
            <span class="acc-captcha__prompt" id="captcha-prompt" aria-live="polite"></span>
            <button type="button" class="acc-refresh" id="captcha-refresh" data-i18n="refresh">تازه</button>
          </div>
          <p class="acc-error" id="form-error" role="alert" aria-live="polite"></p>
          <button type="submit" class="acc-submit" id="submit-btn" data-i18n="signIn">ورود</button>
        </form>
        <p class="acc-footnote" data-i18n="footnote">حسابت روی همین سرور نگه داشته می‌شود؛ رمز با scrypt هش می‌شود و توکن‌ها فقط به‌صورت هش ذخیره می‌شوند.</p>
      </div>

      <div id="account-view" hidden>
        <div class="acc-profile">
          <span class="acc-avatar" id="avatar" aria-hidden="true">M</span>
          <div class="acc-profile__meta">
            <p class="acc-profile__email" id="profile-email"></p>
            <span class="acc-profile__plan"><span class="acc-pill" id="plan-pill"></span></span>
          </div>
        </div>
        <div class="acc-usage" id="usage-box"></div>
        <div class="acc-upsell" id="upsell">
          <p data-i18n="upsell">با حساب ویژه پخش نامحدود و دانلود تا ۵۰ گیگابایت داری. برای فعال‌سازی به پشتیبانی تلگرام پیام بده.</p>
          <a href="https://t.me/muifysupport" target="_blank" rel="noopener" data-i18n="upsellCta">دریافت حساب ویژه</a>
        </div>
        <div class="acc-actions">
          <button type="button" class="acc-btn acc-btn--quiet" id="signout-btn" data-i18n="signOut">خروج از حساب</button>
          <button type="button" class="acc-btn acc-btn--quiet" id="signout-all-btn" data-i18n="signOutAll">خروج از همهٔ دستگاه‌ها</button>
        </div>
      </div>
    </div>
    <noscript><p class="acc-footnote">برای ورود به حساب، جاوااسکریپت را فعال کن.</p></noscript>
  </main>

  <footer class="acc-footer">
    <a href="/" data-i18n="brand">میو</a> · <a href="https://t.me/muifysupport" target="_blank" rel="noopener">@muifysupport</a>
  </footer>
  <script src="/scripts/account.js" defer></script>
</body>
</html>
`;
}
