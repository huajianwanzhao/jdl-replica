/* 京东物流官网复刻 · 交互脚本 */
(function () {
  'use strict';

  /* ---------------- header / mega menu ---------------- */
  var header = document.getElementById('siteHeader');
  var items = Array.prototype.slice.call(document.querySelectorAll('.menu-item[data-menu]'));
  var panels = {
    product: document.getElementById('mega-product'),
    solution: document.getElementById('mega-solution'),
    support: document.getElementById('mega-support'),
    esg: document.getElementById('mega-esg')
  };
  var hideTimer = null;

  function closeAll() {
    Object.keys(panels).forEach(function (k) { panels[k] && panels[k].classList.remove('is-open'); });
    items.forEach(function (i) { i.classList.remove('is-hover'); });
  }
  function open(key, item) {
    closeAll();
    if (!panels[key]) return;
    panels[key].classList.add('is-open');
    item.classList.add('is-hover');
  }

  items.forEach(function (item) {
    var key = item.getAttribute('data-menu');
    item.addEventListener('mouseenter', function () {
      clearTimeout(hideTimer);
      open(key, item);
    });
    item.addEventListener('mouseleave', function () {
      hideTimer = setTimeout(closeAll, 120);
    });
  });
  Object.keys(panels).forEach(function (k) {
    var p = panels[k];
    if (!p) return;
    p.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
    p.addEventListener('mouseleave', function () { hideTimer = setTimeout(closeAll, 120); });
  });
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) closeAll();
  });

  /* ---------------- hero video ---------------- */
  var heroVideo = document.querySelector('.banner-video');
  if (heroVideo) {
    heroVideo.muted = true;
    heroVideo.setAttribute('muted', '');
    var tryPlay = function () {
      var p = heroVideo.play();
      if (p && p.catch) p.catch(function () {});
    };
    tryPlay();
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) tryPlay();
    });
    window.addEventListener('load', tryPlay);
    document.addEventListener('click', tryPlay, { once: true });
  }

  /* ---------------- hero carousel ---------------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.banner-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.banner-dots .dot'));
  var current = 0, timer = null;

  function go(i) {
    if (i === current) return;
    slides[current].classList.remove('is-active');
    dots[current] && dots[current].classList.remove('is-active');
    current = i;
    slides[current].classList.add('is-active');
    if (dots[current]) {
      dots[current].classList.remove('is-active');
      void dots[current].offsetWidth;
      dots[current].classList.add('is-active');
    }
  }
  function next() { go((current + 1) % slides.length); }
  function play() { stop(); timer = setInterval(next, 4800); }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }

  dots.forEach(function (d, i) {
    d.addEventListener('click', function () { go(i); play(); });
  });
  var banner = document.querySelector('.banner');
  if (banner) {
    banner.addEventListener('mouseenter', stop);
    banner.addEventListener('mouseleave', play);
  }
  if (slides.length > 1) play();

  /* ---------------- service tabs ---------------- */
  var tabsWrap = document.getElementById('serviceTabs');
  var tabs = tabsWrap ? Array.prototype.slice.call(tabsWrap.querySelectorAll('.service-tab')) : [];
  var leftBtn = document.querySelector('.scroll-left');
  var rightBtn = document.querySelector('.scroll-right');
  var offset = 0, step = 0;

  function tabStep() {
    if (!tabs.length) return 0;
    var r = tabs[0].getBoundingClientRect();
    return r.width + 0.02 * parseFloat(getComputedStyle(document.documentElement).fontSize);
  }
  function clampOffset() {
    if (!tabsWrap || !tabsWrap.parentElement) return;
    var viewport = tabsWrap.parentElement.clientWidth;
    var max = Math.max(0, tabsWrap.scrollWidth - viewport);
    if (offset < 0) offset = 0;
    if (offset > max) offset = max;
    tabsWrap.style.transform = 'translateX(' + (-offset) + 'px)';
    leftBtn && leftBtn.classList.toggle('is-disabled', offset <= 0);
    rightBtn && rightBtn.classList.toggle('is-disabled', offset >= max - 1);
  }
  leftBtn && leftBtn.addEventListener('click', function () {
    offset -= step; clampOffset();
  });
  rightBtn && rightBtn.addEventListener('click', function () {
    offset += step; clampOffset();
  });
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.remove('is-active'); });
      t.classList.add('is-active');
    });
  });
  function initTabs() {
    step = tabStep();
    tabsWrap && (tabsWrap.style.transform = 'translateX(0)');
    clampOffset();
  }

  /* ---------------- industry tabs ---------------- */
  var INDUSTRIES = [
    { name: '快消', title: '快消',
      desc: '为消费品行业客户提供数字化、可视化、智能化的一体解决方案，向客户提供全渠道 E2E 服务，实现供应链升级',
      feats: ['多渠道多场景的供应链服务能力', '广泛的物流网络覆盖能力'] },
    { name: '服装', title: '服装',
      desc: '京东物流秉承客户为先，利用物流覆盖全国的仓运配网络，为客户提供优质的基础物流服务',
      feats: ['电商平台物流评分提升', '正逆一体'] },
    { name: '家电', title: '家电',
      desc: '为通过供应链自动化、数智化，提升生产效率，优化供应链布局，最终实现产销协同的一体化供应链物流目标',
      feats: ['多样化配送体系及多场景融合', '提供行业化标准解决方案'] },
    { name: '3C', title: '3C',
      desc: '京东物流结合自身多种产品能力，为企业提供多渠道一盘货的一站式物流解决方案',
      feats: ['正逆一体服务无忧', '全渠道一盘货库存共享'] },
    { name: '汽车', title: '汽车',
      desc: '助力汽车行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流',
      feats: ['降低取货物流成本', '自动化提升效率'] },
    { name: '生鲜', title: '生鲜',
      desc: '助力生鲜行业客户供应链自动化、数字化转型，共同打造柔性、高效敏捷的精益物流',
      feats: ['冷链全覆盖', '协同数智化能力'] }
  ];
  var indTabs = Array.prototype.slice.call(document.querySelectorAll('.ind-tab'));
  var indInfo = document.getElementById('industryInfo');

  function renderIndustry(idx) {
    var d = INDUSTRIES[idx];
    if (!d || !indInfo) return;
    indInfo.querySelector('.industry-title').textContent = d.title;
    indInfo.querySelector('.industry-desc').textContent = d.desc;
    var ul = indInfo.querySelector('.feature-list');
    ul.innerHTML = d.feats.map(function (f) { return '<li>' + f + '</li>'; }).join('');
    indInfo.classList.remove('animate');
    void indInfo.offsetWidth;
    indInfo.classList.add('animate');
  }
  indTabs.forEach(function (t, i) {
    var show = function () {
      indTabs.forEach(function (x) { x.classList.remove('is-active'); });
      t.classList.add('is-active');
      renderIndustry(i);
    };
    t.addEventListener('click', show);
    t.addEventListener('mouseenter', show);
  });

  /* ---------------- stats count up ---------------- */
  var stats = document.getElementById('stats');
  var counted = false;
  function formatNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  function runCount() {
    if (counted) return;
    counted = true;
    var nums = Array.prototype.slice.call(document.querySelectorAll('.num[data-value]'));
    nums.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-value'), 10);
      var start = performance.now();
      var dur = 1400;
      function frame(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatNum(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = formatNum(target);
      }
      requestAnimationFrame(frame);
    });
  }
  if ('IntersectionObserver' in window && stats) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { runCount(); io.disconnect(); } });
    }, { threshold: 0.35 });
    io.observe(stats);
  } else {
    runCount();
  }

  /* ---------------- back to top ---------------- */
  var backTop = document.getElementById('backTop');
  backTop && backTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------- search ---------------- */
  var searchInput = document.querySelector('.search-input');
  var searchBtn = document.querySelector('.search-btn');
  searchBtn && searchBtn.addEventListener('click', function () {
    var v = (searchInput.value || '').trim();
    if (!v) {
      searchInput.focus();
      return;
    }
    alert('正在查询运单：' + v + '\n（演示页面，未接入真实查询接口）');
  });

  window.addEventListener('resize', initTabs);
  window.addEventListener('load', initTabs);
  initTabs();
})();
