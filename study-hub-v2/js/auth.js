/**
 * auth.js — Password Protection
 * Session-based: user stays logged in until browser tab closes.
 */
const AUTH_KEY = "studyhub_auth_v2";

function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === "true";
}

function attemptLogin(pwd) {
  if (pwd === SITE_CONFIG.password) {
    sessionStorage.setItem(AUTH_KEY, "true");
    return true;
  }
  return false;
}

function logout() {
  sessionStorage.removeItem(AUTH_KEY);
  // Redirect to login from wherever we are
  const depth = window.location.pathname.split("/").filter(Boolean).length;
  const prefix = depth > 1 ? "../".repeat(depth - 1) : "";
  window.location.href = prefix + "login.html";
}

function requireAuth() {
  if (!isAuthenticated()) {
    sessionStorage.setItem("redirect_after_login", window.location.href);
    const depth = window.location.pathname.split("/").filter(Boolean).length;
    const prefix = depth > 1 ? "../".repeat(depth - 1) : "";
    window.location.href = prefix + "login.html";
  }
}

function setupLogoutButtons() {
  document.querySelectorAll("[data-logout]").forEach(btn => {
    btn.addEventListener("click", e => { e.preventDefault(); logout(); });
  });
}

function setupAuthUI() {
  if (isAuthenticated()) {
    document.querySelectorAll(".auth-badge").forEach(el => el.style.display = "flex");
  }
}
