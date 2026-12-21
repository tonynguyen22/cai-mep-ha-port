(() => {
  const header = document.querySelector('.port-header');
  const toggle = header.querySelector('.menu-toggle');
  const links = [...header.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const hero = document.querySelector('.port-hero');
  const images = [...hero.querySelectorAll('.panorama img')];
  const controls = hero.querySelector('.controls');
  const keys = [...controls.querySelectorAll('.slide-key')];
  const playback = controls.querySelector('.playback');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let slide = 0;

  const languages = header.querySelector('.languages');
  const languageOptions = document.getElementById('language-options');
  const flags = [...languageOptions.querySelectorAll('button')];
  let currentFlag;
  const storageKey = 'cmh.language';
  const messages = {
    vi: {
      openMenu: "Mở menu",
      closeMenu: "Đóng menu",
      pause: "Tạm dừng trình chiếu",
      resume: "Tiếp tục trình chiếu"
    },
    en: {
      pageTitle: "Cái Mép Hạ Container Terminal · CMH",
      skip: "Skip to content",
      home: "CMH · Cái Mép Hạ Container Terminal",
      mainNav: "Main navigation",
      language: "Language",
      about: "About",
      services: "Services",
      equipment: "Equipment",
      support: "Support",
      notices: "Notices",
      contact: "Contact",
      shipAlt: "Illustration of a container ship at berth at dusk.",
      yardAlt: "Illustration of a riverside container yard from above.",
      truckAlt: "Illustration of a terminal tractor in the container yard.",
      terminal: "Container terminal",
      explore: "Explore the terminal",
      gallery: "Terminal illustrations",
      berth: "Berth",
      yard: "Container yard",
      tractor: "Terminal tractor",
      quickLinks: "Quick links",
      schedule: "Vessel schedule",
      tracking: "Container lookup",
      tariffs: "Tariffs",
      guide: "Pickup & delivery",
      aboutTitle: "About the terminal",
      aboutText: "Cái Mép Hạ is part of the Cái Mép – Thị Vải port complex, connecting ocean shipping with road and inland waterway transport.",
      road: "Road",
      roadLink: "Truck gate pickup and delivery",
      water: "Inland waterways",
      bargeLink: "Barge transfers",
      aerialAlt: "Illustrative view of the berths and yard access roads in Hamburg, Germany.",
      aerialCaption: "Illustrative photo · Hamburg, Germany",
      servicesTitle: "Terminal services",
      handling: "Container handling",
      handlingText: "Loading and unloading containers between vessels and the quay.",
      sample: "Sample shipment · 24 containers",
      dry: "Dry (laden)",
      reefer: "Reefers (laden)",
      empty: "Empty",
      storage: "Yard storage",
      storageText: "Containers are stored by shipment, with a dedicated power supply area for reefers.",
      interchange: "Pickup & delivery",
      interchangeText: "Containers can be picked up or delivered at the truck gate or barge berth.",
      equipmentTitle: "Terminal equipment",
      quayCrane: "Quay crane",
      yardCrane: "Yard crane",
      supportTitle: "Customer support",
      scheduleInfo: "The vessel arrival and departure schedule is being updated.",
      trackingInfo: "We’re updating the container number lookup tool.",
      tariffsInfo: "Tariffs for handling, storage, pickup and delivery are being updated.",
      guideInfo: "Pickup and delivery procedures and forms are being updated.",
      safety: "Terminal access and safety",
      safetyInfo: "Safety rules and visitor instructions are being updated.",
      noNotices: "No new notices.",
      address: "Address",
      location: "Cái Mép – Thị Vải, Vietnam",
      phone: "Phone",
      updating: "To be confirmed",
      email: "Email",
      footerLogo: "CMH · Back to top",
      credits: "Image credits",
      creditText: "The three header images are AI-generated illustrations. The following photos have been resized and cropped.",
      hamburg: "Hamburg container terminals",
      cranePhoto: "Container crane",
      singapore: "Singapore container yard",
      yangtze: "Barge on the Yangtze River",
      top: "Back to top",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      pause: "Pause slideshow",
      resume: "Resume slideshow"
    },
    'zh-Hans': {
      pageTitle: "Cái Mép Hạ 集装箱码头 · CMH",
      skip: "跳至正文",
      home: "CMH · Cái Mép Hạ 集装箱码头",
      mainNav: "主导航",
      language: "语言选择",
      about: "简介",
      services: "服务",
      equipment: "设备",
      support: "客户服务",
      notices: "公告",
      contact: "联系我们",
      shipAlt: "示意图：黄昏时分停靠在码头的集装箱船。",
      yardAlt: "示意图：河畔集装箱堆场俯瞰图。",
      truckAlt: "示意图：集装箱堆场内的牵引车。",
      terminal: "集装箱码头",
      explore: "了解码头",
      gallery: "码头示意图",
      berth: "泊位",
      yard: "集装箱堆场",
      tractor: "码头牵引车",
      quickLinks: "快捷查询",
      schedule: "船期查询",
      tracking: "集装箱查询",
      tariffs: "收费标准",
      guide: "集装箱交接指南",
      aboutTitle: "码头简介",
      aboutText: "Cái Mép Hạ 码头位于 Cái Mép – Thị Vải 港区，衔接海运、公路运输和内河航运。",
      road: "公路运输",
      roadLink: "卡车通过闸口交接集装箱",
      water: "内河运输",
      bargeLink: "驳船中转",
      aerialAlt: "示意图：德国汉堡港的泊位和堆场进出道路。",
      aerialCaption: "示意图 · 德国汉堡",
      servicesTitle: "码头服务",
      handling: "集装箱装卸",
      handlingText: "在船舶与码头之间装卸集装箱。",
      sample: "示例 · 共 24 个集装箱",
      dry: "干货重箱",
      reefer: "冷藏重箱",
      empty: "空箱",
      storage: "集装箱堆存",
      storageText: "集装箱按批次堆存，冷藏箱设有专用供电区。",
      interchange: "集装箱交接",
      interchangeText: "可在货车闸口或驳船泊位交接集装箱。",
      equipmentTitle: "装卸设备",
      quayCrane: "岸桥",
      yardCrane: "场桥",
      supportTitle: "客户服务",
      scheduleInfo: "船舶到离港时间表正在更新。",
      trackingInfo: "按箱号查询的功能正在更新。",
      tariffsInfo: "装卸、堆存及交接服务的收费标准正在更新。",
      guideInfo: "提货、交货流程及相关表格正在更新。",
      safety: "进出港安全须知",
      safetyInfo: "安全规定及访客须知正在更新。",
      noNotices: "暂无新公告。",
      address: "地址",
      location: "越南 Cái Mép – Thị Vải 港区",
      phone: "电话",
      updating: "待更新",
      email: "电子邮箱",
      footerLogo: "CMH · 返回顶部",
      credits: "图片来源",
      creditText: "页首的三幅示意图由人工智能生成。以下照片经过缩放和裁剪。",
      hamburg: "汉堡港集装箱码头",
      cranePhoto: "集装箱起重机",
      singapore: "新加坡集装箱堆场",
      yangtze: "长江上的驳船",
      top: "返回顶部",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      pause: "暂停轮播",
      resume: "继续轮播"
    }
  };

  // The static Vietnamese page also supplies the fallback when scripts are disabled.
  const fields = [...document.querySelectorAll('[data-i18n]')].map(element => {
    const key = element.dataset.i18n;
    const attribute = ['aria-label', 'alt'].find(name => element.hasAttribute(name));
    messages.vi[key] = attribute ? element.getAttribute(attribute) : element.textContent;
    return { element, key, attribute };
  });

  if (document.documentElement.dataset.logo?.startsWith('cmitc-')) {
    for (const copy of Object.values(messages)) {
      for (const key of ['pageTitle', 'home', 'footerLogo']) {
        copy[key] = copy[key].replace('CMH', 'CMITC');
      }
    }
  }

  function preferredLanguage() {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'zh' || requested === 'zh-CN') return 'zh-Hans';
    if (Object.hasOwn(messages, requested)) return requested;
    try {
      const saved = localStorage.getItem(storageKey);
      if (Object.hasOwn(messages, saved)) return saved;
    } catch {
      // Local storage may be disabled in private browsing.
    }
    return 'vi';
  }

  function updateControlLabels() {
    const copy = messages[document.documentElement.lang];
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-label', expanded ? copy.closeMenu : copy.openMenu);
    playback.setAttribute('aria-label', hero.classList.contains('paused') ? copy.resume : copy.pause);
  }

  function showLanguages(open) {
    currentFlag.setAttribute('aria-expanded', String(open));
    languageOptions.hidden = !open;
  }

  function setLanguage(language) {
    document.documentElement.lang = language;
    const copy = messages[language];
    for (const { element, key, attribute } of fields) {
      const value = copy[key] ?? messages.vi[key];
      if (attribute) element.setAttribute(attribute, value);
      else element.textContent = value;
    }

    // Reuse each flag once, keeping the other two in their original tab order.
    currentFlag?.removeAttribute('aria-controls');
    currentFlag?.removeAttribute('aria-expanded');
    currentFlag = flags.find(flag => flag.lang === language);
    currentFlag.setAttribute('aria-controls', languageOptions.id);
    languages.prepend(currentFlag);
    languageOptions.replaceChildren(...flags.filter(flag => flag !== currentFlag));
    showLanguages(false);
    updateControlLabels();
  }

  for (const flag of flags) {
    flag.addEventListener('click', () => {
      if (flag === currentFlag) {
        showLanguages(languageOptions.hidden);
        return;
      }

      setLanguage(flag.lang);
      currentFlag.focus({ preventScroll: true });
      if (location.protocol !== 'file:') {
        const url = new URL(location.href);
        url.searchParams.set('lang', flag.lang === 'zh-Hans' ? 'zh' : flag.lang);
        history.replaceState(history.state, '', url);
      }
      try {
        localStorage.setItem(storageKey, flag.lang);
      } catch {
        // The current page can still switch languages without persistent storage.
      }
    });
  }
  setLanguage(preferredLanguage());
  languages.hidden = false;

  function menu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    updateControlLabels();
  }

  toggle.hidden = false;
  toggle.addEventListener('click', () => menu(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!languageOptions.hidden && !languages.contains(event.target)) showLanguages(false);
    if (toggle.getAttribute('aria-expanded') === 'true' && !toggle.contains(event.target)) menu(false);
  });
  languages.addEventListener('focusout', event => {
    if (event.relatedTarget && !languages.contains(event.relatedTarget)) showLanguages(false);
  });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) menu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!languageOptions.hidden) {
      showLanguages(false);
      currentFlag.focus({ preventScroll: true });
    } else if (toggle.getAttribute('aria-expanded') === 'true') {
      menu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 739px)').addEventListener('change', () => menu(false));

  // Follow the section at the top of the reading area, even after an accordion resizes.
  function updateHeader() {
    const marker = header.offsetHeight + Math.min(160, innerHeight * .24);
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let current = sections.findLastIndex(section => section.getBoundingClientRect().top <= marker);
    if (atEnd) {
      const target = document.getElementById(location.hash.slice(1));
      const index = sections.findIndex(section => section.contains(target));
      current = index >= 0 && target.getBoundingClientRect().top >= header.offsetHeight - 2
        ? index : sections.length - 1;
    }
    header.classList.toggle('solid', scrollY > 18);
    links.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  let pending = false;
  function refresh() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      updateHeader();
    });
  }
  window.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('resize', refresh);
  new ResizeObserver(refresh).observe(document.body);
  updateHeader();

  function showSlide(index) {
    slide = (index + images.length) % images.length;
    images.forEach((image, i) => {
      const selected = i === slide;
      image.classList.toggle('active', selected);
      image.setAttribute('aria-hidden', String(!selected));
      keys[i].setAttribute('aria-pressed', String(selected));
    });
  }

  // Let the visible progress bar drive the slideshow so pauses stay in sync.
  controls.hidden = false;
  controls.addEventListener('animationend', event => {
    if (event.animationName === 'bar-draw' && event.target === keys[slide] && !reduceMotion.matches) {
      showSlide(slide + 1);
    }
  });
  keys.forEach((key, i) => key.addEventListener('click', () => showSlide(i)));
  controls.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    showSlide(slide + (event.key === 'ArrowLeft' ? -1 : 1));
    keys[slide].focus();
  });
  playback.addEventListener('click', () => {
    hero.classList.toggle('paused');
    updateControlLabels();
  });

  let touchStart;
  hero.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  hero.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.4)) {
      if (event.cancelable) event.preventDefault();
      showSlide(slide + (dx < 0 ? 1 : -1));
    }
    touchStart = null;
  });

  let inView = true;
  function syncVisibility() {
    hero.classList.toggle('offscreen', !inView || document.hidden);
  }
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncVisibility();
  }).observe(hero);
  document.addEventListener('visibilitychange', syncVisibility);

  // Open nested service links and customer shortcuts before the browser scrolls.
  function openTarget(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target?.matches('details')) return;
    const service = target.closest('[name="service"]');
    if (service) service.open = true;
    target.open = true;
  }
  document.querySelector('.shortcuts').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) openTarget(link.hash);
  });
  window.addEventListener('hashchange', () => {
    openTarget(location.hash);
    refresh();
  });
  openTarget(location.hash);
})();
