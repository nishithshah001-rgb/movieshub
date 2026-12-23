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
      const parsed = new URL(String(value || "").trim());
      return parsed.protocol === "https:" || parsed.protocol === "http:";
    } catch {
      return false;
    }
  },
  isDirectVideoUrl(value) {
    return (
      this.isSafeHttpUrl(value) &&
      /\.(mp4|webm|ogg)(\?.*)?$/i.test(String(value || "").trim())
    );
  },
  isHlsUrl(value) {
    return (
      this.isSafeHttpUrl(value) &&
      /\.m3u8(\?.*)?$/i.test(String(value || "").trim())
    );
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
  getEmbedUrl(value) {
    if (!this.isSafeHttpUrl(value)) return "";
    const yt = this.getYouTubeId(value);
    if (yt) return `https://www.youtube-nocookie.com/embed/${yt}`;
    const vm = this.getVimeoId(value);
    if (vm) return `https://player.vimeo.com/video/${vm}`;
    return "";
  },
  get72hWindow(item, isSubscribed = false) {
    const ms72 = 72 * 60 * 60 * 1000;
    const raw = item?.releaseDate || item?.releaseTimestamp || (item?.isLatest72h ? item?.createdAt : 0);
    const ts = typeof raw === "number" ? raw : Date.parse(raw || "");
    if (!ts || Number.isNaN(ts)) return { active: false, locked: false, hoursLeft: 0 };
    const rem = (ts + ms72) - Date.now();
    if (rem <= 0) return { active: false, locked: false, hoursLeft: 0 };
    return { active: true, locked: !isSubscribed, hoursLeft: Math.ceil(rem / 3600000) };
  },
  isConfigured() {
    const cfg = window.MOVIESHUB_FIREBASE_CONFIG;
    return Boolean(cfg && cfg.apiKey && cfg.projectId && !String(cfg.apiKey).startsWith("YOUR_"));
  }
};
