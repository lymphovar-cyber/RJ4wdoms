"use strict";

const FALLBACK_DATA = {
  metadata: { lastUpdated: "2026-12-06", verifiedOn: "2026-12-05", source: "search.wdoms.org" },
  stats: { currentSignatures: null, confirmed: false },
  schoolInfo: {
    mainCampus: { name: "温州医科大学本部", faimer_id: "F0000395", status: "LISTED" },
    renjin: { name: "温州医科大学仁济学院", faimer_id: null, status: "NOT_LISTED" }
  },
  contactInfo: {
    signatureApiUrl: "https://rj4wdoms-api.acretiondisk.top/api/signatures",
    publicSignatureApiUrl: "https://rj4wdoms-api.acretiondisk.top/api/signatures",
    backupSignatureApiUrl: "https://rj4wdoms-signatures.anacretiondisk.workers.dev/api/signatures",
    schoolContactsVerified: false,
    deanEmail: null,
    academicAffairsUrl: "https://jwc.wmu.edu.cn/bgpt/lxwm.htm",
    signUpFormUrl: null,
    githubUrl: "https://github.com/lymphovar-cyber/RJ4wdoms",
    pageUrl: "https://lymphovar-cyber.github.io/RJ4wdoms/"
  },
  precedents: [
    { schoolName: "天津医科大学临床医学院", faimer_id: "F0005888", detail: "现役独立学院的独立收录先例。" },
    { schoolName: "豫北医学院（原新乡医学院三全学院）", sourceUrl: "https://www.sqmc.edu.cn/2018/0424/c3157a58882/page.htm", detail: "据学校公开资料，三全学院于 2018 年加入名录，2025 年转设为豫北医学院。" },
    { schoolName: "辽宁何氏医学院", faimer_id: "F0004529", detail: "民办医学院校参照。" }
  ],
  peerComparison: [
    ["温州医科大学仁济学院", "华东（浙江）"], ["南方医科大学康达学院", "华南（广东）"],
    ["安徽医科大学临床医学院", "华东（安徽）"], ["河北医科大学临床医学院", "华北（河北）"],
    ["昆明医科大学海源学院", "西南（云南）"], ["天津医科大学临床医学院", "华北（天津）", true],
    ["新乡医学院三全学院（现豫北医学院）", "华中（河南）", true, 2018]
  ].map(([institution, region, listed, year_listed]) => ({ institution, region, independentListed: Boolean(listed), highlight: Boolean(listed), year_listed })),
  voices: [],
  faqItems: [
    { question: "签名后需要向学院发建言信吗？", answer: "寄信由你自行决定。个人签名可在本页生成和复制。若选择向学院实名建言，收件方会看到你主动填写的身份信息。" },
    { question: "独立学院能申请 WDOMS 吗？和专业认证有什么区别？", answer: "已有独立学院可作为核对先例。WDOMS 是院校名录，WCAME 负责国内临床医学专业认证，两者有各自的审核口径。" },
    { question: "我们的立场是什么？", answer: "我们秉持合法、理性、尊重与建设性的沟通原则，充分尊重学院的统筹评估与决策，建议以可核查的事实和同类院校先例为依据，通过学院官方公开渠道开展良性沟通。" },
    { question: "署名和留言会公开吗？如何撤回？", answer: "新版表单提交的留言会公开。已同意公开署名的参与者会显示署名和身份，其余留言以匿名显示。旧留言保持私密。撤回签名时，该记录的公开署名和留言也会移除。" },
    { question: "页面数据如何更新？", answer: "维护者依据官方名录复核院校状态。在线签名开启后，由签名数据库提供当前有效提交数。" }
  ],
  letterTemplate: `尊敬的学院领导、各位老师：

我关注仁济学院本土临床医学项目的发展，诚恳建议学院评估申请加入世界医学院校名录（WDOMS）的可行性。

一、现状与学生需求

按目前整理的资料，温州医科大学本部已被 WDOMS 收录，仁济学院本土临床医学项目尚未查到独立条目。计划申请境外执医资格的同学，通常需要核对毕业院校、医学项目和毕业年份。USMLE 相关的 ECFMG 路径还需查看条目的赞助方备注，PLAB 和澳大利亚 AMC 也各有要求。独立收录有助于境外机构查询院校资料，并为临床见习、联合培养和硕博申请提供核验依据。具体资格由各监管机构及项目方审定。

二、可行性与同类院校参照

建议以天津医科大学临床医学院、原新乡医学院三全学院（现豫北医学院）及辽宁何氏医学院为参照，核对院校类型、历史校名及名录条目。也可以同步复查中波联合医学项目在合作校条目中的记载，了解既有合作所积累的对接经验。WDOMS 名录与国内临床医学专业认证有各自的审核口径，建议分别向相关机构确认。

三、对学生和学院的长期价值

如果华东同类院校的独立条目仍较少，仁济学院率先完成收录，有机会让学生更早获得清晰的国际发展信息，也能让外部院校与申请者更便捷地了解学院的培养项目，为国际合作、招生和声誉积累提供可查证的基础。

四、建议的下一步

恳请学院协调教务及国际交流相关部门，通过 WDOMS 官方渠道核实申请条件、材料和费用，明确本土临床项目的申报主体。若符合条件，建议启动申请，并向师生说明相关进展与适用范围。

我尊重学院的评估和决策，希望以理性、建设性的方式共同推进此事。感谢学院和各位老师的阅读与考虑。

此致
敬礼

仁济学院学生与校友倡议参与者 敬上`
};

const byId = id => document.getElementById(id);
const defaultDeanUrl = byId("deanMailBtn").href;
const isRecord = value => Boolean(value && typeof value === "object" && !Array.isArray(value));
const text = (value, fallback = "") => typeof value === "string" && value.trim() && !/TODO|\{\{.*\}\}/i.test(value) ? value.trim() : fallback;
const html = value => text(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
const idPattern = /^F\d{7}$/;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let data = FALLBACK_DATA;
let toastTimer;
let initialLetter = "";
let signatureTotal = null;
let signatureRequestVersion = 0;
const TOKEN_FORMAT = /^[a-f0-9]{64}$/;

function renderOpenLetter(letter) {
  const body = byId("openLetterBody");
  const paragraphs = letter.split(/\r?\n[ \t]*\r?\n/).map(block => {
    const heading = /^[一二三四五六七八九十]+、[^\r\n]+$/.test(block);
    const element = document.createElement(heading ? "h3" : "p");
    element.textContent = block;
    return element;
  });
  body.replaceChildren(...paragraphs);
}

function bindHeroBackground() {
  const hero = byId("hero");
  const images = Array.from(hero.querySelectorAll(".hero-photo img"));

  function update() {
    const ready = images.every(image => image.complete && image.naturalWidth);
    hero.classList.toggle("hero-rotates", ready && !reducedMotion.matches);
    hero.classList.toggle("hero-paused", document.hidden);
  }

  images.forEach(image => {
    image.addEventListener("load", update);
    image.addEventListener("error", update);
  });
  document.addEventListener("visibilitychange", update);
  if (reducedMotion.addEventListener) reducedMotion.addEventListener("change", update);
  else if (reducedMotion.addListener) reducedMotion.addListener(update);
  update();
}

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

function signatureEndpoint(value = data.contactInfo.signatureApiUrl) {
  if (location.protocol === "file:" || !window.isSecureContext || !window.crypto || typeof fetch !== "function") return "";
  try {
    const url = new URL(text(value));
    const local = url.protocol === "http:" && location.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(location.hostname) && url.hostname === location.hostname;
    return (url.protocol === "https:" || local) && !url.username && !url.password && !url.search && !url.hash &&
      url.pathname === "/api/signatures" ? url.href : "";
  } catch {
    return "";
  }
}

function signatureEndpoints() {
  return Array.from(new Set([
    signatureEndpoint(data.contactInfo.signatureApiUrl),
    signatureEndpoint(data.contactInfo.backupSignatureApiUrl)
  ].filter(Boolean)));
}

function publicSignatureEndpoints() {
  return Array.from(new Set([
    signatureEndpoint(data.contactInfo.publicSignatureApiUrl),
    ...signatureEndpoints()
  ].filter(Boolean)));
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

function readSignatureCount() {
  if (signatureEndpoint()) return signatureTotal;
  const { currentSignatures, confirmed } = data.stats;
  return confirmed && Number.isSafeInteger(currentSignatures) && currentSignatures >= 0 ? currentSignatures : null;
}

function statusInfo(key) {
  const school = data.schoolInfo[key];
  if (school.status === "LISTED") return { label: "已收录", english: "LISTED", kind: "listed" };
  if (school.status === "NOT_LISTED") return { label: "未收录", english: "", kind: "not-listed" };
  return { label: "待核验", english: "UNVERIFIED", kind: "unknown" };
}

function lineIcon(checked) {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${checked ? "m5 12 4 4L19 6" : "M6 6l12 12M18 6 6 18"}"/></svg>`;
}

function renderSignatureCount() {
  const count = readSignatureCount();
  const formatted = count === null ? "" : count.toLocaleString("zh-CN");
  byId("signatureProgress").hidden = count === null;
  byId("sigCount").textContent = formatted;
  byId("stickySummary").textContent = count === null ? "仁济 WDOMS 倡议" : `当前有 ${formatted} 份有效签名`;
}

function render() {

  ["mainCampus", "renjin"].forEach(key => {
    const status = statusInfo(key);
    const chip = byId(key + "Status");
    chip.className = "status-chip " + status.kind;
    chip.querySelector(".status-word").textContent = status.english ? `${status.label} (${status.english})` : status.label;
  });
  renderSignatureCount();

  byId("precedentGrid").innerHTML = rows("precedents").filter(item => text(item.schoolName)).map(item => {
    const schoolId = text(item.faimer_id);
    const source = idPattern.test(schoolId) ? `https://search.wdoms.org/home/SchoolDetail/${schoolId}` : webUrl(item.sourceUrl);
    const link = source ? `<a class="precedent-id" href="${html(source)}" target="_blank" rel="noopener">${idPattern.test(schoolId) ? `WDOMS ${schoolId}` : "查看院校资料"}</a>` : "";
    return `<article class="precedent-item"><h4 class="precedent-name">${html(item.schoolName)}</h4>${link}<p class="precedent-detail">${html(item.detail)}</p></article>`;
  }).join("");

  const badge = (value, year) => {
    if (typeof value !== "boolean") return "未确认";
    const listedLabel = Number.isInteger(year) ? `${year} 年收录` : "已收录";
    return `<span class="${value ? "badge-yes" : "badge-no"}">${lineIcon(value)}${value ? listedLabel : "未查到条目"}</span>`;
  };
  byId("peerTable").tBodies[0].innerHTML = rows("peerComparison").filter(item => text(item.institution)).map(item =>
    `<tr${item.highlight ? ' class="row-highlight"' : ""}><th scope="row">${html(item.institution)}</th><td>${badge(item.independentListed, item.year_listed)}</td><td>${html(item.region)}</td></tr>`
  ).join("");

  const voices = data.voicesConfirmed === true ? rows("voices").filter(item => text(item.content)) : [];
  byId("voices").hidden = !voices.length;
  byId("voicesGrid").innerHTML = voices.map(item =>
    `<figure class="voice-card"><blockquote class="voice-quote">${html(item.content)}</blockquote><figcaption class="voice-author">${html(item.author) || "匿名同学"}</figcaption></figure>`
  ).join("");

  byId("faqAccordion").innerHTML = rows("faqItems").filter(item => text(item.question) && text(item.answer)).map((item, index) =>
    `<div class="accordion-item"><button class="accordion-trigger" type="button" aria-expanded="false" aria-controls="faq-answer-${index}"><span>${html(item.question)}</span><svg class="accordion-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button><div class="accordion-body" aria-hidden="true" id="faq-answer-${index}"><div class="accordion-inner"><p>${html(item.answer)}</p></div></div></div>`
  ).join("");

  const contactsVerified = data.contactInfo.schoolContactsVerified === true;
  setLink("deanMailBtn", (contactsVerified && (contactUrl(data.contactInfo.deanUrl) || contactUrl(data.contactInfo.deanEmail))) || defaultDeanUrl);
  setLink("academicMailBtn", contactsVerified && contactUrl(data.contactInfo.academicAffairsEmail) || webUrl(data.contactInfo.academicAffairsUrl));

  const letter = byId("letterTextarea");
  const nextLetter = text(data.letterTemplate, FALLBACK_DATA.letterTemplate);
  if (letter.value === initialLetter && document.activeElement !== letter) letter.value = nextLetter;
  if (initialLetter !== nextLetter) renderOpenLetter(nextLetter);
  initialLetter = nextLetter;
  revealCards();
}

function showToast(message) {
  byId("toastMsg").textContent = message;
  byId("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => byId("toast").classList.remove("show"), 3000);
}

async function requestSignatures(endpoint, method = "GET", payload) {
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  let timer;
  try {
    const request = fetch(endpoint, {
      method,
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: controller ? controller.signal : undefined,
      ...(payload ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) } : {})
    }).then(async response => ({ status: response.status, ok: response.ok, data: await response.json() }));
    const timeout = new Promise((resolve, reject) => {
      timer = setTimeout(() => {
        if (controller) controller.abort();
        reject(new Error("Signature request timed out"));
      }, 8000);
    });
    return await Promise.race([request, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

async function requestWithFallback(endpoints, method = "GET", payload, queryParams) {
  let lastError;
  for (let i = 0; i < endpoints.length; i++) {
    const url = new URL(endpoints[i]);
    if (queryParams) {
      for (const [k, v] of Object.entries(queryParams)) url.searchParams.set(k, String(v));
    }
    try {
      const response = await requestSignatures(url.href, method, payload);
      if (i + 1 < endpoints.length && (response.status === 502 || response.status === 503)) continue;
      return response;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Signature endpoint unavailable");
}

async function requestPublicSignatures(offset) {
  const endpoints = publicSignatureEndpoints();
  for (const endpoint of endpoints) {
    const url = new URL(endpoint);
    url.searchParams.set("view", "public");
    url.searchParams.set("offset", String(offset));
    try {
      const { ok, data: result } = await requestSignatures(url.href);
      if (ok && Array.isArray(result?.signatures) && typeof result.more === "boolean") return result;
    } catch {
      // Try the next address for the same public records.
    }
  }
  throw new Error("List unavailable");
}

function updateSignatureTotal(total) {
  if (!Number.isSafeInteger(total) || total < 0) return false;
  signatureTotal = total;
  renderSignatureCount();
  return true;
}

async function refreshSignatureTotal() {
  const endpoints = signatureEndpoints();
  if (!endpoints.length) return;
  const version = signatureRequestVersion;
  try {
    const response = await requestWithFallback(endpoints);
    if (version === signatureRequestVersion && response.ok) updateSignatureTotal(response.data?.total);
  } catch {
    // The signature form can still retry independently of the counter.
  }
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

function loadPosterImage(path) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = path;
  });
}

async function generatePoster() {
  const preview = byId("posterPreview");
  const canvas = byId("posterCanvas");
  const image = byId("posterImg");
  const download = byId("posterDownload");
  const hint = byId("posterHint");
  const button = byId("genPosterBtn");
  if (button.disabled) return;
  button.disabled = true;
  try {
    const seal = byId("hero").querySelector(".hero-identity img");
    const qr = await loadPosterImage("assets/appeal-qr.png");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Canvas unavailable");
    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-site").trim();
    await waitForArtworkFont("学生发起的建言倡议支持仁济学院评估加入 WDOMS让境外机构通过世界医学院校名录查到仁济的医学教育信息。扫码阅读·参与联署");
    const paper = "#fbf6ef";
    const wine = "#80293d";
    const ink = "#241d22";
    const drawText = (content, y, font, color) => {
      context.font = "900 " + font;
      context.fillStyle = color;
      context.fillText(content, 375, y);
    };
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = paper;
    context.fillRect(0, 0, 750, 1334);
    context.strokeStyle = "#d8bbc0";
    context.lineWidth = 2;
    context.strokeRect(28, 28, 694, 1278);
    context.fillStyle = wine;
    context.fillRect(0, 0, 750, 12);
    context.fillRect(0, 1322, 750, 12);
    if (seal?.naturalWidth) {
      context.save();
      context.beginPath();
      context.arc(375, 145, 49, 0, 2 * Math.PI);
      context.clip();
      context.drawImage(seal, 326, 96, 98, 98);
      context.restore();
    }
    drawText("学生发起的建言倡议", 249, "28px " + font, wine);
    drawText("支持仁济学院", 363, "73px " + font, ink);
    drawText("评估加入 WDOMS", 455, "65px " + font, wine);
    context.fillStyle = "#cc9ba7";
    context.fillRect(347, 528, 56, 3);
    drawText("让境外机构通过世界医学院校名录", 590, "32px " + font, ink);
    drawText("查到仁济的医学教育信息。", 643, "32px " + font, ink);
    context.fillStyle = "#ffffff";
    context.fillRect(185, 722, 380, 380);
    context.imageSmoothingEnabled = false;
    context.drawImage(qr, 215, 752, 320, 320);
    context.imageSmoothingEnabled = true;
    drawText("扫码阅读倡议 · 参与联署", 1185, "32px " + font, wine);

    let png = "";
    try { png = canvas.toDataURL("image/png"); } catch {}
    const exported = png.startsWith("data:image/png");
    canvas.hidden = exported;
    image.hidden = !exported;
    download.hidden = !exported;
    if (exported) {
      image.src = png;
      download.href = png;
    } else {
      download.removeAttribute("href");
    }
    hint.textContent = exported ? "微信内可长按图片保存，也可下载 PNG。" : "当前浏览器无法导出 PNG，可截图保存。";
    preview.hidden = false;
    preview.scrollIntoView({ block: "nearest", behavior: reducedMotion.matches ? "auto" : "smooth" });
  } catch {
    showToast("海报生成失败，可重试或复制推荐文案");
  } finally {
    button.disabled = false;
  }
}

const RECEIPT_TEXT = [
  "温州医科大学仁济学院", "WDOMS · 学生联署倡议", "签署凭证",
  "提交时间 · 北京时间", "SHA-256 记录哈希", "扫码查看倡议"
];

function signatureTimestamp(createdAt) {
  const shanghai = new Date(createdAt + 8 * 60 * 60 * 1000);
  return shanghai.toISOString().slice(0, 23).replace("T", " ") + " UTC+8";
}

async function waitForArtworkFont(characters) {
  if (!document.fonts) return;
  let timer;
  try {
    await Promise.race([
      document.fonts.load('900 32px "Noto Sans SC"', characters),
      new Promise(resolve => { timer = setTimeout(resolve, 4500); })
    ]);
  } catch {} finally {
    clearTimeout(timer);
  }
}

async function drawSignatureReceipt(canvas, receipt) {
  const timestamp = signatureTimestamp(receipt.createdAt);
  const [qr] = await Promise.all([
    loadPosterImage("assets/appeal-qr.png"),
    waitForArtworkFont(RECEIPT_TEXT.join("") + receipt.name + timestamp + receipt.recordHash)
  ]);
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable");
  const font = getComputedStyle(document.documentElement).getPropertyValue("--font-site").trim();
  const wine = "#80293d";
  const ink = "#241d22";
  const muted = "#5c4b54";
  const rect = (x, y, width, height, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  };
  const line = (value, x, y, size, color) => {
    ctx.font = "900 " + size + "px " + font;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y);
  };

  ctx.direction = "ltr";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  rect(0, 0, 1200, 800, "#fbf6ef");
  rect(0, 0, 1200, 14, wine);
  rect(72, 73, 6, 105, wine);
  line(RECEIPT_TEXT[0], 101, 97, 29, ink);
  line(RECEIPT_TEXT[1], 101, 152, 21, muted);
  ctx.textAlign = "right";
  line(RECEIPT_TEXT[2], 1128, 97, 35, wine);
  ctx.textAlign = "left";
  rect(72, 211, 1056, 2, "#d8bbc0");

  let nameLines = [receipt.name];
  let size = 108;
  const characters = Array.from(receipt.name);
  while (size >= 40) {
    ctx.font = "900 " + size + "px " + font;
    nameLines = [];
    let current = "";
    for (const character of characters) {
      if (current && ctx.measureText(current + character).width > 1024) {
        nameLines.push(current);
        current = "";
      }
      current += character;
    }
    if (current) nameLines.push(current);
    if (nameLines.length <= 2 || size === 40) break;
    size = Math.max(40, size - 4);
  }
  ctx.direction = "inherit";
  const rowHeight = size * 1.15;
  nameLines.forEach((name, index) => line(name, 72, 364 + (index - (nameLines.length - 1) / 2) * rowHeight, size, wine));
  ctx.direction = "ltr";

  rect(72, 499, 1056, 2, "#d8bbc0");
  line(RECEIPT_TEXT[3], 72, 553, 20, muted);
  line(timestamp, 72, 593, 30, ink);
  line(RECEIPT_TEXT[4], 72, 653, 20, muted);
  line(receipt.recordHash.slice(0, 32), 72, 692, 25, ink);
  line(receipt.recordHash.slice(32), 72, 728, 25, ink);
  rect(970, 541, 158, 158, "#ffffff");
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(qr, 981, 552, 136, 136);
  ctx.imageSmoothingEnabled = true;
  ctx.textAlign = "center";
  line(RECEIPT_TEXT[5], 1049, 730, 18, muted);
}

function bindReceiptPreview(getSignature) {
  const section = byId("signatureReceipt");
  const button = byId("previewReceipt");
  const preview = byId("receiptPreview");
  const canvas = byId("receiptCanvas");
  const image = byId("receiptImage");
  const download = byId("receiptDownload");
  const status = byId("receiptStatus");
  let activeToken = "";
  let revision = 0;

  function reset() {
    revision++;
    button.disabled = false;
    button.setAttribute("aria-expanded", "false");
    button.textContent = "查看签署凭证";
    preview.hidden = canvas.hidden = image.hidden = download.hidden = true;
    image.removeAttribute("src");
    download.removeAttribute("href");
    status.textContent = "";
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  }

  button.addEventListener("click", async () => {
    if (!preview.hidden) {
      reset();
      return;
    }
    const { endpoints, token } = getSignature();
    if (!endpoints.length || !token) return;
    const current = ++revision;
    button.disabled = true;
    status.textContent = "正在生成签署凭证…";
    try {
      const { ok, data: receipt } = await requestWithFallback(endpoints, "POST", { token }, { view: "receipt" });
      if (current !== revision) return;
      if (!ok || typeof receipt?.name !== "string" || !receipt.name ||
          !Number.isSafeInteger(receipt.createdAt) || !TOKEN_FORMAT.test(receipt.recordHash || "")) {
        status.textContent = "当前无法取得这份签署凭证，请确认签名仍然有效。";
        return;
      }
      const artwork = document.createElement("canvas");
      artwork.width = canvas.width;
      artwork.height = canvas.height;
      await drawSignatureReceipt(artwork, receipt);
      if (current !== revision) return;
      let png = "";
      try { png = artwork.toDataURL("image/png"); } catch {}
      const exported = png.startsWith("data:image/png");
      if (exported) {
        image.src = download.href = png;
      } else {
        canvas.getContext("2d").drawImage(artwork, 0, 0);
      }
      image.hidden = download.hidden = !exported;
      canvas.hidden = exported;
      preview.hidden = false;
      button.setAttribute("aria-expanded", "true");
      button.textContent = "收起签署凭证";
      status.textContent = exported ? "" : "当前浏览器无法下载 PNG，可以截图保存。";
    } catch {
      if (current === revision) status.textContent = "暂时无法生成凭证，可以稍后重试。";
    } finally {
      if (current === revision) button.disabled = false;
    }
  });

  return token => {
    if (token !== activeToken) {
      reset();
      activeToken = token;
    }
    section.hidden = !token;
  };
}

function bindPublicSignatures(fields) {
  const PREVIEW_COUNT = 4;
  const panel = byId("publicSignatures");
  const list = byId("publicList");
  const status = byId("publicListStatus");
  const toggle = byId("publicListToggle");
  const more = byId("publicListMore");
  const labels = new Map(Array.from(fields.querySelectorAll('input[name="identity"]'), input =>
    [input.value, input.closest("label").textContent.trim()]
  ));
  labels.set("student", "本校在读学生");
  let revision = 0;
  let items = [];
  let hasMore = false;
  let expanded = false;
  let failed = false;

  function renderRow(signature) {
    const row = document.createElement("li");
    const name = document.createElement("strong");
    const identity = document.createElement("span");
    name.dir = "auto";
    name.textContent = signature.name;
    identity.dir = "auto";
    identity.textContent = signature.identity === "custom"
      ? signature.customIdentity || ""
      : labels.get(signature.identity) || "";
    row.append(name, identity);
    if (typeof signature.message === "string" && signature.message) {
      const message = document.createElement("p");
      message.className = "public-signature-message";
      message.dir = "auto";
      message.textContent = signature.message;
      row.append(message);
    }
    return row;
  }

  function renderItems() {
    const visible = expanded ? items : items.slice(0, PREVIEW_COUNT);
    list.replaceChildren(...visible.map(renderRow));
    const canExpand = items.length > PREVIEW_COUNT || hasMore;
    toggle.hidden = !canExpand;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.textContent = expanded ? "收起名单" : "查看全部";
    if (!failed) {
      status.textContent = items.length ? "" : "还没有公开署名或留言。";
      more.hidden = !expanded || !hasMore;
      more.textContent = "加载更多";
    }
  }

  async function load(reset) {
    if (panel.hidden) return;
    const current = ++revision;
    if (reset) {
      items = [];
      hasMore = false;
      failed = false;
      list.textContent = "";
      more.hidden = true;
      toggle.hidden = true;
    }
    more.disabled = true;
    toggle.disabled = true;
    status.textContent = "正在读取联署名单…";
    try {
      const result = await requestPublicSignatures(items.length);
      if (current !== revision) return;
      items.push(...result.signatures);
      hasMore = result.more;
      failed = false;
      renderItems();
    } catch {
      if (current !== revision) return;
      failed = true;
      status.textContent = "暂时无法读取联署名单。";
      more.hidden = false;
      more.textContent = "重试";
    } finally {
      if (current === revision) {
        more.disabled = false;
        toggle.disabled = false;
      }
    }
  }

  toggle.addEventListener("click", () => {
    expanded = !expanded;
    renderItems();
  });
  more.addEventListener("click", () => load(items.length === 0));
  return () => load(true);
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

function bindSignatureForm() {
  const signatureForm = byId("signatureForm");
  const output = byId("signatureOutput");
  const fields = signatureForm.querySelector("fieldset");
  const customIdentityField = byId("customIdentityField");
  const customIdentityInput = byId("customIdentity");
  const customIdentityCount = byId("customIdentityCount");
  const customIdentityOption = fields.querySelector('input[value="custom"]');
  const nameInput = byId("signName");
  const nameCount = byId("signNameCount");
  const anonymousInput = byId("signAnonymous");
  const messageInput = byId("signMessage");
  const messageCount = byId("signMessageCount");
  const publicListingInput = byId("signPublic");
  const refreshPublicList = bindPublicSignatures(fields);
  const submit = byId("submitSignature");
  const status = byId("signatureStatus");
  const management = byId("signatureManagement");
  const code = byId("withdrawCode");
  const withdraw = byId("withdrawSignature");
  const copyCode = byId("copyWithdrawCode");
  const LEGACY_STORAGE_KEYS = [
    "rj4wdoms:signature:https://rj4wdoms-signatures.anacretiondisk.workers.dev/api/signatures"
  ];
  let endpoint = "";
  let loadedEndpointKey = "";
  let storageKey = "";
  let receipt = null;
  let busy = false;
  const updateReceiptPreview = bindReceiptPreview(() => ({ endpoints: signatureEndpoints(), token: receipt?.token }));

  function parseStoredReceipt(raw) {
    try {
      const stored = JSON.parse(raw);
      return TOKEN_FORMAT.test(stored?.token) && (stored.expiresAt === null || stored.expiresAt > Date.now()) ? stored : null;
    } catch {
      return null;
    }
  }

  function loadReceipt() {
    try {
      const primary = parseStoredReceipt(localStorage.getItem(storageKey));
      if (primary) return primary;
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        if (legacyKey === storageKey) continue;
        const legacy = parseStoredReceipt(localStorage.getItem(legacyKey));
        if (legacy) {
          localStorage.setItem(storageKey, JSON.stringify(legacy));
          return legacy;
        }
      }
      return null;
    } catch {
      return null;
    }
  }

  function saveReceipt(next) {
    receipt = next;
    try {
      if (receipt) {
        localStorage.setItem(storageKey, JSON.stringify(receipt));
      } else {
        localStorage.removeItem(storageKey);
        LEGACY_STORAGE_KEYS.forEach(key => localStorage.removeItem(key));
      }
    } catch {
      // Keep the receipt available in this page when storage is blocked.
    }
  }

  function updateCounters() {
    const customLen = [...customIdentityInput.value.trim()].length;
    customIdentityCount.textContent = `${customLen} / 8`;
    customIdentityCount.classList.toggle("over-limit", customLen > 8);
    const nameLen = anonymousInput.checked ? 0 : nameInput.value.length;
    nameCount.textContent = `${nameLen} / 40`;
    nameCount.hidden = anonymousInput.checked;
    const msgLen = messageInput.value.length;
    messageCount.textContent = `${msgLen} / 500`;
    messageCount.classList.toggle("over-limit", msgLen > 500);
  }

  function validateCustomIdentity() {
    const value = customIdentityInput.value.trim();
    const valid = !customIdentityOption.checked ||
      (value && [...value].length <= 8 && !/[\x00-\x1f\x7f-\x9f]/.test(value));
    customIdentityInput.setCustomValidity(valid ? "" : "请填写有效的自定义身份，最多 8 个字。");
    return Boolean(valid);
  }

  function renderControls() {
    const signed = Boolean(receipt?.expiresAt && receipt.expiresAt > Date.now());
    const anonymous = anonymousInput.checked;
    const locked = busy || signed;
    fields.disabled = messageInput.disabled = anonymousInput.disabled = submit.disabled = locked;
    const customSelected = customIdentityOption.checked;
    customIdentityField.hidden = customIdentityInput.disabled = !customSelected;
    customIdentityInput.required = customSelected;
    validateCustomIdentity();
    nameInput.required = !anonymous;
    nameInput.disabled = publicListingInput.disabled = locked || anonymous;
    byId("signatureNameRequired").hidden = anonymous;
    byId("publicListConsent").hidden = !endpoint || anonymous;
    code.disabled = withdraw.disabled = copyCode.disabled = busy;
    submit.textContent = signed ? "已提交签名" : endpoint ? "提交签名" : "生成并复制签名";
    updateCounters();
    updateReceiptPreview(signed && endpoint ? receipt.token : "");
  }

  function updateMode() {
    const endpoints = signatureEndpoints();
    endpoint = endpoints[0] || "";
    const publicEndpoints = publicSignatureEndpoints();
    const formUrl = endpoint ? "" : webUrl(data.contactInfo.signUpFormUrl);
    setLink("signLink", formUrl);
    management.hidden = !endpoint;
    byId("publicSignatures").hidden = !publicEndpoints.length;
    byId("messageVisibility").hidden = !endpoint;
    byId("formPending").textContent = endpoint
      ? "提交即同意由倡议维护者将联署资料保存在 Cloudflare。匿名联署无需填写署名。有效记录保留 180 天，可凭撤回码提前撤回。到期或撤回后，Cloudflare 的恢复历史仍可能短期保留记录。"
      : formUrl ? "个人签名只在本机生成。参加集中联署，请到表单提交并阅读隐私说明。"
        : "站点目前未开放集中收集。可以生成个人签名，自行保留或分享。";
    const endpointKey = `${endpoints.join("|")}::${publicEndpoints.join("|")}`;
    if (endpoint) {
      storageKey = `rj4wdoms:signature:${endpoint}`;
      receipt = loadReceipt();
      if (receipt) {
        code.value = receipt.token;
        status.textContent = receipt.expiresAt ? "此浏览器已有签名记录。" : "上次提交结果未确认，可重试或用原撤回码撤回。";
      }
      if (endpointKey !== loadedEndpointKey) {
        refreshSignatureTotal();
      }
    }
    if (publicEndpoints.length && endpointKey !== loadedEndpointKey) {
      refreshPublicList();
    }
    loadedEndpointKey = endpointKey;
    renderControls();
  }

  signatureForm.addEventListener("input", () => {
    output.hidden = true;
    output.value = "";
    status.textContent = "";
    updateCounters();
  });
  fields.addEventListener("change", event => {
    if (event.target.name === "identity") renderControls();
  });
  customIdentityInput.addEventListener("input", validateCustomIdentity);
  anonymousInput.addEventListener("change", renderControls);
  signatureForm.addEventListener("submit", async event => {
    event.preventDefault();
    const selectedIdentity = fields.querySelector('input[name="identity"]:checked');
    if (busy || !selectedIdentity) return;
    const identity = selectedIdentity.value;
    if (!validateCustomIdentity()) {
      customIdentityInput.reportValidity();
      return;
    }
    const customIdentity = identity === "custom" ? customIdentityInput.value.trim() : "";
    const anonymous = anonymousInput.checked;
    const name = anonymous ? "" : nameInput.value.trim();
    const message = messageInput.value.trim();
    if (!anonymous && (!name || name.length > 40 || /[\x00-\x1f\x7f-\x9f]/.test(name))) {
      status.textContent = "请填写有效的署名，最多 40 个字符。";
      nameInput.focus();
      return;
    }
    if (message.length > 500 || /[\x00-\x08\x0b-\x1f\x7f-\x9f]/.test(message)) {
      status.textContent = "留言最多 500 字，请移除无效字符。";
      messageInput.focus();
      return;
    }
    if (!endpoint) {
      const identityLabel = customIdentity || selectedIdentity.closest("label").textContent.trim();
      const signature = `我支持温州医科大学仁济学院评估申请加入世界医学院校名录（WDOMS）的可行性，并期待学院适时向师生通报相关进展。\n身份：${identityLabel}\n署名：${anonymous ? "匿名" : name}` + (message ? `\n想说的话：${message}` : "");
      output.value = signature;
      output.hidden = false;
      if (await copyText(signature)) showToast("个人签名已复制");
      else { output.focus(); output.select(); showToast("请长按文本手动复制签名"); }
      return;
    }
    receipt = loadReceipt() || receipt;
    if (receipt?.expiresAt > Date.now()) {
      code.value = receipt.token;
      status.textContent = "此浏览器已有签名记录。";
      renderControls();
      return;
    }
    if (!receipt || receipt.expiresAt !== null) {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      const token = Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
      saveReceipt({ token, expiresAt: null });
    }
    code.value = receipt.token;
    busy = true;
    signatureRequestVersion++;
    renderControls();
    status.textContent = "正在提交签名…";
    try {
      const response = await requestWithFallback(signatureEndpoints(), "POST", {
        identity, ...(customIdentity ? { customIdentity } : {}), name, anonymous, message, publicMessage: Boolean(message),
        publicListing: !anonymous && publicListingInput.checked, token: receipt.token
      });
      const expiry = response.data?.expiresAt;
      const alreadyRecorded = response.status === 409 && response.data?.error === "already_recorded";
      if ((response.ok || alreadyRecorded) && Number.isSafeInteger(expiry) && expiry > Date.now() && updateSignatureTotal(response.data?.total)) {
        saveReceipt({ token: receipt.token, expiresAt: expiry });
        signatureForm.reset();
        status.textContent = alreadyRecorded ? "此前的签名已记录。本次修改未覆盖原记录。" : "签名已记录。请保存撤回码。";
        management.open = true;
        refreshPublicList();
      } else if (response.status === 409 && response.data?.error === "withdrawn") {
        saveReceipt(null);
        code.value = "";
        updateSignatureTotal(response.data.total);
        status.textContent = "原签名已撤回。如需重新参与，请再次提交。";
      } else if (response.status === 429) {
        status.textContent = "操作过于频繁，请稍后重试。";
      } else if (response.status === 400 && response.data?.error === "invalid_input") {
        status.textContent = "签名资料未通过校验。请检查填写内容，或刷新到新版后重试。";
      } else {
        throw new Error("Signature not confirmed");
      }
    } catch {
      status.textContent = "暂无法确认签名是否写入。填写内容已保留，可尝试切换网络后重试，重试不会重复计数。";
    } finally {
      busy = false;
      renderControls();
    }
  });

  copyCode.addEventListener("click", async () => {
    const token = code.value.trim();
    if (!TOKEN_FORMAT.test(token)) return;
    if (await copyText(token)) showToast("撤回码已复制");
    else { code.focus(); code.select(); showToast("请长按文本手动复制撤回码"); }
  });
  withdraw.addEventListener("click", async () => {
    const token = code.value.trim().toLowerCase();
    if (!endpoint || busy) return;
    if (!TOKEN_FORMAT.test(token)) {
      status.textContent = "请输入完整的 64 位撤回码。";
      code.focus();
      return;
    }
    if (!window.confirm("确认撤回此码对应的签名？")) return;
    busy = true;
    signatureRequestVersion++;
    renderControls();
    status.textContent = "正在撤回签名…";
    try {
      const response = await requestWithFallback(signatureEndpoints(), "DELETE", { token });
      if (!response.ok || !updateSignatureTotal(response.data?.total)) throw new Error("Withdrawal not confirmed");
      receipt = loadReceipt() || receipt;
      if (receipt?.token === token) saveReceipt(null);
      code.value = receipt?.token || "";
      status.textContent = "此撤回码对应的有效签名已清除。";
      refreshPublicList();
    } catch {
      status.textContent = "未能确认撤回，请保留撤回码并稍后重试。";
    } finally {
      busy = false;
      renderControls();
    }
  });
  return updateMode;
}

function bindEvents() {
  bindHeroBackground();
  const letter = byId("letterTextarea");
  byId("copyLetterBtn").addEventListener("click", async () => {
    if (await copyText(initialLetter)) {
      showToast("建言信全文已复制");
    } else {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(byId("openLetterBody"));
        selection.removeAllRanges();
        selection.addRange(range);
      }
      showToast("未能自动复制，可长按公开信正文手动复制");
    }
  });
  byId("copyLetterDraftBtn").addEventListener("click", async () => {
    if (!letter.value.trim()) { showToast("请先填写投递副本"); return; }
    if (await copyText(letter.value)) showToast("投递副本已复制");
    else { letter.focus(); letter.select(); showToast("未能自动复制，可长按文本手动复制"); }
  });
  byId("copyShareTextBtn").addEventListener("click", async () => {
    const url = pageUrl();
    const message = "【让世界查得到仁济医学】支持学院评估申请加入世界医学院校名录。让仁济同学在规划境外执医、申请硕博或参加临床交流时，有自己的院校条目可查。" + (url ? "\n了解与参与：" + url : "");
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
      }, 6000);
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

render();
const updateSignatureMode = bindSignatureForm();
updateSignatureMode();
const updateSticky = bindEvents();
if (location.protocol !== "file:" && typeof fetch === "function") {
  loadData().then(loaded => {
    if (loaded) { render(); updateSignatureMode(); updateSticky(); }
  });
}
