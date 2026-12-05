"use strict";

const FALLBACK_DATA = {
  metadata: { lastUpdated: "2026-12-05", verifiedOn: "TODO", source: "search.wdoms.org" },
  stats: { currentSignatures: 328, confirmed: false, targetSignatures: 500, targetDate: "2027-03-31" },
  schoolInfo: {
    mainCampus: { name: "温州医科大学本部", faimer_id: "F0005356", status: "LISTED" },
    renjin: { name: "温州医科大学仁济学院", faimer_id: "TODO", status: "NOT_LISTED" }
  },
  contactInfo: {
    schoolContactsVerified: false,
    deanEmail: "TODO",
    academicAffairsEmail: "TODO",
    signUpFormUrl: "TODO",
    githubUrl: "https://github.com/lymphovar-cyber/RJ4wdoms",
    pageUrl: "https://lymphovar-cyber.github.io/RJ4wdoms/"
  },
  precedents: [
    { schoolName: "天津医科大学临床医学院", faimer_id: "F0005399", detail: "现役独立学院的独立收录先例。ECFMG 相关资格须核对条目的赞助方备注。" },
    { schoolName: "豫北医学院（原新乡医学院三全学院）", faimer_id: "F0005401", detail: "独立学院时期的收录先例，现已转设。可按历史校名核对条目与适用毕业年份。" },
    { schoolName: "辽宁何氏医学院", faimer_id: "F0004529", detail: "民办医学院校参照。各地执业资格须分别核对。" }
  ],
  peerComparison: [
    ["温州医科大学仁济学院", "华东（浙江）"], ["南方医科大学康达学院", "华南（广东）"],
    ["安徽医科大学临床医学院", "华东（安徽）"], ["河北医科大学临床医学院", "华北（河北）"],
    ["昆明医科大学海源学院", "西南（云南）"], ["天津医科大学临床医学院", "华北（天津）", true]
  ].map(([institution, region, listed]) => ({ institution, region, motherSchoolListed: true, independentListed: Boolean(listed), highlight: Boolean(listed) })),
  voices: [
    { content: "我们不是在与学院对抗，而是希望通过理性的数据与国际案例，帮助学院认识到这张名录对学生生涯的价值。", author: "2024 级 · 临床医学" },
    { content: "看到天津医科大学临床医学院的例子，我们知道这不是不可能的梦。同为独立学院，为什么不能是我们先走出去？", author: "2023 级 · 临床医学" },
    { content: "未来想走 USMLE 执医或境外深造，这张名录真的很关键。希望学院能听到我们这代学生的呼声。", author: "2022 级 · 临床医学" }
  ],
  faqItems: [
    { question: "参与联署或向学院发建言信会有风险吗？", answer: "参与完全自愿。实名建言会向收件方披露身份。请先阅读表单隐私说明；如需建言，请使用学院公开渠道，只提供必要信息。" },
    { question: "独立学院能申请 WDOMS 吗？和专业认证有什么区别？", answer: "已有独立学院可作为核对先例。WDOMS 是院校名录，WCAME 负责国内临床医学专业认证，两者有各自的审核口径。" },
    { question: "我们的立场是什么？", answer: "坚持合法、理性、建设性和非对抗。我们尊重学院的评估和决策，建议从事实出发，通过学院公开渠道沟通。" },
    { question: "联署数据如何保障隐私？", answer: "本站不会上传你在文本框中编辑的内容。表单开放后，以表单隐私说明为准。公开站点与仓库仅发布汇总人数。" },
    { question: "页面数据如何更新？", answer: "维护者按实际汇总更新联署人数，依据官方名录复核院校状态。离线时显示内置快照。" }
  ],
  letterTemplate: `尊敬的学院领导、各位老师：

我是仁济学院【年级/专业，选填】的一名同学。我诚恳建议学院评估申请加入世界医学院校名录（WDOMS）的可行性。

一、现状与学生需求

按目前整理的资料，温州医科大学本部已被 WDOMS 收录，仁济学院本土临床医学项目尚未查到独立条目。计划申请境外执医资格的同学，通常需要核对毕业院校、医学项目和毕业年份。USMLE 相关的 ECFMG 路径还需查看条目的赞助方备注，PLAB 和澳大利亚 AMC 也各有要求。独立收录有助于境外机构查询院校资料，并为临床见习、联合培养和硕博申请提供核验依据。具体资格由各监管机构及项目方审定。

二、可行性与同类院校参照

建议以天津医科大学临床医学院、原新乡医学院三全学院（现豫北医学院）及辽宁何氏医学院为参照，核对院校类型、历史校名及名录条目。也可以同步复查中波联合医学项目在合作校条目中的记载，了解既有合作所积累的对接经验。WDOMS 名录与国内临床医学专业认证有各自的审核口径，建议分别向相关机构确认。

三、对学生和学院的长期价值

如果华东同类院校的独立条目仍较少，仁济学院率先完成收录，有机会让学生更早获得清晰的国际发展信息，也能让外部院校与申请者更便捷地了解学院的培养项目，为国际合作、招生和声誉积累提供可查证的基础。

四、建议的下一步

恳请学院协调教务及国际交流相关部门，通过 WDOMS 官方渠道核实申请条件、材料和费用，明确本土临床项目的申报主体。若符合条件，建议启动申请，并向同学说明可公开的进展与适用范围。

我尊重学院的评估和决策，希望以理性、建设性的方式共同推进此事。感谢学院和各位老师的阅读与考虑。

此致
敬礼

仁济学院医学生 敬上
【日期，选填】`
};

const byId = id => document.getElementById(id);
const isRecord = value => Boolean(value && typeof value === "object" && !Array.isArray(value));
const text = (value, fallback = "") => typeof value === "string" && value.trim() && !/TODO|\{\{.*\}\}/i.test(value) ? value.trim() : fallback;
const html = value => text(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const date = value => /^\d{4}-\d{2}-\d{2}$/.test(text(value)) ? value : "";
const idPattern = /^F\d{7}$/;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let data = FALLBACK_DATA;
let toastTimer;
let initialLetter = "";

function webUrl(value) {
  try {
    const url = new URL(text(value));
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch (error) {
    return "";
  }
}

function contactUrl(value) {
  const address = text(value).replace(/^mailto:/i, "");
  return /^[\w.%+-]+@[\w.-]+\.[a-z]{2,}$/i.test(address) ? "mailto:" + address : webUrl(value);
}

function setLink(id, url) {
  const link = byId(id);
  link.hidden = !url;
  if (url) link.href = url;
  else link.removeAttribute("href");
}

function rows(key) {
  return Array.isArray(data[key]) ? data[key].filter(isRecord) : FALLBACK_DATA[key];
}

function readStats() {
  const stats = data.stats;
  const count = Number.isSafeInteger(stats.currentSignatures) && stats.currentSignatures >= 0 ? stats.currentSignatures : 0;
  const target = Number.isSafeInteger(stats.targetSignatures) && stats.targetSignatures > 0 ? stats.targetSignatures : 500;
  return { count, target, progress: Math.min(100, Math.round(100 * count / target)), confirmed: stats.confirmed === true };
}

function statusInfo(key) {
  const school = data.schoolInfo[key];
  if (school.status === "LISTED") return { label: "已收录", english: "LISTED", kind: "listed" };
  if (school.status === "NOT_LISTED") return { label: "未收录", english: "NOT LISTED", kind: "not-listed" };
  return { label: "待核验", english: "UNVERIFIED", kind: "unknown" };
}

function lineIcon(checked) {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${checked ? "m5 12 4 4L19 6" : "M6 6l12 12M18 6 6 18"}"/></svg>`;
}

function render(fallback) {
  const verified = date(data.metadata.verifiedOn);
  const stats = readStats();
  const count = stats.count.toLocaleString("zh-CN");
  const target = stats.target.toLocaleString("zh-CN");

  ["mainCampus", "renjin"].forEach(key => {
    const status = statusInfo(key);
    const chip = byId(key + "Status");
    chip.className = "status-chip " + status.kind;
    chip.querySelector(".status-word").textContent = `${status.label} (${status.english})`;
  });
  byId("heroEvidence").textContent = verified ? "名录核验 · " + verified : "倡议资料快照 · 名录状态待复核";
  byId("sigCount").textContent = count;
  byId("sigTarget").textContent = target;
  byId("sigLabel").textContent = stats.confirmed ? "当前支持人数" : "示例计数 · 非实绩";
  byId("sigPct").textContent = stats.progress + "%";
  byId("sigProgress").style.width = stats.progress + "%";
  byId("sigTrack").setAttribute("aria-valuenow", stats.progress);
  byId("dataDate").textContent = date(data.metadata.lastUpdated) || "待更新";
  byId("offlineNote").hidden = !fallback;
  byId("stickySummary").textContent = `${stats.confirmed ? "联署进度" : "示例进度"} ${count} / ${target}`;

  const verificationLabel = verified || "待复核";
  byId("verifyDate").textContent = verificationLabel;
  byId("footerDate").textContent = verificationLabel;
  byId("precedentGrid").innerHTML = rows("precedents").filter(item => text(item.schoolName)).map(item => {
    const schoolId = text(item.faimer_id);
    const showId = verified && idPattern.test(schoolId);
    return `<article class="precedent-item"><div class="precedent-id">${verified ? (showId ? html(schoolId) : "已收录") : "候选记录 · 待复核"}</div><h4 class="precedent-name">${html(item.schoolName)}</h4><p class="precedent-detail">${html(item.detail)}</p></article>`;
  }).join("");

  const badge = value => typeof value === "boolean"
    ? `<span class="${value ? "badge-yes" : "badge-no"}">${lineIcon(value)}${value ? "已收录" : "未收录"}</span>`
    : "待核验";
  byId("peerTable").tBodies[0].innerHTML = rows("peerComparison").filter(item => text(item.institution)).map(item =>
    `<tr${item.highlight ? ' class="row-highlight"' : ""}><th scope="row">${html(item.institution)}</th><td>${badge(item.motherSchoolListed)}</td><td>${badge(item.independentListed)}</td><td>${html(item.region)}</td></tr>`
  ).join("");

  const voices = rows("voices").filter(item => text(item.content));
  byId("voicesGrid").innerHTML = voices.length ? voices.map(item =>
    `<figure class="voice-card"><blockquote class="voice-quote">${html(item.content)}</blockquote><figcaption class="voice-author">${html(item.author) || "匿名同学"}</figcaption></figure>`
  ).join("") : '<p class="section-desc">暂未发布留言。</p>';
  byId("voicesNote").textContent = data.voicesConfirmed === true ? "经授权发表的匿名留言。" : "以下为倡议资料中的示例寄语。";

  byId("faqAccordion").innerHTML = rows("faqItems").filter(item => text(item.question) && text(item.answer)).map((item, index) =>
    `<div class="accordion-item"><button class="accordion-trigger" type="button" aria-expanded="false" aria-controls="faq-answer-${index}"><span>${html(item.question)}</span><svg class="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="accordion-body" aria-hidden="true" id="faq-answer-${index}"><div class="accordion-inner"><p>${html(item.answer)}</p></div></div></div>`
  ).join("");

  const formUrl = webUrl(data.contactInfo.signUpFormUrl);
  setLink("signLink", formUrl);
  byId("formPending").hidden = Boolean(formUrl);
  const contactsVerified = data.contactInfo.schoolContactsVerified === true;
  setLink("deanMailBtn", contactsVerified && (contactUrl(data.contactInfo.deanUrl) || contactUrl(data.contactInfo.deanEmail)));
  setLink("academicMailBtn", contactsVerified && (contactUrl(data.contactInfo.academicAffairsUrl) || contactUrl(data.contactInfo.academicAffairsEmail)));
  byId("mailPending").hidden = !byId("deanMailBtn").hidden || !byId("academicMailBtn").hidden;
  const github = webUrl(data.contactInfo.githubUrl);
  setLink("githubLink", github && new URL(github).hostname === "github.com" ? github : "");

  const letter = byId("letterTextarea");
  const nextLetter = text(data.letterTemplate, FALLBACK_DATA.letterTemplate);
  if (letter.value === initialLetter && document.activeElement !== letter) letter.value = nextLetter;
  initialLetter = nextLetter;
  revealCards();
}

function showToast(message) {
  byId("toastMsg").textContent = message;
  byId("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => byId("toast").classList.remove("show"), 3000);
}

async function copyText(value) {
  if (navigator.clipboard && window.isSecureContext) {
    try { await navigator.clipboard.writeText(value); return true; } catch (error) {}
  }
  const originalFocus = document.activeElement;
  const helper = document.createElement("textarea");
  helper.className = "clipboard-helper";
  helper.value = value;
  helper.readOnly = true;
  document.body.appendChild(helper);
  try {
    helper.focus();
    helper.select();
    helper.setSelectionRange(0, helper.value.length);
    return document.execCommand("copy");
  } catch (error) {
    return false;
  } finally {
    helper.remove();
    if (originalFocus && originalFocus.focus) originalFocus.focus();
  }
}

function pageUrl() {
  const configured = webUrl(data.contactInfo.pageUrl);
  if (configured) return configured;
  return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : "";
}

function generatePoster() {
  const preview = byId("posterPreview");
  const canvas = byId("posterCanvas");
  const image = byId("posterImg");
  try {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    const tokens = getComputedStyle(document.documentElement);
    const token = name => tokens.getPropertyValue(name).trim();
    const fill = (content, x, y, font, color, maxWidth = 622) => {
      ctx.font = font;
      ctx.fillStyle = token(color);
      ctx.fillText(content, x, y, maxWidth);
    };
    const box = (color, x, y, width, height) => {
      ctx.fillStyle = token(color);
      ctx.fillRect(x, y, width, height);
    };
    const sans = token("--font-sans");
    const serif = token("--font-serif");
    const mono = token("--font-mono");
    const stats = readStats();
    box("--bg-base", 0, 0, 750, 1334);
    box("--color-navy", 0, 0, 750, 208);
    fill("WDOMS / 学生公共倡议", 64, 86, `700 30px ${sans}`, "--bg-card");
    fill("温州医科大学仁济学院", 64, 142, `24px ${sans}`, "--bg-card");
    fill("一张名录，", 64, 320, `700 47px ${serif}`, "--color-primary-text");
    fill("通向更广阔的医学世界", 64, 388, `700 47px ${serif}`, "--color-primary-text");
    box("--color-border", 64, 440, 622, 2);
    ["mainCampus", "renjin"].forEach((key, index) => {
      const state = statusInfo(key);
      const color = state.kind === "listed" ? "--color-success" : state.kind === "not-listed" ? "--color-action" : "--color-muted";
      const label = index ? "仁济学院本土临床" : "温州医科大学本部";
      fill(`${label}：${state.label} / ${state.english}`, 64, 512 + 56 * index, `26px ${mono}`, color);
    });
    fill("以同类院校先例为参照，推动学院评估申请。", 64, 660, `26px ${sans}`, "--color-body-text");
    fill("收录不等于专业认证或境外执业资格。", 64, 710, `24px ${sans}`, "--color-body-text");
    fill("理性 · 建设性 · 非对抗", 64, 760, `24px ${sans}`, "--color-muted");
    box("--bg-card", 64, 832, 622, 152);
    fill(`${stats.confirmed ? "联署进度" : "示例进度"}  ${stats.count} / ${stats.target}`, 96, 894, `700 30px ${sans}`, "--color-navy", 558);
    box("--color-border", 96, 934, 558, 8);
    box("--color-navy", 96, 934, 558 * stats.progress / 100, 8);
    fill("阅读倡议与参与方式", 64, 1080, `700 28px ${sans}`, "--color-navy");
    const url = pageUrl();
    if (url) {
      ctx.font = `23px ${mono}`;
      const lineCount = Math.max(1, Math.ceil(ctx.measureText(url).width / 622));
      const lineSize = Math.ceil(url.length / Math.min(4, lineCount));
      for (let offset = 0; offset < url.length; offset += lineSize) {
        fill(url.slice(offset, offset + lineSize), 64, 1128 + (offset / lineSize) * 32, `23px ${mono}`, "--color-navy");
      }
    } else {
      fill("离线预览 · 部署后显示公开页面网址", 64, 1128, `24px ${sans}`, "--color-muted");
    }
    fill("参考 search.wdoms.org · 名录核验：" + (date(data.metadata.verifiedOn) || "待复核"), 64, 1280, `21px ${sans}`, "--color-muted");
    let png;
    try { png = canvas.toDataURL("image/png"); } catch (error) { png = ""; }
    if (!png || !png.startsWith("data:image/png")) {
      canvas.hidden = false;
      image.hidden = true;
      byId("posterDownload").hidden = true;
      byId("posterHint").textContent = "当前浏览器无法导出 PNG，可截图保存预览。";
    } else {
      canvas.hidden = true;
      image.src = png;
      image.hidden = false;
      byId("posterDownload").href = png;
      byId("posterDownload").hidden = false;
      byId("posterHint").textContent = "微信内可长按图片保存；也可下载 PNG。";
    }
    preview.hidden = false;
    preview.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
    showToast(png && png.startsWith("data:image/png") ? "海报已生成" : "海报已生成，当前仅支持截图保存");
  } catch (error) {
    showToast("海报生成失败，可先复制推荐文案");
  }
}

let cardObserver;
function revealCards() {
  if (reducedMotion.matches || !("IntersectionObserver" in window)) return;
  if (cardObserver) cardObserver.disconnect();
  cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("await-reveal");
        cardObserver.unobserve(entry.target);
      }
    });
  });
  document.querySelectorAll(".precedent-item, .voice-card").forEach(card => {
    if (card.getBoundingClientRect().top >= window.innerHeight) card.classList.add("await-reveal");
    cardObserver.observe(card);
  });
}

function bindEvents() {
  const letter = byId("letterTextarea");
  byId("copyLetterBtn").addEventListener("click", async () => {
    if (!letter.value.trim()) { showToast("请先填写建言信"); return; }
    if (await copyText(letter.value)) showToast("建言信全文已复制");
    else { letter.focus(); letter.select(); showToast("未能自动复制，可长按文本手动复制"); }
  });
  byId("copyShareTextBtn").addEventListener("click", async () => {
    const url = pageUrl();
    const message = "【WDOMS 倡议 · 仁济】支持学院评估申请加入世界医学院校名录。让学生更早了解国际发展路径，也为学院国际合作与招生提供可查证的名录信息。" + (url ? "\n了解与参与：" + url : "");
    if (await copyText(message)) showToast(url ? "推荐文案与网址已复制" : "推荐文案已复制；离线版无公开网址");
    else {
      const manual = byId("manualShare");
      manual.hidden = false;
      manual.value = message;
      manual.focus();
      manual.select();
      showToast("未能自动复制，可长按文本手动复制");
    }
  });
  byId("genPosterBtn").addEventListener("click", generatePoster);
  const accordion = byId("faqAccordion");
  accordion.addEventListener("click", event => {
    const trigger = event.target.closest(".accordion-trigger");
    if (!trigger) return;
    const shouldOpen = trigger.getAttribute("aria-expanded") === "false";
    accordion.querySelectorAll(".accordion-trigger").forEach(button => {
      const open = button === trigger && shouldOpen;
      button.setAttribute("aria-expanded", String(open));
      byId(button.getAttribute("aria-controls")).setAttribute("aria-hidden", String(!open));
      button.parentElement.classList.toggle("open", open);
    });
  });
  const mobile = window.matchMedia("(max-width: 600px)");
  const bar = byId("stickyBar");
  let queued = false;
  function updateSticky() {
    const hero = byId("hero").getBoundingClientRect();
    const action = byId("action").getBoundingClientRect();
    const show = mobile.matches && hero.bottom <= byId("topNav").offsetHeight && (action.top >= window.innerHeight || action.bottom <= 0);
    bar.classList.toggle("visible", show);
    bar.setAttribute("aria-hidden", String(!show));
    bar.querySelector("a").tabIndex = show ? 0 : -1;
    queued = false;
  }
  function scheduleSticky() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateSticky);
  }
  window.addEventListener("scroll", scheduleSticky, { passive: true });
  window.addEventListener("resize", scheduleSticky);
  scheduleSticky();
  return scheduleSticky;
}

async function loadData() {
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  let timer;
  try {
    const timeout = new Promise((resolve, reject) => {
      timer = setTimeout(() => {
        if (controller) controller.abort();
        reject(new Error("Data request timed out"));
      }, 3500);
    });
    const request = fetch("./data.json", { cache: "no-cache", signal: controller ? controller.signal : undefined }).then(response => {
      if (!response.ok) throw new Error("Data request failed");
      return response.json();
    });
    const remote = await Promise.race([request, timeout]);
    if (!isRecord(remote)) return false;
    const merged = Object.assign({}, FALLBACK_DATA, remote);
    ["metadata", "stats", "contactInfo"].forEach(key => {
      merged[key] = Object.assign({}, FALLBACK_DATA[key], isRecord(remote[key]) ? remote[key] : {});
    });
    merged.schoolInfo = {};
    Object.keys(FALLBACK_DATA.schoolInfo).forEach(key => {
      const school = isRecord(remote.schoolInfo) ? remote.schoolInfo[key] : null;
      merged.schoolInfo[key] = Object.assign({}, FALLBACK_DATA.schoolInfo[key], isRecord(school) ? school : {});
    });
    data = merged;
    return true;
  } catch (error) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

render(true);
const updateSticky = bindEvents();
if (location.protocol !== "file:" && typeof fetch === "function") {
  loadData().then(loaded => {
    if (loaded) { render(false); updateSticky(); }
  });
}
