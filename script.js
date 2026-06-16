const translations = {
  zh: {
    brand: "鄭秉昌",
    navAbout: "關於我",
    navMilestones: "事蹟",
    navContact: "聯絡我",
    heroEyebrow: "Hello There",
    heroTitleA: "我是鄭秉昌，",
    heroTitleB: "跨領域學習者。",
    heroSubtitle: "以數據分析理解問題，用素描觀察細節，探索生醫科技與人之間的連結。",
    ctaContact: "聯絡我",
    ctaAbout: "認識更多",
    interestLabel: "興趣",
    interests: "數據分析 / 素描",
    aboutEyebrow: "About",
    aboutTitle: "更多關於我",
    aboutTextA: "目前以跨領域學習者的身份探索資料、設計與生醫科技。喜歡把複雜資訊拆解成可理解的脈絡，也相信觀察力能讓分析更貼近真實世界。",
    aboutTextB: "未來希望參與能結合健康資料、臨床場景與使用者體驗的專案，讓科技不只是精準，也更有溫度。",
    skillData: "數據分析",
    skillBio: "生醫科技理解",
    skillSketch: "素描觀察",
    milestoneEyebrow: "Milestones",
    milestoneTitle: "事蹟與經歷",
    m1Title: "智慧健康資料專題",
    m1Text: "以假想醫療資料集建立風險分群儀表板，練習從資料清理、視覺化到洞察敘事的完整流程。",
    m2Title: "跨域學習筆記",
    m2Text: "整理統計、Python 與生醫感測入門內容，將學習成果轉化成可分享的短篇筆記。",
    m3Title: "素描觀察計畫",
    m3Text: "透過人物與器物素描訓練結構觀察力，並嘗試把視覺觀察方法應用在資料圖表設計。",
    contactEyebrow: "Contact",
    contactTitle: "聯絡我",
    contactText: "歡迎交流資料分析、生醫科技、學習專題或視覺創作相關想法。"
  },
  en: {
    brand: "Ping-Chang Cheng",
    navAbout: "About",
    navMilestones: "Milestones",
    navContact: "Contact",
    heroEyebrow: "Hello There",
    heroTitleA: "I am Ping-Chang Cheng,",
    heroTitleB: "an interdisciplinary learner.",
    heroSubtitle: "I use data analysis to understand problems, sketching to observe details, and curiosity to explore biomedical technology.",
    ctaContact: "Contact Me",
    ctaAbout: "Learn More",
    interestLabel: "Interests",
    interests: "Data Analysis / Sketching",
    aboutEyebrow: "About",
    aboutTitle: "More About Me",
    aboutTextA: "I am an interdisciplinary learner exploring data, design, and biomedical technology. I enjoy turning complex information into understandable context and believe observation makes analysis more grounded.",
    aboutTextB: "In the future, I hope to join projects that connect health data, clinical scenarios, and user experience so technology can feel precise and humane.",
    skillData: "Data Analysis",
    skillBio: "Biomedical Tech Literacy",
    skillSketch: "Sketch Observation",
    milestoneEyebrow: "Milestones",
    milestoneTitle: "Milestones & Experience",
    m1Title: "Smart Health Data Project",
    m1Text: "Built a mock risk-segmentation dashboard with a fictional medical dataset, practicing the flow from cleaning and visualization to insight storytelling.",
    m2Title: "Cross-Discipline Notes",
    m2Text: "Organized short notes on statistics, Python, and biomedical sensing fundamentals, turning learning progress into shareable writing.",
    m3Title: "Sketch Observation Practice",
    m3Text: "Trained structural observation through figure and object sketches, then applied visual thinking to data chart design.",
    contactEyebrow: "Contact",
    contactTitle: "Say Hello",
    contactText: "Open to conversations about data analysis, biomedical technology, learning projects, and visual creation."
  }
};

let currentLang = "zh";
const langButton = document.querySelector(".lang-toggle");
const langLabel = document.querySelector(".lang-current");

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[lang][key];
  });
  langLabel.textContent = lang === "zh" ? "EN" : "中";
}

langButton.addEventListener("click", () => {
  setLanguage(currentLang === "zh" ? "en" : "zh");
});

document.querySelectorAll(".skill").forEach((skill) => {
  skill.style.setProperty("--level", `${skill.dataset.level}%`);
});

if (window.gsap) {
  gsap.registerPlugin(window.ScrollTrigger);

  gsap.from(".topbar", { y: -24, opacity: 0, duration: 0.8, ease: "power3.out" });
  gsap.from(".hero-copy > *", {
    y: 32,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "power3.out"
  });
  gsap.from(".hero-visual", {
    scale: 0.92,
    opacity: 0,
    duration: 1,
    delay: 0.2,
    ease: "power3.out"
  });
  gsap.to(".bio-orbit", {
    rotate: 360,
    duration: 28,
    repeat: -1,
    ease: "none"
  });
  gsap.to(".data-card", {
    y: -10,
    duration: 2.4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.35
  });

  gsap.utils.toArray(".reveal").forEach((section) => {
    gsap.from(section.children, {
      scrollTrigger: {
        trigger: section,
        start: "top 72%"
      },
      y: 34,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out"
    });
  });
}

setLanguage(currentLang);
