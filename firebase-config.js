window.MOVIESHUB_FIREBASE_CONFIG = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

window.MHUtils = {
  escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },
  isSafeHttpUrl(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return false;
    try {
      return new URL(rawUrl.trim()).protocol === "https:";
    } catch {
      return false;
    }
  },
  isDirectVideoUrl(url) {
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  },
  isHlsUrl(url) {
    return /\.m3u8(\?.*)?$/i.test(url);
  },
  getYouTubeId(url) {
    try {
      const u = new URL(url);
      if (u.hostname === "youtu.be") return u.pathname.split("/").filter(Boolean)[0] || "";
      if (u.hostname.includes("youtube.com")) {
        if (u.pathname.startsWith("/shorts/") || u.pathname.startsWith("/embed/")) {
          return u.pathname.split("/")[2] || "";
        }
        return u.searchParams.get("v") || "";
      }
      return "";
    } catch {
      return "";
    }
  },
  getVimeoId(url) {
    try {
      const u = new URL(url);
      if (u.hostname.includes("vimeo.com")) {
        return u.pathname.split("/").filter(Boolean).pop() || "";
      }
      return "";
    } catch {
      return "";
    }
  },
  isConfigured() {
    const cfg = window.MOVIESHUB_FIREBASE_CONFIG || {};
    return Boolean(
      cfg.apiKey && !cfg.apiKey.includes("YOUR_") &&
      cfg.databaseURL && !cfg.databaseURL.includes("YOUR_")
    );
  }
};
