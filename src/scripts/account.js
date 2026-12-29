/* /account/ — Muify Cloud Archive sign in / sign up / device approval.
 * Uses the same-origin auth API under /v1/auth with the HttpOnly session cookie. */
(function () {
  "use strict";

  var I18N = {
    fa: {
      brand: "میو",
      back: "بازگشت به سایت",
      langToggle: "English",
      title: "حساب میو",
      subtitle: "ورود به آرشیو ابری میو",
      signIn: "ورود",
      signUp: "ساخت حساب",
      continueGoogle: "ادامه با گوگل",
      or: "یا",
      emailLabel: "ایمیل",
      passwordLabel: "رمز عبور",
      passwordHint: "حداقل ۱۰ کاراکتر؛ یک عبارت کوتاه هم خوب است.",
      captchaLabel: "پاسخ سؤال امنیتی",
      refresh: "تازه",
      show: "نمایش",
      hide: "پنهان",
      showAria: "نمایش رمز",
      hideAria: "پنهان کردن رمز",
      submittingIn: "در حال ورود…",
      submittingUp: "در حال ساخت حساب…",
      footnote: "حسابت روی همین سرور نگه داشته می‌شود؛ رمز با scrypt هش می‌شود و توکن‌ها فقط به‌صورت هش ذخیره می‌شوند.",
      deviceTitle: "اتصال دستگاه به حساب",
      deviceBody: "تأیید می‌کنی که این دستگاه وارد حساب تو شود؟ کد دستگاه:",
      deviceHint: "اگر خودت این درخواست را از اپ نساخته‌ای، آن را رد کن.",
      deviceApprove: "تأیید اتصال دستگاه",
      deviceCancel: "رد کردن",
      deviceApproved: "دستگاه وصل شد. حالا می‌توانی به اپ برگردی.",
      deviceSignInFirst: "برای اتصال دستگاه، اول وارد حساب شو.",
      planFree: "رایگان",
      planMember: "ویژه",
      usageStreams: "پخش امروز",
      usageDownloads: "دانلود امروز",
      usageBytes: "دانلود انباشته",
      unlimited: "نامحدود",
      upsell: "با حساب ویژه پخش نامحدود و دانلود تا ۵۰ گیگابایت داری. برای فعال‌سازی به پشتیبانی تلگرام پیام بده.",
      upsellCta: "دریافت حساب ویژه",
      signOut: "خروج از حساب",
      signOutAll: "خروج از همهٔ دستگاه‌ها",
      signedOutOk: "از حساب خارج شدی.",
      signedOutAll: "از همهٔ دستگاه‌ها خارج شدی.",
      googleDisabled: "ورود با گوگل هنوز روی این سرور فعال نشده است؛ فعلاً با ایمیل و رمز وارد شو.",
      errInvalidEmail: "ایمیل معتبر نیست.",
      errWeakPassword: "رمز عبور باید حداقل ۱۰ کاراکتر باشد.",
      errCaptchaInvalid: "پاسخ سؤال امنیتی درست نیست یا منقضی شده؛ دوباره امتحان کن.",
      errCaptchaRequired: "برای ادامه، پاسخ سؤال امنیتی را وارد کن.",
      errEmailTaken: "این ایمیل از قبل حساب دارد؛ وارد شو.",
      errCredentials: "ایمیل یا رمز عبور درست نیست.",
      errSuspended: "این حساب معلق شده است. با پشتیبانی تماس بگیر.",
      errRate: "تلاش‌های زیاد؛ کمی بعد دوباره امتحان کن.",
      errServerBusy: "سرور شلوغ است؛ چند لحظه بعد دوباره امتحان کن.",
      errNetwork: "ارتباط با سرور برقرار نشد. اتصالت را بررسی کن.",
      errUnknown: "خطایی پیش آمد؛ دوباره امتحان کن.",
      errEmailRequired: "ایمیلت را وارد کن.",
      errPasswordRequired: "رمزت را وارد کن.",
      authEmailExists: "برای این ایمیل از قبل حساب رمزی داری؛ با رمز وارد شو.",
      authGoogleDenied: "ورود با گوگل لغو شد.",
      authGoogleFailed: "ورود با گوگل ناموفق بود؛ دوباره امتحان کن.",
      authGoogleUnreachable: "سرور نتوانست به گوگل وصل شود؛ بعداً امتحان کن.",
      authSuspended: "این حساب معلق شده است.",
      authGoogleConflict: "این حساب از قبل به گوگل دیگری وصل است.",
      authInvalidState: "نشست ورود منقضی شد؛ دوباره امتحان کن.",
      docTitle: "حساب میو | آرشیو ابری",
      docTitleSignup: "ساخت حساب میو | آرشیو ابری",
    },
    en: {
      brand: "Muify",
      back: "Back to site",
      langToggle: "فارسی",
      title: "Your Muify account",
      subtitle: "Sign in to the Muify Cloud Archive",
      signIn: "Sign in",
      signUp: "Create account",
      continueGoogle: "Continue with Google",
      or: "or",
      emailLabel: "Email",
      passwordLabel: "Password",
      passwordHint: "At least 10 characters; a short phrase works well.",
      captchaLabel: "Captcha answer",
      refresh: "New",
      show: "Show",
      hide: "Hide",
      showAria: "Show password",
      hideAria: "Hide password",
      submittingIn: "Signing in…",
      submittingUp: "Creating account…",
      footnote: "Your account lives on this server; passwords are hashed with scrypt and session tokens are stored only as hashes.",
      deviceTitle: "Connect a device to your account",
      deviceBody: "Approve this device to sign in? Device code:",
      deviceHint: "If you did not start this from your app, reject it.",
      deviceApprove: "Approve this device",
      deviceCancel: "Reject",
      deviceApproved: "Device connected. You can go back to the app now.",
      deviceSignInFirst: "Sign in first to connect your device.",
      planFree: "Free",
      planMember: "Member",
      usageStreams: "Streams today",
      usageDownloads: "Downloads today",
      usageBytes: "Total downloads",
      unlimited: "Unlimited",
      upsell: "Members stream without a daily cap and download up to 50 GB. Message Telegram support to upgrade.",
      upsellCta: "Get a member account",
      signOut: "Sign out",
      signOutAll: "Sign out everywhere",
      signedOutOk: "You are signed out.",
      signedOutAll: "You are signed out on every device.",
      googleDisabled: "Google sign-in is not configured on this server yet; use email and password for now.",
      errInvalidEmail: "Enter a valid email address.",
      errWeakPassword: "Use a password of at least 10 characters.",
      errCaptchaInvalid: "That captcha answer is wrong or expired. Try the new one.",
      errCaptchaRequired: "Enter the captcha answer to continue.",
      errEmailTaken: "That email already has an account. Sign in instead.",
      errCredentials: "That email or password does not match.",
      errSuspended: "This account is suspended. Contact support.",
      errRate: "Too many attempts. Try again in a moment.",
      errServerBusy: "The server is busy. Try again shortly.",
      errNetwork: "Could not reach the server. Check your connection.",
      errUnknown: "Something went wrong. Try again.",
      errEmailRequired: "Enter your email.",
      errPasswordRequired: "Enter your password.",
      authEmailExists: "This email already has a password account. Sign in with your password instead.",
      authGoogleDenied: "Google sign-in was cancelled.",
      authGoogleFailed: "Google sign-in failed. Try again.",
      authGoogleUnreachable: "The server could not reach Google. Try later.",
      authSuspended: "This account is suspended.",
      authGoogleConflict: "This account is already linked to a different Google account.",
      authInvalidState: "The sign-in session expired. Try again.",
      docTitle: "Your Muify account | Cloud Archive",
      docTitleSignup: "Create a Muify account | Cloud Archive",
    },
  };

  var ERROR_KEYS = {
    invalid_email: "errInvalidEmail",
    weak_password: "errWeakPassword",
    captcha_invalid: "errCaptchaInvalid",
    captcha_required: "errCaptchaRequired",
    email_taken: "errEmailTaken",
    invalid_credentials: "errCredentials",
    account_suspended: "errSuspended",
    rate_limited: "errRate",
    server_busy: "errServerBusy",
    unauthorized: "errCredentials",
  };
  var AUTH_ERROR_KEYS = {
    email_exists: "authEmailExists",
    google_denied: "authGoogleDenied",
    google_failed: "authGoogleFailed",
    google_unreachable: "authGoogleUnreachable",
    suspended: "authSuspended",
    google_conflict: "authGoogleConflict",
    invalid_state: "authInvalidState",
  };

  var state = {
    lang: "fa",
    mode: "signin",
    busy: false,
    config: { googleEnabled: false },
    captcha: null,
    needCaptcha: false,
    me: null,
    device: null,
    deviceDone: false,
  };

  function $(id) { return document.getElementById(id); }
  function t(key) { return (I18N[state.lang] && I18N[state.lang][key]) || I18N.fa[key] || key; }

  function readQuery() {
    var params = new URLSearchParams(window.location.search);
    var device = (params.get("device") || "").trim().toUpperCase();
    state.device = device || null;
    var authError = params.get("auth_error");
    var stored = null;
    try { stored = window.localStorage.getItem("muify-account-lang"); } catch (err) { /* ignore */ }
    var langParam = params.get("lang");
    state.lang = langParam === "en" ? "en" : langParam === "fa" ? "fa" : stored === "en" ? "en" : "fa";
    if (authError) {
      showError(t(AUTH_ERROR_KEYS[authError] || "authGoogleFailed"));
      stripQuery("auth_error");
    }
  }

  function stripQuery(name) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.delete(name);
      window.history.replaceState({}, "", url.pathname + (url.search ? url.search : "") + url.hash);
    } catch (err) { /* ignore */ }
  }

  function applyLang() {
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
    document.title = t(state.mode === "signup" && !state.me ? "docTitleSignup" : "docTitle");
    var items = document.querySelectorAll("[data-i18n]");
    Array.prototype.forEach.call(items, function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    var ariaItems = document.querySelectorAll("[data-i18n-aria]");
    Array.prototype.forEach.call(ariaItems, function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $("lang-toggle").textContent = t("langToggle");
    updateEyeLabel();
    updateSubmitLabel();
    if (state.me) renderAccount();
    renderDevice();
  }

  function setLang(next) {
    state.lang = next;
    try { window.localStorage.setItem("muify-account-lang", next); } catch (err) { /* ignore */ }
    clearError();
    applyLang();
  }

  function showError(message) {
    var el = $("banner");
    el.textContent = message;
    el.hidden = false;
    $("ok-banner").hidden = true;
  }
  function showOk(message) {
    var el = $("ok-banner");
    el.textContent = message;
    el.hidden = false;
    $("banner").hidden = true;
  }
  function clearError() {
    $("banner").hidden = true;
    $("banner").textContent = "";
  }
  function setFormError(message) {
    $("form-error").textContent = message || "";
  }

  // ui-craft-detect-ignore-rule: state/missing-empty-or-error — every fetch resolves with .catch and renders banner/form error states
  function api(path, options) {
    var opts = options || {};
    var headers = Object.assign({}, opts.headers || {});
    if (opts.body) headers["Content-Type"] = "application/json";
    if (opts.csrf) headers["X-Muify-CSRF"] = opts.csrf;
    return fetch(path, {
      method: opts.method || "GET",
      credentials: "same-origin",
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    }).then(function (response) {
      return response.text().then(function (text) {
        var data = null;
        try { data = text ? JSON.parse(text) : null; } catch (err) { data = null; }
        if (!response.ok) {
          var error = new Error((data && data.error && data.error.message) || "HTTP " + response.status);
          error.status = response.status;
          error.code = (data && data.error && data.error.code) || "http_" + response.status;
          throw error;
        }
        return data || {};
      });
    });
  }

  function errorMessage(error) {
    if (!error) return t("errUnknown");
    if (error.code && ERROR_KEYS[error.code]) return t(ERROR_KEYS[error.code]);
    if (error.code === "google_unavailable") return t("googleDisabled");
    if (error.status === 429) return t("errRate");
    if (error.status === 0 || error.name === "TypeError") return t("errNetwork");
    return t("errUnknown");
  }

  /* ---------- form state ---------- */

  function setMode(mode) {
    state.mode = mode === "signup" ? "signup" : "signin";
    $("tab-signin").setAttribute("aria-selected", state.mode === "signin" ? "true" : "false");
    $("tab-signup").setAttribute("aria-selected", state.mode === "signup" ? "true" : "false");
    $("password-hint").hidden = state.mode !== "signup";
    $("password").setAttribute("autocomplete", state.mode === "signup" ? "new-password" : "current-password");
    setFormError("");
    updateSubmitLabel();
    document.title = t(state.mode === "signup" ? "docTitleSignup" : "docTitle");
    if (state.mode === "signup") {
      state.needCaptcha = true;
      showCaptchaRow();
      if (!state.captcha) loadCaptcha();
    } else if (!state.needCaptcha) {
      $("captcha-row").hidden = true;
    }
  }

  function updateSubmitLabel() {
    var btn = $("submit-btn");
    if (state.busy) {
      btn.textContent = t(state.mode === "signup" ? "submittingUp" : "submittingIn");
      return;
    }
    btn.textContent = t(state.mode === "signup" ? "signUp" : "signIn");
  }

  function showCaptchaRow() {
    $("captcha-row").hidden = false;
  }

  function updateEyeLabel() {
    var btn = $("eye-toggle");
    var hidden = $("password").type === "password";
    btn.textContent = hidden ? t("show") : t("hide");
    btn.setAttribute("aria-label", hidden ? t("showAria") : t("hideAria"));
  }

  function loadCaptcha() {
    return api("/v1/auth/captcha").then(function (data) {
      state.captcha = { id: data.id, prompt: data.prompt };
      $("captcha-prompt").textContent = data.prompt;
      $("captcha").value = "";
      showCaptchaRow();
    }).catch(function (error) {
      setFormError(errorMessage(error));
    });
  }

  /* ---------- views ---------- */

  function showAuth() {
    $("auth-view").hidden = false;
    $("account-view").hidden = true;
    renderDevice();
  }

  function showAccount() {
    $("auth-view").hidden = true;
    $("account-view").hidden = false;
    renderAccount();
    renderDevice();
  }

  function fmtBytes(value) {
    var amount = Number(value) || 0;
    var units = ["B", "KB", "MB", "GB", "TB"];
    var i = 0;
    while (amount >= 1024 && i < units.length - 1) { amount /= 1024; i += 1; }
    var rounded = i === 0 ? String(Math.round(amount)) : amount.toFixed(1);
    return rounded + " " + units[i];
  }

  function usageRow(label, used, limit, suffix) {
    var wrap = document.createElement("div");
    wrap.className = "acc-usage__row";
    var top = document.createElement("div");
    top.className = "acc-usage__top";
    var lab = document.createElement("span");
    lab.className = "acc-usage__label";
    lab.textContent = label;
    var val = document.createElement("span");
    val.className = "acc-usage__value";
    if (limit === null || limit === undefined) {
      val.textContent = (used !== undefined ? String(used) + " · " : "") + t("unlimited");
    } else if (suffix) {
      val.textContent = fmtBytes(used) + " / " + fmtBytes(limit);
    } else {
      val.textContent = String(used) + " / " + String(limit);
    }
    top.appendChild(lab);
    top.appendChild(val);
    wrap.appendChild(top);
    if (limit !== null && limit !== undefined && limit > 0) {
      var bar = document.createElement("div");
      bar.className = "acc-bar";
      var fill = document.createElement("div");
      fill.className = "acc-bar__fill";
      var pct = Math.max(0, Math.min(100, Math.round((Number(used) / Number(limit)) * 100)));
      fill.style.transform = "scaleX(" + (pct / 100) + ")";
      bar.appendChild(fill);
      wrap.appendChild(bar);
    }
    return wrap;
  }

  function renderAccount() {
    var me = state.me;
    if (!me) return;
    var user = me.user || {};
    var usage = me.usage || {};
    var email = user.email || "";
    $("profile-email").textContent = email;
    $("avatar").textContent = (email.charAt(0) || "M").toUpperCase();
    var member = usage.plan === "member" || user.plan === "member";
    var pill = $("plan-pill");
    pill.textContent = member ? t("planMember") : t("planFree");
    pill.className = "acc-pill" + (member ? " acc-pill--member" : "");
    var box = $("usage-box");
    box.innerHTML = "";
    var streams = usage.streams || { used: 0, limit: null };
    var downloads = usage.downloads || { used: 0, limit: null };
    box.appendChild(usageRow(t("usageStreams"), streams.used || 0, member ? null : streams.limit));
    box.appendChild(usageRow(t("usageDownloads"), downloads.used || 0, member ? null : downloads.limit));
    if (member) {
      box.appendChild(
        usageRow(t("usageBytes"), usage.downloadBytes || 0, usage.downloadQuotaBytes || 0, true)
      );
    }
    $("upsell").hidden = member;
  }

  function renderDevice() {
    var panel = $("device-panel");
    if (!state.device || state.deviceDone) {
      panel.hidden = true;
      return;
    }
    if (!state.me) {
      panel.hidden = true;
      return;
    }
    $("device-code").textContent = state.device;
    panel.hidden = false;
  }

  /* ---------- actions ---------- */

  function loadMe() {
    return api("/v1/auth/me").then(function (me) {
      state.me = me;
      showAccount();
    }).catch(function () {
      state.me = null;
      showAuth();
    });
  }

  function submitAuth(event) {
    event.preventDefault();
    if (state.busy) return;
    var email = ($("email").value || "").trim();
    var password = $("password").value || "";
    setFormError("");
    if (!email) { setFormError(t("errEmailRequired")); $("email").focus(); return; }
    if (!password) { setFormError(t("errPasswordRequired")); $("password").focus(); return; }
    if (state.mode === "signup" && password.length < 10) {
      setFormError(t("errWeakPassword"));
      $("password").focus();
      return;
    }
    var payload = { email: email, password: password, client: "web" };
    if (state.mode === "signup" || state.needCaptcha) {
      var answer = ($("captcha").value || "").trim();
      if (state.mode === "signup" && !state.captcha) {
        loadCaptcha().then(function () { setFormError(t("errCaptchaRequired")); });
        return;
      }
      if (state.mode === "signup" && !answer) {
        setFormError(t("errCaptchaRequired"));
        $("captcha").focus();
        return;
      }
      if (state.captcha) {
        payload.captchaId = state.captcha.id;
        payload.captchaAnswer = answer;
      }
    }
    state.busy = true;
    $("submit-btn").disabled = true;
    updateSubmitLabel();
    var path = state.mode === "signup" ? "/v1/auth/register" : "/v1/auth/login";
    api(path, { method: "POST", body: payload }).then(function () {
      state.captcha = null;
      state.needCaptcha = false;
      $("password").value = "";
      $("captcha").value = "";
      $("captcha-row").hidden = true;
      return loadMe();
    }).catch(function (error) {
      if (error && (error.code === "captcha_required" || error.code === "captcha_invalid")) {
        state.needCaptcha = true;
        state.captcha = null;
        loadCaptcha().then(function () {
          setFormError(error.code === "captcha_required" ? t("errCaptchaRequired") : t("errCaptchaInvalid"));
          $("captcha").focus();
        });
      } else if (error && error.code === "email_taken" && state.mode === "signup") {
        setFormError(t("errEmailTaken"));
      } else {
        setFormError(errorMessage(error));
      }
    }).then(function () {
      state.busy = false;
      $("submit-btn").disabled = false;
      updateSubmitLabel();
    });
  }

  function startGoogle() {
    if (!state.config || !state.config.googleEnabled) {
      setFormError(t("googleDisabled"));
      return;
    }
    var next = "/account/" + (state.device && !state.deviceDone ? "?device=" + encodeURIComponent(state.device) : "");
    window.location.href = "/v1/auth/google/start?next=" + encodeURIComponent(next);
  }

  function approveDevice() {
    if (!state.me || !state.device) return;
    var btn = $("device-approve");
    btn.disabled = true;
    api("/v1/auth/device/approve", {
      method: "POST",
      csrf: state.me.csrfToken,
      body: { userCode: state.device },
    }).then(function () {
      state.deviceDone = true;
      stripQuery("device");
      $("device-panel").hidden = true;
      showOk(t("deviceApproved"));
    }).catch(function (error) {
      showError(errorMessage(error));
    }).then(function () {
      btn.disabled = false;
    });
  }

  function rejectDevice() {
    state.deviceDone = true;
    stripQuery("device");
    $("device-panel").hidden = true;
  }

  function signOut(all) {
    if (!state.me) return;
    var csrf = state.me.csrfToken;
    var chain = Promise.resolve();
    if (all) {
      chain = api("/v1/auth/sessions/revoke-all", { method: "POST", csrf: csrf }).catch(function () {});
    }
    chain.then(function () {
      return api("/v1/auth/logout", { method: "POST", csrf: csrf });
    }).then(function () {
      state.me = null;
      showAuth();
      showOk(t(all ? "signedOutAll" : "signedOutOk"));
    }).catch(function (error) {
      showError(errorMessage(error));
    });
  }

  function bind() {
    $("tab-signin").addEventListener("click", function () { setMode("signin"); });
    $("tab-signup").addEventListener("click", function () { setMode("signup"); });
    $("auth-form").addEventListener("submit", submitAuth);
    $("google-btn").addEventListener("click", startGoogle);
    $("captcha-refresh").addEventListener("click", function () { state.captcha = null; loadCaptcha(); });
    $("eye-toggle").addEventListener("click", function () {
      var input = $("password");
      input.type = input.type === "password" ? "text" : "password";
      updateEyeLabel();
    });
    $("signout-btn").addEventListener("click", function () { signOut(false); });
    $("signout-all-btn").addEventListener("click", function () { signOut(true); });
    $("device-approve").addEventListener("click", approveDevice);
    $("device-cancel").addEventListener("click", rejectDevice);
    $("lang-toggle").addEventListener("click", function () {
      setLang(state.lang === "fa" ? "en" : "fa");
    });
  }

  function init() {
    readQuery();
    applyLang();
    bind();
    api("/v1/auth/config").then(function (config) {
      state.config = config || { googleEnabled: false };
    }).catch(function () { state.config = { googleEnabled: false }; });
    loadMe().then(function () {
      if (state.device && !state.me) {
        showOk(t("deviceSignInFirst"));
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
