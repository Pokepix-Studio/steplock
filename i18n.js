(function () {
  var TRANSLATIONS = {
    en: {
      flag: "🇺🇸",
      code: "EN",
      nav_features: "Features",
      nav_support: "Support & FAQ",
      nav_privacy: "Privacy Policy",
      nav_terms: "Terms (EULA)",
      hero_pill: "⚡ Physical Dopamine Shield • iOS & Android",
      hero_title: "Stop Doomscrolling With Physical Friction.",
      hero_sub: "Passive timers fail because tapping \"Ignore for 15 Minutes\" takes zero effort. StepLock shields distracting apps until you walk, squat, push-up, scan your bathroom barcode, or master flashcards.",
      cta_primary: "Explore 6 Kinetic Gates",
      cta_secondary: "Setup & Support Center",
      sec_title: "6 Real-World Unlock Gates",
      sec_sub: "Earn minutes into your Time Bank—or enable Hardcore Spot Gate to require a fresh physical challenge every time you tap a blocked app."
    },
    vi: {
      flag: "🇻🇳",
      code: "VI",
      nav_features: "Tính năng",
      nav_support: "Hỗ trợ & FAQ",
      nav_privacy: "Chính sách bảo mật",
      nav_terms: "Điều khoản (EULA)",
      hero_pill: "⚡ Khiên Dopamine Vật Lý • iOS & Android",
      hero_title: "Chặn Lướt Vô Thức Bằng Ma Sát Vật Lý.",
      hero_sub: "Hẹn giờ thụ động thất bại vì nút \"Bỏ qua 15 phút\" quá dễ bấm. StepLock khóa ứng dụng gây xao nhãng cho đến khi bạn đi bộ, squat, chống đẩy, quét mã vạch nhà tắm hoặc học thẻ từ.",
      cta_primary: "Khám phá 6 Cổng Ma sát",
      cta_secondary: "Trung tâm Hỗ trợ",
      sec_title: "6 Cổng Mở Khóa Thực Tế",
      sec_sub: "Tích lũy phút vào Quỹ Giờ—hoặc bật Hardcore Spot Gate để yêu cầu vượt thử thách mới mỗi lần mở app bị khóa."
    },
    ja: {
      flag: "🇯🇵",
      code: "JA",
      nav_features: "機能",
      nav_support: "サポート・FAQ",
      nav_privacy: "プライバシー",
      nav_terms: "利用規約",
      hero_pill: "⚡ 物理的ドーパミンシールド • iOS & Android",
      hero_title: "物理的な負荷でダラダラ見を断ち切る。",
      hero_sub: "歩数・AIスクワット・腕立て・洗面所のバーコードスキャン・暗記カードをクリアするまでSNSをロックします。",
      cta_primary: "6つの解除ゲートを見る",
      cta_secondary: "サポートセンター",
      sec_title: "6つのリアル解除ゲート",
      sec_sub: "タイムバンクに時間を貯めるか、ハードコアモードで毎回チャレンジを必須にできます。"
    },
    de: {
      flag: "🇩🇪",
      code: "DE",
      nav_features: "Funktionen",
      nav_support: "Hilfe & FAQ",
      nav_privacy: "Datenschutz",
      nav_terms: "Nutzungsbedingungen",
      hero_pill: "⚡ Physischer Dopamin-Schutz • iOS & Android",
      hero_title: "Stoppe Doomscrolling durch Bewegung.",
      hero_sub: "StepLock sperrt ablenkende Apps, bis du gehst, Squats oder Liegestütze machst, deinen Bad-Barcode scannst oder Lernkarten löst.",
      cta_primary: "6 Fokus-Gates entdecken",
      cta_secondary: "Hilfe & Support",
      sec_title: "6 Physische & Mentale Gates",
      sec_sub: "Sammle Minuten in deiner Zeitbank oder aktiviere den Hardcore-Modus."
    },
    es: {
      flag: "🇪🇸",
      code: "ES",
      nav_features: "Funciones",
      nav_support: "Soporte y FAQ",
      nav_privacy: "Privacidad",
      nav_terms: "Términos (EULA)",
      hero_pill: "⚡ Escudo Físico de Dopamina • iOS y Android",
      hero_title: "Frena el Doomscrolling con Fricción Física.",
      hero_sub: "StepLock bloquea las apps que te distraen hasta que camines, hagas sentadillas, flexiones, escanees el código de tu baño o estudies tarjetas.",
      cta_primary: "Ver las 6 Puertas",
      cta_secondary: "Centro de Soporte",
      sec_title: "6 Puertas Físicas y Mentales",
      sec_sub: "Acumula minutos en tu Banco de Tiempo o activa el Modo Hardcore."
    }
  };

  // Strictly default to English ("en") — NEVER auto-switch based on browser/OS locale!
  function getSavedLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var q = params.get("lang");
      if (q && TRANSLATIONS[q]) return q;
      var saved = localStorage.getItem("steplock_web_lang");
      if (saved && TRANSLATIONS[saved]) return saved;
    } catch (_) {}
    return "en";
  }

  function applyLang(lang) {
    var dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.setAttribute("lang", lang);
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) nodes[i].textContent = dict[key];
    }
    var sel = document.getElementById("lang-select");
    if (sel && sel.value !== lang) sel.value = lang;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var lang = getSavedLang();
    var sel = document.getElementById("lang-select");
    if (sel) {
      sel.value = lang;
      sel.addEventListener("change", function (e) {
        var next = e.target.value || "en";
        try { localStorage.setItem("steplock_web_lang", next); } catch (_) {}
        applyLang(next);
      });
    }
    applyLang(lang);
  });
})();
