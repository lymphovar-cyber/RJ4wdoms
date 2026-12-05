"use strict";

const FALLBACK_DATA = {
  metadata: { lastUpdated: "2026-12-05", verifiedOn: "2026-12-05", source: "search.wdoms.org" },
  stats: { currentSignatures: null, confirmed: false, targetSignatures: 500, targetDate: "2027-03-31" },
  schoolInfo: {
    mainCampus: { name: "温州医科大学本部", faimer_id: "F0000395", status: "LISTED" },
    renjin: { name: "温州医科大学仁济学院", faimer_id: null, status: "NOT_LISTED" }
  },
  contactInfo: {
    signatureApiUrl: null,
    schoolContactsVerified: false,
    deanEmail: null,
    academicAffairsUrl: "https://jwc.wmu.edu.cn/bgpt/lxwm.htm",
    signUpFormUrl: null,
    githubUrl: "https://github.com/lymphovar-cyber/RJ4wdoms",
    pageUrl: "https://lymphovar-cyber.github.io/RJ4wdoms/"
  },
  precedents: [
    { schoolName: "天津医科大学临床医学院", faimer_id: "F0005888", detail: "现役独立学院的独立收录先例。ECFMG 相关资格须核对条目的赞助方备注。" },
    { schoolName: "豫北医学院（原新乡医学院三全学院）", sourceUrl: "https://www.sqmc.edu.cn/2018/0424/c3157a58882/page.htm", detail: "据学校公开资料，三全学院于 2018 年加入名录，2025 年转设为豫北医学院。" },
    { schoolName: "辽宁何氏医学院", faimer_id: "F0004529", detail: "民办医学院校参照。各地执业资格须分别核对。" }
  ],
  peerComparison: [
    ["温州医科大学仁济学院", "华东（浙江）"], ["南方医科大学康达学院", "华南（广东）"],
    ["安徽医科大学临床医学院", "华东（安徽）"], ["河北医科大学临床医学院", "华北（河北）"],
    ["昆明医科大学海源学院", "西南（云南）"], ["天津医科大学临床医学院", "华北（天津）", true]
  ].map(([institution, region, listed]) => ({ institution, region, motherSchoolListed: true, independentListed: Boolean(listed), highlight: Boolean(listed) })),
  voices: [],
  faqItems: [
    { question: "签名后需要向学院发建言信吗？", answer: "寄信由你自行决定。个人签名可在本页生成和复制。若选择向学院实名建言，收件方会看到你主动填写的身份信息。" },
    { question: "独立学院能申请 WDOMS 吗？和专业认证有什么区别？", answer: "已有独立学院可作为核对先例。WDOMS 是院校名录，WCAME 负责国内临床医学专业认证，两者有各自的审核口径。" },
    { question: "我们的立场是什么？", answer: "坚持合法、理性、建设性和非对抗。我们尊重学院的评估和决策，建议从事实出发，通过学院公开渠道沟通。" },
    { question: "署名和留言会公开吗？如何撤回？", answer: "在线签名提交后会保存身份、署名、选填留言和提交时间。公开页面只展示签名总数。提交后可在「查看撤回码或撤回签名」中保存撤回码。建言信由你自行递交。" },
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

恳请学院协调教务及国际交流相关部门，通过 WDOMS 官方渠道核实申请条件、材料和费用，明确本土临床项目的申报主体。若符合条件，建议启动申请，并向同学说明可公开的进展与适用范围。

我尊重学院的评估和决策，希望以理性、建设性的方式共同推进此事。感谢学院和各位老师的阅读与考虑。

此致
敬礼

仁济学院学生与校友倡议参与者 敬上`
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
let signatureTotal = null;
let signatureRequestVersion = 0;
const TOKEN_FORMAT = /^[a-f0-9]{64}$/;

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

function signatureEndpoint() {
  if (!window.isSecureContext || !window.crypto || typeof fetch !== "function") return "";
  try {
    const url = new URL(text(data.contactInfo.signatureApiUrl));
    const local = url.protocol === "http:" && location.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(location.hostname) && url.hostname === location.hostname;
    return (url.protocol === "https:" || local) && !url.username && !url.password && !url.search && !url.hash &&
      url.pathname === "/api/signatures" ? url.href : "";
  } catch {
    return "";
  }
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
  const live = Boolean(signatureEndpoint());
  const reported = live ? signatureTotal : stats.currentSignatures;
  const validCount = Number.isSafeInteger(reported) && reported >= 0;
  const count = validCount ? reported : 0;
  const target = Number.isSafeInteger(stats.targetSignatures) && stats.targetSignatures > 0 ? stats.targetSignatures : 500;
  return { count, target, progress: Math.min(100, Math.round(100 * count / target)), confirmed: validCount && (live || stats.confirmed === true), live };
}

function statusInfo(key) {
  const school = data.schoolInfo[key];
  if (school.status === "LISTED") return { label: "已收录", english: "LISTED", kind: "listed" };
  if (school.status === "NOT_LISTED") return { label: "未查到独立条目", english: "", kind: "not-listed" };
  return { label: "待核验", english: "UNVERIFIED", kind: "unknown" };
}

function lineIcon(checked) {
  return `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${checked ? "m5 12 4 4L19 6" : "M6 6l12 12M18 6 6 18"}"/></svg>`;
}

function renderSignatureProgress() {
  const stats = readStats();
  const count = stats.count.toLocaleString("zh-CN");
  const target = stats.target.toLocaleString("zh-CN");
  byId("signatureProgress").hidden = !stats.confirmed;
  byId("signatureCountLabel").textContent = stats.live ? "有效签名数" : "已汇总签名";
  byId("sigCount").textContent = count;
  byId("sigTarget").textContent = target;
  byId("sigPct").textContent = stats.progress + "%";
  byId("sigProgress").style.width = stats.progress + "%";
  byId("sigTrack").setAttribute("aria-valuenow", stats.progress);
  const updated = stats.live ? "" : date(data.metadata.lastUpdated);
  byId("dataUpdated").hidden = !updated;
  byId("dataDate").textContent = updated;
  byId("stickySummary").textContent = stats.confirmed ? `联署进度 ${count} / ${target}` : "仁济 WDOMS 倡议";
}

function render() {
  const verified = date(data.metadata.verifiedOn);

  ["mainCampus", "renjin"].forEach(key => {
    const status = statusInfo(key);
    const chip = byId(key + "Status");
    chip.className = "status-chip " + status.kind;
    chip.querySelector(".status-word").textContent = status.english ? `${status.label} (${status.english})` : status.label;
  });
  byId("heroEvidence").hidden = !verified;
  byId("heroEvidence").textContent = verified ? "查阅 WDOMS · " + verified : "";
  renderSignatureProgress();

  const verificationLabel = verified || "待复核";
  byId("verifyDate").textContent = verificationLabel;
  byId("footerDate").textContent = verificationLabel;
  byId("precedentGrid").innerHTML = rows("precedents").filter(item => text(item.schoolName)).map(item => {
    const schoolId = text(item.faimer_id);
    const source = idPattern.test(schoolId) ? `https://search.wdoms.org/home/SchoolDetail/${schoolId}` : webUrl(item.sourceUrl);
    const link = source ? `<a class="precedent-id" href="${html(source)}" target="_blank" rel="noopener">${idPattern.test(schoolId) ? `WDOMS ${schoolId}` : "查看院校资料"}</a>` : "";
    return `<article class="precedent-item"><h4 class="precedent-name">${html(item.schoolName)}</h4>${link}<p class="precedent-detail">${html(item.detail)}</p></article>`;
  }).join("");

  const badge = value => typeof value === "boolean"
    ? `<span class="${value ? "badge-yes" : "badge-no"}">${lineIcon(value)}${value ? "已收录" : "未查到条目"}</span>`
    : "未确认";
  byId("peerTable").tBodies[0].innerHTML = rows("peerComparison").filter(item => text(item.institution)).map(item =>
    `<tr${item.highlight ? ' class="row-highlight"' : ""}><th scope="row">${html(item.institution)}</th><td>${badge(item.motherSchoolListed)}</td><td>${badge(item.independentListed)}</td><td>${html(item.region)}</td></tr>`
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
  setLink("deanMailBtn", contactsVerified && (contactUrl(data.contactInfo.deanUrl) || contactUrl(data.contactInfo.deanEmail)));
  setLink("academicMailBtn", contactsVerified && contactUrl(data.contactInfo.academicAffairsEmail) || webUrl(data.contactInfo.academicAffairsUrl));
  byId("mailPending").hidden = !byId("deanMailBtn").hidden;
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

function updateSignatureTotal(total) {
  if (!Number.isSafeInteger(total) || total < 0) return false;
  signatureTotal = total;
  renderSignatureProgress();
  return true;
}

async function refreshSignatureTotal(endpoint) {
  const version = signatureRequestVersion;
  try {
    const response = await requestSignatures(endpoint);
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
    fill("让世界查得到", 64, 320, `700 53px ${serif}`, "--color-primary-text");
    fill("仁济医学", 64, 388, `700 53px ${serif}`, "--color-action");
    box("--color-border", 64, 440, 622, 2);
    ["mainCampus", "renjin"].forEach((key, index) => {
      const state = statusInfo(key);
      const color = state.kind === "listed" ? "--color-success" : state.kind === "not-listed" ? "--color-action" : "--color-muted";
      const label = index ? "仁济学院本土临床" : "温州医科大学本部";
      fill(`${label}：${state.label}`, 64, 512 + 56 * index, `26px ${mono}`, color);
    });
    fill("以同类院校先例为参照，推动学院评估申请。", 64, 660, `26px ${sans}`, "--color-body-text");
    fill("收录不等于专业认证或境外执业资格。", 64, 710, `24px ${sans}`, "--color-body-text");
    fill("理性 · 建设性 · 非对抗", 64, 760, `24px ${sans}`, "--color-muted");
    box("--color-cool-bg", 64, 832, 622, 152);
    if (stats.confirmed) {
      fill(`联署进度  ${stats.count} / ${stats.target}`, 96, 894, `700 30px ${sans}`, "--color-navy", 558);
      box("--color-border", 96, 934, 558, 8);
      box("--color-navy", 96, 934, 558 * stats.progress / 100, 8);
    } else {
      fill("执医规划 · 硕博申请 · 临床交流", 96, 894, `700 29px ${sans}`, "--color-navy", 558);
      fill("让仁济同学有自己的院校条目可查。", 96, 940, `25px ${sans}`, "--color-body-text", 558);
    }
    fill("阅读倡议与参与方式", 64, 1080, `700 28px ${sans}`, "--color-navy");
    const url = pageUrl();
    if (url) {
      ctx.font = `23px ${mono}`;
      const lineCount = Math.max(1, Math.ceil(ctx.measureText(url).width / 622));
      const lineSize = Math.ceil(url.length / Math.min(4, lineCount));
      for (let offset = 0; offset < url.length; offset += lineSize) {
        fill(url.slice(offset, offset + lineSize), 64, 1128 + (offset / lineSize) * 32, `23px ${mono}`, "--color-navy");
      }
    }
    fill("官方名录：search.wdoms.org", 64, 1280, `21px ${sans}`, "--color-muted");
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

function bindSignatureForm() {
  const signatureForm = byId("signatureForm");
  const output = byId("signatureOutput");
  const fields = signatureForm.querySelector("fieldset");
  const nameInput = byId("signName");
  const messageInput = byId("signMessage");
  const submit = byId("submitSignature");
  const status = byId("signatureStatus");
  const management = byId("signatureManagement");
  const code = byId("withdrawCode");
  const withdraw = byId("withdrawSignature");
  const copyCode = byId("copyWithdrawCode");
  let endpoint = "";
  let storageKey = "";
  let receipt = null;
  let busy = false;

  function loadReceipt() {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey));
      return TOKEN_FORMAT.test(stored?.token) && (stored.expiresAt === null || stored.expiresAt > Date.now()) ? stored : null;
    } catch {
      return null;
    }
  }

  function saveReceipt(next) {
    receipt = next;
    try {
      if (receipt) localStorage.setItem(storageKey, JSON.stringify(receipt));
      else localStorage.removeItem(storageKey);
    } catch {
      // Keep the receipt available in this page when storage is blocked.
    }
  }

  function renderControls() {
    const signed = Boolean(receipt?.expiresAt && receipt.expiresAt > Date.now());
    fields.disabled = nameInput.disabled = messageInput.disabled = submit.disabled = busy || signed;
    code.disabled = withdraw.disabled = copyCode.disabled = busy;
    submit.textContent = signed ? "已提交签名" : endpoint ? "提交签名" : "生成并复制签名";
  }

  function updateMode() {
    endpoint = signatureEndpoint();
    const formUrl = endpoint ? "" : webUrl(data.contactInfo.signUpFormUrl);
    setLink("signLink", formUrl);
    management.hidden = !endpoint;
    byId("formPending").textContent = endpoint
      ? "提交即同意倡议维护者将身份、署名、选填留言和提交时间保存在 Cloudflare，用于联署。请勿填写学号或联系方式。公开页面只显示总数。有效记录保留 180 天，可凭撤回码提前撤回。到期或撤回后，Cloudflare 的恢复历史仍可能短期保留记录。"
      : formUrl ? "个人签名只在本机生成。参加集中联署，请到表单提交并阅读隐私说明。"
        : "站点目前未开放集中收集。可以生成个人签名，自行保留或分享。";
    if (endpoint) {
      storageKey = `rj4wdoms:signature:${endpoint}`;
      receipt = loadReceipt();
      if (receipt) {
        code.value = receipt.token;
        status.textContent = receipt.expiresAt ? "此浏览器已有签名记录。" : "上次提交结果未确认，可重试或用原撤回码撤回。";
      }
      refreshSignatureTotal(endpoint);
    }
    renderControls();
  }

  signatureForm.addEventListener("input", () => {
    output.hidden = true;
    output.value = "";
    status.textContent = "";
  });
  signatureForm.addEventListener("submit", async event => {
    event.preventDefault();
    const selectedIdentity = fields.querySelector('input[name="identity"]:checked');
    if (busy || !selectedIdentity) return;
    const identity = selectedIdentity.value;
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();
    if (!name || name.length > 40 || /[\x00-\x1f\x7f-\x9f]/.test(name)) {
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
      const signature = `我支持温州医科大学仁济学院评估申请世界医学院校名录（WDOMS），并向同学公开可分享的进展。\n身份：${selectedIdentity.closest("label").textContent.trim()}\n署名：${name}` + (message ? `\n想说的话：${message}` : "");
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
      const response = await requestSignatures(endpoint, "POST", { identity, name, message, token: receipt.token });
      const expiry = response.data?.expiresAt;
      const alreadyRecorded = response.status === 409 && response.data?.error === "already_recorded";
      if ((response.ok || alreadyRecorded) && Number.isSafeInteger(expiry) && expiry > Date.now() && updateSignatureTotal(response.data?.total)) {
        saveReceipt({ token: receipt.token, expiresAt: expiry });
        signatureForm.reset();
        status.textContent = alreadyRecorded ? "此前的签名已记录。本次修改未覆盖原记录。" : "签名已记录。请保存撤回码。";
        management.open = true;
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
      status.textContent = "未能确认写入。填写内容已保留，可直接重试，重试不会重复计数。";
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
      const response = await requestSignatures(endpoint, "DELETE", { token });
      if (!response.ok || !updateSignatureTotal(response.data?.total)) throw new Error("Withdrawal not confirmed");
      receipt = loadReceipt() || receipt;
      if (receipt?.token === token) saveReceipt(null);
      code.value = receipt?.token || "";
      status.textContent = "此撤回码对应的有效签名已清除。";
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
  const letter = byId("letterTextarea");
  byId("copyLetterBtn").addEventListener("click", async () => {
    if (!letter.value.trim()) { showToast("请先填写建言信"); return; }
    if (await copyText(letter.value)) showToast("建言信全文已复制");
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

render();
const updateSignatureMode = bindSignatureForm();
updateSignatureMode();
const updateSticky = bindEvents();
if (location.protocol !== "file:" && typeof fetch === "function") {
  loadData().then(loaded => {
    if (loaded) { render(); updateSignatureMode(); updateSticky(); }
  });
}
