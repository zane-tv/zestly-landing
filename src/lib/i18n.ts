export type Locale = "en" | "vi";

export const LINKS = {
  chromeWebStore:
    "https://chromewebstore.google.com/detail/zestly/aknadjnjjmefooomanmncngjdkdfbbce",
  youtubeDemo: "https://www.youtube.com/watch?v=1eJye1QFEXc",
  youtubeChannel: "https://www.youtube.com/@zane-dev",
  githubRepo: "https://github.com/zane-tv/zestly",
  githubAuthor: "https://github.com/zane-tv",
  privacyExternal: "https://zane-tv.github.io/zestly-privacy/",
} as const;

export type CapabilityId = "voice" | "ocr" | "sidepanel" | "page";

export interface CapabilityItem {
  id: CapabilityId;
  code: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  summary: string;
  highlights: string[];
  metricValue: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
  aspect: "wide" | "portrait";
}

export interface VoiceModelRow {
  language: string;
  model: string;
  size: string;
  runtime: string;
  note: string;
  featured?: boolean;
}

export interface OcrModelRow {
  family: string;
  scripts: string;
  highlight: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface CopyBundle {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    capabilities: string;
    sandbox: string;
    models: string;
    privacy: string;
    github: string;
    install: string;
  };
  hero: {
    badge: string;
    headlineLine1: string;
    headlineLine2: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    browsersLabel: string;
    videoCardTag: string;
    videoCardTitle: string;
    videoCardDuration: string;
    stats: Array<{ value: string; label: string }>;
  };
  capabilities: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: CapabilityItem[];
    sidePanelCallout: {
      badge: string;
      title: string;
      description: string;
      tabs: Array<{ name: string; detail: string }>;
    };
  };
  sandbox: {
    eyebrow: string;
    title: string;
    subtitle: string;
    opacityLabel: string;
    blurLabel: string;
    themeLabel: string;
    themeDark: string;
    themeLight: string;
    dockCaption: string;
    dockModes: Array<{
      id: string;
      label: string;
      sampleSource: string;
      sampleTranslated: string;
      meta: string;
    }>;
    livePreviewBadge: string;
    gpuPill: string;
  };
  models: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabVoice: string;
    tabOcr: string;
    sphereHint: string;
    voiceHeaders: { language: string; model: string; size: string; note: string };
    ocrHeaders: { family: string; scripts: string; highlight: string };
    voiceRows: VoiceModelRow[];
    ocrRows: OcrModelRow[];
  };
  architecture: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pipelineEyebrow: string;
    pipelineModes: {
      layers: string;
      nodes: string;
      flow: string;
    };
    emberCard: {
      eyebrow: string;
      stat: string;
      title: string;
      description: string;
    };
    pillars: Array<{
      code: string;
      title: string;
      description: string;
    }>;
    privacyCta: string;
    providersLabel: string;
  };
  install: {
    eyebrow: string;
    title: string;
    subtitle: string;
    chromeCta: string;
    storeNote: string;
    browsers: Array<{
      name: string;
      badge: string;
      detail: string;
      actionLabel: string;
      href: string;
    }>;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  footer: {
    tagline: string;
    product: string;
    resources: string;
    legal: string;
    privacyLink: string;
    authorLine: string;
    threeUiCredit: string;
  };
  modal: {
    title: string;
    close: string;
  };
}

export const COPY: Record<Locale, CopyBundle> = {
  en: {
    meta: {
      title: "Zestly v1.2 — Private Screen, Live Video Voice & Full-Page AI Translator",
      description:
        "Privacy-first browser extension by Zane Dev combining on-device Screen & Manga reading, Live Video Subtitles, Real-Time Voice Dubbing, Full-Page AI Translation, and a unified Side Panel.",
    },
    nav: {
      capabilities: "Capabilities",
      sandbox: "Frosted UI",
      models: "Languages",
      privacy: "Privacy",
      github: "GitHub",
      install: "Add to Chrome",
    },
    hero: {
      badge: "ZESTLY V1.2 · PRIVATE & INSTANT ON YOUR DEVICE",
      headlineLine1: "Translate every screen,",
      headlineLine2: "voice, and frame locally.",
      subtext:
        "On-device Screen & Manga OCR, live video subtitles, real-time voice translation & dubbing, full-page AI translation, and an AI Side Panel with Google Drive sync — available free on the Chrome Web Store.",
      primaryCta: "Add to Chrome — Free",
      secondaryCta: "Watch Demo",
      browsersLabel: "WORKS ON CHROME · BRAVE · EDGE · FREE TO START · NO ACCOUNT REQUIRED",
      videoCardTag: "WATCH ON YOUTUBE",
      videoCardTitle: "Video, voice dubbing & manga translation right in your browser",
      videoCardDuration: "ZANE DEV DEMO",
      stats: [
        { value: "0.00s", label: "Subtitle lag with 22s lookahead pre-translation" },
        { value: "280ms", label: "Natural pause detection for smooth live captions" },
        { value: "99+", label: "Spoken languages & 6 built-in reading packs" },
        { value: "100%", label: "Screen reading & voice recognition on your device" },
      ],
    },
    capabilities: {
      eyebrow: "CAPABILITIES · V1.2",
      title: "One frosted glass layer across every medium on the web.",
      subtitle:
        "Switch smoothly between screen regions, live video frames, spoken audio, full webpages, and your synced AI Side Panel without leaving the tab.",
      items: [
        {
          id: "voice",
          code: "01",
          tabLabel: "Live Voice & Dubbing",
          eyebrow: "REAL-TIME SPEECH & VOICE DUBBING",
          title: "Real-time video & microphone speech translation with 0.00s caption lag.",
          summary:
            "Dedicated language models transcribe tab audio or microphone input directly inside your browser. On YouTube and web videos, Zestly pre-translates 22 seconds ahead and reveals each line right on beat with optional voice dubbing.",
          highlights: [
            "22-second lookahead pre-translation for zero subtitle lag",
            "Natural 280 ms pause detection keeps every sentence clean and readable",
            "One-click GPU acceleration toggle directly on the floating toolbar",
            "Automatic background volume lowering + natural voice dubbing",
          ],
          metricValue: "22s",
          metricLabel: "Lookahead pre-translation buffer",
          image: "/images/voice-live-youtube.png",
          imageAlt: "Zestly real-time voice translation overlay running over a YouTube video",
          aspect: "wide",
        },
        {
          id: "ocr",
          code: "02",
          tabLabel: "Screen & Manga OCR",
          eyebrow: "ON-DEVICE READING · 6 LANGUAGE PACKS",
          title: "Drag over any image, comic bubble, or burned-in video subtitle.",
          summary:
            "Recognize vertical Japanese & Chinese manga speech bubbles, interactive graphics, or live burned-in subtitles inside fullscreen and embedded video players. Every image stays strictly on your machine.",
          highlights: [
            "Dedicated speech-bubble layout detection for manga & comics",
            "Continuous Live Video OCR tracking burned-in subtitles in real time",
            "6 built-in reading packs: General, Manga, Cyrillic, Korean, Arabic, Devanagari",
            "Right-click any image or drag-select instantly from the floating dock",
          ],
          metricValue: "6",
          metricLabel: "Built-in reading packs included",
          image: "/images/ocr-demo.png",
          imageAlt: "Zestly screen and image OCR translating text in place",
          aspect: "wide",
        },
        {
          id: "sidepanel",
          code: "03",
          tabLabel: "AI Side Panel v1.2",
          eyebrow: "NEW IN V1.2 · LIVE · NOTES · AI CHAT",
          title: "Capture transcripts, summarize with AI, and sync notes to Google Drive.",
          summary:
            "Zestly v1.2 unifies your workflow inside a clean browser Side Panel. Follow live transcripts, ask streaming AI Chat questions about what you are watching, save timestamped notes, and export .SRT or .MD in one click.",
          highlights: [
            "Three dedicated tabs: Live transcript stream, Notes, and streaming AI Chat",
            "Quick Note composer with tags and optional Google Drive sync",
            "One-click AI Summary for long lectures, meetings, and videos",
            "Export clean .SRT subtitles, Markdown (.MD), or plain text (.TXT)",
          ],
          metricValue: ".SRT",
          metricLabel: "Instant subtitle, Markdown & AI summary export",
          image: "/images/options-notebook.png",
          imageAlt: "Zestly Notebook with AI summary, timestamped bilingual transcript, and SRT export",
          aspect: "wide",
        },
        {
          id: "page",
          code: "04",
          tabLabel: "Full-Page & Element AI",
          eyebrow: "FULL-PAGE & ELEMENT TRANSLATION",
          title: "Translate whole webpages in place or point-and-pick any single block.",
          summary:
            "Translate long documentation, articles, or product pages smoothly while keeping the original layout untouched. Only need one paragraph or card? Click the Element Picker on the floating dock and select it directly.",
          highlights: [
            "Smart page translation with local caching keeps layouts intact",
            "Interactive Element Picker for individual cards, paragraphs, or images",
            "Works with Google, Microsoft, Yandex, MyMemory, or your own AI provider",
            "Switch overlay style, languages, and opacity straight from the Popup",
          ],
          metricValue: "6 UI",
          metricLabel: "Interface languages (EN, VI, JA, ZH, RU, UK)",
          image: "/images/popup-overview.png",
          imageAlt: "Zestly browser extension popup with language selector, opacity slider, and 5 translation modes",
          aspect: "portrait",
        },
      ],
      sidePanelCallout: {
        badge: "NEW IN V1.2",
        title: "Side Panel Workspace",
        description:
          "Open Zestly beside any tab without covering your video or document. Live captions, timestamped notes, Google Drive sync, and streaming AI Chat stay one shortcut away.",
        tabs: [
          { name: "Live", detail: "Real-time dual-language stream with auto-recording" },
          { name: "Notes + Drive", detail: "Quick notes, tags, .SRT/.MD export & Drive backup" },
          { name: "AI Chat", detail: "Streaming Q&A and summaries powered by your AI" },
        ],
      },
    },
    sandbox: {
      eyebrow: "FROSTED GLASS UI · INTERACTIVE PREVIEW",
      title: "Calibrate opacity and blur until the overlay disappears into your screen.",
      subtitle:
        "Every Zestly toolbar, subtitle card, and floating dock responds live to your exact opacity (10%–95%) and frosted blur (0px–80px) settings. Try the controls below.",
      opacityLabel: "Background Opacity",
      blurLabel: "Frosted Glass Blur",
      themeLabel: "Appearance",
      themeDark: "Dark",
      themeLight: "Light",
      dockCaption: "Click any mode on the 4-icon Quick-Action Floating Dock:",
      livePreviewBadge: "LIVE OVERLAY PREVIEW",
      gpuPill: "GPU BOOST ON",
      dockModes: [
        {
          id: "area",
          label: "Area OCR",
          sampleSource: "「静寂の中でこそ、本質は姿を見せる。」",
          sampleTranslated: "“Only in stillness does the essence reveal itself.”",
          meta: "Manga Mode · Processed on device · 142 ms",
        },
        {
          id: "live",
          label: "Live Video OCR",
          sampleSource: "次のセクションでは、光がどのように曲がるかを見ていきます。",
          sampleTranslated: "In the next section, we look at how light bends in space.",
          meta: "Live Frame Tracker · Burned-in Subtitles · 0 captures stored",
        },
        {
          id: "voice",
          label: "Live Voice & Video",
          sampleSource: "Because black holes are not actually holes in space.",
          sampleTranslated: "Bởi vì lỗ đen thực ra không phải là những cái lỗ trong không gian.",
          meta: "Real-Time Voice · 22s Lookahead · 0.00s lag · Voice Dubbing",
        },
        {
          id: "picker",
          label: "Element Picker",
          sampleSource: "Zero tracking. Images and local audio never leave your browser.",
          sampleTranslated: "Không theo dõi dữ liệu. Hình ảnh và âm thanh không bao giờ rời trình duyệt.",
          meta: "Element Picker · Context-aware AI",
        },
      ],
    },
    models: {
      eyebrow: "BUILT-IN MODELS · RUNS ON YOUR DEVICE",
      title: "Specialist speech and reading packs running right inside your browser.",
      subtitle:
        "Free, keyless, and fast. Zestly automatically picks the sharpest built-in pack for the language you are watching or reading.",
      tabVoice: "Voice Recognition (99+ Languages)",
      tabOcr: "Screen & Manga Reading (6 Packs)",
      sphereHint: "Interactive 3D Glyph Sphere · Move cursor or click glyphs",
      voiceHeaders: {
        language: "Spoken Language",
        model: "Recommended Pack",
        size: "Size",
        note: "Speed & Highlights",
      },
      ocrHeaders: {
        family: "Reading Pack",
        scripts: "Recognized Languages & Scripts",
        highlight: "Best For",
      },
      voiceRows: [
        {
          language: "Japanese (ja)",
          model: "Pro · Japanese · GPU",
          size: "~509 MB",
          runtime: "GPU Boost",
          note: "High-accuracy Japanese speech recognition with hardware acceleration.",
          featured: true,
        },
        {
          language: "Japanese (ja) — Fast",
          model: "Fast · Japanese",
          size: "~60 MB",
          runtime: "On-device",
          note: "Ultra-fast (~217 ms/line) lightweight pack with repetition protection.",
        },
        {
          language: "Vietnamese (vi)",
          model: "Standard · Vietnamese",
          size: "~87 MB",
          runtime: "On-device",
          note: "Dedicated Vietnamese voice pack tuned for natural speech.",
        },
        {
          language: "English (en)",
          model: "Fast · English",
          size: "~27 MB",
          runtime: "On-device",
          note: "Lightest and fastest on-device English transcription.",
        },
        {
          language: "Chinese (zh)",
          model: "Fast · Chinese",
          size: "~60 MB",
          runtime: "On-device",
          note: "Optimized for clear Mandarin Chinese recognition.",
        },
        {
          language: "Korean (ko)",
          model: "Fast · Korean",
          size: "~27 MB",
          runtime: "On-device",
          note: "Compact, low-latency Korean voice recognition.",
        },
        {
          language: "Multilingual (99 langs)",
          model: "Fast / HD / Pro · Multi",
          size: "~39–237 MB",
          runtime: "Auto GPU",
          note: "Automatic language detection across 99 spoken languages.",
        },
        {
          language: "Optional Cloud",
          model: "Cloud API",
          size: "Cloud",
          runtime: "BYO Key",
          note: "Uses your own AI key only when you choose cloud mode.",
        },
      ],
      ocrRows: [
        {
          family: "General",
          scripts:
            "Chinese (Simplified & Traditional), English, Japanese, Vietnamese, French, German, Spanish, Italian, Portuguese, Indonesian, Polish, Turkish, Dutch, Swedish, Czech, Romanian + 30 Latin languages",
          highlight: "Everyday webpages, slides & UI",
        },
        {
          family: "Manga",
          scripts: "Japanese & Chinese vertical and horizontal comic typography",
          highlight: "Paired with speech-bubble layout detector",
        },
        {
          family: "Cyrillic",
          scripts: "Russian, Ukrainian, Belarusian, Bulgarian, Kazakh, Macedonian, Mongolian, Serbian",
          highlight: "High-density Cyrillic scripts",
        },
        {
          family: "Korean",
          scripts: "Korean Hangul & mixed webtoon typography",
          highlight: "Dedicated Hangul recognition",
        },
        {
          family: "Arabic",
          scripts: "Arabic, Pashto, Persian, Urdu",
          highlight: "Right-to-left connected script support",
        },
        {
          family: "Devanagari",
          scripts: "Hindi, Marathi, Nepali",
          highlight: "Devanagari conjunct accuracy",
        },
      ],
    },
    architecture: {
      eyebrow: "PRIVACY-FIRST BY DESIGN",
      title: "Built so your screen and voice always stay yours.",
      subtitle:
        "No middleman servers, no tracking SDKs, no hidden usage limits. Zestly reads images and voice directly inside your browser and connects straight to the translation provider you choose.",
      pipelineEyebrow: "LOCAL PROCESSING PIPELINE · THREEUI",
      pipelineModes: {
        layers: "Image Scan",
        nodes: "Local AI Core",
        flow: "Live Voice Flow",
      },
      emberCard: {
        eyebrow: "ZERO TRACKING GUARANTEE",
        stat: "0 bytes",
        title: "collected by Zane Dev.",
        description:
          "Zestly has no analytics, no ad trackers, and no author backend. Temporary captures expire automatically after 30 minutes (max 8 recent captures); Live OCR discards every frame in memory immediately.",
      },
      pillars: [
        {
          code: "01",
          title: "On-Device Reading & Voice",
          description:
            "Screen reading and local voice recognition run directly inside your browser. Optional voice packs download only when you explicitly request them.",
        },
        {
          code: "02",
          title: "Your Choice of Translator",
          description:
            "Switch anytime between Google, Microsoft, Yandex, MyMemory, or your own AI endpoint (OpenAI, Gemini, Claude proxies, or local AI servers).",
        },
        {
          code: "03",
          title: "Clean, Verified Extension",
          description:
            "Engineered for modern Chromium browsers with strict security guardrails, zero remote scripts, and full Chrome Web Store Limited Use compliance.",
        },
      ],
      privacyCta: "Read full Privacy Policy",
      providersLabel: "COMPATIBLE PROVIDERS · GOOGLE · MICROSOFT · YANDEX · MYMEMORY · CUSTOM AI ENDPOINTS",
    },
    install: {
      eyebrow: "GET ZESTLY V1.2",
      title: "Install once. Understand every corner of the web.",
      subtitle:
        "Available free on the Chrome Web Store for Chrome, Brave, and Edge. Zero sign-up required — download only the language packs you actually use.",
      chromeCta: "Add from Chrome Web Store",
      storeNote: "Official Chrome Web Store listing · Automatic updates",
      browsers: [
        {
          name: "Google Chrome",
          badge: "OFFICIAL STORE",
          detail: "One-click install directly from the Chrome Web Store with automatic updates.",
          actionLabel: "Add to Chrome",
          href: LINKS.chromeWebStore,
        },
        {
          name: "Brave Browser",
          badge: "ONE-CLICK INSTALL",
          detail: "Full support out of the box directly from the official Chrome Web Store.",
          actionLabel: "Add to Brave",
          href: LINKS.chromeWebStore,
        },
        {
          name: "Microsoft Edge",
          badge: "CHROME WEB STORE",
          detail: "Turn on “Allow extensions from other stores” and install straight from the Chrome Web Store.",
          actionLabel: "Add to Edge",
          href: LINKS.chromeWebStore,
        },
      ],
    },
    faq: {
      eyebrow: "QUESTIONS",
      title: "Common details, answered plainly.",
      items: [
        {
          q: "Do I need an API key to use Zestly?",
          a: "No. On-device screen reading, built-in voice recognition, and standard translation providers (Google, Microsoft, Yandex, MyMemory) work right away without an API key. You only add a key if you want to connect your own custom AI model or cloud transcription.",
        },
        {
          q: "How does Zestly achieve 0.00s subtitle lag on YouTube?",
          a: "On YouTube and HTML5 videos with caption tracks, Zestly pre-translates upcoming lines 22 seconds ahead and reveals each subtitle right before the speaker begins. For raw audio without captions, natural 280 ms pause detection splits sentences cleanly in real time.",
        },
        {
          q: "Does Zestly upload my screenshots or microphone audio?",
          a: "Never when using on-device packs. Screen reading and local voice recognition run entirely inside your browser. Only recognized text is sent to whichever translation provider you selected, and audio is sent only if you explicitly choose the optional Cloud option.",
        },
        {
          q: "What is new in Zestly v1.2?",
          a: "Zestly v1.2 introduces the unified Side Panel with three tabs — Live transcript stream, Notes with Quick Note & optional Google Drive sync, and streaming AI Chat — alongside 22-second lookahead subtitles and refined Frosted Glass controls.",
        },
      ],
    },
    footer: {
      tagline:
        "All-in-one private screen reading, live video subtitles, real-time voice dubbing, and full-page AI translator.",
      product: "Product",
      resources: "Store & Author",
      legal: "Trust & Legal",
      privacyLink: "Privacy Policy",
      authorLine: "Zestly by Zane Dev · All rights reserved.",
      threeUiCredit: "3D & WebGL visual layers powered by ThreeUI Community (MIT).",
    },
    modal: {
      title: "Zestly — Full Product Demo",
      close: "Close demo",
    },
  },
  vi: {
    meta: {
      title: "Zestly v1.2 — Dịch ảnh màn hình, giọng nói video & toàn trang bằng AI",
      description:
        "Tiện ích trình duyệt ưu tiên quyền riêng tư của Zane Dev: đọc dịch màn hình & Manga trên máy, phụ đề video trực tiếp, dịch giọng nói & thuyết minh thời gian thực, dịch toàn trang bằng AI và Side Panel.",
    },
    nav: {
      capabilities: "Tính năng",
      sandbox: "Giao diện kính",
      models: "Ngôn ngữ",
      privacy: "Quyền riêng tư",
      github: "GitHub",
      install: "Thêm vào Chrome",
    },
    hero: {
      badge: "ZESTLY V1.2 · XỬ LÝ RIÊNG TƯ NGAY TRÊN MÁY",
      headlineLine1: "Dịch mọi khung hình,",
      headlineLine2: "giọng nói và trang web.",
      subtext:
        "Đọc dịch màn hình & truyện tranh ngay trên thiết bị, phụ đề video trực tiếp, dịch giọng nói & thuyết minh thời gian thực, dịch toàn trang bằng AI và Side Panel đồng bộ Google Drive — miễn phí trên Chrome Web Store.",
      primaryCta: "Thêm vào Chrome — Miễn phí",
      secondaryCta: "Xem video demo",
      browsersLabel: "HỖ TRỢ CHROME · BRAVE · EDGE · MIỄN PHÍ · KHÔNG CẦN TÀI KHOẢN",
      videoCardTag: "XEM TRÊN YOUTUBE",
      videoCardTitle: "Phá bỏ rào cản ngôn ngữ: Dịch Video, Thuyết Minh & Manga trực tiếp",
      videoCardDuration: "DEMO CHÍNH THỨC",
      stats: [
        { value: "0.00s", label: "Độ trễ phụ đề nhờ dịch trước 22 giây" },
        { value: "280ms", label: "Tự động ngắt câu mượt mà theo nhịp nghỉ giọng nói" },
        { value: "99+", label: "Ngôn ngữ giọng nói & 6 gói nhận diện chữ tích hợp" },
        { value: "100%", label: "Nhận diện ảnh & giọng nói chạy ngay trong trình duyệt" },
      ],
    },
    capabilities: {
      eyebrow: "TÍNH NĂNG · V1.2",
      title: "Một lớp kính mờ cho mọi nội dung trên trình duyệt.",
      subtitle:
        "Chuyển mượt giữa quét vùng màn hình, phụ đề video sống, giọng nói thời gian thực, dịch toàn trang và Side Panel AI mà không cần rời tab đang xem.",
      items: [
        {
          id: "voice",
          code: "01",
          tabLabel: "Giọng nói & Thuyết minh",
          eyebrow: "GIỌNG NÓI & THUYẾT MINH THỜI GIAN THỰC",
          title: "Dịch giọng nói video & micro thời gian thực với độ trễ phụ đề 0.00s.",
          summary:
            "Các gói ngôn ngữ chuyên biệt chuyển giọng nói từ video hoặc micro thành chữ ngay trong trình duyệt. Trên YouTube và video web, Zestly dịch trước 22 giây và hiện phụ đề khớp từng nhịp thoại kèm thuyết minh tự nhiên.",
          highlights: [
            "Dịch trước 22 giây giúp phụ đề hiển thị khớp tức thì, không trễ nhịp",
            "Tự động ngắt câu sau khoảng nghỉ 280 ms giúp lời thoại gọn và dễ đọc",
            "Bật/tắt tăng tốc GPU một chạm ngay trên thanh công cụ nổi",
            "Tự động giảm âm gốc + đọc thuyết minh tiếng Việt/Anh tự nhiên",
          ],
          metricValue: "22s",
          metricLabel: "Bộ đệm dịch trước (Lookahead)",
          image: "/images/voice-live-youtube.png",
          imageAlt: "Giao diện dịch giọng nói thời gian thực của Zestly trên video YouTube",
          aspect: "wide",
        },
        {
          id: "ocr",
          code: "02",
          tabLabel: "Đọc Màn hình & Manga",
          eyebrow: "NHẬN DIỆN TRÊN MÁY · 6 GÓI NGÔN NGỮ",
          title: "Kéo chọn mọi ảnh, bong bóng thoại truyện tranh hay phụ đề cứng trên video.",
          summary:
            "Nhận diện chính xác chữ dọc tiếng Nhật/Trung trong manga, hình ảnh minh họa, hoặc theo dõi liên tục phụ đề cứng trên cả trình phát toàn màn hình lẫn video nhúng. Hình ảnh không bao giờ rời khỏi máy.",
          highlights: [
            "Tự động nhận diện khung bong bóng thoại chuyên biệt cho manga & webtoon",
            "Theo dõi liên tục vùng phụ đề cứng trên video theo thời gian thực",
            "6 gói đọc chữ tích hợp sẵn: Đa năng, Manga, Cyrillic, Tiếng Hàn, Ả Rập, Devanagari",
            "Nhấp chuột phải vào bất kỳ ảnh nào hoặc kéo chọn nhanh từ thanh nổi",
          ],
          metricValue: "6",
          metricLabel: "Gói nhận diện chữ tích hợp sẵn",
          image: "/images/ocr-demo.png",
          imageAlt: "Zestly nhận diện và dịch văn bản trực tiếp ngay trên hình ảnh",
          aspect: "wide",
        },
        {
          id: "sidepanel",
          code: "03",
          tabLabel: "Side Panel AI v1.2",
          eyebrow: "MỚI TRONG V1.2 · TRỰC TIẾP · GHI CHÚ · AI CHAT",
          title: "Ghi bản dịch theo mốc thời gian, tóm tắt AI và đồng bộ Google Drive.",
          summary:
            "Zestly v1.2 gom toàn bộ quy trình học tập và dịch thuật vào Side Panel gọn gàng cạnh trang web. Theo dõi luồng thoại trực tiếp, hỏi đáp AI Chat theo ngữ cảnh, lưu ghi chú gắn thẻ và xuất file .SRT / .MD chỉ bằng một cú nhấp.",
          highlights: [
            "3 tab chuyên biệt: Trực tiếp (Live), Sổ tay & Ghi chú (Notes), và AI Chat",
            "Tạo ghi chú nhanh, gắn thẻ và đồng bộ tùy chọn lên Google Drive",
            "Tóm tắt AI một chạm cho bài giảng dài, cuộc họp và video kỹ thuật",
            "Xuất phụ đề .SRT chuẩn, Markdown (.MD) hoặc văn bản (.TXT)",
          ],
          metricValue: ".SRT",
          metricLabel: "Xuất phụ đề, Markdown & Tóm tắt AI tức thì",
          image: "/images/options-notebook.png",
          imageAlt: "Sổ tay Zestly hiển thị tóm tắt AI, bản ghi song ngữ theo mốc thời gian và nút xuất SRT",
          aspect: "wide",
        },
        {
          id: "page",
          code: "04",
          tabLabel: "Dịch Toàn trang & Phần tử",
          eyebrow: "DỊCH TOÀN TRANG & CHỌN ĐOẠN",
          title: "Dịch cả trang web nguyên bố cục hoặc chạm chọn đúng đoạn cần xem.",
          summary:
            "Dịch tài liệu dài, bài báo hay giao diện web trực tiếp mà vẫn giữ nguyên bố cục mượt mà. Chỉ cần dịch một đoạn văn hay thẻ bất kỳ? Bật chọn phần tử trên thanh nổi và nhấp thẳng vào đúng vùng đó.",
          highlights: [
            "Dịch thông minh có lưu bộ nhớ đệm giúp giữ trọn bố cục trang web",
            "Chọn tương tác từng đoạn văn, thẻ nội dung hoặc hình ảnh riêng lẻ",
            "Hỗ trợ Google, Microsoft, Yandex, MyMemory hoặc nhà cung cấp AI của riêng bạn",
            "Đổi nhanh ngôn ngữ, kiểu hiển thị và độ mờ ngay trong Popup",
          ],
          metricValue: "6 UI",
          metricLabel: "Ngôn ngữ giao diện (EN, VI, JA, ZH, RU, UK)",
          image: "/images/popup-overview.png",
          imageAlt: "Popup tiện ích Zestly với bộ chọn ngôn ngữ, thanh trượt độ mờ và 5 chế độ dịch",
          aspect: "portrait",
        },
      ],
      sidePanelCallout: {
        badge: "MỚI TRONG V1.2",
        title: "Không gian làm việc Side Panel",
        description:
          "Mở Zestly ngay cạnh tab hiện tại mà không che mất video hay tài liệu. Luồng phụ đề sống, ghi chú theo mốc thời gian, đồng bộ Google Drive và AI Chat luôn sẵn sàng trong một phím tắt.",
        tabs: [
          { name: "Trực tiếp", detail: "Dòng phụ đề song ngữ thời gian thực & tự ghi sub" },
          { name: "Sổ tay + Drive", detail: "Ghi chú nhanh, xuất .SRT/.MD & sao lưu Google Drive" },
          { name: "AI Chat", detail: "Hỏi đáp và tóm tắt nhanh với mô hình AI của bạn" },
        ],
      },
    },
    sandbox: {
      eyebrow: "GIAO DIỆN KÍNH MỜ · TRẢI NGHIỆM TRỰC TIẾP",
      title: "Tinh chỉnh độ mờ và độ nhòe cho tới khi lớp phủ hòa vào màn hình.",
      subtitle:
        "Mọi thanh công cụ, khung phụ đề và thanh nổi của Zestly đều phản hồi tức thì theo độ mờ nền (10%–95%) và độ nhòe kính (0px–80px). Kéo thử các thanh trượt bên dưới.",
      opacityLabel: "Độ mờ nền (Opacity)",
      blurLabel: "Độ nhòe kính (Frosted Blur)",
      themeLabel: "Giao diện",
      themeDark: "Tối",
      themeLight: "Sáng",
      dockCaption: "Nhấn từng biểu tượng trên thanh nổi 4 chế độ (Quick-Action Dock):",
      livePreviewBadge: "XEM TRƯỚC LỚP PHỦ TRỰC TIẾP",
      gpuPill: "TĂNG TỐC GPU",
      dockModes: [
        {
          id: "area",
          label: "Dịch vùng chọn",
          sampleSource: "「静寂の中でこそ、本質は姿を見せる。」",
          sampleTranslated: "“Chỉ trong tĩnh lặng, bản chất mới lộ diện.”",
          meta: "Chế độ Manga · Xử lý trên máy · 142 ms",
        },
        {
          id: "live",
          label: "Phụ đề video trực tiếp",
          sampleSource: "次のセクションでは、光がどのように曲がるかを見ていきます。",
          sampleTranslated: "Ở phần tiếp theo, ta sẽ xem ánh sáng bị bẻ cong như thế nào.",
          meta: "Theo dõi khung hình · Phụ đề cứng · 0 ảnh lưu lại",
        },
        {
          id: "voice",
          label: "Dịch giọng nói & Video",
          sampleSource: "Because black holes are not actually holes in space.",
          sampleTranslated: "Bởi vì lỗ đen thực ra không phải là những cái lỗ trong không gian.",
          meta: "Giọng nói trực tiếp · Dịch trước 22s · Độ trễ 0.00s · Thuyết minh",
        },
        {
          id: "picker",
          label: "Chọn phần tử (AI)",
          sampleSource: "Zero tracking. Images and local audio never leave your browser.",
          sampleTranslated: "Không theo dõi dữ liệu. Hình ảnh và âm thanh không bao giờ rời trình duyệt.",
          meta: "Chọn phần tử · AI hiểu ngữ cảnh",
        },
      ],
    },
    models: {
      eyebrow: "GÓI NGÔN NGỮ TÍCH HỢP · CHẠY NGAY TRÊN MÁY",
      title: "Nhận diện giọng nói và chữ viết chuyên biệt ngay trong trình duyệt.",
      subtitle:
        "Miễn phí, không cần API key và tốc độ cao. Zestly tự động chọn gói nhận diện tối ưu nhất theo ngôn ngữ bạn đang nghe hoặc đọc.",
      tabVoice: "Nhận diện giọng nói (99+ ngôn ngữ)",
      tabOcr: "Đọc ảnh & Manga (6 gói chữ)",
      sphereHint: "Quả cầu 1.900 ký tự 3D tương tác · Di chuột hoặc nhấp vào ký tự",
      voiceHeaders: {
        language: "Ngôn ngữ nói",
        model: "Gói khuyên dùng",
        size: "Dung lượng",
        note: "Tốc độ & Điểm nổi bật",
      },
      ocrHeaders: {
        family: "Gói đọc chữ",
        scripts: "Ngôn ngữ & Hệ chữ hỗ trợ",
        highlight: "Phù hợp nhất cho",
      },
      voiceRows: [
        {
          language: "Tiếng Nhật (ja)",
          model: "Pro · Tiếng Nhật · GPU",
          size: "~509 MB",
          runtime: "Tăng tốc GPU",
          note: "Độ chính xác cao cho tiếng Nhật, hỗ trợ tăng tốc phần cứng.",
          featured: true,
        },
        {
          language: "Tiếng Nhật (ja) — Nhanh",
          model: "Nhanh · Tiếng Nhật",
          size: "~60 MB",
          runtime: "Trên máy",
          note: "Siêu nhanh (~217 ms/câu), gọn nhẹ và chống lặp câu ảo.",
        },
        {
          language: "Tiếng Việt (vi)",
          model: "Chuẩn · Tiếng Việt",
          size: "~87 MB",
          runtime: "Trên máy",
          note: "Gói nhận diện riêng cho giọng nói tiếng Việt tự nhiên.",
        },
        {
          language: "Tiếng Anh (en)",
          model: "Nhanh · Tiếng Anh",
          size: "~27 MB",
          runtime: "Trên máy",
          note: "Nhẹ và nhanh nhất khi nhận diện tiếng Anh trên thiết bị.",
        },
        {
          language: "Tiếng Trung (zh)",
          model: "Nhanh · Tiếng Trung",
          size: "~60 MB",
          runtime: "Trên máy",
          note: "Tối ưu cho giọng nói tiếng Trung phổ thông.",
        },
        {
          language: "Tiếng Hàn (ko)",
          model: "Nhanh · Tiếng Hàn",
          size: "~27 MB",
          runtime: "Trên máy",
          note: "Gọn nhẹ, độ trễ thấp cho tiếng Hàn.",
        },
        {
          language: "Đa ngôn ngữ (99 ngôn ngữ)",
          model: "Nhanh / HD / Pro · Đa ngôn ngữ",
          size: "~39–237 MB",
          runtime: "Tự động GPU",
          note: "Tự động nhận diện và chuyển ngữ 99 ngôn ngữ nói.",
        },
        {
          language: "Cloud (Tùy chọn)",
          model: "Cloud API",
          size: "Cloud",
          runtime: "Tự nhập Key",
          note: "Chỉ dùng khi bạn chủ động bật chế độ đám mây bằng API key riêng.",
        },
      ],
      ocrRows: [
        {
          family: "Đa năng (General)",
          scripts:
            "Tiếng Trung (Giản & Phồn thể), Anh, Nhật, Việt, Pháp, Đức, Tây Ban Nha, Ý, Bồ Đào Nha, Indonesia, Ba Lan, Thổ Nhĩ Kỳ, Hà Lan, Thụy Điển, Séc, Romania + hơn 30 ngôn ngữ Latin",
          highlight: "Trang web, tài liệu, slide & giao diện hàng ngày",
        },
        {
          family: "Manga",
          scripts: "Tiếng Nhật & tiếng Trung viết dọc/ngang trong truyện tranh",
          highlight: "Kết hợp bộ phát hiện khung bong bóng thoại",
        },
        {
          family: "Cyrillic",
          scripts: "Nga, Ukraina, Belarus, Bulgaria, Kazakh, Macedonia, Mông Cổ, Serbia",
          highlight: "Đọc mượt hệ chữ Cyrillic mật độ cao",
        },
        {
          family: "Tiếng Hàn (Korean)",
          scripts: "Chữ Hangul & webtoon hỗn hợp",
          highlight: "Nhận diện chuyên sâu chữ Hangul",
        },
        {
          family: "Ả Rập (Arabic)",
          scripts: "Ả Rập, Pashto, Ba Tư, Urdu",
          highlight: "Hỗ trợ đầy đủ chữ nối phải-sang-trái",
        },
        {
          family: "Devanagari",
          scripts: "Hindi, Marathi, Nepali",
          highlight: "Nhận diện chính xác tổ hợp ký tự Devanagari",
        },
      ],
    },
    architecture: {
      eyebrow: "ƯU TIÊN QUYỀN RIÊNG TƯ TỪ GỐC",
      title: "Thiết kế để hình ảnh và giọng nói của bạn luôn ở lại máy bạn.",
      subtitle:
        "Không máy chủ trung gian, không theo dõi người dùng, không giới hạn ẩn. Zestly đọc ảnh và giọng nói trực tiếp trong trình duyệt rồi kết nối thẳng tới dịch vụ dịch bạn tự chọn.",
      pipelineEyebrow: "LUỒNG XỬ LÝ TRÊN THIẾT BỊ · THREEUI",
      pipelineModes: {
        layers: "Quét hình ảnh",
        nodes: "Lõi AI nội bộ",
        flow: "Luồng giọng nói",
      },
      emberCard: {
        eyebrow: "CAM KẾT KHÔNG THEO DÕI",
        stat: "0 byte",
        title: "được gửi về Zane Dev.",
        description:
          "Zestly không thu thập analytics, không quảng cáo và không có máy chủ thu dữ liệu của tác giả. Ảnh chụp tạm tự xóa sau 30 phút (tối đa 8 ảnh); chế độ đọc video trực tiếp xử lý trên RAM rồi xóa ngay lập tức.",
      },
      pillars: [
        {
          code: "01",
          title: "Xử lý Ảnh & Âm thanh trên thiết bị",
          description:
            "Nhận diện ảnh và giọng nói chạy trọn vẹn trong trình duyệt của bạn. Các gói giọng nói bổ sung chỉ tải về khi bạn chủ động bấm chọn.",
        },
        {
          code: "02",
          title: "Tự do chọn dịch vụ dịch & AI",
          description:
            "Chuyển linh hoạt giữa Google, Microsoft, Yandex, MyMemory hoặc kết nối mô hình AI của riêng bạn (OpenAI, Gemini, Claude hay máy chủ nội bộ).",
        },
        {
          code: "03",
          title: "An toàn, gọn nhẹ trên trình duyệt",
          description:
            "Xây dựng tối ưu cho trình duyệt hiện đại, không tải mã thực thi từ xa và tuân thủ đầy đủ chính sách dữ liệu của Chrome Web Store.",
        },
      ],
      privacyCta: "Đọc toàn văn Chính sách Quyền riêng tư",
      providersLabel: "NHÀ CUNG CẤP HỖ TRỢ · GOOGLE · MICROSOFT · YANDEX · MYMEMORY · AI TÙY CHỌN",
    },
    install: {
      eyebrow: "CÀI ĐẶT ZESTLY V1.2",
      title: "Cài một lần. Đọc hiểu mọi góc của internet.",
      subtitle:
        "Miễn phí trên Chrome Web Store cho Chrome, Brave và Edge. Không cần đăng ký tài khoản — chỉ tải những gói ngôn ngữ bạn thực sự cần.",
      chromeCta: "Thêm từ Chrome Web Store",
      storeNote: "Phát hành chính thức trên Chrome Web Store · Tự động cập nhật",
      browsers: [
        {
          name: "Google Chrome",
          badge: "CỬA HÀNG CHÍNH THỨC",
          detail: "Cài đặt một chạm trực tiếp từ Chrome Web Store và tự động nhận bản cập nhật mới nhất.",
          actionLabel: "Thêm vào Chrome",
          href: LINKS.chromeWebStore,
        },
        {
          name: "Brave Browser",
          badge: "CÀI 1 CHẠM",
          detail: "Tương thích trọn vẹn, cài trực tiếp từ Chrome Web Store không cần cấu hình thêm.",
          actionLabel: "Thêm vào Brave",
          href: LINKS.chromeWebStore,
        },
        {
          name: "Microsoft Edge",
          badge: "CHROME WEB STORE",
          detail: "Bật mục “Cho phép tiện ích mở rộng từ các cửa hàng khác” rồi cài thẳng từ Chrome Web Store.",
          actionLabel: "Thêm vào Edge",
          href: LINKS.chromeWebStore,
        },
      ],
    },
    faq: {
      eyebrow: "CÂU HỎI THƯỜNG GẶP",
      title: "Những điều cần biết, trả lời thẳng thắn.",
      items: [
        {
          q: "Dùng Zestly có cần API key hay trả phí không?",
          a: "Không. Tính năng đọc ảnh trên máy, nhận diện giọng nói tích hợp và các bộ dịch mặc định (Google, Microsoft, Yandex, MyMemory) hoạt động ngay mà không cần API key. Bạn chỉ cần nhập API key nếu muốn dùng mô hình AI hoặc dịch giọng nói đám mây của riêng mình.",
        },
        {
          q: "Tại sao phụ đề YouTube trên Zestly đạt độ trễ 0.00s?",
          a: "Với YouTube và video web có sẵn track phụ đề, Zestly dịch trước các câu thoại sắp tới sớm hơn 22 giây và hiển thị đúng thời điểm nhân vật bắt đầu nói. Với video không có sẵn phụ đề, hệ thống tự tách câu theo khoảng nghỉ giọng nói 280 ms.",
        },
        {
          q: "Zestly có tải ảnh chụp màn hình hay giọng nói của tôi lên máy chủ không?",
          a: "Không bao giờ khi dùng gói chạy trên máy. Ảnh màn hình và giọng nói đều được xử lý trực tiếp trong trình duyệt. Chỉ văn bản sau khi đọc ra mới gửi tới dịch vụ dịch bạn chọn, và âm thanh chỉ gửi lên mạng khi bạn chủ động bật tùy chọn Cloud.",
        },
        {
          q: "Phiên bản Zestly v1.2 có gì mới?",
          a: "Zestly v1.2 bổ sung Side Panel hợp nhất với 3 tab — Trực tiếp (Live), Sổ tay & Ghi chú nhanh có đồng bộ Google Drive, và AI Chat — bên cạnh phụ đề dịch trước 22 giây và tùy biến giao diện kính mờ.",
        },
      ],
    },
    footer: {
      tagline:
        "Tiện ích đọc ảnh màn hình, phụ đề video trực tiếp, dịch giọng nói & thuyết minh và dịch toàn trang bằng AI.",
      product: "Sản phẩm",
      resources: "Cửa hàng & Tác giả",
      legal: "Tin cậy & Pháp lý",
      privacyLink: "Chính sách Quyền riêng tư",
      authorLine: "Zestly phát triển bởi Zane Dev · Bảo lưu mọi quyền.",
      threeUiCredit: "Hiệu ứng 3D & WebGL sử dụng thư viện nguồn mở ThreeUI Community (MIT).",
    },
    modal: {
      title: "Zestly — Video Demo Thực Tế",
      close: "Đóng video",
    },
  },
};
