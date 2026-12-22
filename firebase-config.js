window.MOVIESHUB_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCSqGJtkw1A-A5cE8HV2jxzu2A_vGoRq3E",
  authDomain: "movieshub-e26fb.firebaseapp.com",
  databaseURL: "https://movieshub-e26fb-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "movieshub-e26fb",
  storageBucket: "movieshub-e26fb.firebasestorage.app",
  messagingSenderId: "461467699994",
  appId: "1:461467699994:web:f32a687dc8df67872b3aa3",
  measurementId: "G-SPJ76KQNBJ"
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
  isSafeHttpUrl(value) {
    try {
      const parsed = new URL(String(value || ""));
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  },
  isDirectVideoUrl(value) {
    return /\.(mp4|webm|ogg)(\?.*)?$/i.test(String(value || ""));
  },
  isHlsUrl(value) {
    return /\.m3u8(\?.*)?$/i.test(String(value || ""));
  },
  getYouTubeId(value) {
    const match = String(value || "").match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    return match ? match[1] : "";
  },
  getVimeoId(value) {
    const match = String(value || "").match(/vimeo\.com\/(?:video\/)?(\d+)/);
    return match ? match[1] : "";
  },
  isConfigured() {
    const cfg = window.MOVIESHUB_FIREBASE_CONFIG;
    return Boolean(cfg && cfg.apiKey && cfg.projectId && !String(cfg.apiKey).startsWith("YOUR_"));
  }
};
