(function () {
  const KEY = "nien_lang";
  const DICT = {
    en: {
      navApps: "Apps",
      navSupport: "Support",
      navInstall: "Install",
      navLicense: "License",
      heroTitle: "Simple, Free Tools by NIEN",
      heroSub:
        "Free tools for your browser, Windows and Android. No ads or accounts required.",
      learnIntro: "Learn system design in Vietnamese with illustrated lessons and hands-on examples. Then test your understanding in 20 simulated scenarios.",
      learnPractice: "Practice",
      learnInstall: "No installation",
      learnFree: "Free",
      learnStart: "Start learning",
      learnOpen: "Open simulator",
      learnNotices: "Third-party licenses",
      appsHeading: "Apps",
      cardTagline:
        "Control AI CLIs (Antigravity, Claude Code, Codex) on your Windows PC from Android over an encrypted P2P WireGuard tunnel.",
      cardBtn: "View App & Download",
      donateHeading: "Support / Donate",
      donateHomeDesc:
        'All apps here are free to use. If a tool saves you time, optional support helps keep development going. Need help? Contact <a href="mailto:nienbt09@gmail.com">nienbt09@gmail.com</a>.',
      donateAppDesc:
        'nieRemote is free to use. If it saves you time, optional support helps keep development going. Need help? Contact <a href="mailto:nienbt09@gmail.com">nienbt09@gmail.com</a>.',
      paypalBtn: "Donate via PayPal",
      vietqrBtn: "VietQR (VN)",
      qrTitle: "VietQR / Bank & ZaloPay",
      qrDesc: "Scan with ZaloPay, MoMo, or any Vietnamese banking app.",
      footerRight: "Free software • Provided as-is under each app's stated license",
      backLink: "← Back to NIEN",
      nrMeta: "Version 2.3.2 • Windows 10/11 (64-bit) & Android 10+ • Free & Open Source (MIT)",
      nrLead:
        "Control AI command-line assistants running on your Windows PC (<strong>Antigravity</strong>, <strong>Claude Code</strong>, <strong>OpenAI Codex</strong>, or custom CLIs) from your Android phone over an encrypted peer-to-peer WireGuard tunnel. No account or port forwarding required.",
      dlWin: "Download Windows (nieRemote-PC.zip)",
      dlAnd: "Download Android (nieRemote.apk)",
      featTitle: "Features",
      feat1: "<strong>One-time QR pairing:</strong> Scan the QR code shown on your PC; no login or cloud account needed.",
      feat2: "<strong>Up to 4 AI CLIs:</strong> Switch between Antigravity, Claude, Codex, or a second Codex account (<code>CODEX_HOME</code>).",
      feat3: "<strong>Full terminal control:</strong> Send prompts, attach up to 5 images, run slash commands (<code>/</code>), check usage quota, and approve or deny prompts remotely.",
      feat4: "<strong>Work mode &amp; Auto-approve:</strong> Let the AI run and auto-approve safe prompts while still asking confirmation for dangerous commands.",
      instTitle: "How to Install & Use",
      inst1: "<strong>Prerequisite:</strong> Install and sign in to at least one AI CLI (<code>agy</code>, <code>claude</code>, or <code>codex</code>) on your Windows PC.",
      inst2: "<strong>PC setup:</strong> Download <code>nieRemote-PC.zip</code>, extract the folder, and run <code>nieRemote-PC.exe</code>. A QR code appears automatically.",
      inst3: "<strong>Android setup:</strong> Install <code>nieRemote.apk</code> on Android 10+ (allow installing from this source if prompted).",
      inst4: "<strong>Pair &amp; start:</strong> Open <strong>nieRemote</strong> on Android, scan the QR code, pick a working folder, and tap <strong>Start</strong>.",
      noteSmart:
        '<strong>Windows SmartScreen:</strong> On first launch, if Windows shows <em>"Windows protected your PC"</em>, click <strong>More info</strong> → <strong>Run anyway</strong>.',
      noteBat:
        "<strong>Android battery:</strong> On Xiaomi, Oppo, Realme, or Vivo, allow notifications and set battery usage to <em>Unrestricted</em> for stable background connection.",
      licTitle: "License & Third-Party Notices",
      licLead:
        "<strong>nieRemote</strong> is licensed under the <strong>MIT License</strong> (Copyright © 2026 nien). You are free to use, copy, modify, and distribute it in accordance with the MIT License terms.",
      lic1: "<strong>tailcat:</strong> WireGuard-based P2P/DERP tunneling binary bundled for transport.",
      lic2: "<strong>pywinpty / WinPTY:</strong> Windows pseudo-console library (MIT License).",
      lic3: "<strong>JetBrains Mono:</strong> Terminal display font (SIL Open Font License 1.1).",
      lic4: "<strong>OkHttp:</strong> Android HTTP/WebSocket client (Apache License 2.0).",
      lic5: "<strong>Google ML Kit Code Scanner:</strong> QR scanning via Google Play Services (subject to Google APIs Terms of Service).",
      lic6: "<strong>Trademark notice:</strong> Antigravity, Claude Code, and OpenAI Codex are trademarks of their respective owners. nieRemote is an independent tool and is not affiliated with or endorsed by Google, Anthropic, or OpenAI."
    },
    vi: {
      navApps: "Ứng dụng",
      navSupport: "Ủng hộ",
      navInstall: "Cài đặt",
      navLicense: "Bản quyền",
      heroTitle: "Công cụ miễn phí từ NIEN",
      heroSub:
        "Công cụ miễn phí cho trình duyệt, Windows và Android. Không quảng cáo, không cần tài khoản.",
      learnIntro: "Học thiết kế hệ thống từ cơ bản qua sơ đồ từng bước và ví dụ tương tác. Sau đó thử sức với 20 tình huống mô phỏng có hướng dẫn.",
      learnPractice: "Thực hành",
      learnInstall: "Không cần cài đặt",
      learnFree: "Miễn phí",
      learnStart: "Bắt đầu học",
      learnOpen: "Mở mô phỏng",
      learnNotices: "Giấy phép thư viện",
      appsHeading: "Danh sách ứng dụng",
      cardTagline:
        "Điều khiển các AI CLI (Antigravity, Claude Code, Codex) trên Windows từ điện thoại Android qua đường hầm WireGuard P2P mã hoá.",
      cardBtn: "Xem chi tiết & Tải về",
      donateHeading: "Ủng hộ / Donate",
      donateHomeDesc:
        'Tất cả ứng dụng đều miễn phí. Nếu công cụ giúp ích cho bạn, ủng hộ tuỳ tâm sẽ giúp mình duy trì và làm thêm nhiều app mới. Cần hỗ trợ liên hệ <a href="mailto:nienbt09@gmail.com">nienbt09@gmail.com</a>.',
      donateAppDesc:
        'nieRemote hoàn toàn miễn phí. Nếu app giúp ích cho công việc của bạn, ủng hộ tuỳ tâm là động lực rất lớn. Cần hỗ trợ liên hệ <a href="mailto:nienbt09@gmail.com">nienbt09@gmail.com</a>.',
      paypalBtn: "Ủng hộ qua PayPal",
      vietqrBtn: "VietQR (VN)",
      qrTitle: "VietQR / Ngân hàng & ZaloPay",
      qrDesc: "Quét bằng ZaloPay, MoMo hoặc bất kỳ app ngân hàng Việt Nam nào.",
      footerRight: "Phần mềm miễn phí • Cung cấp nguyên trạng theo giấy phép từng app",
      backLink: "← Quay lại NIEN",
      nrMeta: "Phiên bản 2.3.2 • Windows 10/11 (64-bit) & Android 10+ • Miễn phí & Mã nguồn mở (MIT)",
      nrLead:
        "Điều khiển các trợ lý AI dòng lệnh trên máy tính Windows (<strong>Antigravity</strong>, <strong>Claude Code</strong>, <strong>OpenAI Codex</strong>, hoặc CLI tuỳ chỉnh) từ điện thoại Android qua đường hầm WireGuard P2P mã hoá. Không cần tài khoản hay mở port router.",
      dlWin: "Tải bản Windows (nieRemote-PC.zip)",
      dlAnd: "Tải bản Android (nieRemote.apk)",
      featTitle: "Tính năng",
      feat1: "<strong>Ghép cặp QR 1 lần:</strong> Quét mã QR hiện trên PC, không cần đăng nhập hay tài khoản cloud.",
      feat2: "<strong>Tối đa 4 AI CLI:</strong> Chuyển nhanh giữa Antigravity, Claude, Codex hoặc thêm tài khoản Codex thứ 2 (<code>CODEX_HOME</code>).",
      feat3: "<strong>Điều khiển đầy đủ:</strong> Gửi lệnh, đính kèm tối đa 5 ảnh, menu lệnh <code>/</code>, xem hạn mức và duyệt Approve/Deny từ xa.",
      feat4: "<strong>Chế độ Work &amp; Auto-approve:</strong> Tự chạy và duyệt các thao tác an toàn, vẫn hỏi xác nhận với lệnh nguy hiểm.",
      instTitle: "Cách cài đặt & Sử dụng",
      inst1: "<strong>Điều kiện:</strong> Cài đặt và đăng nhập sẵn ít nhất 1 AI CLI (<code>agy</code>, <code>claude</code> hoặc <code>codex</code>) trên PC Windows.",
      inst2: "<strong>Trên PC:</strong> Tải <code>nieRemote-PC.zip</code>, giải nén thư mục rồi chạy <code>nieRemote-PC.exe</code>. Mã QR sẽ tự động hiện.",
      inst3: "<strong>Trên Android:</strong> Cài <code>nieRemote.apk</code> trên Android 10+ (cho phép cài từ nguồn này nếu máy hỏi).",
      inst4: "<strong>Ghép cặp &amp; chạy:</strong> Mở <strong>nieRemote</strong> trên Android, quét mã QR, chọn thư mục làm việc rồi bấm <strong>Start</strong>.",
      noteSmart:
        '<strong>Windows SmartScreen:</strong> Lần đầu mở file tải từ web, nếu Windows hiện <em>"Windows protected your PC"</em>, bấm <strong>More info</strong> → <strong>Run anyway</strong>.',
      noteBat:
        "<strong>Pin trên Android:</strong> Với máy Xiaomi, Oppo, Realme hoặc Vivo, hãy bật thông báo và chọn pin <em>Không hạn chế</em> để giữ kết nối nền ổn định.",
      licTitle: "Bản quyền & Thành phần bên thứ ba",
      licLead:
        "<strong>nieRemote</strong> phát hành theo giấy phép <strong>MIT License</strong> (Copyright © 2026 nien). Bạn được tự do sử dụng, sao chép, chỉnh sửa và phân phối theo điều khoản MIT.",
      lic1: "<strong>tailcat:</strong> Binary tạo đường hầm P2P/DERP nền WireGuard dùng cho truyền tải.",
      lic2: "<strong>pywinpty / WinPTY:</strong> Thư viện pseudo-console trên Windows (MIT License).",
      lic3: "<strong>JetBrains Mono:</strong> Phông chữ terminal (SIL Open Font License 1.1).",
      lic4: "<strong>OkHttp:</strong> Thư viện HTTP/WebSocket trên Android (Apache License 2.0).",
      lic5: "<strong>Google ML Kit Code Scanner:</strong> Quét mã QR qua Google Play Services (tuân thủ điều khoản Google APIs).",
      lic6: "<strong>Lưu ý thương hiệu:</strong> Antigravity, Claude Code và OpenAI Codex là thương hiệu của các chủ sở hữu tương ứng. nieRemote là công cụ độc lập, không liên kết hay được bảo trợ bởi Google, Anthropic hoặc OpenAI."
    }
  };

  function getLang() {
    const saved = localStorage.getItem(KEY);
    return saved === "vi" ? "vi" : "en";
  }

  function apply(lang) {
    const table = DICT[lang] || DICT.en;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const k = el.getAttribute("data-i18n");
      if (k && table[k] !== undefined) el.textContent = table[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const k = el.getAttribute("data-i18n-html");
      if (k && table[k] !== undefined) el.innerHTML = table[k];
    });
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = lang === "en" ? "VI" : "EN";
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(getLang());
    const btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        const next = getLang() === "en" ? "vi" : "en";
        localStorage.setItem(KEY, next);
        apply(next);
      });
    }
  });
})();
