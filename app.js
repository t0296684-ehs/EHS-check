"use strict";

var APP_VERSION = "0.73.1";

if (typeof PLAT_VER === "string" && PLAT_VER !== APP_VERSION) window.addEventListener("load", (function() {
 if (window.platHeal) platHeal(); else location.reload();
}));

var DEFAULT_GAS = "https://script.google.com/macros/s/AKfycbxXn_HbSkWw8nWxfbTOgnzll6PjBqGGEbizxfgQvZSKLqVhGO8zQFJyBKdAacqiDT5-/exec";

var RID_STRICT = true;

var LS = {
 GAS: "chk.gas",
 TOKEN: "chk.token",
 ME: "chk.me",
 REM: "chk.remind",
 DRAFT: "chk.draft"
};

var S = {
 clockOff: Number(lsGet("chk.clock", 0)) || 0,
 me: null,
 page: "home",
 arg: {},
 stack: [],
 outbox: [],
 flushing: false,
 boot: null,
 view: null,
 fill: null,
 title: "",
 hero: null,
 topExtra: "",
 pkgs: null,
 ff: "all",
 mArg: null,
 mf: 0,
 mv: "cal",
 md: undefined,
 mErr: null,
 cm: ""
};

function $(id) {
 return document.getElementById(id);
}

function esc(s) {
 return String(s == null ? "" : s).replace(/[&<>"']/g, (function(c) {
  return {
   "&": "&amp;",
   "<": "&lt;",
   ">": "&gt;",
   '"': "&quot;",
   "'": "&#39;"
  }[c];
 }));
}

function jsq(s) {
 return esc(JSON.stringify(String(s == null ? "" : s)));
}

function devId() {
 var v = lsGet("chk.did", "");
 if (!v) {
  v = Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  try {
   localStorage.setItem("chk.did", JSON.stringify(v));
  } catch (e) {}
 }
 return v;
}

function lsGet(k, d) {
 try {
  var v = localStorage.getItem(k);
  return v == null ? d : JSON.parse(v);
 } catch (e) {
  return d;
 }
}

function lsSet(k, v) {
 if (S && S.dev && (k === LS.ME || k === LS.DRAFT)) return;
 var j = JSON.stringify(v);
 try {
  localStorage.setItem(k, j);
  return true;
 } catch (e) {}
 try {
  localStorage.removeItem("chk.rc");
  if (typeof RC !== "undefined") RC = {};
  localStorage.setItem(k, j);
  return true;
 } catch (e) {}
 if ((k === LS.DRAFT || k === "chk.tf") && !lsSet.warned) {
  lsSet.warned = 1;
  try {
   toast("手機空間不足，剛填的內容沒辦法暫存在手機，請盡快送出", "err", 6e3);
  } catch (e) {}
 }
 return false;
}

function lsDel(k) {
 try {
  localStorage.removeItem(k);
 } catch (e) {}
}

function gasUrl() {
 return lsGet(LS.GAS, "") || DEFAULT_GAS;
}

function pad(n) {
 return (n < 10 ? "0" : "") + n;
}

function ymd(d) {
 return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

function nowD() {
 return new Date(Date.now() + (S.clockOff || 0));
}

function today() {
 return ymd(nowD());
}

function setClock(serverNow) {
 if (!serverNow) return;
 var off = serverNow - Date.now();
 S.clockOff = Math.abs(off) > 5 * 6e4 ? off : 0;
 lsSet("chk.clock", S.clockOff);
}

function wkNames() {
 return window.I18N && I18N.wkNames() || "日一二三四五六".split("");
}

function wk(s) {
 return wkNames()[new Date(s + "T00:00:00").getDay()];
}

function md(s) {
 return Number(s.slice(5, 7)) + "/" + Number(s.slice(8));
}

function ymLabel(p) {
 return p.slice(0, 4) + " 年 " + Number(p.slice(5)) + " 月";
}

function newId() {
 return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

var TXT_NIL = /^(無|沒有|正常|無異常|沒異常|沒問題|良好|好|ok|okay|good|fine|可|可以|是|否|none|nil|na|n\/a)$/i;

var TXT_VAGUE = /^(同上|如上|同前|測試|test|已處理|處理|處理中|處理完成|已改善|改善|改善完成|已完成|完成|已修|已修好|修好了|已通報|通報|待處理|異常|不良|有問題|壞了|壞掉|故障|ng|x|v)$/i;

function txtWhy(s, o) {
 o = o || {};
 var t = String(s == null ? "" : s).replace(/[\s　.,，。、;；:：!！?？~～\-—_()（）\[\]【】「」'"`*#@\/\\|+=<>…·]/g, ""), min = o.min || 4;
 if (!t) return "還沒寫";
 if (o.bad && TXT_NIL.test(t)) return "選了異常，說明卻寫沒問題：有異常請寫狀況與處理；沒有異常請改勾正常";
 if (TXT_NIL.test(t) || TXT_VAGUE.test(t)) return o.want || "寫得太籠統：請寫出是什麼狀況、怎麼處理";
 if (/^[\d.]+$/.test(t)) return "只寫數字看不懂，請用文字說明";
 if (t.length < min) return "太短，請寫清楚（至少 " + min + " 個字）";
 var u = {};
 for (var i = 0; i < t.length; i++) u[t.charAt(i)] = 1;
 if (Object.keys(u).length < Math.min(3 + Math.floor(t.length / 8), 8)) return "請寫具體內容，不要用重複的字湊字數";
 return "";
}

function rtDis(v) {
 return txtWhy(v) ? " disabled" : "";
}

function rsnLive(el) {
 var w = txtWhy(el.value), t = $("rsnTip");
 el.classList.remove("bad");
 Array.prototype.forEach.call(document.querySelectorAll("button.rt"), (function(b) {
  b.disabled = !!w;
 }));
 if (t) t.textContent = !el.value.trim() ? "" : w;
}

function nameWhy(s) {
 var t = String(s == null ? "" : s).trim().replace(/\s+/g, " ");
 if (t.replace(/\s/g, "").length < 2) return "請寫全名";
 if (/[0-9０-９]/.test(t)) return "姓名不能有數字";
 if (/[、,，;；\/／&＆+＋]/.test(t) || /[一-鿿]\s+[一-鿿]/.test(t)) return "一次只寫一個人的名字，每個人要各自簽";
 if (/^(測試|test|無|我|本人)$/i.test(t)) return "請寫您的真實全名";
 return "";
}

function hm(ts) {
 var d = new Date(ts);
 return pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function altTag(a) {
 return a ? ' <span class="altn" data-raw>' + esc(a) + "</span>" : "";
}

function greet() {
 var h = (new Date).getHours();
 return h < 11 ? "早安" : h < 18 ? "午安" : "晚安";
}

var ICON = {
 home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
 chart: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3.2" height="6" rx="1"/><rect x="10.4" y="6" width="3.2" height="11" rx="1"/><rect x="15.3" y="13" width="3.2" height="4" rx="1"/>',
 check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 x: '<path d="M6 6l12 12M18 6L6 18"/>',
 minus: '<path d="M6 12h12"/>',
 clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 up: '<path d="M12 19V6M6 11l6-6 6 6"/>',
 cloud: '<path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5"/><path d="M12 12v8M9 15l3-3 3 3"/>',
 warn: '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5v.1"/>',
 err: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5v.1"/>',
 info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',
 back: '<path d="M15 6l-6 6 6 6"/>',
 right: '<path d="M9 6l6 6-6 6"/>',
 arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
 down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
 mail: '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
 bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
 sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 clip: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
 plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
 swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
 chev: '<path d="M9 6l6 6-6 6"/>',
 logo: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M8.5 13l2.5 2.5 4.5-5"/>',
 review: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
 pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
 ret: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
 ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
 pdf: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
 chat: '<path d="M21 12a8.5 8.5 0 0 1-12.5 7.5L3 21l1.5-5A8.5 8.5 0 1 1 21 12z"/>',
 home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',
 refresh: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
 logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"/>',
 wifioff: '<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M14.5 10.4A10 10 0 0 1 19 13M2 9.5a15 15 0 0 1 4.5-2.8M12 20h.01"/>',
 trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'
};

Object.assign(ICON, window.PLAT_ICON || {});

function ic(n, s, w) {
 s = s || 20;
 return '<svg class="ic" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2.4) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[n] || ICON.grid || ICON.info) + "</svg>";
}

function pill(cls, icon, text) {
 return '<span class="pill p-' + cls + '">' + (icon ? ic(icon, 14, 2.8) : "") + esc(text) + "</span>";
}

var BUSY = null;

var BUSY_PG = "";

function busyOn(title, sub) {
 busyOff();
 BUSY_PG = String(S.page || "");
 var d = document.createElement("div");
 d.id = "busy";
 d.setAttribute("role", "alertdialog");
 d.setAttribute("aria-live", "assertive");
 d.innerHTML = '<div class="bx"><span class="spin big"></span><b>' + esc(title) + "</b>" + (sub ? '<p class="bsub">' + esc(sub) + "</p>" : "") + '<p class="sec2">已經 <span id="busySec">0</span> 秒</p></div>';
 document.body.appendChild(d);
 var t0 = Date.now();
 BUSY = setInterval((function() {
  var sec = Math.round((Date.now() - t0) / 1e3), e = $("busySec");
  if (e) e.textContent = sec;
  if (sec === 15 && $("busy")) {
   var x = document.createElement("div");
   x.className = "late";
   x.innerHTML = '<p>這次比較慢，系統會在背景繼續，<b>不用再按一次</b>。要先做別的事，可以關掉這個提示，做完會跳通知。</p><button class="btn ghost" onclick="busyOff()">先做別的事</button>';
   $("busy").querySelector(".bx").appendChild(x);
  }
 }), 1e3);
 window.addEventListener("beforeunload", busyGuard);
}

function busyOff() {
 if (BUSY) clearInterval(BUSY);
 BUSY = null;
 var d = $("busy");
 if (d) d.remove();
 window.removeEventListener("beforeunload", busyGuard);
}

function busyGuard(e) {
 e.preventDefault();
 e.returnValue = "還在處理中，現在離開可能不確定有沒有成功";
 return e.returnValue;
}

function loading(t) {
 return '<div class="loading"><span class="spin"></span>' + esc(t) + "</div>";
}

function errBox(title, msg, btns) {
 if (window.clientErr) clientErr(title + (msg ? "：" + msg : ""));
 return '<div class="box err" role="alert"><div class="r">' + ic("err", 24) + '<div class="bt"><b>' + esc(title) + "</b>" + (msg ? '<div class="m">' + esc(msg) + "</div>" : "") + "</div></div>" + (btns || "") + "</div>";
}

var toastTimer = null;

function toast(msg, type, ms) {
 if (type === "err" && window.clientErr) clientErr(msg);
 var old = document.querySelector(".toast");
 if (old) old.remove();
 var d = document.createElement("div");
 d.className = "toast " + (type || "");
 d.setAttribute("role", "status");
 d.innerHTML = (type === "ok" ? ic("check", 20, 3) : type === "err" ? ic("err", 20) : "") + "<span>" + msg + "</span>";
 document.body.appendChild(d);
 var len = (d.textContent || "").length;
 if (type === "err") ms = Math.max(ms || 0, Math.min(12e3, 2500 + len * 125));
 d.onclick = function() {
  clearTimeout(toastTimer);
  d.remove();
 };
 clearTimeout(toastTimer);
 toastTimer = setTimeout((function() {
  d.remove();
 }), ms || 2600);
}

function btnKeep(b) {
 if (b && !b.disabled) {
  b._t = b.innerHTML;
  b._c = b.className;
 }
 return b;
}

function btnBack(b) {
 b = typeof b === "string" ? $(b) : b;
 if (!b) return;
 b.disabled = false;
 b.className = b._c || "btn";
 if (b._t) b.innerHTML = b._t;
}

var API_INF = {};

function api(action, body, opt) {
 if (/photo/i.test(action)) return apiSend(action, body, opt);
 var o = opt || {}, b = Object.assign({}, body || {});
 delete b.submitId;
 delete b.op;
 var k = [ action, JSON.stringify(b), o.token || "", o.noRetry ? 1 : 0, RC_GEN, S.dev ? S.dev.name : "" ].join("|");
 if (API_INF[k]) return API_INF[k].then((function(d) {
  return d === undefined ? d : JSON.parse(JSON.stringify(d));
 }));
 var p = API_INF[k] = apiSend(action, body, opt), done = function() {
  if (API_INF[k] === p) delete API_INF[k];
 };
 p.then(done, done);
 return p;
}

function apiSend(action, body, opt) {
 opt = opt || {};
 var url = gasUrl();
 if (!url) return Promise.reject(new Error("還沒設定系統網址"));
 var waits = opt.noRetry ? [] : [ 2e3, 4e3, 8e3 ];
 var i = 0, runN = 0;
 var devAs = {};
 if (S.dev && DEV_SELF.indexOf(action) < 0) {
  if (DEV_READ.indexOf(action) < 0) {
   var de = new Error("開發者模式：這一步會送出資料，已攔下（" + S.dev.name + " 按下去就會送出）");
   de.biz = true;
   de.dev = true;
   devBlock();
   return Promise.reject(de);
  }
  devAs = {
   viewAs: S.dev.name
  };
 }
 var op = /^cons/.test(action) && RC_KEEP.indexOf(action) < 0 ? {
  op: body && body.op || newId()
 } : {};
 function once() {
  var rid = newId();
  var payload = JSON.stringify(Object.assign({
   action,
   token: opt.token === "-" ? "" : opt.token || lsGet(LS.TOKEN, "")
  }, body || {}, op, {
   rid,
   appVer: APP_VERSION
  }, devAs));
  return fetch(url, {
   method: "POST",
   redirect: "follow",
   body: payload
  }).then((function(r) {
   if (!r.ok) throw new Error("HTTP " + r.status);
   return r.text();
  })).then((function(t) {
   var j;
   try {
    j = JSON.parse(t);
   } catch (e) {
    throw new Error("Google 暫時無法開啟");
   }
   if (!j || typeof j !== "object") throw new Error("Google 暫時無法開啟");
   if (j.rid !== rid && (RID_STRICT || j.rid !== undefined)) throw new Error("連線回應錯亂（rid 不符）");
   if (!j.success && j.update) {
    var ue = new Error(j.error || "App 有新版本");
    ue.biz = true;
    ue.update = true;
    appUpdate();
    throw ue;
   }
   if (!j.success) {
    var err = new Error(j.error || "系統錯誤");
    if (j.run) err.run = err.biz = true; else if (j.retry) err.server = true; else err.biz = true;
    if (j.info) err.info = j.info;
    throw err;
   }
   if (j.srv >= 0) perfAdd(action + "Srv", j.srv);
   rcAfter(action);
   return j.data;
  })).catch((function(e) {
   if (e.run && op.op && runN < 36) {
    runN++;
    return new Promise((function(res) {
     setTimeout(res, 5e3);
    })).then(once);
   }
   if (e.biz || i >= waits.length + (e.server ? 2 : 0)) {
    if (!e.biz && !e.raw && /Failed to fetch|Load failed|NetworkError|HTTP \d|rid 不符|Google 暫時無法開啟|abort|timeout/i.test(e.message)) {
     e.raw = e.message;
     e.message = upWhy(e) + "，請稍後再試一次";
    }
    throw e;
   }
   if (i >= waits.length) waits.push(15e3);
   if (i === 0 && !opt.quiet) toast(e.server ? "系統處理中，自動再送一次，請不要關閉畫面…" : "連線不穩，自動重試中…", "", e.server ? 4e3 : 2e3);
   var w = waits[i++];
   return new Promise((function(res) {
    setTimeout(res, w);
   })).then(once);
  }));
 }
 var t0 = Date.now(), h0 = PERF_HID;
 return once().then((function(d) {
  if (PERF_HID === h0) perfAdd(i ? action + "Retry" : opt.quiet ? action + "Bg" : action, Date.now() - t0);
  return d;
 }));
}

var PERF_HID = 0;

try {
 document.addEventListener("visibilitychange", (function() {
  if (document.hidden) PERF_HID++;
 }));
} catch (e) {}

var PERF = null, PERF_BUSY = false, PERF_WAIT = 0, PERF_LS = "chk.perf", PERF_SKIP = {
 perfLog: 1,
 clientLog: 1,
 ping: 1
};

var SPIN_T = 0, SPIN_PG = "", SPIN_H = 0;

setInterval((function() {
 try {
  var el = document.querySelector("#app .loading, #busy"), on = !!(el && el.offsetParent !== null) || !!document.getElementById("busy");
  if (on && !SPIN_T) {
   SPIN_T = Date.now();
   SPIN_PG = document.getElementById("busy") ? "Busy" + (BUSY_PG ? BUSY_PG.charAt(0).toUpperCase() + BUSY_PG.slice(1) : "") : String(S.page || "page");
   SPIN_H = PERF_HID;
  } else if (!on && SPIN_T) {
   var ms = Date.now() - SPIN_T, pg = SPIN_PG.replace(/[^A-Za-z]/g, "");
   SPIN_T = 0;
   if (ms >= 300 && SPIN_H === PERF_HID && pg) perfAdd("wait" + pg.charAt(0).toUpperCase() + pg.slice(1, 25), ms);
  }
 } catch (e) {}
}), 250);

var DESK_PEEK = 0;

setInterval((function() {
 deskPeek();
}), 2e4);

function deskPeek() {
 try {
  if (!document.body.classList.contains("hasside") || document.visibilityState !== "visible" || !navigator.onLine || !S.me || S.dev || S.share || !lsGet(LS.TOKEN, "")) return;
  if (Date.now() - DESK_PEEK < 12e4 || document.querySelector("#busy")) return;
  DESK_PEEK = Date.now();
  return api("pushPeek", {}, {
   quiet: true,
   noRetry: true
  }).then((function(r) {
   if (!r || !S.me) return;
   var u0 = S.me.unread || 0, u1 = Number(r.unread) || 0;
   if (u1 === u0) return;
   S.me.unread = u1;
   rcSoft();
   if (u1 > u0 && r.list && r.list.length) deskNote(r.list[0], u1 - u0);
   refreshMe().then((function() {
    if (window.drawSide) drawSide();
    var tp = $("top");
    if (!(tp && document.activeElement && tp.contains(document.activeElement))) drawTop();
    if (S.page === "cons" && window.cnTodoRefresh) cnTodoRefresh();
   }));
  })).catch((function() {}));
 } catch (e) {}
}

function deskNote(n, k) {
 toast(esc(k > 1 ? k + " 則新通知，最新：" : "新通知：") + esc(n.title) + "　<u>" + esc("點這裡查看") + "</u>", "", 9e3);
 var d = document.querySelector(".toast");
 if (d) {
  d.style.cursor = "pointer";
  d.onclick = function() {
   d.remove();
   go("notice", {}, true);
  };
 }
}

function perfAdd(action, ms) {
 try {
  if (PERF_SKIP[action] || S && (S.dev || S.share) || !(ms >= 0) || ms > 6e5) return;
  if (!PERF) {
   try {
    PERF = JSON.parse(localStorage.getItem(PERF_LS) || "null");
   } catch (e) {
    PERF = null;
   }
  }
  var day = today();
  if (!PERF || !PERF.days) PERF = {
   days: {},
   sent: 0
  };
  var d = PERF.days[day] = PERF.days[day] || {}, c = d[action] = d[action] || [ 0, 0, 0, 0 ];
  c[0]++;
  c[1] += ms;
  if (ms > c[2]) c[2] = ms;
  if (ms > 5e3) c[3]++;
  try {
   localStorage.setItem(PERF_LS, JSON.stringify(PERF));
  } catch (e) {}
  perfFlush();
 } catch (e) {}
}

function perfFlush() {
 if (!PERF || PERF_BUSY || Date.now() < PERF_WAIT || !navigator.onLine || !lsGet(LS.TOKEN, "") || S && (S.dev || S.share)) return;
 var day = today(), ks = Object.keys(PERF.days).sort(), pick = "";
 for (var i = 0; i < ks.length && !pick; i++) {
  if (ks[i] < day) pick = ks[i]; else {
   var n = 0, d = PERF.days[ks[i]];
   Object.keys(d).forEach((function(a) {
    n += d[a][0];
   }));
   if (n >= 40 && Date.now() - (PERF.sent || 0) > 144e5) pick = ks[i];
  }
 }
 if (!pick) return;
 var stats = PERF.days[pick];
 PERF_BUSY = true;
 api("perfLog", {
  day: pick,
  stats
 }, {
  quiet: true,
  noRetry: true
 }).then((function() {
  PERF_BUSY = false;
  delete PERF.days[pick];
  PERF.sent = Date.now();
  try {
   localStorage.setItem(PERF_LS, JSON.stringify(PERF));
  } catch (e) {}
 })).catch((function() {
  PERF_BUSY = false;
  PERF_WAIT = Date.now() + 18e5;
 }));
}

var RC_ACT = [ "monthView", "packages", "tracks", "eduList", "eduStats", "team", "nextList", "envMe", "envMonth", "consCases", "chemList", "patrolInfo", "bcPeople", "bcList", "exportOpts", "supportMine", "meetHome", "consHome" ];

var RC_KEEP = RC_ACT.concat([ "exportPeople", "me", "overview", "bootstrap", "ping", "clientLog", "perfLog", "vendorInfo", "photoGet", "eduFile", "getPdf", "exportPdf", "dayView", "devLogs", "meetHome", "meetState", "meetDeck", "meetList", "meetPdf", "meetThumb", "mailFile", "pubFile", "pubPack", "fileFind", "fileGet", "fileThumb", "meetChecks", "meetOpen", "meetPagesPub", "consHome", "consDetail", "consVendors", "consPubForm", "consPubCase", "consPubWorkerOpen", "consPubHandlerOpen", "consFile", "consDemo", "supportPic", "supportAll", "xeMine", "xeAll", "xeTicket" ]);

var RC = null, RC_FRESH = 2e4, RC_MAX = 40, RC_LS = "chk.rc";

function rcAll() {
 if (!RC) {
  RC = {};
  if (!S.dev) try {
   RC = JSON.parse(localStorage.getItem(RC_LS) || "{}") || {};
  } catch (e) {
   RC = {};
  }
 }
 return RC;
}

function rcSave() {
 var ks = Object.keys(RC).sort((function(a, b) {
  return RC[b].at - RC[a].at;
 }));
 ks.slice(RC_MAX).forEach((function(k) {
  delete RC[k];
 }));
 if (!S.dev) try {
  localStorage.setItem(RC_LS, JSON.stringify(RC));
 } catch (e) {
  try {
   localStorage.removeItem(RC_LS);
  } catch (x) {}
 }
}

function rcClear() {
 RC = {};
 RC_INF = {};
 RC_GEN++;
 try {
  localStorage.removeItem(RC_LS);
 } catch (e) {}
}

var RC_READ = /^(me|inboxMine|ping|bootstrap|roster|overview|notices|dayView|monthView|packages|tracks|photoGet|getPdf|team|nextList|claimList|edu(List|Get|File|Stats|Hours|Pages|Drafts)|cons(Cases|Home|Detail|Vendors|File|Demo|PubForm|PubCase|PubWorkerOpen|PubHandlerOpen)|envMe|envMonth|meet(Home|State|Deck|List|Pdf|Checks|Open|PagesPub)|chemList|patrolInfo|bcPeople|bcList|exportOpts|exportPdf|exportPeople|support(Mine|Pic|All)|xe(Mine|All)|devLogs|pushPeek|archiveList|archivePdf|share(Open|OpenM|Members|Auth)|vendorInfo|agentHome|clientLog|perfLog|pushKey|pushSub)$/;

var RC_SOFT = /^(submitCheck|submitBatch|envSubmit|noticeRead|edu(Watch|Read|Done|Ack)|photoUp|patrolPhoto|patrolSave|confirmFill|inboxReopen|support(Add|Msg|Reply)|xe(Ticket|Log)|classSign|mailPref)$/;

function rcAfter(action) {
 if (RC_KEEP.indexOf(action) >= 0 || RC_READ.test(action)) return;
 if (RC_SOFT.test(action)) return rcSoft();
 rcClear();
}

function rcSoft() {
 var all = rcAll();
 RC_GEN++;
 Object.keys(all).forEach((function(k) {
  all[k].at = 0;
 }));
 rcSave();
}

var RC_GEN = 0;

var RC_INF = {};

function rcKey(action, body) {
 return (S.dev ? "dev:" + S.dev.name + "|" : "") + (S.me && S.me.person && S.me.person.name || "") + "|" + action + "|" + JSON.stringify(body || {});
}

function rcIdle() {
 var a = document.activeElement;
 return !$("busy") && !document.querySelector(".dlg,.pview") && !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
}

function apiR(action, body, opt) {
 var k = rcKey(action, body), c = rcAll()[k], page = S.page, arg = S.arg;
 var get = function() {
  if (RC_INF[k]) return RC_INF[k];
  var gen = RC_GEN;
  var pr = RC_INF[k] = api(action, body, Object.assign({
   quiet: !!c
  }, opt || {})).then((function(d) {
   if (RC_INF[k] === pr) delete RC_INF[k];
   var js = JSON.stringify(d), changed = !c || c.js !== js;
   rcAll()[k] = {
    at: gen === RC_GEN ? Date.now() : 0,
    js
   };
   rcSave();
   return {
    d,
    changed
   };
  }), (function(e) {
   if (RC_INF[k] === pr) delete RC_INF[k];
   throw e;
  }));
  return pr;
 };
 if (!c) return get().then((function(r) {
  return r.d;
 }));
 if (Date.now() - c.at > RC_FRESH) get().then((function(r) {
  if (r.changed && opt && opt.fresh) opt.fresh(r.d);
  if (r.changed && S.page === page && S.arg === arg && rcIdle()) render();
 })).catch((function() {}));
 return Promise.resolve(JSON.parse(c.js));
}

function pfWait(auto) {
 return 1200 + ((auto === undefined ? navigator.webdriver : auto) ? 0 : Math.random() * 6e3);
}

function prefetch() {
 if (S.pf || !S.me || S.dev || S.share || !navigator.onLine || !(S.me.signature && S.me.signature.imageV)) return;
 S.pf = true;
 var per = today().slice(0, 7), q = [], mods = (window.plat && plat() || {}).mods || {};
 if (!isEhs()) (S.me.depts || []).slice(0, 2).forEach((function(d) {
  q.push([ "monthView", {
   deptId: d.id,
   period: per
  } ]);
 }));
 if (S.me.pendingReview) q.push([ "packages", {} ]);
 if (mods.edu) q.push([ "eduList", {} ]);
 if (S.me.tracksOpen) q.push([ "tracks", {} ]);
 if (!isEhs()) (S.me.depts || []).filter((function(d) {
  return d.mgr;
 })).slice(0, 3).forEach((function(d) {
  q.push([ "team", {
   deptId: d.id
  } ]);
 }));
 if (isEhs()) (lsGet("chk_team_sel", null) || []).slice(0, 3).forEach((function(d) {
  q.push([ "team", {
   deptId: d
  } ]);
 }));
 if (mods.cons && (isEhs() || (S.me.depts || []).some((function(d) {
  return d.mgr;
 })))) q.push([ "consHome", {} ]);
 q = q.filter((function(x) {
  var c = rcAll()[rcKey(x[0], x[1])];
  return !c || !c.at || Date.now() - c.at > (x[0] === "monthView" ? 6e5 : 72e5);
 }));
 var run = function() {
  var x = q.shift();
  if (x && !S.dev) apiR(x[0], x[1], {
   quiet: true,
   noRetry: true
  }).then(run, run);
 };
 run();
}

var DB = null;

function dbReset() {
 try {
  if (DB) DB.close();
 } catch (e) {}
 DB = null;
}

function db() {
 if (DB) return Promise.resolve(DB);
 return new Promise((function(res, rej) {
  var q;
  try {
   q = indexedDB.open("chk_db", 2);
  } catch (e) {
   rej(e);
   return;
  }
  q.onupgradeneeded = function() {
   var d = q.result;
   if (!d.objectStoreNames.contains("outbox")) d.createObjectStore("outbox", {
    keyPath: "id"
   });
   if (!d.objectStoreNames.contains("kv")) d.createObjectStore("kv", {
    keyPath: "id"
   });
  };
  q.onsuccess = function() {
   var d = q.result;
   DB = d;
   d.onclose = function() {
    if (DB === d) DB = null;
   };
   d.onversionchange = function() {
    try {
     d.close();
    } catch (e) {}
    if (DB === d) DB = null;
   };
   res(d);
  };
  q.onerror = function() {
   rej(q.error || new Error("手機資料庫打不開"));
  };
  q.onblocked = function() {
   rej(new Error("手機資料庫被另一個 App 視窗占用，請關掉其他視窗再試"));
  };
 }));
}

function idbRun(store, mode, fn) {
 var once = function() {
  return db().then((function(d) {
   return new Promise((function(res, rej) {
    var tx = d.transaction(store, mode), r = fn(tx.objectStore(store));
    tx.oncomplete = function() {
     res(r && typeof r === "object" && "result" in r ? r.result : undefined);
    };
    tx.onerror = function() {
     rej(tx.error || new Error("手機資料庫寫入失敗"));
    };
    tx.onabort = function() {
     rej(tx.error || new Error("手機資料庫寫入被中斷"));
    };
   }));
  }));
 };
 return once().catch((function() {
  dbReset();
  return once();
 }));
}

function kvTx(mode, fn) {
 return idbRun("kv", mode, fn);
}

function authSave() {
 var tok = lsGet(LS.TOKEN, "");
 if (!tok || S.dev) return Promise.resolve();
 return kvTx("readwrite", (function(st) {
  st.put({
   id: "auth",
   token: tok,
   me: lsGet(LS.ME, null),
   at: Date.now()
  });
 })).catch((function() {}));
}

function authClear() {
 return kvTx("readwrite", (function(st) {
  st.delete("auth");
 })).catch((function() {}));
}

function authRestore() {
 if (lsGet(LS.TOKEN, "")) return authSave();
 return kvTx("readonly", (function(st) {
  return st.get("auth");
 })).then((function(a) {
  if (a && a.token) {
   lsSet(LS.TOKEN, a.token);
   if (a.me && !lsGet(LS.ME, null)) lsSet(LS.ME, a.me);
  }
 })).catch((function() {}));
}

function obTx(mode, fn) {
 return idbRun("outbox", mode, fn);
}

function obAll() {
 return obTx("readonly", (function(s) {
  return s.getAll();
 })).then((function(a) {
  return (a || []).sort((function(x, y) {
   return x.created - y.created;
  }));
 }));
}

function obPut(j) {
 return obTx("readwrite", (function(s) {
  s.put(j);
 }));
}

function obDel(id) {
 return obTx("readwrite", (function(s) {
  s.delete(id);
 }));
}

var OB_MONTH = {
 submitMonth: 1,
 review: 1,
 ehsReview: 1,
 ehsReviewBatch: 1,
 trackClose: 1,
 trackConfirm: 1
};

var OB_WAIT = {};

try {
 localStorage.removeItem("chk.act");
} catch (e) {}

function obIsCheck(j) {
 return !j.action || j.action === "submitCheck";
}

function obIsMonth(j) {
 return !!(j && OB_MONTH[j.action]);
}

function upWhy(e) {
 var m = String(e && e.message || "");
 if (!navigator.onLine) return "手機沒有連上網路";
 if (e && e.update) return "App 要先更新到新版";
 if (/HTTP 5\d\d|Google 暫時無法開啟/.test(m)) return "Google 伺服器暫時沒有回應";
 if (/HTTP 4\d\d/.test(m)) return "連不到系統（" + m + "）";
 return "網路訊號不好，連不上系統";
}

function obSend(action, body, meta) {
 S.obLast = null;
 if (S.dev) return api(action, body);
 var job = Object.assign({
  id: newId(),
  action,
  token: lsGet(LS.TOKEN, ""),
  who: S.me && S.me.person ? S.me.person.name : "",
  body,
  created: Date.now(),
  status: "pending"
 }, meta || {});
 S.obLast = {
  id: job.id,
  action
 };
 return obPut(job).then((function() {
  (S.outbox = S.outbox || []).push(job);
  if (!navigator.onLine || !gasUrl()) return {
   queued: true
  };
  return new Promise((function(res, rej) {
   OB_WAIT[job.id] = {
    res,
    rej
   };
   flush();
  }));
 }));
}

function obSettle(id, ok, val, keep) {
 var w = OB_WAIT[id];
 if (!w) return false;
 delete OB_WAIT[id];
 if (!keep) S.outbox = (S.outbox || []).filter((function(x) {
  return x.id !== id;
 }));
 (ok ? w.res : w.rej)(val);
 return true;
}

function obMonthPend(mid) {
 if (!mid) return null;
 return (S.outbox || []).filter((function(j) {
  return j.status === "pending" && obIsMonth(j) && j.mon && (j.mon.mid === mid || (j.mon.mids || []).indexOf(mid) >= 0);
 }))[0] || null;
}

function obMonthDone(j) {
 var v = S.view, m = j.mon || {};
 if (m.track) {
  S.tk = null;
  if (j.status !== "error") lsDel("chk.tf");
  if (S.page === "track") setTimeout(render, 0);
  return;
 }
 if (S.page !== "month" || !v || !(m.mid === v.monthId || (m.mids || []).indexOf(v.monthId) >= 0)) return;
 if (window.rcClear) rcClear();
 S.view = null;
 setTimeout(render, 0);
}

function obMonthTitle(j) {
 var m = j.mon || {};
 if (m.title) return m.title;
 if (m.mids) return (m.names || []).join("、") + "（共 " + m.mids.length + " 份）";
 return (m.who ? m.who + "・" : "") + (m.dept || "") + " " + (m.period ? ymLabel(m.period) : "");
}

function obRedo(id) {
 var j = (S.outbox || []).filter((function(x) {
  return x.id === id;
 }))[0];
 obDel(id).then(obRefresh).then((function() {
  var m = j && j.mon || {};
  if (m.track) {
   if (m.tf) lsSet("chk.tf", m.tf);
   S.tk = null;
   return go("track");
  }
  if (m.mids) return go("packages");
  if (m.dept && m.period) return go("month", m.who ? {
   dept: m.dept,
   period: m.period,
   who: m.who
  } : {
   dept: m.dept,
   period: m.period
  });
  render();
 }));
}

function isLocalHost() {
 return /^(localhost|127\.|0\.0\.0\.0$|\[::1\]$)/.test(location.hostname || "");
}

function bgSync() {
 try {
  if (S.dev || isLocalHost() || !navigator.serviceWorker || !("SyncManager" in window) || !gasUrl()) return;
  kvTx("readwrite", (function(st) {
   st.put({
    id: "sync",
    url: gasUrl(),
    ver: APP_VERSION
   });
  })).then((function() {
   return navigator.serviceWorker.ready;
  })).then((function(r) {
   return r.sync && r.sync.register("ob");
  })).catch((function() {}));
 } catch (e) {}
}

document.addEventListener("visibilitychange", (function() {
 if (document.visibilityState === "hidden" && (S.outbox || []).some((function(j) {
  return j.status === "pending";
 }))) bgSync();
}));

function obRefresh() {
 return obAll().then((function(a) {
  S.outbox = a;
  S.obErr = "";
 })).catch((function(e) {
  S.obErr = e && e.message || "讀不到";
  S.outbox = S.outbox || [];
 }));
}

var BATCH_N = 25;

var LS_SENT = "chk.sent", SENT_KEEP = 36 * 36e5, SENT_MAX = 150;

function sentAll() {
 var t = Date.now();
 return (lsGet(LS_SENT, []) || []).filter((function(x) {
  return x && t - x.at < SENT_KEEP;
 }));
}

function sentAdd(j) {
 try {
  var b = j.body || {}, l = sentAll().filter((function(x) {
   return !(x.key === j.key && x.date === b.date);
  }));
  l.push({
   key: j.key,
   who: j.who || "",
   d: b.deptId,
   f: b.formId,
   o: b.object || "",
   date: b.date,
   r: b.results || {},
   n: b.notes || {},
   w: !!b.noWork,
   at: Date.now()
  });
  lsSet(LS_SENT, l.slice(-SENT_MAX));
 } catch (e) {}
}

var LS_DONE = "chk.done", DONE_KEEP = 6e5, DONE_T = 0;

function doneAll() {
 var t = Date.now();
 return (lsGet(LS_DONE, []) || []).filter((function(x) {
  return x && t - x.at < DONE_KEEP;
 }));
}

function doneAdd(k, s) {
 try {
  lsSet(LS_DONE, doneAll().filter((function(x) {
   return x.k !== k;
  })).concat([ {
   k,
   s: s || "",
   at: Date.now(),
   who: meName_()
  } ]).slice(-60));
 } catch (e) {}
}

function doneDrop(k) {
 lsSet(LS_DONE, doneAll().filter((function(x) {
  return x.k !== k;
 })));
}

function doneGet(k) {
 var w = meName_();
 return doneAll().filter((function(x) {
  return x.k === k && x.who === w;
 }))[0] || null;
}

function meName_() {
 return S.me && S.me.person ? S.me.person.name : "";
}

function doneMonth(j, r) {
 var m = j.mon || {};
 if (j.action === "submitMonth") {
  var x = (S.me && S.me.months || []).filter((function(y) {
   return y.dept === m.dept && y.period === m.period;
  }))[0];
  return doneAdd("mon|" + m.dept + "|" + m.period, x ? x.status : "");
 }
 (m.mids ? r && r.ok || (r && r.queued ? m.mids : []) : [ m.mid ]).forEach((function(id) {
  if (id) doneAdd("rv|" + id);
 }));
}

function sentHit(a, hit) {
 if ((S.outbox || []).some((function(j) {
  return j.status === "pending" && j.key === a.key && j.body && hit(j.body.date);
 }))) return "up";
 var t = Date.now(), w = meName_(), back = S.ib && S.ib.back || [];
 return sentAll().some((function(x) {
  return x.key === a.key && x.who === w && t - x.at < DONE_KEEP && hit(x.date) && !back.some((function(y) {
   var b = y.body || {};
   return b.deptId === a.dept && b.formId === a.form && String(b.object || "") === String(a.object || "") && String(b.kind || "") === String(a.kind || "") && b.date === x.date;
  }));
 })) ? "in" : "";
}

function sentPer(a, per) {
 var d = a.due || {};
 if (a.daily || !per && [ "overdue", "soon", "never" ].indexOf(d.state) < 0) return "";
 return sentHit(a, (function(x) {
  return per ? x.slice(0, 7) === per : a.freq === "每月" ? x.slice(0, 7) === today().slice(0, 7) : x > (d.last || "");
 }));
}

function sentMonth(dept, per, status) {
 var j = (S.outbox || []).filter((function(x) {
  return x.action === "submitMonth" && x.status === "pending" && x.mon && x.mon.dept === dept && x.mon.period === per;
 }))[0];
 if (j) return OB_WAIT[j.id] ? "in" : "up";
 var x = doneGet("mon|" + dept + "|" + per);
 return x && x.s === status ? "in" : "";
}

function sentReview(x) {
 var j = obMonthPend(x.monthId);
 if (j) return OB_WAIT[j.id] ? "in" : "up";
 var d = doneGet("rv|" + x.monthId), at = Date.parse(String(x.submittedAt || "").slice(0, 16).replace(" ", "T") + ":00+08:00");
 return d && !(at > d.at) ? "in" : "";
}

function dueNow(a, st) {
 return !!(a.due && a.due.state === st && !sentPer(a));
}

function sentHtml(x) {
 return '<div class="task tsent" aria-disabled="true"><div class="tkrow"><span class="tkic">' + ic(x.up ? "up" : "check", 22, 2.8) + '</span><div class="tx"><span class="tt">' + esc(x.title) + '</span><span class="tm">' + esc(x.up ? "已存在手機，等待上傳" : "已送出，系統寫入中") + "</span></div></div></div>";
}

function sentWatch(n) {
 if (!n || DONE_T || S.dev) return;
 DONE_T = setTimeout((function() {
  DONE_T = 0;
  if (S.page !== "home") return;
  if (document.visibilityState === "visible" && navigator.onLine) refreshMe(); else sentWatch(1);
 }), 3e4);
}

function mineOverlay(v) {
 try {
  var me = S.me && S.me.person ? S.me.person.name : "";
  if (!v || !v.model || !me || v.who && v.who !== me) return v;
  var src = sentAll().filter((function(x) {
   return x.who === me;
  })).map((function(x) {
   return {
    d: x.d,
    f: x.f,
    date: x.date,
    r: x.r,
    n: x.n,
    w: x.w
   };
  }));
  (S.outbox || []).forEach((function(j) {
   if ((j.status === "pending" || j.status === "auth") && (!j.action || j.action === "submitCheck") && (!j.who || j.who === me)) src.push({
    d: j.body.deptId,
    f: j.body.formId,
    date: j.body.date,
    r: j.body.results || {},
    n: j.body.notes || {},
    w: !!j.body.noWork
   });
  }));
  src.forEach((function(x) {
   if (x.d !== v.dept || String(x.date).slice(0, 7) !== v.period) return;
   var blk = (v.model.daily || []).filter((function(y) {
    return y.form === x.f;
   }))[0];
   if (!blk) return;
   var d = Number(String(x.date).slice(8)), cur = blk.days[d];
   if (cur && cur.signer) return;
   blk.days[d] = {
    results: x.r,
    notes: x.n,
    noWork: x.w,
    signer: me,
    pend: true
   };
  }));
 } catch (e) {}
 return v;
}

function warmAfterSend() {
 if (S.dev || !navigator.onLine || !S.me) return;
 var seen = {}, t = Date.now();
 sentAll().forEach((function(x) {
  if (t - x.at < 3e5) seen[x.d + "|" + String(x.date).slice(0, 7)] = 1;
 }));
 Object.keys(seen).slice(0, 2).forEach((function(k) {
  var q = {
   deptId: k.split("|")[0],
   period: k.split("|")[1]
  };
  if (rcAll()[rcKey("monthView", q)]) setTimeout((function() {
   apiR("monthView", q, {
    quiet: true,
    noRetry: true
   }).catch((function() {}));
  }), 1500 + Math.random() * 4e3);
 }));
}

var flushTimer = null, LS_RV = "chk.rulesVer";

var AUTH_RE = /失效|名單|選擇您的身分/;

var TAKEN_RE = /已經由 .+ (檢點|檢查)?送出.*(不能蓋掉|不用再填)/;

function isTaken(e) {
 return !!(e && (e.info && e.info.taken || TAKEN_RE.test(e.message || "")));
}

var LS_TAKEN = "chk.taken";

function takenOf(j, e) {
 var m = e && e.message || j.message || "", inf = e && e.info || {}, y = String(j.body.date || "").slice(0, 4);
 var who = inf.signer || (/已經由 (\S+)/.exec(m) || [])[1] || "", d = inf.date || "";
 if (!d) {
  var x = /在 (\d+)\/(\d+)/.exec(m);
  d = x ? y + "-" + pad(Number(x[1])) + "-" + pad(Number(x[2])) : j.body.date;
 }
 var a = S.me && A(j.key), name = String(j.label || "檢點表").replace(/ \d+\/\d+$/, "") + (j.body.object ? " " + j.body.object : "");
 return {
  key: j.key,
  mine: j.body.date,
  date: d,
  who,
  name,
  daily: a ? !!a.daily : d === j.body.date
 };
}

function takenText(t) {
 var me = S.me && S.me.person ? S.me.person.name : "";
 if (t.who && t.who === me) return "你在 " + md(t.date) + " 已經送過這一期，不用再送。要改內容請打開 " + md(t.date) + " 那筆。";
 if (t.daily) return md(t.date) + " 已由 " + t.who + " 送出。這張表一天只收一筆，你不用再送；內容有問題請直接找 " + t.who + " 確認。";
 return "這一期已由 " + t.who + " 在 " + md(t.date) + " 送出。這張表一期只收一筆，你不用再送；內容有問題請直接找 " + t.who + " 確認。";
}

function takenAdd(t) {
 var l = (lsGet(LS_TAKEN, []) || []).filter((function(x) {
  return !(x.key === t.key && x.mine === t.mine);
 }));
 l.push(t);
 lsSet(LS_TAKEN, l.slice(-10));
}

function takenAck(i) {
 var l = lsGet(LS_TAKEN, []) || [];
 l.splice(i, 1);
 lsSet(LS_TAKEN, l);
 render();
}

function takenBlock() {
 return (lsGet(LS_TAKEN, []) || []).map((function(t, i) {
  return '<div class="strip warn">' + ic("info", 24, 2.2) + '<div class="stx"><span><b>' + esc(t.name) + "</b></span><small>" + esc(takenText(t)) + "</small></div>" + '<button class="btn sm" onclick="takenAck(' + i + ')">知道了</button></div>';
 })).join("");
}

function flush() {
 if (S.dev) return Promise.resolve();
 if (S.flushing) {
  S.reflush = true;
  return Promise.resolve();
 }
 if (!navigator.onLine || !gasUrl() || !lsGet(LS.TOKEN, "")) {
  obWaitQueued();
  return Promise.resolve();
 }
 S.flushing = true;
 if (S.page === "home") render();
 var sent = 0, failed = 0, relogin = "", revised = 0, taken = [], queued = 0, mdone = 0, run = [], netFail = [], okIds = [];
 return obAll().then((function(jobs) {
  var stale = jobs.filter((function(j) {
   return j.status === "error" && TAKEN_RE.test(j.message || "");
  }));
  stale.forEach((function(j) {
   takenAdd(takenOf(j));
   taken.push(1);
  }));
  return Promise.all(stale.map((function(j) {
   return obDel(j.id);
  }))).then((function() {
   return jobs.filter((function(j) {
    return stale.indexOf(j) < 0;
   }));
  }));
 })).then((function(jobs) {
  var rv = S.me && S.me.version;
  if (!rv || lsGet(LS_RV, "") === rv) return jobs;
  lsSet(LS_RV, rv);
  var again = jobs.filter((function(j) {
   return j.status === "error" && !obIsMonth(j);
  }));
  again.forEach((function(j) {
   j.status = "pending";
   j.body = Object.assign({}, j.body, {
    recheck: String(j.message || "").slice(0, 300)
   });
  }));
  return Promise.all(again.map((function(j) {
   return obPut(j);
  }))).then((function() {
   return jobs;
  }));
 })).then((function(jobs) {
  var stop = false, pend = jobs.filter((function(j) {
   return j.status === "pending";
  }));
  run = pend.map((function(j) {
   return j.id;
  }));
  if (pend.length) bgSync();
  function jobOk(j, r) {
   if (obIsMonth(j)) {
    mdone++;
    doneMonth(j, r);
    if (!obSettle(j.id, true, r || {})) {
     toast("已完成「" + j.label + "」：" + obMonthTitle(j), "ok", 4e3);
     obMonthDone(j);
    }
    return obDel(j.id);
   }
   sent++;
   okIds.push(j.id);
   if (r && r.queued) queued++;
   if (j.action === "envSubmit" && window.envSentOk) envSentOk(j);
   if (!j.action || j.action === "submitCheck") sentAdd(j);
   return obDel(j.id);
  }
  function single(j) {
   if (stop) return;
   return api(j.action || "submitCheck", Object.assign({
    submitId: j.id
   }, j.body), {
    token: j.token,
    quiet: true
   }).then((function(r) {
    return jobOk(j, r);
   })).catch((function(e) {
    return jobErr(j, e);
   }));
  }
  var tok = lsGet(LS.TOKEN, ""), bat = S.noBatch ? [] : pend.filter((function(j) {
   return (!j.action || j.action === "submitCheck") && j.token === tok;
  }));
  if (bat.length < 2) bat = [];
  var rest = pend.filter((function(j) {
   return bat.indexOf(j) < 0;
  })), p = Promise.resolve();
  for (var k = 0; k < bat.length; k += BATCH_N) (function(chunk) {
   p = p.then((function() {
    if (stop) return;
    return api("submitBatch", {
     jobs: chunk.map((function(j) {
      return Object.assign({
       submitId: j.id
      }, j.body);
     }))
    }, {
     token: tok,
     quiet: true,
     noRetry: true
    }).then((function(r) {
     var res = r && r.results || [], q = Promise.resolve();
     chunk.forEach((function(j, i) {
      q = q.then((function() {
       var x = res[i];
       if (!x || x.fallback || x.retry) {
        rest.push(j);
        return;
       }
       if (x.ok) return jobOk(j, x.data);
       var e = new Error(x.error || "系統錯誤");
       e.biz = true;
       if (x.info) e.info = x.info;
       return jobErr(j, e);
      }));
     }));
     return q;
    })).catch((function(e) {
     if (e.biz && /不支援的動作/.test(e.message || "")) S.noBatch = true;
     chunk.forEach((function(j) {
      rest.push(j);
     }));
    }));
   }));
  })(bat.slice(k, k + BATCH_N));
  return p.then((function() {
   var q = Promise.resolve();
   rest.forEach((function(j) {
    q = q.then((function() {
     return single(j);
    }));
   }));
   return q;
  }));
  function jobErr(j, e) {
   j.tries = (j.tries || 0) + 1;
   j.message = e.message;
   if (e.update) {
    stop = true;
    j.tries--;
    obSettle(j.id, true, {
     queued: true
    }, true);
    return obPut(j);
   }
   if (e.biz && AUTH_RE.test(e.message)) {
    obSettle(j.id, true, {
     queued: true
    }, true);
    if (j.token === lsGet(LS.TOKEN, "")) {
     stop = true;
     relogin = e.message;
     return obPut(j);
    }
    j.status = "auth";
    return obPut(j);
   }
   if (e.biz && obIsMonth(j) && obSettle(j.id, false, e)) return obDel(j.id);
   if (e.biz && e.info && e.info.revise) {
    reviseAdd(j, e.info);
    revised++;
    var a1 = S.me && A(j.key);
    if (a1 && a1.due && j.body.date === today() && !a1.due.signer) {
     a1.due.todayDone = false;
     a1.due.todayNoWork = false;
    }
    return obDel(j.id);
   }
   if (e.biz && isTaken(e)) {
    takenAdd(takenOf(j, e));
    taken.push(1);
    var a2 = S.me && A(j.key);
    if (a2 && a2.due && j.body.date === today()) {
     a2.due.todayDone = true;
    }
    return obDel(j.id);
   }
   if (e.biz) {
    j.status = "error";
    failed++;
    if (obIsMonth(j)) obMonthDone(j);
    var a = S.me && A(j.key);
    if (a && a.due && j.body.date === today() && !a.due.signer) {
     a.due.todayDone = false;
     a.due.todayNoWork = false;
    }
    return obPut(j);
   }
   stop = true;
   clearTimeout(flushTimer);
   flushTimer = setTimeout(flush, 6e4);
   j.why = upWhy(e);
   S.upErr = j.why;
   netFail.push(j.id);
   obSettle(j.id, true, {
    queued: true,
    why: j.why
   }, true);
   return obPut(j);
  }
 })).then((function() {
  S.flushing = false;
  obWaitQueued(run);
  if (relogin) return kickToLogin(relogin);
  var mine = S.upWatch || {}, ids = Object.keys(mine).filter((function(id) {
   return run.indexOf(id) >= 0;
  }));
  var bad1 = netFail.length ? ids.filter((function(id) {
   return okIds.indexOf(id) < 0;
  })) : [];
  if (queued) S.ibAt = 0;
  if (bad1.length) toast("上傳沒完成：" + (S.upErr || "網路訊號不好") + "。剛填的已存在這支手機，不會不見；" + (navigator.onLine ? "一分鐘後自動再送" : "連上網路打開 App 會自動上傳") + "，不用重填" + (sent ? "（另外 " + sent + " 張系統已收到）" : ""), "err", 8e3); else if (sent) toast((sent === 1 && S.sentMsg && ids.length === 1 ? "系統已收到：" + S.sentMsg : "系統已收到 " + sent + " 張" + "") + "。可以關掉 App 了", "ok", 5e3);
  ids.forEach((function(id) {
   delete mine[id];
  }));
  if (!Object.keys(mine).length) S.sentMsg = null;
  if (revised) toast("表單改版了：原本的勾選已幫你帶入，請到首頁黃色提示補勾新增的項目", "", 6e3);
  if (sent || failed || revised || taken.length || mdone) refreshMe();
  if (sent) warmAfterSend();
  return obRefresh();
 })).then((function() {
  if (S.page === "home") render();
  obReflush();
 })).catch((function() {
  S.flushing = false;
  obWaitQueued(run);
  obReflush();
 }));
}

function obReflush() {
 if (S.reflush) {
  S.reflush = false;
  setTimeout(flush, 0);
 }
}

function obWaitQueued(ids) {
 Object.keys(OB_WAIT).forEach((function(id) {
  if (!ids || ids.indexOf(id) >= 0) obSettle(id, true, {
   queued: true
  }, true);
 }));
}

var LS_REV = "chk.revise";

function reviseAll() {
 return lsGet(LS_REV, []) || [];
}

function reviseAdd(j, info) {
 var all = lsGet(LS.DRAFT, {}), k = j.key + "@" + j.body.date;
 all[k] = {
  key: j.key,
  date: j.body.date,
  r: info.results || {},
  n: info.notes || {},
  x: {},
  noWork: false,
  need: info.need || []
 };
 lsSet(LS.DRAFT, all);
 var r = reviseAll().filter((function(x) {
  return !(x.key === j.key && x.date === j.body.date);
 }));
 r.push({
  key: j.key,
  date: j.body.date,
  label: j.label || "檢點表",
  need: info.need || [],
  who: j.who || ""
 });
 lsSet(LS_REV, r);
}

function reviseDone(key, date) {
 lsSet(LS_REV, reviseAll().filter((function(x) {
  return !(x.key === key && x.date === date);
 })));
}

function reviseOpen(key, date) {
 if (!A(key)) {
  reviseDone(key, date);
  render();
  return toast("這張表已不在您的清單，提示已清除");
 }
 openFill(key, date);
}

function reviseBlock() {
 var me = S.me && S.me.person ? S.me.person.name : "";
 return reviseAll().filter((function(x) {
  return !x.who || x.who === me;
 })).map((function(x) {
  return '<div class="strip warn">' + ic("pen", 24, 2.2) + '<div class="stx"><span><b>' + esc(x.label) + "・只差 " + x.need.length + " 項</b></span>" + "<small>表單改版了，原本的勾選已帶入，請補勾第 " + esc(x.need.join("、")) + " 項後送出</small></div>" + '<button class="btn sm" onclick="reviseOpen(' + jsq(x.key) + "," + jsq(x.date) + ')">補勾</button></div>';
 })).join("");
}

function ibGap() {
 var r = S.ib, t = Date.now();
 if (!r || r.pend || r.back && r.back.length || sentAll().some((function(x) {
  return t - x.at < 9e5;
 }))) return 3e4;
 return 3e5;
}

function ibLoad() {
 if (!S.me || S.dev || !navigator.onLine || S.ibAt && Date.now() - S.ibAt < ibGap()) return;
 S.ibAt = Date.now();
 api("inboxMine", {}, {
  quiet: true,
  noRetry: true
 }).then((function(r) {
  var p0 = S.ib && S.ib.pend;
  S.ib = r || null;
  if (p0 && !(r && r.pend)) refreshMe();
  if (S.page === "home") render();
 })).catch((function() {}));
}

function ibBlock() {
 var r = S.ib;
 if (!r) return "";
 var h = "";
 if (r.pend) h += '<div class="strip info">' + ic("cloud", 24, 2.2) + '<div class="stx"><span><b>系統已收到 ' + r.pend + " 張，整理中</b></span><small>不用等，可以關掉 App；有問題才會通知你</small></div></div>";
 (r.hold || []).forEach((function(x) {
  var mo = Number(String(x.period).slice(5)) + " 月";
  h += '<div class="strip info">' + ic("cloud", 24, 2.2) + '<div class="stx"><span><b>' + mo + "已送審：補填的 " + x.n + " 張先保留著</b></span><small>單位負責人退回 " + mo + "後會自動寫入，不用重填，也不用按任何按鈕</small></div></div>";
 }));
 if (r.drop && r.drop.n) h += '<div class="strip warn">' + ic("warn", 24, 2.2) + '<div class="stx"><span><b>' + r.drop.n + " 張不用再送</b></span><small>" + esc((r.drop.n > 1 ? "例如：" : "原因：") + r.drop.reason) + "</small></div>" + '<button class="btn sm" onclick="ibDrop()">知道了，刪除</button></div>';
 (r.back || []).forEach((function(x, i) {
  h += '<div class="strip warn">' + ic("warn", 24, 2.2) + '<div class="stx"><span><b>' + esc(x.label) + "・沒有寫入</b></span><small>" + esc("原因：" + (x.reason || "系統錯誤")) + "</small></div>" + '<button class="btn sm" onclick="ibReopen(' + i + ')">重新上傳</button></div>';
 }));
 return h;
}

var IB_PIC = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" fill="#E8EDF5"/><text x="60" y="66" font-size="14" text-anchor="middle" fill="#55657F">已上傳</text></svg>');

function ibDrop() {
 var d = S.ib && S.ib.drop;
 if (!d) return;
 dlg("<b>刪除這 " + d.n + " 張？</b><p>那天不是您負責、或這張表已停用，系統寫不進去，再送也一樣。刪除只是把首頁這幾張收掉，不影響其他紀錄；內容系統另有一份備查。</p>", [ [ "刪除", function() {
  api("inboxReopen", {
   drop: true,
   ids: d.ids
  }, {
   quiet: true
  }).catch((function() {}));
  S.ib.drop = null;
  S.ibAt = Date.now();
  render();
  toast("已刪除 " + d.n + " 張", "", 3e3);
 }, "" ] ]);
}

function ibReopen(i) {
 var x = S.ib && S.ib.back && S.ib.back[i];
 if (!x) return;
 var b = x.body || {}, a = (S.me.assigns || []).concat(S.me.past || []).filter((function(y) {
  return y.dept === b.deptId && y.form === b.formId && String(y.object || "") === String(b.object || "") && String(y.kind || "") === String(b.kind || "");
 }))[0];
 if (!a) return toast("這張表已不在你的清單，請找單位負責人", "err", 5e3);
 var f = F(a.form, b.date), x2 = {};
 (f && f.extra || []).forEach((function(lbl, k) {
  if (b.extra && b.extra[lbl]) x2[k] = b.extra[lbl];
 }));
 var np = {};
 Object.keys(b.ngPhotos || {}).forEach((function(k) {
  np[k] = (b.ngPhotos[k] || []).map((function(id) {
   return {
    id,
    t: IB_PIC
   };
  }));
 }));
 var all = lsGet(LS.DRAFT, {});
 all[a.key + "@" + b.date] = {
  key: a.key,
  date: b.date,
  r: b.results || {},
  n: b.notes || {},
  x: x2,
  noWork: !!b.noWork,
  sum: b.summary || "",
  pics: (b.photos || []).map((function(id) {
   return {
    id,
    t: IB_PIC
   };
  })),
  np
 };
 lsSet(LS.DRAFT, all);
 api("inboxReopen", {
  id: x.id
 }, {
  quiet: true
 }).catch((function() {}));
 S.ib.back.splice(i, 1);
 openFill(a.key, b.date);
 toast("原本填的內容都帶回來了，看原因改好再送出", "", 5e3);
}

function outboxBlock() {
 ibLoad();
 var a = S.outbox || [], rv = ibBlock() + takenBlock() + reviseBlock();
 if (S.obErr) rv = '<div class="strip warn">' + ic("warn", 24, 2.2) + '<div class="stx"><span><b>手機暫存暫時讀不到</b></span><small>填過的資料還在手機裡，不會不見。請把 App 完全關掉再打開；打開後還是這樣，請找環安衛。</small></div>' + '<button class="btn sm" onclick="obRefresh().then(render)">再讀一次</button></div>' + rv;
 if (!a.length) return rv;
 var pend = a.filter((function(j) {
  return j.status === "pending" && !(obIsMonth(j) && OB_WAIT[j.id]);
 }));
 var h = rv;
 if (pend.length) {
  var msg = (pend.filter((function(j) {
   return j.message;
  }))[0] || {}).message;
  var jw = (pend.filter((function(j) {
   return j.why;
  }))[0] || {}).why;
  var why = !navigator.onLine ? "上傳沒完成：手機沒有連上網路" : S.flushing ? "上傳中，請先不要關 App…" : msg ? /新版本/.test(msg) ? "App 更新到新版後自動上傳" : "上傳沒完成：" + (jw || "網路訊號不好") + "，會自動再送" : "上傳中，請先不要關 App…";
  var old = pend.filter((function(j) {
   return j.created && Date.now() - j.created > 2 * 864e5;
  })).length;
  h += '<div class="strip info">' + ic("cloud", 24, 2.2) + '<div class="stx"><span><b>待上傳 ' + pend.length + " 筆</b>・" + why + "</span>" + "<small>" + (old ? '<b class="ngt">有 ' + old + " 筆超過 2 天還沒上傳，請連上網路按「立即上傳」；超過補填期限就不能補登</b>" : "已存在手機，不會不見") + "</small></div>" + '<button class="btn sm" onclick="flush()"' + (S.flushing ? " disabled" : "") + ">立即上傳</button></div>";
 }
 var wait = a.filter((function(j) {
  return j.status === "auth";
 })), byWho = {};
 wait.forEach((function(j) {
  var w = j.who || "之前登入的人";
  byWho[w] = (byWho[w] || 0) + 1;
 }));
 Object.keys(byWho).forEach((function(w) {
  h += '<div class="strip info">' + ic("cloud", 24, 2.2) + '<div class="stx"><span><b>' + esc(w) + " 的檢點 " + byWho[w] + " 筆</b>・等本人重新登入</span>" + "<small>已存在手機，不會不見；" + esc(w) + " 在這支手機用新的啟用碼登入後自動上傳</small></div></div>";
 }));
 var bad = a.filter((function(j) {
  return j.status !== "pending" && j.status !== "auth";
 })), trial = obTrial(bad);
 if (trial.length) h += '<div class="strip info">' + ic("cloud", 24, 2.2) + '<div class="stx"><span><b>試用期的舊紀錄 ' + trial.length + " 筆</b>・試用期已結束，這些不用再送</span>" + "<small>" + esc(trial.map((function(j) {
  return md(j.body.date);
 })).filter((function(d, i, x) {
  return x.indexOf(d) === i;
 })).join("、")) + " 的檢點；正式紀錄從 " + obTrialFrom(trial) + " 月起算，刪掉不影響</small></div>" + '<button class="btn sm" onclick="obDropTrial()">全部刪除</button></div>';
 bad.filter((function(j) {
  return trial.indexOf(j) < 0;
 })).forEach((function(j) {
  if (obIsMonth(j)) {
   h += errBox("上次的「" + j.label + "」沒有完成：" + obMonthTitle(j), "原因：" + (j.message || "不明"), '<div class="btns"><button class="btn" onclick="obRedo(' + jsq(j.id) + ')">去看看</button></div>');
   return;
  }
  h += errBox(j.label + " 沒有送進系統", "原因：" + (j.message || "不明") + "。這筆還存在手機裡；看不懂原因請找單位負責人。", '<div class="btns"><button class="btn redline" onclick="obDrop(' + jsq(j.id) + ')">刪除這筆</button></div>');
 }));
 return h;
}

function clockBlock() {
 if (!S.clockOff) return "";
 var m = Math.round(Math.abs(S.clockOff) / 6e4), t = m >= 1440 ? Math.round(m / 1440) + " 天" : m >= 60 ? Math.round(m / 60) + " 小時" : m + " 分鐘";
 return '<div class="strip off">' + ic("clock", 24, 2.2) + '<div class="stx"><b>這支手機的時間' + (S.clockOff < 0 ? "快" : "慢") + "了 " + t + "</b>" + "<small>系統已改用正確時間記錄；請到手機「設定 → 日期與時間」開啟自動設定</small></div></div>";
}

function netBlock() {
 if (navigator.onLine) return "";
 return '<div class="strip off">' + ic("wifioff", 24, 2.2) + '<div class="stx"><b>目前沒有網路</b><small>照常檢點，會先存在手機，有網路自動上傳</small></div></div>';
}

function kickToLogin(msg) {
 var tok = lsGet(LS.TOKEN, ""), name = S.me && S.me.person ? S.me.person.name : (lsGet(LS.ME, null) || {
  person: {}
 }).person.name;
 return obAll().then((function(a) {
  return Promise.all(a.filter((function(j) {
   return !j.who && j.token === tok && name;
  })).map((function(j) {
   j.who = name;
   return obPut(j);
  })));
 })).catch((function() {})).then((function() {
  lsDel(LS.TOKEN);
  lsDel(LS.ME);
  authClear();
  rcClear();
  S.me = null;
  S.stack = [];
  go("login", {}, true);
  toast(esc(msg), "err");
  return obRefresh();
 }));
}

function rebindJobs(name, token) {
 return obAll().then((function(a) {
  var p = Promise.resolve(), n = 0;
  a.forEach((function(j) {
   if (j.who !== name || j.token === token) return;
   if (j.status !== "pending" && j.status !== "auth" && !(j.status === "error" && AUTH_RE.test(j.message || ""))) return;
   j.token = token;
   j.status = "pending";
   j.bgFail = false;
   n++;
   p = p.then((function() {
    return obPut(j);
   }));
  }));
  return p.then((function() {
   return n;
  }));
 })).then((function(n) {
  if (n) return obRefresh().then(flush);
 }));
}

function obDrop(id) {
 if (!askOk("刪除這筆檢點？刪了手機上就沒有這筆資料了。", obDrop, arguments, true)) return;
 obDel(id).then(obRefresh).then(render);
}

function obStart(dept) {
 var d = dept && (S.me && S.me.depts || []).filter((function(x) {
  return x.id === dept;
 }))[0];
 return d && d.start || "";
}

function obTrial(bad) {
 return (bad || []).filter((function(j) {
  var b = j.body || {}, s0 = (!j.action || j.action === "submitCheck") && b.formId ? obStart(b.deptId) : "";
  return !!(s0 && b.date && String(b.date).slice(0, 7) < s0);
 }));
}

function obTrialFrom(trial) {
 return Number(obStart((trial[0].body || {}).deptId).slice(5, 7)) || "";
}

function obDropTrial() {
 var t = obTrial((S.outbox || []).filter((function(j) {
  return j.status !== "pending" && j.status !== "auth";
 })));
 if (!t.length || !askOk("刪除試用期的舊紀錄 " + t.length + " 筆？試用期已結束，這些不會再送進系統。", obDropTrial, arguments, true)) return;
 t.reduce((function(p, j) {
  return p.then((function() {
   return obDel(j.id);
  }));
 }), Promise.resolve()).then(obRefresh).then(render).then((function() {
  toast("已刪除 " + t.length + " 筆試用期的舊紀錄", "ok", 2500);
 }));
}

function normMe(m) {
 m.assigns = [];
 m.past = [];
 m.months = [];
 m.confirms = [];
 m.claimable = [];
 m.miss = [];
 var stale = m.today && m.today !== today();
 m.person.depts = m.depts.map((function(d) {
  return {
   id: d.id,
   name: d.id
  };
 }));
 m.depts.forEach((function(d) {
  d.daily.forEach((function(x) {
   if (stale) x = {
    form: x.form,
    state: "todo",
    signer: ""
   };
   m.assigns.push({
    key: d.id + "|" + x.form + "||",
    dept: d.id,
    form: x.form,
    object: "",
    kind: "",
    freq: "作業日",
    daily: true,
    due: {
     todayDone: x.state === "done" || x.state === "nowork" || x.state === "sheet",
     todayNoWork: x.state === "nowork",
     state: x.state,
     signer: x.signer || ""
    }
   });
  }));
  (d.past || []).forEach((function(x) {
   m.past.push({
    key: d.id + "|" + x.form + "||",
    dept: d.id,
    form: x.form,
    object: "",
    kind: "",
    freq: "作業日",
    daily: true,
    until: x.until,
    due: {
     state: "todo",
     signer: ""
    }
   });
  }));
  d.pick.forEach((function(x) {
   if (x.missingEquip) {
    m.assigns.push({
     key: d.id + "|" + x.form + "|?|",
     dept: d.id,
     form: x.form,
     object: "",
     kind: "",
     missingEquip: x.missingEquip,
     freq: ""
    });
    return;
   }
   m.assigns.push({
    key: [ d.id, x.form, x.object, x.kind ].join("|"),
    dept: d.id,
    form: x.form,
    object: x.object,
    objectName: x.objectName,
    kind: x.kind,
    freq: x.freq,
    pick: true,
    vendor: !!x.vendor,
    aux: !!x.aux,
    cat: x.cat || "",
    warnDays: 30,
    due: {
     last: x.last,
     lastBy: x.lastBy || "",
     due: x.due,
     state: x.state,
     open: x.open || ""
    }
   });
  }));
  (d.confirms || []).forEach((function(c) {
   m.confirms.push({
    dept: d.id,
    period: c.period,
    n: c.n
   });
  }));
  (d.claimable || []).forEach((function(c) {
   var x = Object.assign({
    dept: d.id
   }, c);
   m.claimable.push(x);
  }));
  d.months.forEach((function(x) {
   m.months.push({
    dept: d.id,
    unit: d.unit,
    period: x.period,
    status: x.status,
    reason: x.reason,
    sheetUrl: d.sheetUrl,
    crew: x.crew,
    submitter: x.submitter,
    submittedAt: x.submittedAt,
    mine: x.mine,
    old: !!x.old,
    lk: x.lk || null,
    lkAll: x.lkAll || "",
    send: x.send || "",
    days: x.days || 0
   });
  }));
  (d.miss || []).forEach((function(x) {
   m.miss.push({
    dept: d.id,
    period: x.period,
    key: [ d.id, x.form, x.object, x.kind ].join("|")
   });
  }));
 }));
 return m;
}

function refreshMe() {
 if (!lsGet(LS.TOKEN, "")) return Promise.resolve();
 var wasLite = !!(S.me && S.me.loading);
 return api("me", {}, {
  quiet: true
 }).then((function(m) {
  setClock(m.serverNow);
  S.me = normMe(m);
  S.meAt = Date.now();
  lsSet(LS.ME, m);
  S.meErr = "";
  if (wasLite && S.page !== "sign") {
   render();
   if (window.prefetch) prefetch();
  }
  if (m.pendingReview) loadPkgs(true); else S.pkgs = [];
  if (m.person && m.person.role !== "檢點人員") ovLoad(true);
  if (!S.landed) {
   S.landed = true;
   var L = landing();
   if (S.page === "home" && !S.stack.length && L !== "home") return go(L, {}, true);
  }
  if ([ "home", "tabChk", "tabEq", "tabRef", "tabMore", "menu", "settings", "pick", "months", "notice", "claim", "mine" ].indexOf(S.page) >= 0) render();
 })).catch((function(e) {
  if (S.dev) return toast(esc(e.message), "err", 4e3);
  if (e.biz && AUTH_RE.test(e.message)) return kickToLogin(e.message);
  if (wasLite) {
   S.meErr = e.message || "連線不穩";
   if (PAGES[S.page] && LITE_PAGES.indexOf(S.page) < 0) render();
  }
 }));
}

var LITE_PAGES = [ "menu", "sign", "guide", "login", "url", "privacy" ];

function meRetry() {
 S.meErr = "";
 render();
 refreshMe();
}

function meLoadingPage() {
 setTitle("員和環安衛系統");
 $("app").innerHTML = S.meErr ? errBox("還沒讀到您的表單與待辦", S.meErr) + '<button class="btn" onclick="meRetry()">再讀一次</button>' : loading("已登入，正在讀取您的表單與待辦…");
}

var pkgLoading = false;

function loadPkgs(force) {
 if (pkgLoading || S.pkgs && !force) return;
 pkgLoading = true;
 apiR("packages", {}, {
  quiet: true
 }).then((function(list) {
  S.pkgs = list || [];
  if (S.page === "home") render();
 })).catch((function() {
  if (!S.pkgs) S.pkgs = [];
 })).then((function() {
  pkgLoading = false;
 }));
}

function A(key) {
 return (S.me.assigns || []).concat(S.me.past || []).filter((function(a) {
  return a.key === key;
 }))[0];
}

function dayA(dept, form) {
 return (S.me.assigns || []).concat(S.me.past || []).filter((function(y) {
  return y.daily && y.dept === dept && y.form === form;
 }))[0];
}

function F(id, d) {
 var by = d && S.me.formsBy && S.me.formsBy[String(d).slice(0, 7)];
 return by && by[id] || S.me.forms[id];
}

function aTitle(a) {
 var f = F(a.form);
 return f.name + (a.object ? "｜" + a.object : "") + (a.kind ? "｜" + a.kind : "");
}

function isMgr() {
 return S.me && S.me.person.role === "單位負責人";
}

function mgrOf(dept) {
 var d = (S.me.depts || []).filter((function(x) {
  return x.id === dept;
 }))[0];
 return d && d.mgr;
}

function isEhs() {
 return S.me && /^環安衛/.test(S.me.person.role);
}

function pendingFor(a, date) {
 return !!pendJob(a, date);
}

function pendJob(a, date) {
 return (S.outbox || []).filter((function(j) {
  return (j.status === "pending" || j.status === "auth") && j.key === a.key && j.body.date === date;
 }))[0];
}

function whoLine() {
 if (!S.me) return "";
 if (S.share) return S.share.d ? "代填・" + S.share.d.dept + "・" + md(S.share.d.date) : "代填";
 var ds = S.me.depts.map((function(d) {
  return d.id;
 }));
 return S.me.person.name + "・" + (ds.length > 2 ? ds.slice(0, 2).join("、") + " 等 " + ds.length + " 個部門" : ds.join("、") || S.me.person.role);
}

function go(page, arg, replace) {
 var sn = S.page !== page ? pgSnap() : null;
 if (sn && S.me && !S.stack.length && S.page === landing()) HOMESNAP = sn;
 if (!replace && S.page !== page) {
  S.stack.push({
   page: S.page,
   arg: S.arg,
   snap: sn
  });
  if (S.stack.length > 6) S.stack[S.stack.length - 7].snap = null;
 }
 S.page = page;
 S.arg = arg || {};
 window.scrollTo(0, 0);
 render();
 pgIn(1);
}

function back() {
 if (window.subBack && subBack()) {
  window.scrollTo(0, 0);
  pgIn(-1);
  return;
 }
 var p = S.stack.pop() || {
  page: window.landing ? landing() : "home",
  arg: {}
 };
 S.page = p.page;
 S.arg = p.arg;
 window.scrollTo(0, 0);
 render();
 pgIn(-1);
}

var PGIN_OFF = false;

function pgIn(dir) {
 var a = $("app");
 if (!a || !a.animate || PGIN_OFF) return;
 try {
  if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
 } catch (e) {}
 a.animate([ {
  opacity: .4,
  transform: "translateX(" + (dir > 0 ? 14 : -14) + "px)"
 }, {
  opacity: 1,
  transform: "none"
 } ], {
  duration: 170,
  easing: "ease-out"
 });
}

function render() {
 var p = S.page;
 if (S.cpub) {
  p = "consPub";
  S.page = p;
 } else if (S.meet) {
  p = "meetJoin";
  S.page = p;
 } else if (S.share) {
  if ([ "proxy", "fill", "psign" ].indexOf(p) < 0) {
   p = "proxy";
   S.page = p;
  }
 } else if (S.pub) {
  p = "pubDoc";
  S.page = p;
 } else if (!gasUrl()) p = "url"; else if (!lsGet(LS.TOKEN, "") && p !== "login" && p !== "privacy") p = "login"; else if (p !== "login" && p !== "sign" && S.me && !(S.me.signature && S.me.signature.imageV)) {
  p = "sign";
  if (S.page !== "sign") {
   S.page = "sign";
   S.arg = {};
  }
 }
 var fn = PAGES[p] || PAGES.home;
 if (S.me && S.me.loading && !S.cpub && !S.meet && !S.share && !S.pub && lsGet(LS.TOKEN, "") && LITE_PAGES.indexOf(p) < 0) fn = meLoadingPage;
 if (window.trailPush) trailPush(p);
 S.cur = p;
 S.hero = null;
 S.topExtra = "";
 document.body.classList.toggle("wide", p === "sheetFill" || p === "envGrid");
 $("bar").innerHTML = "";
 padBar();
 fn();
 if (window.tabsHtml && !$("bar").firstChild) bar("");
 drawTop();
 if (window.drawSide) drawSide();
 if (window.xeFab) xeFab();
 if (window.coachAfter) coachAfter();
 if ((p === "menu" || p === "home") && window.lobbyMaybe) setTimeout((function() {
  if (S.page === p && !document.querySelector(".coach, #pDlg")) lobbyMaybe();
 }), 500);
}

function netTag() {
 var on = navigator.onLine;
 return '<span class="net' + (on ? "" : " off") + '" id="net"><i></i>' + (on ? "已連線" : "離線") + "</span>";
}

function bellBtn() {
 var n = S.me && S.me.unread || 0;
 return '<button class="tact" aria-label="通知" onclick="go(\'notice\')">' + ic("bell", 22, 2.3) + "<small>通知</small>" + (n ? '<i class="tbadge">' + (n > 99 ? "99+" : n) + "</i>" : "") + "</button>";
}

function setBtn() {
 return '<button class="tact" aria-label="設定" onclick="go(\'settings\')">' + ic("sliders", 22, 2.3) + "<small>設定</small></button>";
}

function heroHead(t, s, find) {
 return '<div class="thr"><div class="hn"><div class="h1">' + t + '</div><div class="hsub">' + s + "</div></div>" + netTag() + (find ? '<button class="tact" aria-label="找功能" onclick="palOpen()">' + ic("search", 22, 2.3) + "<small>找功能</small></button>" : "") + bellBtn() + setBtn() + "</div>";
}

function findHint() {
 return window.guideDemo && guideDemo() ? "想做什麼？例：保養、異常、刪除" : "想做什麼？例：保養、補填、刪除";
}

function findBar() {
 return '<button class="fbar" onclick="palOpen()">' + ic("search", 20, 2.4) + "<span>" + findHint() + "</span></button>";
}

function heroTop() {
 return '<div class="htop">' + netTag() + '<span class="htsp"></span>' + (window.menuBtn && S.cur !== "menu" ? menuBtn() : "") + (window.tabsCan && tabsCan() ? "" : '<button class="tact" aria-label="使用教學" onclick="go(\'guide\')">' + ic("info", 22, 2.3) + "<small>教學</small></button>" + '<button class="tact" aria-label="設定" onclick="go(\'settings\')">' + ic("sliders", 22, 2.3) + "<small>設定</small></button>") + bellBtn() + "</div>";
}

function drawTop() {
 var t = $("top");
 if (window.deskOn && deskOn()) {
  t.className = "topbar dtop";
  t.innerHTML = deskTop();
  return;
 }
 if (S.hero) {
  t.className = "hero";
  t.innerHTML = devBanner() + S.hero;
  return;
 }
 var sigBk = S.cur === "sign" && !!S.me;
 var showBack = sigBk || S.stack.length && [ "home", "login", "url", "proxy" ].indexOf(S.cur) < 0;
 var mb = !showBack && S.me && !S.share && window.menuBtn && [ "login", "url", "proxy", "sign", "psign", "menu" ].indexOf(S.cur) < 0 ? menuBtn() : "";
 t.className = "topbar";
 t.innerHTML = devBanner() + '<div class="tb">' + (showBack ? '<button class="tb-back" id="back" aria-label="返回" onclick="' + (sigBk ? "sigBack()" : "backTap()") + '">' + ic("back", 24, 2.6) + "</button>" : '<span class="tb-sp"></span>') + '<div class="tb-t"><div class="tb-ttl" id="ttl">' + esc(S.title) + "</div>" + (S.me ? '<div class="tb-sub">' + esc(whoLine()) + "</div>" : "") + "</div>" + mb + netTag() + (S.me && !S.share && [ "login", "url", "proxy", "sign", "psign", "notice" ].indexOf(S.cur) < 0 ? bellBtn() : "") + "</div>" + (S.topExtra || "");
}

function setTitle(t) {
 S.title = t;
 document.title = t === "員和環安衛系統" ? t : t + "｜員和環安衛系統";
}

function bar(html) {
 $("bar").innerHTML = html ? '<div class="bar"><div class="in">' + html + "</div></div>" : window.tabsHtml ? tabsHtml() : "";
 padBar();
 if (window.xeFab && $("xefab")) xeFab();
}

function padBar() {
 var b = $("bar").firstChild;
 document.documentElement.style.setProperty("--barh", (b ? b.offsetHeight : 0) + "px");
}

var PAGES = {};

Object.assign(PAGES, window.PLAT_PAGES || {});

if (!window.landing) {
 window.landing = function() {
  return "home";
 };
 window.plat = function() {
  return null;
 };
 window.modOn = function(k) {
  return k === "check";
 };
 window.menuBtn = function() {
  return "";
 };
 window.devBanner = function() {
  return "";
 };
}

PAGES.url = function() {
 setTitle("作業檢點｜設定");
 $("app").innerHTML = '<div class="card"><b>第一次使用</b><div class="muted">請貼上環安衛中心提供的系統網址（結尾是 /exec）。</div>' + '<input id="u" class="field" inputmode="url" placeholder="https://script.google.com/macros/s/…/exec"></div>';
 bar('<button class="btn" onclick="saveUrl()">下一步</button>');
};

function saveUrl() {
 var v = $("u").value.trim();
 if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(v)) return toast("網址格式不對", "err");
 lsSet(LS.GAS, v);
 go("login", {}, true);
}

PAGES.login = function() {
 setTitle("選擇您的身分");
 S.hero = '<div class="hero-in"><div class="brand lg"><span class="logo">' + '<img src="icon-192.png" alt="" style="width:100%;height:100%;border-radius:inherit;display:block">' + "</span>員和環安衛系統" + '<span class="lgbtns"><button class="spcbtn" onclick="S.arg=' + (S.arg && S.arg.spc ? "{}" : "{spc:true}") + ';render()">' + (S.arg && S.arg.spc ? "回同仁登入" : "環安衛登入") + "</button>" + '<button class="spcbtn vlog" onclick="S.cpub={kind:\'login\',f:{}};render()">承攬商登入</button></span></div>' + '<div class="hn"><div class="h1">' + (S.arg && S.arg.spc ? "環安衛中心・示範區" : "第一次使用，請選您是誰") + '</div><div class="hsub">只要選一次，之後打開就直接用</div>' + (window.I18N ? I18N.picker() : "") + "</div></div>";
 var b = S.boot;
 if (!b) {
  $("app").innerHTML = loading("讀取名單中…");
  api("bootstrap", {
   gate: lsGet("chk.gate", "")
  }).then((function(d) {
   S.boot = d;
   render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到名單", e.message) + '<button class="btn navy" onclick="render()">再試一次</button>';
  }));
  return;
 }
 if (b.gate) {
  if (b.gateBad) lsDel("chk.gate");
  $("app").innerHTML = '<div class="card"><div class="stepH"><i>1</i><label for="gate">輸入員和的登入通行碼</label></div>' + '<input id="gate" class="field pin" inputmode="numeric" autocomplete="off" placeholder="公告在現場，或問單位負責人">' + '<div class="hint">保護同仁的姓名不被外人看到。這支手機輸入一次就記住，之後不用再輸入。</div>' + (b.gateBad ? errBox("通行碼不對", "請再確認一次；不知道的話請問單位負責人或環安衛中心") : "") + "</div>";
  bar('<button class="btn" onclick="gateGo()">下一步</button>');
  var gi = $("gate");
  if (gi) {
   gi.focus();
   gi.onkeydown = function(e) {
    if (e.key === "Enter") gateGo();
   };
  }
  return;
 }
 var a = S.arg;
 var step = function(n, done, t) {
  return '<div class="stepH"><i class="' + (done ? "done" : "") + '">' + (done ? ic("check", 16, 3.2) : n) + "</i>" + t + "</div>";
 };
 var G = b.groups || {}, MGR = "單位負責人";
 var gOf = function(d) {
  var g = G[d] && G[d].g;
  return g && b.depts.filter((function(x) {
   return G[x] && G[x].g === g;
  })).length > 1 ? g : "";
 };
 var spc = function(d) {
  return d === "環安衛中心" || /^(示範|測試)/.test(d);
 };
 var top = [];
 b.depts.forEach((function(d) {
  var g = gOf(d);
  if (!g) top.push({
   d,
   k: d,
   spc: spc(d)
  }); else if (!top.some((function(t) {
   return t.g === g;
  }))) top.push({
   g,
   k: g
  });
 }));
 var rank = function(t) {
  return t.spc ? 9 : (/實驗室/.test(t.k) ? 2 : 0) + (/^BU/.test(t.k) ? 1 : 0);
 };
 top = top.map((function(t, i) {
  t.i = i;
  return t;
 })).sort((function(x, y) {
  return rank(x) - rank(y) || x.i - y.i;
 }));
 var curG = a.grp || (a.dept ? gOf(a.dept) : "");
 var btn = function(t) {
  if (t.g) {
   var gon = curG === t.g;
   return '<button class="dept grp main' + (gon ? " on" : "") + '" aria-expanded="' + gon + '" onclick="S.arg=' + (gon ? "{}" : "{grp:" + jsq(t.g) + "}") + ';render()">' + esc(t.g) + ic("chev", 16, 2.8) + "</button>";
  }
  var on = a.dept === t.d, i = b.depts.indexOf(t.d), keep = a.spc ? "spc:true" : "";
  return '<button class="dept ' + (t.spc ? "spc" : "main") + (on ? " on" : "") + '" aria-pressed="' + on + '" onclick="S.arg=' + (on ? "{" + keep + "}" : "{" + (keep ? keep + "," : "") + "dept:S.boot.depts[" + i + "]}") + ';render()">' + (on ? ic("check", 16, 3.2) : "") + esc(t.d) + "</button>";
 };
 var mains = top.filter((function(t) {
  return a.spc ? t.spc : !t.spc;
 }));
 var h = (!a.spc && window.pushIos && pushIos() && !pushStandalone() ? '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><b>iPhone 請先加到主畫面，再登入</b><div class="m">按 Safari 下方的「分享」→「加入主畫面」，從主畫面的圖示打開再選您是誰。在這裡登入，從圖示打開還要再登入一次。</div></div></div></div>' : "") + step(1, !!(a.dept || a.mgr), "您的部門") + '<div class="depts">' + mains.map(btn).join("") + "</div>";
 if (curG) {
  var pre = function(d) {
   return d.indexOf(curG + "-") === 0 ? 0 : 1;
  };
  var mem = b.depts.filter((function(d) {
   return gOf(d) === curG;
  })).map((function(d, i) {
   return [ d, i ];
  })).sort((function(x, y) {
   return pre(x[0]) - pre(y[0]) || ((G[x[0]] && G[x[0]].label) < (G[y[0]] && G[y[0]].label) ? -1 : (G[x[0]] && G[x[0]].label) > (G[y[0]] && G[y[0]].label) ? 1 : x[1] - y[1]);
  })).map((function(x) {
   return x[0];
  }));
  h += '<div class="dsub"><div class="dsubh">' + esc(curG) + '</div><div class="depts">' + mem.map((function(d) {
   var on = a.dept === d, i = b.depts.indexOf(d);
   return '<button class="dept' + (on ? " on" : "") + '" aria-pressed="' + on + '" data-dept="' + esc(d) + '" onclick="S.arg={grp:' + jsq(curG) + (on ? "" : ",dept:S.boot.depts[" + i + "]") + '};render()">' + (on ? ic("check", 16, 3.2) : "") + esc(G[d] && G[d].label || d) + "</button>";
  })).join("") + '<button class="dept mgrb' + (a.mgr ? " on" : "") + '" aria-pressed="' + !!a.mgr + '" onclick="S.arg={grp:' + jsq(curG) + (a.mgr ? "" : ",mgr:true") + '};render()">' + ic(a.mgr ? "check" : "review", 16, 2.8) + MGR + "</button></div></div>";
 }
 var ps = [];
 if (a.mgr && curG) {
  var seenM = {};
  b.depts.filter((function(d) {
   return gOf(d) === curG;
  })).forEach((function(d) {
   (b.people[d] || []).forEach((function(p) {
    if (p.role === MGR && !seenM[p.name]) {
     seenM[p.name] = 1;
     ps.push(p);
    }
   }));
  }));
 } else if (a.dept) ps = (b.people[a.dept] || []).filter((function(p) {
  return !gOf(a.dept) || p.role !== MGR;
 }));
 S.loginPs = ps;
 if (a.dept || a.mgr) {
  h += step(2, a.i != null, "您是") + (ps.length ? '<div class="list">' + ps.map((function(p, i) {
   return '<button class="li' + (a.i === i ? " sel" : "") + '" aria-pressed="' + (a.i === i) + '" onclick="S.arg.i=' + i + ';render()"><span class="radio"></span><span class="mn"><span class="nm">' + esc(p.name) + altTag(p.alt) + '</span><span class="mt">' + esc(p.role) + (p.needPin ? "・需要啟用碼" : "") + "</span></span></button>";
  })).join("") + "</div>" : '<div class="box warn"><div class="r">' + ic("info", 22) + '<div class="bt"><b>' + (a.mgr ? "這個部門還沒有單位負責人" : "這個部門的名單還沒建立") + '</b><div class="m">請洽環安衛中心。</div></div></div></div>');
 }
 var sel = a.i != null ? ps[a.i] : null;
 if (sel && sel.needPin) h += step(3, false, '<label for="pin">輸入啟用碼</label>') + '<input id="pin" class="field pin" inputmode="numeric" autocomplete="one-time-code" placeholder="環安衛中心給您的啟用碼">';
 h += '<div id="loginErr"></div>';
 h += '<div class="muted sm" style="text-align:center;margin:18px 0 8px"><button class="lnk" onclick="go(\'privacy\')">隱私與資料使用說明</button></div>';
 $("app").innerHTML = h;
 if (sel) bar('<button class="btn" id="bindBtn" onclick="doBind()">確認，我是 ' + esc(sel.name) + "</button>");
 if (sel && $("pin")) {
  var pw = function() {
   $("bindBtn").classList.toggle("wait", $("pin").value.trim().length < 4);
  };
  $("pin").addEventListener("input", pw);
  pw();
 }
};

function gateGo() {
 var v = ($("gate") && $("gate").value || "").trim();
 if (!v) {
  $("gate").classList.add("bad");
  $("gate").focus();
  return;
 }
 lsSet("chk.gate", v);
 S.boot = null;
 render();
}

function doBind() {
 var btn = btnKeep($("bindBtn"));
 btn.disabled = true;
 btn.className = "btn busy";
 btn.innerHTML = '<span class="spin"></span>登入中，約 5～10 秒，請稍候…';
 var sel = (S.loginPs || [])[S.arg.i];
 var pin = $("pin") ? $("pin").value.trim() : "";
 $("loginErr").innerHTML = "";
 if ($("pin") && !pin) {
  $("loginErr").innerHTML = errBox("還沒輸入啟用碼", "單位負責人、環安衛人員和設了啟用碼的人，登入要輸入環安衛中心給您的 4 位數字。");
  $("pin").classList.add("bad");
  $("pin").focus();
  btn.disabled = false;
  btn.className = "btn";
  btn.textContent = "確認，我是 " + sel.name;
  return;
 }
 api("bind", {
  name: sel.name,
  pin,
  device: navigator.userAgent.slice(0, 80),
  did: devId(),
  lite: true,
  gate: lsGet("chk.gate", "")
 }).then((function(d) {
  setClock(d.me.serverNow);
  rcClear();
  lsSet(LS.TOKEN, d.token);
  lsSet(LS.ME, d.me);
  authSave();
  S.me = normMe(d.me);
  S.stack = [];
  S.pf = false;
  S.meErr = "";
  lsSet("chk.coach.tabs", "");
  S.landed = true;
  go(d.me.signature ? landing() : "sign", {}, true);
  toast("歡迎，" + esc(d.me.person.name), "ok");
  rebindJobs(d.me.person.name, d.token);
  if (d.me.loading) refreshMe();
 })).catch((function(e) {
  $("loginErr").innerHTML = errBox("登入沒有成功", e.message);
  if ($("pin")) $("pin").classList.add("bad");
  $("loginErr").scrollIntoView({
   block: "center",
   behavior: "smooth"
  });
  btnBack(btn);
 }));
}

PAGES.sign = function() {
 setTitle("我的簽名");
 var v = S.arg.step === "v", fr = sigForeign(), pv = v && SIG.h;
 var has = S.me && S.me.signature;
 var h = '<div class="steps"><div class="' + (v ? "done" : "cur") + '"><i></i><span>' + (v ? ic("check", 14, 3.2) + "1 橫式已完成" : "1 橫式簽名") + "</span></div>" + '<div class="' + (v ? "cur" : "") + '"><i></i><span>2 直式簽名</span></div></div>';
 if (v) {
  h += (pv ? '<div id="sigV" class="vpon"><div class="card vprev" id="vprev">' + loading("把橫式簽名轉成直式…") + "</div>" : "") + '<div class="h2">在直的框裡，由上往下簽</div><div class="lead">每日檢點表的簽名格很窄，要用直的簽名。</div>' + '<div class="sigwrap"><div class="sigv"><div class="arw" aria-hidden="true"><span>由</span><span>上</span><span>往</span><span>下</span>' + '<svg class="ic" width="28" height="110" viewBox="0 0 28 110" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v98M4 90l10 12 10-12"/></svg></div>' + '<canvas id="cv" class="sigbox" aria-label="直式簽名區，由上往下簽"></canvas><span class="sp"></span></div>';
 } else {
  h += '<div class="h2">請用手指簽全名</div><div class="lead">簽這一次就好，之後自動帶入。</div>' + '<div class="sigwrap"><div class="sgbox"><canvas id="cv" class="sigbox" aria-label="橫式簽名區"></canvas>' + (fr ? sigTap() : "") + "</div>";
 }
 h += '<div class="right">' + (v || fr ? "" : '<button class="btn ghost sm" onclick="sigBig()">' + ic("pen", 18) + "放大簽</button>") + (v && SIG.h ? '<button class="btn ghost sm" id="sigAuto" onclick="sigAutoV()">' + ic("refresh", 18) + "重新自動轉</button>" : "") + '<label class="btn ghost sm upl">' + ic("up", 18) + '上傳簽名照片<input type="file" accept="image/*" id="sigFile" onchange="sigUpload(this)" hidden></label>' + '<button class="btn ghost sm" onclick="sigClear()">' + ic("refresh", 18) + "清除重簽</button></div></div>" + '<div class="muted upnote">也可以在白紙上用黑筆' + (v ? "<b>由上往下</b>" : "") + "簽好、拍照上傳，系統會自動去掉背景。</div>" + (pv ? "</div>" : "");
 if (!v) h += '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><div class="m">' + (fr ? "每日檢點表用的直式簽名，系統會自動轉。" : "用在定期檢查表與送審，下一步再簽一個直的。") + "</div></div></div></div>";
 if (has && !pv) h += '<div class="card"><div class="muted">目前的簽名（按儲存才會換掉）</div><div class="sigimgs"><img src="' + esc(has.image) + '" alt="目前的橫式簽名">' + (has.imageV ? '<img class="v" src="' + esc(has.imageV) + '" alt="目前的直式簽名">' : "") + "</div></div>";
 $("app").innerHTML = h;
 var bk = v ? "上一步" : has && has.imageV ? "返回" : "重新選身分";
 bar('<div class="btns r12"><button class="btn ghost" onclick="sigBack()">' + ic("back", 20, 2.6) + bk + "</button>" + '<button class="btn" id="sigBtn" onclick="sigNext()">' + (v ? ic("check", 22, 2.8) + "儲存兩個簽名" : (fr ? "下一步" : "下一步：簽直式") + ic("arrow", 20, 2.6)) + "</button></div>");
 if (pv) $("sigBtn").hidden = true;
 sigInit();
 sigBtnSync();
 if (v && SIG.h) setTimeout(sigAutoV, 150); else if (!v && S.arg.keepH && SIG.h) setTimeout((function() {
  sigPaint(SIG.h);
 }), 150);
};

var SIG = {
 drawn: false
};

function sigBack() {
 if (S.arg.step === "v") {
  S.arg = {
   keepH: 1
  };
  window.scrollTo(0, 0);
  return render();
 }
 if (S.me && S.me.signature && S.me.signature.imageV) return back();
 if (!askOk("回到第一步「選擇您的身分」？\n\n回去後要重新選部門、選名字，並重新輸入啟用碼。", sigBack, arguments)) return;
 SIG.h = null;
 logoutDo(S.me.person.name, lsGet(LS.TOKEN, ""));
}

function sigPaint(url) {
 var cv = $("cv");
 if (!cv || !cv.clientWidth) return;
 var img = new Image;
 img.onload = function() {
  var ctx = cv.getContext("2d"), W = cv.clientWidth, H = cv.clientHeight, pad = 10;
  var k = Math.min((W - pad * 2) / img.width, (H - pad * 2) / img.height, 1.5);
  var w = img.width * k, h = img.height * k;
  ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
  SIG.drawn = true;
  sigBtnSync();
 };
 img.src = url;
}

function sigInit() {
 var cv = $("cv"), ctx;
 function size() {
  var w = cv.clientWidth;
  var hh = cv.clientHeight;
  if (!w || !hh) return setTimeout(size, 100);
  if (cv.width === w * 2) return;
  cv.width = w * 2;
  cv.height = hh * 2;
  ctx = cv.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineWidth = 2.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#111";
 }
 size();
 var down = false, last = null, mid = null, moved = false;
 function pt(e) {
  var r = cv.getBoundingClientRect();
  var t = e.touches ? e.touches[0] : e;
  return {
   x: t.clientX - r.left,
   y: t.clientY - r.top
  };
 }
 function start(e) {
  e.preventDefault();
  size();
  clearTimeout(SIG.ct);
  document.body.classList.add("inking");
  down = true;
  moved = false;
  last = mid = pt(e);
 }
 function move(e) {
  if (!down) return;
  e.preventDefault();
  var p = pt(e), m = {
   x: (last.x + p.x) / 2,
   y: (last.y + p.y) / 2
  };
  ctx.beginPath();
  ctx.moveTo(mid.x, mid.y);
  ctx.quadraticCurveTo(last.x, last.y, m.x, m.y);
  ctx.stroke();
  mid = m;
  last = p;
  moved = SIG.drawn = true;
 }
 function end() {
  if (!down) return;
  down = false;
  if (moved) {
   ctx.beginPath();
   ctx.moveTo(mid.x, mid.y);
   ctx.lineTo(last.x, last.y);
   ctx.stroke();
  } else if (SIG.drawn) {
   ctx.beginPath();
   ctx.arc(last.x, last.y, 1.8, 0, 7);
   ctx.fillStyle = "#111";
   ctx.fill();
  }
  clearTimeout(SIG.ct);
  SIG.ct = setTimeout((function() {
   document.body.classList.remove("inking");
   if (SIG.drawn && $("cv") === cv && !document.querySelector(".coach.cbar")) coachSign();
  }), 900);
  sigBtnSync();
 }
 cv.addEventListener("mousedown", start);
 cv.addEventListener("mousemove", move);
 window.addEventListener("mouseup", end);
 cv.addEventListener("touchstart", start, {
  passive: false
 });
 cv.addEventListener("touchmove", move, {
  passive: false
 });
 cv.addEventListener("touchend", end);
 cv.addEventListener("touchcancel", end);
 SIG.drawn = false;
}

function sigForeign() {
 var p = S.me && S.me.person || {}, n = String(p.name || "").replace(/\s/g, "");
 return !!p.alt || !!n && !/^[\u3400-\u9fff]+$/.test(n) || !!(window.I18N && I18N.lang() !== "zh");
}

function sigTap() {
 return '<button type="button" class="sgtap" id="sgTap" onclick="sigBig()">' + ic("pen", 30, 2.4) + "<b>按這裡簽名</b><small>整個螢幕都是簽名框，名字長也寫得下</small></button>";
}

function sigPad() {
 var fr = sigForeign();
 return '<div class="sigwrap"><div class="sgbox"><canvas id="cv" class="sigbox" aria-label="簽名區"></canvas>' + (fr ? sigTap() : "") + '</div><div class="right">' + (fr ? "" : '<button type="button" class="btn ghost sm" onclick="sigBig()">' + ic("pen", 18) + "放大簽</button>") + '<button type="button" class="btn ghost sm" onclick="sigClear()">' + ic("refresh", 18) + "清除重簽</button></div></div>";
}

var SBIG = null;

function sigBig() {
 if (SBIG) return;
 var d = document.createElement("div");
 d.className = "sgb";
 d.setAttribute("role", "dialog");
 d.setAttribute("aria-label", "放大簽名");
 d.innerHTML = '<div class="sgi"><div class="sgt">' + ic("refresh", 20, 2.4) + '<span>手機轉橫，在框裡簽全名</span></div><canvas aria-label="放大簽名區"></canvas><div class="sgk"><button class="btn ghost" onclick="sigBigEnd()">取消</button>' + '<button class="btn ghost" onclick="sigBigUndo()">退一筆</button><button class="btn ghost" onclick="sigBigUndo(1)">清除</button><button class="btn wait" id="sgOk" onclick="sigBigEnd(1)">' + ic("check", 22, 2.8) + "完成簽名</button></div></div>";
 document.body.appendChild(d);
 var cv = d.querySelector("canvas"), cur = null, pt = function(e) {
  var r = cv.getBoundingClientRect();
  return SBIG.rot ? [ e.clientY - r.top, r.right - e.clientX ] : [ e.clientX - r.left, e.clientY - r.top ];
 };
 SBIG = {
  el: d,
  cv,
  st: [],
  w: 0,
  h: 0,
  rot: false
 };
 cv.onpointerdown = function(e) {
  e.preventDefault();
  if (cur) return;
  try {
   cv.setPointerCapture(e.pointerId);
  } catch (x) {}
  cur = {
   id: e.pointerId,
   p: [ pt(e) ]
  };
  SBIG.st.push(cur.p);
 };
 cv.onpointermove = function(e) {
  if (!cur || e.pointerId !== cur.id) return;
  e.preventDefault();
  var L = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  (L.length ? L : [ e ]).forEach((function(x) {
   cur.p.push(pt(x));
  }));
  sigBigDraw(cur.p);
 };
 cv.onpointerup = cv.onpointercancel = function(e) {
  if (!cur || e.pointerId !== cur.id) return;
  cur = null;
  sigBigFit(true);
 };
 window.addEventListener("resize", sigBigFit);
 sigBigFit();
}

function sigBigInk() {
 return SBIG.st.reduce((function(n, p) {
  return n + p.length;
 }), 0) > 8;
}

function sigBigFit(same) {
 if (!SBIG) return;
 var W = window.innerWidth, H = window.innerHeight, rot = H > W, i = SBIG.el.firstChild, cv = SBIG.cv;
 if (same !== true) {
  SBIG.rot = rot;
  i.style.width = (rot ? H : W) + "px";
  i.style.height = (rot ? W : H) + "px";
  i.style.transform = rot ? "translateX(" + W + "px) rotate(90deg)" : "";
  i.style.padding = rot ? "12px max(28px,env(safe-area-inset-bottom)) 14px max(28px,env(safe-area-inset-top))" : "12px max(28px,env(safe-area-inset-right)) 14px max(28px,env(safe-area-inset-left))";
  var w = cv.clientWidth, h = cv.clientHeight, k = SBIG.w ? Math.min(w / SBIG.w, h / SBIG.h) : 1, r = Math.min(2, window.devicePixelRatio || 1);
  if (SBIG.w && k !== 1) SBIG.st.forEach((function(p) {
   p.forEach((function(q) {
    q[0] *= k;
    q[1] *= k;
   }));
  }));
  SBIG.w = w;
  SBIG.h = h;
  SBIG.r = r;
  cv.width = w * r;
  cv.height = h * r;
 }
 var x = cv.getContext("2d");
 x.setTransform(SBIG.r, 0, 0, SBIG.r, 0, 0);
 x.clearRect(0, 0, SBIG.w, SBIG.h);
 SBIG.st.forEach((function(p) {
  sigBigDraw(p, true);
 }));
 $("sgOk").classList.toggle("wait", !sigBigInk());
}

function sigBigDraw(p, all) {
 var x = SBIG.cv.getContext("2d"), n = p.length, md = function(a, c) {
  return [ (a[0] + c[0]) / 2, (a[1] + c[1]) / 2 ];
 };
 x.lineWidth = 5;
 x.lineCap = x.lineJoin = "round";
 x.strokeStyle = x.fillStyle = "#111";
 if (n < 3) {
  if (all && n) {
   x.beginPath();
   x.arc(p[0][0], p[0][1], 3, 0, 7);
   x.fill();
   if (n > 1) {
    x.beginPath();
    x.moveTo(p[0][0], p[0][1]);
    x.lineTo(p[1][0], p[1][1]);
    x.stroke();
   }
  }
  return;
 }
 x.beginPath();
 for (var i = all ? 1 : Math.max(1, p.done || 1), a = i === 1 ? p[0] : md(p[i - 1], p[i]); i < n - 1; i++) {
  if (i === 1 || !all) x.moveTo(a[0], a[1]);
  var m = md(p[i], p[i + 1]);
  x.quadraticCurveTo(p[i][0], p[i][1], m[0], m[1]);
  a = m;
 }
 if (all) x.lineTo(p[n - 1][0], p[n - 1][1]);
 p.done = n - 1;
 x.stroke();
}

function sigBigUndo(all) {
 if (!SBIG) return;
 if (all) SBIG.st = []; else SBIG.st.pop();
 sigBigFit(true);
}

function sigBigEnd(okay) {
 if (!SBIG) return;
 if (okay && !sigBigInk()) return toast("請先在框裡簽全名", "err");
 var u = okay ? SBIG.cv.toDataURL("image/png") : "", st = SBIG.st, r = SBIG.r;
 window.removeEventListener("resize", sigBigFit);
 SBIG.el.remove();
 SBIG = null;
 if (!okay) return;
 var a = [ 1e9, 1e9, 0, 0 ];
 st.forEach((function(p) {
  p.forEach((function(q) {
   a = [ Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[0]), Math.max(a[3], q[1]) ];
  }));
 }));
 var img = new Image;
 img.onload = function() {
  var o = document.createElement("canvas"), x0 = Math.max(0, a[0] - 6), y0 = Math.max(0, a[1] - 6);
  o.width = Math.max(1, (a[2] + 6 - x0) * r);
  o.height = Math.max(1, (a[3] + 6 - y0) * r);
  o.getContext("2d").drawImage(img, -x0 * r, -y0 * r);
  var cv = $("cv");
  if (!cv) return;
  cv.getContext("2d").clearRect(0, 0, cv.width, cv.height);
  sigPaint(o.toDataURL("image/png"));
  setTimeout(coachSign, 200);
 };
 img.src = u;
}

function sigUpload(inp) {
 var file = inp.files && inp.files[0];
 inp.value = "";
 if (!file) return;
 if (!/^image\//.test(file.type || "image/")) return toast("請選照片檔（JPG、PNG）", "err");
 if (file.size > 20 * 1024 * 1024) return toast("照片太大（超過 20 MB），請換一張", "err");
 var url = URL.createObjectURL(file), img = new Image;
 img.onerror = function() {
  URL.revokeObjectURL(url);
  toast("這個檔案打不開，請用 JPG 或 PNG 照片", "err", 4e3);
 };
 img.onload = function() {
  URL.revokeObjectURL(url);
  var out = sigClean(img);
  if (!out.ok) return toast(out.msg, "err", 4500);
  var cv = $("cv"), ctx = cv.getContext("2d"), W = cv.clientWidth, H = cv.clientHeight, pad = 10;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.restore();
  var k = Math.min((W - pad * 2) / out.c.width, (H - pad * 2) / out.c.height);
  var w = out.c.width * k, h = out.c.height * k;
  ctx.drawImage(out.c, (W - w) / 2, (H - h) / 2, w, h);
  SIG.drawn = true;
  sigBtnSync();
  var vert = S.arg.step === "v";
  if (vert && out.c.width > out.c.height * 1.2) toast("這張看起來是橫的簽名；直式要由上往下簽，請確認後再儲存", "err", 5e3); else if (!vert && out.c.height > out.c.width * 1.2) toast("這張看起來是直的簽名；這一步要橫式，請確認後再按下一步", "err", 5e3); else toast("已放進簽名框，確認沒問題就按下面的按鈕", "ok", 3e3);
  coachSign();
 };
 img.src = url;
}

function sigClean(img) {
 var k = Math.min(1, 1200 / Math.max(img.naturalWidth, img.naturalHeight));
 var w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
 if (w < 60 || h < 30) return {
  ok: false,
  msg: "照片太小，請拍大一點"
 };
 var c = document.createElement("canvas");
 c.width = w;
 c.height = h;
 var x = c.getContext("2d");
 x.drawImage(img, 0, 0, w, h);
 var a0 = x.getImageData(0, 0, w, h).data, n = w * h, clear = 0;
 for (var i = 0; i < n; i++) if (a0[i * 4 + 3] < 250) clear++;
 x.globalCompositeOperation = "destination-over";
 x.fillStyle = "#fff";
 x.fillRect(0, 0, w, h);
 x.globalCompositeOperation = "source-over";
 var id = x.getImageData(0, 0, w, h), d = id.data, lum = new Uint8Array(n), hist = new Array(256).fill(0);
 for (i = 0; i < n; i++) {
  var L = (d[i * 4] * 299 + d[i * 4 + 1] * 587 + d[i * 4 + 2] * 114) / 1e3 | 0;
  lum[i] = L;
  hist[L]++;
 }
 if (clear > n * .05) {
  var inkA = 0;
  for (i = 0; i < n; i++) {
   var al = a0[i * 4 + 3];
   if (al >= 25 && lum[i] < 235) {
    d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 17;
    d[i * 4 + 3] = Math.min(255, Math.round(al * 1.3));
    inkA++;
   } else d[i * 4 + 3] = 0;
  }
  if (inkA / n < .002) return {
   ok: false,
   msg: "這張去背圖看不到簽名（可能是白色字或整張透明），請換一張"
  };
  if (inkA / n > .9) return {
   ok: false,
   msg: "這張圖幾乎整片都是顏色，看不出簽名，請確認是已去背的簽名檔"
  };
  x.putImageData(id, 0, 0);
  return {
   ok: true,
   c
  };
 }
 var sum = 0;
 for (var t = 0; t < 256; t++) sum += t * hist[t];
 var sB = 0, wB = 0, best = 0, th = 128;
 for (t = 0; t < 256; t++) {
  wB += hist[t];
  if (!wB) continue;
  var wF = n - wB;
  if (!wF) break;
  sB += t * hist[t];
  var mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF);
  if (v > best) {
   best = v;
   th = t;
  }
 }
 th = Math.min(th, 200);
 var redo = false;
 for (var tries = 0; tries < 2; tries++) {
  var cnt = 0;
  for (t = 0; t <= th; t++) cnt += hist[t];
  if (cnt / n <= .25) break;
  var s2 = 0, n2 = 0;
  for (t = 0; t <= th; t++) {
   s2 += t * hist[t];
   n2 += hist[t];
  }
  var b2 = 0, w2 = 0, sb2 = 0, th2 = -1;
  for (t = 0; t < th; t++) {
   w2 += hist[t];
   if (!w2) continue;
   var f2 = n2 - w2;
   if (!f2) break;
   sb2 += t * hist[t];
   var m1 = sb2 / w2, m2 = (s2 - sb2) / f2, v2 = w2 * f2 * (m1 - m2) * (m1 - m2);
   if (v2 > b2) {
    b2 = v2;
    th2 = t;
   }
  }
  if (th2 < 0) break;
  th = th2;
  redo = true;
 }
 if (redo) {
  var near = 0;
  for (t = Math.max(0, th - 12); t <= Math.min(255, th + 12); t++) near += hist[t];
  if (near / n > .03) return {
   ok: false,
   msg: "背景太暗或太雜，看不出哪裡是簽名。請在白紙上用黑筆簽，光線亮一點、只拍簽名那一塊"
  };
 }
 var ink = 0;
 for (i = 0; i < n; i++) {
  if (lum[i] <= th) {
   var a = Math.min(255, Math.round((th - lum[i]) / Math.max(1, th) * 255 * 1.6) + 60);
   d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 17;
   d[i * 4 + 3] = a;
   ink++;
  } else d[i * 4 + 3] = 0;
 }
 var keep = new Uint8Array(n);
 for (var yy = 1; yy < h - 1; yy++) for (var xx = 1; xx < w - 1; xx++) {
  var q = yy * w + xx;
  if (!d[q * 4 + 3]) continue;
  var nb = 0;
  for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) if ((dy || dx) && d[(q + dy * w + dx) * 4 + 3]) nb++;
  if (nb >= 2) keep[q] = 1;
 }
 ink = 0;
 for (i = 0; i < n; i++) {
  if (!keep[i]) d[i * 4 + 3] = 0; else ink++;
 }
 var r = ink / n;
 if (r < .002) return {
  ok: false,
  msg: "看不出簽名，請在白紙上用黑筆簽、拍清楚一點"
 };
 if (r > .35) return {
  ok: false,
  msg: "背景太暗或太雜，看不出哪裡是簽名。請在白紙上用黑筆簽，光線亮一點、只拍簽名那一塊"
 };
 x.putImageData(id, 0, 0);
 return {
  ok: true,
  c
 };
}

function sigToVertical(src, n, cb) {
 var img = new Image;
 img.onload = function() {
  var w = img.naturalWidth, h = img.naturalHeight, c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  var x = c.getContext("2d");
  x.drawImage(img, 0, 0);
  var d = x.getImageData(0, 0, w, h).data, col = new Array(w).fill(0);
  for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) if (d[(yy * w + xx) * 4 + 3] > 40) col[xx]++;
  var segs = [], st = -1, gap = 0, minGap = Math.max(2, Math.round(h * .04));
  for (xx = 0; xx <= w; xx++) {
   var on = xx < w && col[xx] > 0;
   if (on) {
    if (st < 0) st = xx;
    gap = 0;
   } else if (st >= 0) {
    gap++;
    if (gap >= minGap || xx === w) {
     segs.push([ st, xx - gap + 1 ]);
     st = -1;
     gap = 0;
    }
   }
  }
  if (!segs.length) return cb(null);
  var minW = w * .08;
  for (var i = 0; i < segs.length; i++) if (segs.length > 1 && segs[i][1] - segs[i][0] < minW) {
   var j = i === 0 ? 1 : i === segs.length - 1 ? i - 1 : segs[i][0] - segs[i - 1][1] < segs[i + 1][0] - segs[i][1] ? i - 1 : i + 1;
   segs[j] = [ Math.min(segs[i][0], segs[j][0]), Math.max(segs[i][1], segs[j][1]) ];
   segs.splice(i, 1);
   i = -1;
  }
  var want = n >= 2 && n <= 4 ? n : 0, exact = !want || segs.length === want;
  if (want) {
   while (segs.length > want) {
    var bi = 0, bg = Infinity;
    for (i = 0; i < segs.length - 1; i++) {
     var gg = segs[i + 1][0] - segs[i][1];
     if (gg < bg) {
      bg = gg;
      bi = i;
     }
    }
    segs.splice(bi, 2, [ segs[bi][0], segs[bi + 1][1] ]);
   }
   var guard = 0;
   while (segs.length < want && guard++ < 10) {
    var wi = 0;
    for (i = 1; i < segs.length; i++) if (segs[i][1] - segs[i][0] > segs[wi][1] - segs[wi][0]) wi = i;
    var g0 = segs[wi], need = want - segs.length + 1;
    var target = g0[0] + (g0[1] - g0[0]) / need, lo = Math.round(target - (g0[1] - g0[0]) / need * .35), hi = Math.round(target + (g0[1] - g0[0]) / need * .35);
    var cut = Math.round(target), best = Infinity;
    for (xx = Math.max(g0[0] + 1, lo); xx <= Math.min(g0[1] - 1, hi); xx++) {
     var s3 = (col[xx - 1] || 0) + col[xx] + (col[xx + 1] || 0);
     if (s3 < best) {
      best = s3;
      cut = xx;
     }
    }
    segs.splice(wi, 1, [ g0[0], cut ], [ cut, g0[1] ]);
   }
  } else if (segs.length < 2 || segs.length > 5) return cb(null);
  var parts = segs.map((function(g) {
   var y0 = h, y1 = 0;
   for (var yy2 = 0; yy2 < h; yy2++) for (var xx2 = g[0]; xx2 < g[1]; xx2++) if (d[(yy2 * w + xx2) * 4 + 3] > 40) {
    if (yy2 < y0) y0 = yy2;
    if (yy2 > y1) y1 = yy2;
   }
   return y1 >= y0 ? {
    x: g[0],
    y: y0,
    w: g[1] - g[0],
    h: y1 - y0 + 1
   } : null;
  })).filter(Boolean);
  if (parts.length < 2) return cb(null);
  var cw = Math.max.apply(null, parts.map((function(p) {
   return p.w;
  }))), pad = Math.round(cw * .12);
  var o = document.createElement("canvas");
  o.width = cw + pad * 2;
  o.height = parts.reduce((function(a, p) {
   return a + p.h;
  }), 0) + pad * (parts.length + 1);
  var ox = o.getContext("2d"), y = pad;
  parts.forEach((function(p) {
   ox.drawImage(c, p.x, p.y, p.w, p.h, pad + (cw - p.w) / 2, y, p.w, p.h);
   y += p.h + pad;
  }));
  cb(o, exact, parts.length);
 };
 img.onerror = function() {
  cb(null);
 };
 img.src = src;
}

function nameLen() {
 var nm = S.me && S.me.person ? String(S.me.person.name || "").replace(/\s/g, "") : "";
 return /^[一-鿿]{2,4}$/.test(nm) ? nm.length : 0;
}

function sigAutoV() {
 if (!SIG.h) return;
 var box = $("vprev");
 if (!box) return;
 box.innerHTML = loading("把橫式簽名轉成直式…");
 var ro = sigForeign();
 (ro ? sigRot : sigToVertical)(SIG.h, nameLen(), (function(o, exact) {
  if (!o) {
   sigVpOff();
   box.innerHTML = '<div class="muted">這個簽名沒辦法自動轉成直式，請在下面的框裡<b>由上往下</b>簽。</div>';
   return coachSign();
  }
  SIG.vprev = o;
  if ($("sigV")) $("sigV").classList.add("vpon");
  if ($("sigBtn")) $("sigBtn").hidden = true;
  box.innerHTML = '<div class="mr"><b>自動轉成的直式簽名</b></div>' + (ro ? '<div class="muted">每日檢點表用這個直式簽名。</div>' : '<div class="muted">請確認<b>每個字都完整、上下順序正確</b>' + (exact ? "" : "（字有連在一起，系統是猜著切的，特別注意）") + "。</div>") + '<div class="vpv"><img alt="自動轉成的直式簽名" src="' + o.toDataURL("image/png") + '"></div>' + '<div class="btns r12"><button class="btn ghost" onclick="vpNo()">我自己簽</button><button class="btn" onclick="vpYes()">' + ic("check", 20, 2.8) + "用這個直式</button></div>";
  coachSign();
 }));
}

function sigRot(src, n, cb) {
 var img = new Image;
 img.onerror = function() {
  cb(null);
 };
 img.onload = function() {
  var o = document.createElement("canvas");
  o.width = img.naturalHeight;
  o.height = img.naturalWidth;
  var x = o.getContext("2d");
  x.translate(o.width, 0);
  x.rotate(Math.PI / 2);
  x.drawImage(img, 0, 0);
  cb(o, true);
 };
 img.src = src;
}

function sigVpOff() {
 if ($("sigV")) $("sigV").classList.remove("vpon");
 if ($("sigBtn")) $("sigBtn").hidden = false;
}

function vpYes() {
 var o = SIG.vprev;
 if (!o) return;
 if ($("sigBtn")) $("sigBtn").hidden = false;
 var cv = $("cv"), ctx = cv.getContext("2d"), W = cv.clientWidth, H = cv.clientHeight, pad = 10;
 ctx.save();
 ctx.setTransform(1, 0, 0, 1, 0, 0);
 ctx.clearRect(0, 0, cv.width, cv.height);
 ctx.restore();
 var k = Math.min((W - pad * 2) / o.width, (H - pad * 2) / o.height), ww = o.width * k, hh = o.height * k;
 ctx.drawImage(o, (W - ww) / 2, (H - hh) / 2, ww, hh);
 SIG.drawn = true;
 sigBtnSync();
 $("vprev").innerHTML = '<div class="muted okt">' + ic("check", 18, 3) + " 已放進直式框，儲存中…</div>";
 sigNext();
}

function vpNo() {
 SIG.vprev = null;
 sigVpOff();
 $("vprev").innerHTML = '<div class="muted">好，請在下面的框裡<b>由上往下</b>簽全名；也可以上傳直式簽名照片。</div>';
 sigClear();
}

function sigClear() {
 var cv = $("cv");
 cv.getContext("2d").clearRect(0, 0, cv.width, cv.height);
 SIG.drawn = false;
 sigBtnSync();
 coachSign();
}

function sigBtnSync() {
 var b = $("sigBtn"), t = $("sgTap");
 if (b && !b.disabled) b.classList.toggle("wait", !SIG.drawn);
 if (t) t.hidden = SIG.drawn;
}

function sigNudge() {
 var w = document.querySelector(".sigwrap") || $("cv");
 if (!w) return;
 w.scrollIntoView({
  block: "center",
  behavior: "smooth"
 });
 w.classList.remove("nudge");
 void w.offsetWidth;
 w.classList.add("nudge");
 if (window.coachSign) coachSign();
}

function sigExport() {
 var cv = $("cv"), ctx = cv.getContext("2d");
 var d = ctx.getImageData(0, 0, cv.width, cv.height).data, x0 = cv.width, y0 = cv.height, x1 = 0, y1 = 0;
 for (var y = 0; y < cv.height; y += 2) for (var x = 0; x < cv.width; x += 2) {
  if (d[(y * cv.width + x) * 4 + 3] > 20) {
   if (x < x0) x0 = x;
   if (y < y0) y0 = y;
   if (x > x1) x1 = x;
   if (y > y1) y1 = y;
  }
 }
 if (Math.max(x1 - x0, y1 - y0) < 40 || Math.min(x1 - x0, y1 - y0) < 16) return null;
 x0 = Math.max(0, x0 - 8);
 y0 = Math.max(0, y0 - 8);
 x1 = Math.min(cv.width, x1 + 8);
 y1 = Math.min(cv.height, y1 + 8);
 var w = x1 - x0, h = y1 - y0, vert = h > w, lg = Math.max(w / h, h / w) > 3 ? 520 : 360, k = vert ? Math.min(1, 140 / w, lg / h) : Math.min(1, lg / w, 140 / h);
 var o = document.createElement("canvas");
 o.width = Math.round(w * k);
 o.height = Math.round(h * k);
 o.getContext("2d").drawImage(cv, x0, y0, w, h, 0, 0, o.width, o.height);
 return o.toDataURL("image/png");
}

function sigNext() {
 if (!SIG.drawn) return sigNudge();
 var img = sigExport();
 if (!img) return toast("簽名太小，請簽大一點", "err");
 if (img.length > 44e3) return toast("簽名圖雜點太多，請用白紙黑筆重拍，或直接在框裡簽", "err", 4500);
 if (S.arg.step !== "v") {
  SIG.h = img;
  S.arg = {
   step: "v"
  };
  window.scrollTo(0, 0);
  return render();
 }
 var btn = btnKeep($("sigBtn"));
 btn.disabled = true;
 btn.className = "btn busy";
 btn.innerHTML = '<span class="spin"></span>儲存中…';
 api("saveSignature", {
  image: SIG.h,
  imageV: img
 }).then((function(r) {
  S.me.signature = {
   id: r.id,
   image: SIG.h,
   imageV: img
  };
  var raw = lsGet(LS.ME, null);
  if (raw) {
   raw.signature = S.me.signature;
   lsSet(LS.ME, raw);
  }
  toast("簽名已存", "ok");
  S.stack = [];
  go(landing(), {}, true);
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
  btnBack(btn);
 }));
}

var COACH = {
 last: ""
};

function coachClear() {
 [].forEach.call(document.querySelectorAll(".coach:not(.off)"), (function(e) {
  e.remove();
 }));
 [].forEach.call(document.querySelectorAll(".coachOn"), (function(e) {
  e.classList.remove("coachOn");
 }));
}

function coachAt(el, text, dir, key) {
 if (!el) return;
 var d = document.createElement("div");
 d.className = "coach" + (dir === "up" ? " up" : "") + (dir === "right" ? " up rt" : "");
 d.setAttribute("role", "status");
 d.innerHTML = '<svg class="ca" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">' + (dir ? '<path d="M12 20V5M5 11l7-7 7 7"/>' : '<path d="M12 4v15M5 13l7 7 7-7"/>') + "</svg><span>" + text + "</span>";
 el.classList.add("coachOn");
 if (dir) el.parentNode.insertBefore(d, el.nextSibling); else el.parentNode.insertBefore(d, el);
 if (key && key !== COACH.last) {
  COACH.last = key;
  setTimeout((function() {
   try {
    (dir ? el : d).scrollIntoView({
     block: "center",
     behavior: "smooth"
    });
   } catch (e) {}
  }), 60);
 }
}

function coachBar(id, text, key) {
 var b = $(id);
 if (!b) return;
 var wrap = b.closest(".in") || b.parentNode;
 var d = document.createElement("div");
 d.className = "coach cbar";
 d.setAttribute("role", "status");
 d.innerHTML = '<svg class="ca" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M5 13l7 7 7-7"/></svg><span>' + text + "</span>";
 wrap.insertBefore(d, wrap.firstChild);
 b.classList.add("coachOn");
 COACH.last = key || id;
 padBar();
}

function coachLogin() {
 if (S.cur !== "login" || !S.boot) return;
 coachClear();
 var a = S.arg || {}, ps = S.loginPs || [];
 var sel = a.i != null ? ps[a.i] : null;
 if (!a.dept && !a.mgr) {
  var sub = document.querySelector(".dsub .depts");
  if (sub) return coachAt(sub, "再點您的課別（主管請點「單位負責人」）", "", "grp");
  return coachAt(document.querySelector(".depts"), "第一步：點您的部門", "", "dept");
 }
 if (!ps.length) return;
 if (!sel) return coachAt(document.querySelector("#app .list"), "點您的名字", "", "name");
 var pin = $("pin");
 if (pin && !/^\d{4}$/.test(pin.value.trim())) {
  if (!pin.oninput) pin.oninput = function() {
   if (/^\d{4}$/.test(pin.value.trim()) || COACH.last === "bind") coachLogin();
  };
  return coachAt(pin, "輸入環安衛中心給您的 4 位數字", "up", "pin");
 }
 coachBar("bindBtn", "確認名字沒錯，按這裡完成", "bind");
}

function coachSign() {
 if (S.cur !== "sign") return;
 var w0 = document.querySelector(".sigwrap"), c0 = w0 && w0.previousElementSibling;
 if (!(c0 && c0.classList.contains("coach"))) c0 = null;
 if (c0) {
  if (SIG.drawn) c0.classList.add("off"); else c0.classList.remove("off");
 }
 coachClear();
 var v = S.arg.step === "v", yes = document.querySelector("#vprev .btn:not(.ghost)");
 if (v && yes && !SIG.drawn) {
  coachAt(yes.parentNode, sigForeign() ? "沒問題就按「用這個直式」" : "確認每個字都完整、順序對，按「用這個直式」", "", "vyes");
  yes.parentNode.classList.remove("coachOn");
  yes.classList.add("coachOn");
  return;
 }
 if (v && document.querySelector("#vprev .spin")) return;
 if (!SIG.drawn && $("sgTap")) return coachAt(w0, "點這個框，用整個螢幕簽您的全名", "", "cvh");
 if (!SIG.drawn) return coachAt(document.querySelector(".sigwrap"), v ? "在直的框裡由上往下簽全名" : "用手指在框裡簽您的全名", "", v ? "cvv" : "cvh");
 coachBar("sigBtn", v ? "簽好了，按這裡儲存" : "簽好了，按這裡下一步", v ? "savev" : "nexth");
}

function coachTabs() {
 var t = document.querySelector(".tabs"), st = lsGet("chk.coach.tabs", "");
 if (!t || S.dev || st === "done" || S.me && S.me.loading) return;
 coachClear();
 var d = document.createElement("div");
 d.className = "coach tabco";
 d.setAttribute("role", "status");
 d.innerHTML = (st === "more" ? ic("search", 22, 3) : '<svg class="ca" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15M5 13l7 7 7-7"/></svg>') + "<span>" + (st === "more" ? "找不到時點「想做什麼？」，打「保養」「刪除」就找得到" : "功能都在下面這一排：填表按「檢點」，保養和異常按「設備」") + '</span><button class="btn sm cok" onclick="coachTabsNext()">知道了</button>';
 t.parentNode.insertBefore(d, t);
 var on = st === "more" && (document.querySelector(".fbar") || document.querySelector('#top [aria-label="找功能"]'));
 if (on) on.classList.add("coachOn");
}

function coachTabsNext() {
 lsSet("chk.coach.tabs", lsGet("chk.coach.tabs", "") === "more" ? "done" : "more");
 coachClear();
 coachTabs();
 if (lsGet("chk.coach.tabs", "") === "done" && (S.page === "home" || S.page === "menu") && window.lobbyMaybe) lobbyMaybe();
}

function coachAfter() {
 if (S.cur === "login") return coachLogin();
 if (S.cur === "sign") return coachSign();
 if (S.cur === "home" || S.cur === "menu") return coachTabs();
}

function duePill(a) {
 var d = a.due || {};
 if (a.daily) {
  if (pendingFor(a, today())) return pill("info", "up", "待上傳");
  if (d.todayNoWork) return pill("na", "minus", "今日無作業");
  if (d.todayDone && d.signer && S.me && d.signer !== S.me.person.name) return pill("ok", "check", d.signer + " 已檢點");
  if (!d.todayDone && sentHit(a, (function(x) {
   return x === today();
  }))) return pill("ok", "check", "已檢點");
  return d.todayDone ? pill("ok", "check", "已檢點") : pill("warn", "clock", "今天未檢點");
 }
 var sp = sentPer(a);
 if (sp) return pill("info", sp === "up" ? "up" : "check", sp === "up" ? "待上傳" : "已送出");
 return dueChip(d.state, d.due);
}

function dDays(due) {
 if (!due) return null;
 var a = new Date(today() + "T00:00:00"), b = new Date(String(due).slice(0, 10) + "T00:00:00");
 return Math.round((b - a) / 864e5);
}

function mdTxt(due) {
 return due ? Number(String(due).slice(5, 7)) + "/" + Number(String(due).slice(8, 10)) : "";
}

function dueChip(state, due) {
 var n = dDays(due);
 if (state === "overdue") return pill("ng", "warn", n != null ? "逾時 " + Math.max(1, -n) + " 天" : "已到期");
 if (state === "soon") return pill("warn", "clock", n == null ? "快到期" : n <= 0 ? "今天到期" : "剩 " + n + " 天");
 if (state === "never") return pill("na", "", "尚無紀錄");
 if (state === "free") return pill("na", "", "有保養或異常再填");
 return state === "ok" ? pill("ok", "check", "期限內") : "";
}

function monthDue(period, day) {
 var y = Number(period.slice(0, 4)), mo = Number(period.slice(5)) + 1;
 if (mo > 12) {
  mo = 1;
  y++;
 }
 return y + "-" + ("0" + mo).slice(-2) + "-" + ("0" + day).slice(-2);
}

function leftTxt(due) {
 var n = dDays(due);
 return n == null ? "" : n < 0 ? "逾時 " + -n + " 天" : n === 0 ? "今天到期" : "剩 " + n + " 天";
}

function dueMeta(a) {
 var d = a.due || {};
 return (a.freq || "") + (d.due && d.state !== "ok" ? "｜" + (d.due.slice(0, 4) !== today().slice(0, 4) ? d.due : mdTxt(d.due)) + " 前要完成" : "") + (d.last ? "｜上次 " + d.last + (d.due && d.state === "ok" ? "｜下次 " + d.due : "") : "");
}

function goMonth(dept, period, who) {
 return "go('month',{dept:" + jsq(dept) + ",period:" + jsq(period) + (who ? ",who:" + jsq(who) : "") + "})";
}

function pickName(a) {
 var f = F(a.form);
 return (f ? f.name : "") + (a.object ? " " + a.object : "");
}

function sendState() {
 var m = S.me, out = [];
 if (!m || isEhs()) return out;
 var t = today(), sDay = m.submitDay || 5;
 (m.months || []).forEach((function(x) {
  if (x.period >= t.slice(0, 7) || demoDept(x.dept) || m.startPeriod && x.period < m.startPeriod) return;
  var due = monthDue(x.period, sDay), o = {
   dept: x.dept,
   period: x.period,
   due,
   late: dDays(due) < 0
  };
  if (!mgrOf(x.dept)) {
   if (sentMonth(x.dept, x.period, x.status)) return;
   if (x.status === "退回") {
    o.me = true;
    o.ret = true;
    o.reason = x.reason || "";
    out.push(o);
    return;
   }
   if (x.status !== "填寫中" || x.send === "none" || !x.send && !(x.mine && (x.mine.daily || x.mine.periodic))) return;
   o.me = true;
   o.days = x.days || x.mine && x.mine.daily || 0;
   o.per = x.mine && x.mine.periodic || 0;
   out.push(o);
  } else {
   var w = [], r = [];
   (x.crew || []).forEach((function(c) {
    if (c.status === "尚未送審") w.push(c.name); else if (c.status === "退回") r.push(c.name);
   }));
   if (w.length || r.length) {
    o.wait = w;
    o.ret = r;
    out.push(o);
   }
  }
 }));
 return out;
}

function sendCount() {
 return sendState().reduce((function(n, x) {
  return n + (x.me ? 1 : x.late ? x.wait.length + x.ret.length : 0);
 }), 0);
}

function sendSteps(ret) {
 var L = [ "送審", "單位負責人審核", "環安衛核准", "歸檔" ], h = '<div class="sdsteps">';
 L.forEach((function(l, i) {
  h += (i ? '<s aria-hidden="true"></s>' : "") + "<span" + (i ? "" : ' class="ng"') + "><i>" + (i + 1) + "</i><em>" + esc(l) + "</em>" + (i ? "" : "<b>" + esc(ret ? "要重送" : "卡在這") + "</b>") + "</span>";
 }));
 return h + "</div>";
}

function sendDueTxt(x) {
 return x.late ? "送審逾時 " + -dDays(x.due) + " 天" : mdTxt(x.due) + " 前送審・" + leftTxt(x.due);
}

function sendBar(compact) {
 return sendState().filter((function(x) {
  return x.me;
 })).map((function(x) {
  var mo = Number(x.period.slice(5)), go_ = goMonth(x.dept, x.period).replace(/"/g, "&quot;"), btn = x.ret ? "改好重送 " + mo + " 月" : "檢查並送出 " + mo + " 月";
  var ttl = x.ret ? mo + " 月的檢點紀錄被退回，要改好重送" : mo + " 月的檢點紀錄還沒送審", cls = "sdbar" + (x.ret || x.late ? " ng" : "") + (compact ? " sm" : "");
  if (compact) return '<div class="' + cls + '"><span>' + ic("warn", 18, 2.4) + "<b>" + esc(ttl) + "</b>" + (x.ret ? "" : "<small>" + esc(sendDueTxt(x)) + "</small>") + '</span><button class="btn sm line" onclick="' + go_ + '">' + esc(btn) + "</button></div>";
  var what = x.ret ? "退回原因：" + (x.reason || "（未填寫）") : (x.days ? "您 " + mo + " 月填了 " + x.days + " 天" : "") + (x.per ? (x.days ? "、" : "您 " + mo + " 月") + "定期檢查 " + x.per + " 張" : "");
  return '<div class="' + cls + '"><div class="sdh">' + ic("warn", 20, 2.4) + "<b>" + esc(ttl) + "</b>" + (x.ret ? "" : '<span class="pill p-' + (x.late ? "ng" : "warn") + '">' + esc(sendDueTxt(x)) + "</span>") + "</div>" + (what ? '<div class="sdm">' + esc(what) + "</div>" : "") + '<div class="sdm">' + esc(x.ret ? "改好後再送一次，單位負責人才能重新審核" : "每天填好不等於送審：要按「" + btn + "」，單位負責人才收得到") + "</div>" + sendSteps(x.ret) + '<div class="sda"><button class="btn sm" onclick="' + go_ + '">' + ic("up", 18, 2.4) + esc(btn) + '</button><span class="muted">' + esc(Number(today().slice(5, 7)) + " 月的表照常填，不受影響") + "</span></div></div>";
 })).join("");
}

function taskHtml(x, i) {
 var kd = taskKind(x), b1 = '<button class="btn ' + (i === 0 ? "big" : "line") + '" onclick="' + x.on + '">' + esc(x.btn) + (i === 0 && !x.x2 ? ic("arrow", 22, 2.6) : "") + "</button>";
 return '<div class="task' + (i === 0 ? " first" : "") + (x.red ? " red" : "") + '"><div class="tkrow"><span class="tkic k-' + kd[1] + '">' + ic(kd[0], 24, 2.2) + '</span><div class="tx"><span class="tg">' + esc(x.tag) + '</span><span class="tt">' + esc(x.title) + "</span>" + (x.loc ? '<span class="tloc">' + esc(x.loc) + "</span>" : "") + (x.meta ? '<span class="tm">' + esc(x.meta) + "</span>" : "") + taskProg(x) + (x.steps ? sendSteps(x.steps === "ret") : "") + "</div>" + "</div>" + (x.x2 ? '<div class="btns r21">' + b1 + '<button class="btn redline" onclick="' + x.x2[1] + '">' + esc(x.x2[0]) + "</button></div>" : b1) + "</div>";
}

function taskKind(x) {
 var s = String(x.tag || "") + " " + String(x.title || "");
 return /異常|缺失/.test(s) ? [ "warn", "ng" ] : /教育訓練|衛教|實體課/.test(s) ? [ "book", "ref" ] : /抄表|環保數據/.test(s) ? [ "wind", "chk" ] : /廣播|通知/.test(s) ? [ "bell", "na" ] : /表單申請|負責人|沒人負責/.test(s) ? [ "swap", "eq" ] : /審核|核准|歸檔|確認/.test(s) ? [ "review", "chk" ] : /送審|送出|退回/.test(s) && !/填到一半/.test(s) ? [ "up", "chk" ] : /定期/.test(s) ? [ "clip", "eq" ] : [ "pen", "chk" ];
}

function taskProg(x) {
 if (!x.prog) return "";
 var st = typeof ARCH_RUN !== "undefined" && ARCH_RUN[x.prog.slice(4)];
 return '<span class="tm" id="' + esc(x.prog) + '">' + (st && st.total ? esc("每張表的 PDF：" + st.made + " / " + st.total) : "") + "</span>";
}

function deskTask(x, i) {
 return '<div class="dtask' + (x.red ? " red" : "") + '"><span class="dtg">' + esc(x.tag) + '</span><div class="dtm"><b>' + esc(x.title) + "</b>" + (x.loc ? '<span class="tloc">' + esc(x.loc) + "</span>" : "") + (x.meta ? "<small>" + esc(x.meta) + "</small>" : "") + taskProg(x) + (x.steps ? sendSteps(x.steps === "ret") : "") + "</div>" + '<button class="btn sm' + (i === 0 ? "" : " ghost") + '" onclick="' + x.on + '">' + esc(x.btn) + "</button>" + (x.x2 ? '<button class="btn sm ghost" onclick="' + x.x2[1] + '">' + esc(x.x2[0]) + "</button>" : "") + "</div>";
}

function deskKpis(m, o) {
 var ehs = isEhs(), mgr = isMgr(), k = [];
 var od = (m.assigns || []).filter((function(a) {
  return a.pick && dueNow(a, "overdue");
 })).length;
 var soon = (m.assigns || []).filter((function(a) {
  return a.pick && dueNow(a, "soon");
 })).length;
 if (!ehs && !mgr) {
  k.push({
   n: o.done.length + "／" + o.daily.length,
   l: "今天每日檢點",
   s: o.todo.length ? "還有 " + o.todo.length + " 張沒做" : o.daily.length ? "今天都做完了" : "沒有每日檢點",
   tone: o.todo.length ? "warn" : "ok",
   on: o.todo.length ? "openFill(" + jsq(o.todo[0].key) + ")" : "go('mine')"
  });
  k.push({
   n: od,
   l: "定期檢查已到期",
   s: soon ? soon + " 張快到期" : "期限內",
   tone: od ? "ng" : soon ? "warn" : "ok",
   on: "go('mine')"
  });
 } else {
  k.push({
   n: o.nRev,
   l: ehs ? "等您歸檔" : "等您審核",
   s: ehs ? "單位負責人已核准" : "檢點人員已送審",
   tone: m.pendingReview ? "warn" : "ok",
   on: "go('packages')"
  });
  var un = 0;
  (m.depts || []).forEach((function(d) {
   un += (d.unowned || []).length;
  }));
  if (mgr && !ehs) k.push({
   n: un,
   l: "還沒指派負責人",
   s: un ? "指派後直接出現在同仁手機" : "本課都有人負責",
   tone: un ? "warn" : "ok",
   on: "S.team=null;go('team')"
  });
  if (ehs) k.push({
   n: (m.archPending || []).length,
   l: "歸檔收尾未完成",
   s: "每天 12:15 自動補做",
   tone: (m.archPending || []).length ? "warn" : "ok",
   on: "go('packages')"
  });
 }
 k.push({
  n: m.tracksOpen || 0,
  l: "異常待改善",
  s: m.tracksConfirm ? m.tracksConfirm + " 件等您確認" : "異常追蹤",
  tone: m.tracksOpen ? "ng" : m.tracksConfirm ? "warn" : "ok",
  on: "S.tk=null;go('track')"
 });
 k.push({
  n: m.unread || 0,
  l: "未讀通知",
  s: "通知",
  tone: m.unread ? "info" : "ok",
  on: "go('notice')"
 });
 return '<div class="kpis">' + k.map((function(x) {
  return '<button class="kpi ' + x.tone + '" onclick="' + x.on + '"><span class="kl">' + esc(x.l) + '</span><span class="kn" data-raw>' + esc(String(x.n)) + '</span><span class="ks">' + esc(x.s) + "</span></button>";
 })).join("") + "</div>";
}

function tile(icon, label, on, extra, sub) {
 return '<button class="tile" onclick="' + on + '"><span class="tr">' + ic(icon, 24, 2.2) + (extra || "") + "</span><b>" + esc(label) + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</b></button>";
}

function homeTasks(quiet) {
 var m = S.me, t = today(), ehs = isEhs(), mgr = isMgr(), multi = m.depts.length > 1;
 var dn = function(d) {
  return multi ? d + "・" : "";
 };
 var tasks = [], sent = [], gone = function(st, title) {
  if (st) sent.push({
   up: st === "up",
   title
  });
  return !!st;
 };
 (m.notices || []).filter((function(x) {
  return !x.read && x.type === "廣播";
 })).slice(0, 3).forEach((function(x) {
  tasks.push({
   red: true,
   tag: "環安衛中心廣播・" + x.time.slice(5).replace("-", "/"),
   title: x.title,
   meta: bcBody(x.body).slice(0, 60),
   btn: "查看全文",
   on: "go('notice')"
  });
 }));
 var unreadOther = (m.notices || []).filter((function(x) {
  return !x.read && x.type !== "廣播";
 }));
 if (unreadOther.length) tasks.push({
  tag: "新通知",
  title: "有 " + unreadOther.length + " 則新通知",
  meta: unreadOther.slice(0, 2).map((function(x) {
   return window.I18N ? I18N.tr(x.title) : x.title;
  })).join(window.I18N && I18N.lang() !== "zh" ? " · " : "、"),
  btn: "查看通知",
  on: "go('notice')",
  low: true
 });
 var bfq = bfGet();
 if (bfq && !ehs) tasks.push({
  red: true,
  tag: "補填中",
  title: "還有 " + (bfq.list.length - bfq.i) + " 張要補填",
  meta: "下一張：" + md(bfq.list[bfq.i].date) + " " + bfq.list[bfq.i].name,
  btn: "繼續補填",
  on: "bfOpen()"
 });
 if (window.localItems) localItems().filter((function(x) {
  return x.kind === "draft" || x.kind === "envd";
 })).forEach((function(x) {
  tasks.push({
   red: !x.per,
   low: x.per,
   lb: !x.per,
   tag: x.kind === "envd" ? "環保數據・抄了還沒送出" : "填到一半・還沒送出",
   title: x.title,
   meta: x.sub,
   btn: x.btn,
   on: x.on,
   x2: x.kind === "draft" ? [ "刪除", "draftAsk(" + jsq(x.dk) + ")" ] : null
  });
 }));
 var eu = (plat() || {}).eduUnread || 0, et = ((plat() || {}).eduTodo || [])[0], eduTask = null;
 if (!ehs && eu) {
  var eNear = et && et.due && dDays(et.due) <= 3;
  eduTask = et ? {
   red: eNear,
   urgent: eNear,
   lb: eNear,
   tag: "環安衛" + et.cat + (et.due ? "・期限 " + mdTxt(et.due) + "・" + leftTxt(et.due) : ""),
   title: et.title,
   meta: "約 " + et.mins + " 分鐘" + (eu > 1 ? "・另外還有 " + (eu - 1) + " 則" : ""),
   btn: et.opened ? "接著看" : "現在看",
   on: "go('eduItem',{id:" + jsq(et.id) + "})"
  } : {
   tag: "環安衛教育訓練",
   title: "有 " + eu + " 則教育訓練、衛教文宣待完成",
   meta: "課程看完要按「我已完成」，要確認的按「我已閱讀」",
   btn: "去看看",
   on: "go('edu')"
  };
  if (eNear) {
   tasks.push(eduTask);
   eduTask = null;
  }
 }
 if (m.tracksConfirm) tasks.unshift({
  lb: true,
  tag: "異常追蹤",
  title: "有 " + m.tracksConfirm + " 件異常改善等您確認",
  meta: "看改善措施和照片，確認結案或退回重改",
  btn: "去確認",
  on: "S.tk=null;go('track')"
 });
 if (!ehs && m.tracksOpen) tasks.push({
  red: true,
  tag: "異常追蹤",
  title: "有 " + m.tracksOpen + " 件異常待改善",
  meta: "改善好了寫處理方式、附照片，送單位負責人確認",
  btn: "去處理",
  on: "S.tk=null;go('track')"
 });
 if (!ehs) m.months.forEach((function(x) {
  if (x.status === "退回" && !mgrOf(x.dept) && !gone(sentMonth(x.dept, x.period, x.status), dn(x.dept) + ymLabel(x.period) + "送審")) tasks.push({
   red: true,
   lb: !demoDept(x.dept),
   tag: dn(x.dept) + "被退回，要修正",
   title: ymLabel(x.period) + "的檢點紀錄",
   meta: "退回原因：" + (x.reason || "（未填寫）"),
   btn: "去修正並重新送出",
   on: goMonth(x.dept, x.period),
   steps: "ret"
  });
 }));
 if (!ehs) (m.confirms || []).forEach((function(c) {
  tasks.push({
   tag: dn(c.dept) + ymLabel(c.period) + "・試算表填的紀錄",
   title: c.n + " 筆還沒在手機確認",
   meta: "確認後才會帶入您的電子簽名，才能送審",
   btn: "查看並確認",
   on: goMonth(c.dept, c.period)
  });
 }));
 if (ehs && typeof archBg === "function") (m.archPending || []).forEach((function(x) {
  var st = ARCH_RUN[x.monthId];
  if (!st) {
   if (quiet) return;
   archBg(x.monthId);
   st = ARCH_RUN[x.monthId];
  }
  if (st.done) return;
  if (st.err) tasks.push({
   red: true,
   tag: "整課歸檔收尾沒做完",
   title: x.dept + " " + ymLabel(x.period),
   meta: "原因：" + st.err + "（公司電腦每 2 分鐘也會自動接著做）",
   btn: "再試一次",
   on: "archBg(" + jsq(x.monthId) + ");render()"
  }); else tasks.push({
   low: true,
   tag: "整課歸檔・背景產生 PDF 中",
   title: x.dept + " " + ymLabel(x.period),
   meta: "不用等，可以先做別的事；好了會通知",
   prog: "arP_" + x.monthId,
   btn: "看待審核清單",
   on: "go('packages')"
  });
 }));
 var nReq = 0;
 (m.depts || []).forEach((function(d) {
  nReq += d.claimReq || 0;
 }));
 if (nReq) tasks.push({
  red: true,
  lb: true,
  tag: "表單申請",
  title: "有 " + nReq + " 件表單申請待您核准",
  meta: "同仁要負責的表或設備，核准後才會出現在他的手機上",
  btn: "去核准",
  on: "go('claimReview')"
 });
 if (m.pendingReview) {
  var s0 = sent.length, want = ehs ? "待環安衛審核" : "待主管審核";
  var mine = (S.pkgs || []).filter((function(x) {
   return x.status === want && !gone(sentReview(x), (x.who ? x.who + "・" : "") + x.dept + " " + ymLabel(x.period));
  }));
  var nSent = sent.length - s0;
  var bat = ehs ? mine.filter((function(x) {
   return x.who;
  })) : [];
  if (bat.length >= 2) {
   tasks.push({
    lb: true,
    tag: "單位負責人已核准，待您核准",
    title: bat.length + " 份檢點紀錄",
    meta: bat.map((function(x) {
     return x.who;
    })).join("、") + "；一次看完有問題的地方，勾選後一次核准",
    btn: "一次審核",
    on: "S.rvb=null;go('rvBatch')"
   });
   mine = mine.filter((function(x) {
    return !x.who;
   }));
  }
  if (bat.length >= 2 && !mine.length) {} else if (mine.length) mine.forEach((function(x) {
   var rd = monthDue(x.period, m.reviewDay || 15), late = !ehs && dDays(rd) < 0, near = !ehs && dDays(rd) != null && dDays(rd) <= 3;
   tasks.push({
    red: near,
    urgent: near,
    lb: true,
    tag: ehs ? "單位負責人已核准，待您核准" : late ? "審核逾時 " + -dDays(rd) + " 天" : near ? "核准期限快到了・" + mdTxt(rd) + " 前・" + leftTxt(rd) : "待您審核・" + mdTxt(rd) + " 前・" + leftTxt(rd),
    title: (x.who ? x.who + "・" : "") + x.dept + " " + ymLabel(x.period) + (x.who ? "（" + x.n + " 份）" : ""),
    meta: (x.submitter || "") + " " + (x.submittedAt || "").slice(5, 16) + " 送出" + (ehs ? "" : "；請在 " + mdTxt(rd) + " 前核准送環安衛"),
    btn: ehs ? x.who ? "開始審核" : "看 PDF 並歸檔" : "開始審核",
    on: goMonth(x.dept, x.period, x.who)
   });
  })); else if (!nSent || m.pendingReview > nSent) {
   var rd0 = monthDue(ymAdd(t.slice(0, 7), -1), m.reviewDay || 15), near0 = !ehs && dDays(rd0) <= 3;
   tasks.push({
    red: near0,
    urgent: near0,
    lb: true,
    tag: ehs ? "待您歸檔" : "待您審核",
    title: "有 " + (m.pendingReview - nSent) + " 份" + (ehs ? "等您歸檔" : "檢點紀錄等您審核"),
    meta: ehs ? "單位負責人已簽，請看 PDF 後歸檔" : "請在 " + mdTxt(rd0) + " 前核准・" + leftTxt(rd0),
    btn: ehs ? "查看待審核清單" : "去審核",
    on: "go('packages')"
   });
  }
  if (S.pkgs == null && !quiet) loadPkgs();
 }
 var daily = m.assigns.filter((function(a) {
  return a.daily && F(a.form);
 }));
 var done = [], todo = [];
 daily.forEach((function(a) {
  if (pendingFor(a, t) || a.due.todayDone || sentHit(a, (function(x) {
   return x === t;
  }))) done.push(a); else todo.push(a);
 }));
 if (!ehs && !mgr) todo.forEach((function(a) {
  var f = F(a.form);
  tasks.push({
   tag: dn(a.dept) + "今天的每日檢點",
   title: f.name,
   loc: f.loc,
   meta: "共 " + f.items.length + " 項・沒問題按「全部正常」就好",
   btn: "開始檢點",
   on: "openFill(" + jsq(a.key) + ")"
  });
 }));
 if (eduTask) {
  if (daily.length && !todo.length) eduTask.meta = et ? "今天的檢點都送出了，花 " + et.mins + " 分鐘看一下" + (eu > 1 ? "・另外還有 " + (eu - 1) + " 則" : "") : "今天的檢點都送出了，有空去看一下";
  tasks.push(eduTask);
 }
 if (!ehs && !mgr) m.depts.forEach((function(d) {
  var byDue = function(a, b) {
   return String(a.due.due || "") < String(b.due.due || "") ? -1 : 1;
  };
  m.assigns.forEach((function(a) {
   if (a.dept === d.id && a.pick && a.due && (a.due.state === "overdue" || a.due.state === "soon")) gone(sentPer(a), dn(d.id) + pickName(a) + (a.kind ? "（" + a.kind + "）" : ""));
  }));
  var od = m.assigns.filter((function(a) {
   return a.dept === d.id && a.pick && dueNow(a, "overdue");
  })).sort(byDue);
  var sn = m.assigns.filter((function(a) {
   return a.dept === d.id && a.pick && dueNow(a, "soon");
  })).sort(byDue);
  var one = function(l) {
   return l.length === 1 ? "openFill(" + jsq(l[0].key) + ")" : "go('mine')";
  };
  if (od.length) tasks.unshift({
   red: true,
   lb: true,
   tag: dn(d.id) + "定期檢查逾時 " + Math.max(1, -dDays(od[0].due.due)) + " 天",
   title: od.length + " 張定期檢查已過期限",
   meta: od.slice(0, 3).map((function(a) {
    return pickName(a) + "（" + mdTxt(a.due.due) + " 到期）";
   })).join("、") + (od.length > 3 ? "…" : ""),
   btn: od.length === 1 ? "馬上填寫" : "去填寫",
   on: one(od)
  });
  if (sn.length) tasks.push({
   tag: dn(d.id) + "定期檢查・" + mdTxt(sn[0].due.due) + " 前・" + leftTxt(sn[0].due.due),
   title: sn.length + " 張定期檢查快到期",
   meta: sn.slice(0, 3).map((function(a) {
    return pickName(a) + "（" + mdTxt(a.due.due) + " 前）";
   })).join("、") + (sn.length > 3 ? "…" : ""),
   btn: sn.length === 1 ? "開始填寫" : "去填寫",
   on: one(sn)
  });
 }));
 if (!ehs && !mgr && !m.assigns.some((function(a) {
  return a.daily || a.pick;
 }))) tasks.push({
  tag: "還沒有指派給您的檢查表",
  title: "單位負責人指派後，會自動出現在這裡",
  meta: "不用自己領取；要負責某張表或某台設備，請直接找單位負責人在「設備與分工」指派",
  btn: "重新整理",
  on: "refreshMe()"
 });
 if (mgr && !ehs) {
  var un = [];
  (m.depts || []).forEach((function(d) {
   (d.unowned || []).forEach((function(n) {
    un.push(dn(d.id) + n);
   }));
  }));
  if (un.length) tasks.push({
   tag: "本課還有沒人負責的檢查",
   title: un.length + " 項還沒指派負責人",
   meta: un.slice(0, 2).join("、") + (un.length > 2 ? "…" : "") + "；指派後會直接出現在同仁手機",
   btn: "去指派",
   on: "S.team=null;go('team')"
  });
 }
 var sDay = m.submitDay || 5, dueTxt = function(p) {
  var d = new Date(Number(p.slice(0, 4)), Number(p.slice(5)), sDay);
  return d.getMonth() + 1 + "/" + d.getDate();
 };
 var subs = [], lbSubs = [];
 if (!ehs) m.months.forEach((function(x) {
  if (x.period < t.slice(0, 7) && x.status === "填寫中" && !mgrOf(x.dept)) {
   if (x.send === "none" || !x.send && !(x.mine && (x.mine.daily || x.mine.periodic))) return;
   if (gone(sentMonth(x.dept, x.period, x.status), dn(x.dept) + ymLabel(x.period) + "送審")) return;
   var mo = Number(x.period.slice(5)), sd = monthDue(x.period, sDay), late = dDays(sd) < 0;
   var mi = x.mine || {}, ttl = mi.daily && mi.periodic ? mo + " 月日檢點（" + mi.daily + " 天）、定期檢查（" + mi.periodic + " 張）還沒送審" : mi.daily ? mo + " 月日檢點（" + mi.daily + " 天）還沒送審" : mi.periodic ? mo + " 月定期檢查（" + mi.periodic + " 張）還沒送審" : "送出 " + mo + " 月的檢點紀錄";
   var pe = new Date(Number(x.period.slice(0, 4)), Number(x.period.slice(5)) + (m.fillMonths || 3), 0), endTxt = pe.getMonth() + 1 + "/" + pe.getDate();
   var lbm = !demoDept(x.dept) && !(m.startPeriod && x.period < m.startPeriod);
   if (late) tasks.unshift({
    red: true,
    lb: lbm,
    tag: dn(x.dept) + "送審逾時 " + -dDays(sd) + " 天（期限 " + dueTxt(x.period) + "）",
    title: ttl,
    meta: x.old ? "最晚 " + endTxt + " 前補完送出，過了就不能再補" : "每天填好不等於送審：按「檢查並送出」，單位負責人才收得到",
    btn: "檢查並送出 " + mo + " 月",
    on: goMonth(x.dept, x.period),
    steps: 1
   }); else if (dDays(sd) <= 2) tasks.push({
    lb: lbm,
    tag: dn(x.dept) + "送審・" + dueTxt(x.period) + " 前・" + leftTxt(sd),
    title: ttl,
    meta: "月曆看過沒問題，就送出您負責的表",
    btn: "檢查並送出 " + mo + " 月",
    on: goMonth(x.dept, x.period),
    steps: 1
   }); else {
    subs.push(x);
    if (lbm) lbSubs.push({
     lb: true,
     tag: dn(x.dept) + "送審・" + dueTxt(x.period) + " 前・" + leftTxt(sd),
     title: ttl,
     btn: "檢查並送出 " + mo + " 月",
     on: goMonth(x.dept, x.period)
    });
   }
  }
 }));
 if (!ehs && !mgr) (m.miss || []).slice(0, 4).forEach((function(x) {
  var a = (m.assigns || []).filter((function(y) {
   return y.key === x.key;
  }))[0];
  if (!a || !F(a.form)) return;
  if (gone(sentPer(a, x.period), dn(x.dept) + pickName(a) + "・補登 " + Number(x.period.slice(5)) + " 月")) return;
  tasks.push({
   red: true,
   lb: true,
   tag: dn(x.dept) + Number(x.period.slice(5)) + " 月定期檢查沒有紀錄",
   title: pickName(a) + (a.kind ? "（" + a.kind + "）" : ""),
   meta: Number(x.period.slice(5)) + " 月這張沒有紀錄。按「補登 " + Number(x.period.slice(5)) + " 月」，選 " + Number(x.period.slice(5)) + " 月您有上班的一天來填",
   btn: "補登 " + Number(x.period.slice(5)) + " 月",
   on: "perBackfill(" + jsq(a.key) + "," + jsq(x.period) + ")"
  });
 }));
 if (mgr || ehs) {
  var lateS = [], lateR = [], rDay = m.reviewDay || 15;
  m.depts.forEach((function(d) {
   (d.months || []).forEach((function(x) {
    if (x.period >= t.slice(0, 7) || demoDept(d.id) || x.period < (m.startPeriod || "")) return;
    if (ehs && x.status === "填寫中" && dDays(monthDue(x.period, sDay)) < 0) lateS.push({
     d: d.id,
     p: x.period,
     n: -dDays(monthDue(x.period, sDay))
    });
    if (x.status === "待主管審核" && dDays(monthDue(x.period, rDay)) < 0 && (ehs || !mgrOf(d.id))) lateR.push({
     d: d.id,
     p: x.period,
     n: -dDays(monthDue(x.period, rDay))
    });
   }));
  }));
  if (lateS.length) tasks.unshift({
   red: true,
   tag: "送審逾時（每月 " + sDay + " 號前）",
   title: lateS.length + " 課還沒送出上個月的檢點紀錄",
   meta: lateS.slice(0, 3).map((function(x) {
    return x.d + " " + ymLabel(x.p) + "・逾時 " + x.n + " 天";
   })).join("、") + (lateS.length > 3 ? "…" : ""),
   btn: lateS.length === 1 ? "去看那一課" : "看各課狀況",
   on: lateS.length === 1 ? goMonth(lateS[0].d, lateS[0].p) : "go('months')"
  });
  if (lateR.length) tasks.unshift({
   red: true,
   tag: "主管審核逾時（每月 " + rDay + " 號前）",
   title: lateR.length + " 課的單位負責人還沒核准",
   meta: lateR.slice(0, 3).map((function(x) {
    return x.d + " " + ymLabel(x.p) + "・逾時 " + x.n + " 天";
   })).join("、") + (lateR.length > 3 ? "…" : ""),
   btn: "看各課狀況",
   on: "go('months')"
  });
 }
 if (mgr && !ehs) sendState().filter((function(x) {
  return !x.me;
 })).forEach((function(x) {
  var mo = Number(x.period.slice(5)), n = x.wait.length + x.ret.length;
  var t_ = {
   red: x.late,
   lb: x.late,
   tag: dn(x.dept) + mo + " 月・" + sendDueTxt(x),
   title: (x.wait.length ? "還有 " + x.wait.length + " 人沒送審" : "") + (x.wait.length && x.ret.length ? "、" : "") + (x.ret.length ? "被退回 " + x.ret.length + " 人還沒重送" : ""),
   meta: (x.wait.length ? "沒送：" + x.wait.join("、") : "") + (x.wait.length && x.ret.length ? "；" : "") + (x.ret.length ? "退回待重送：" + x.ret.join("、") : "") + (x.late ? "。請提醒他們打開 App 按「檢查並送出」" : ""),
   btn: "看每個人送審進度",
   on: "go('unit',{people:1})"
  };
  if (n && x.late) tasks.unshift(t_); else if (n) tasks.push(t_);
 }));
 (m.classDue || []).forEach((function(x) {
  tasks.unshift({
   red: true,
   lb: true,
   tag: "實體課・現在上課・" + x.start + "～" + x.end,
   title: x.topic,
   meta: (x.place || "") + "・" + x.hours + " 小時・講師 " + x.host + "；到現場再按",
   btn: "我在現場，簽到",
   on: "classSignAsk(" + jsq(x.id) + "," + jsq(x.topic) + ")"
  });
 }));
 (m.envDue || []).forEach((function(x) {
  var mo = Number(x.period.slice(5)), go_ = "S.envM=null;go('envMonth',{sys:" + jsq(x.sys) + ",period:" + jsq(x.period) + "})";
  if (x.need === "confirm") {
   tasks.push({
    tag: "環保數據・等您確認",
    title: x.name + " " + mo + " 月抄表紀錄",
    meta: "確認後歸檔，操作紀錄 PDF 隔天存到 NAS",
    btn: "去確認 " + mo + " 月",
    on: go_
   });
   return;
  }
  var sd = monthDue(x.period, sDay), late = dDays(sd) < 0, miss = (x.missing || []).length;
  var meta = (x.status === "退回" && x.reason ? "被退回：" + x.reason + "。" : "") + (miss ? "有 " + miss + " 個平日沒抄（" + x.missing.slice(0, 3).map(md).join("、") + (miss > 3 ? "…" : "") + "），可以先補填再送出" : "每天都有抄，檢查一下就可以送出");
  var task = {
   red: late,
   lb: true,
   tag: "環保數據・" + (late ? "送出逾時 " + -dDays(sd) + " 天" : dueTxt(x.period) + " 前・" + leftTxt(sd)),
   title: "送出 " + x.name + " " + mo + " 月抄表紀錄",
   meta,
   btn: "檢查並送出 " + mo + " 月",
   on: go_
  };
  if (late) tasks.unshift(task); else tasks.push(task);
 }));
 if (tasks.some((function(x) {
  return !x.low;
 }))) tasks = tasks.filter((function(x) {
  return !x.low;
 })).concat(tasks.filter((function(x) {
  return x.low;
 })));
 tasks = tasks.filter((function(x) {
  return x.urgent;
 })).concat(tasks.filter((function(x) {
  return !x.urgent;
 })));
 return {
  tasks,
  sent,
  nRev: Math.max(0, (m.pendingReview || 0) - (nSent || 0)),
  subs,
  lbSubs,
  daily,
  done,
  todo,
  sDay,
  dueTxt
 };
}

function todoCount() {
 try {
  return S.me && S.me.depts && S.me.assigns && S.me.months ? homeTasks(true).tasks.length : 0;
 } catch (e) {
  return 0;
 }
}

PAGES.home = function() {
 setTitle("員和環安衛系統");
 var m = S.me;
 if (!m) {
  $("app").innerHTML = loading("載入中…");
  return;
 }
 if (!S.pf) setTimeout(prefetch, pfWait());
 var t = today(), ehs = isEhs(), mgr = isMgr(), multi = m.depts.length > 1;
 var dn = function(d) {
  return multi ? d + "・" : "";
 };
 var H = homeTasks(false), sent = H.sent, nRev = H.nRev, tasks = H.tasks, subs = H.subs, daily = H.daily, done = H.done, todo = H.todo, sDay = H.sDay, dueTxt = H.dueTxt;
 var say, sub;
 if (ehs) {
  say = nRev ? "有 <b>" + nRev + "</b> 份等您歸檔" : "目前沒有要歸檔的";
  sub = m.person.role;
 } else if (mgr) {
  say = nRev ? "有 <b>" + nRev + "</b> 份檢點紀錄等您審核" : tasks.length ? "還有 <b>" + tasks.length + "</b> 件事要做" : "目前沒有待辦事項";
  sub = m.depts.map((function(d) {
   return d.id;
  })).join("、") + "・" + m.person.role;
 } else {
  say = tasks.length ? "今天還有 <b>" + tasks.length + "</b> 件事要做" : "今天的事都做完了";
  sub = m.depts.map((function(d) {
   return d.id;
  })).join("、") + "・" + Number(t.slice(5, 7)) + " 月 " + Number(t.slice(8)) + " 日（" + wk(t) + "）";
 }
 var hs = '<div class="say">' + say + "</div>";
 if (mgr && !ehs && nRev) {
  var pp = (S.pkgs || []).filter((function(x) {
   return x.status === "待主管審核";
  })).map((function(x) {
   return x.period;
  })).sort()[0] || ymAdd(t.slice(0, 7), -1);
  var rdue = monthDue(pp, m.reviewDay || 15), dl = dDays(rdue);
  hs += '<div class="hdue' + (dl != null && dl <= 3 ? " ng" : "") + '">' + ic("clock", 18, 2.4) + "<span>" + esc(Number(pp.slice(5)) + " 月份要在 " + mdTxt(rdue) + " 前核准・" + leftTxt(rdue)) + "</span></div>";
 }
 if (!ehs) sendState().forEach((function(x) {
  var mo = Number(x.period.slice(5)), tx = x.me ? x.ret ? mo + " 月的檢點紀錄被退回，要改好重送" : mo + " 月的檢點紀錄還沒送審・" + sendDueTxt(x) : (x.wait.length ? mo + " 月還有 " + x.wait.length + " 人沒送審" : mo + " 月被退回 " + x.ret.length + " 人還沒重送") + "・" + sendDueTxt(x);
  if (x.me || x.late || dDays(x.due) <= 2) hs += '<div class="hdue' + (x.ret || x.late ? " ng" : "") + '">' + ic("warn", 18, 2.4) + "<span>" + window.segs([ multi && !x.me ? {
   raw: x.dept + "・"
  } : "", tx ]) + "</span></div>";
 }));
 if (!ehs && !mgr && daily.length) {
  var up = done.filter((function(a) {
   return pendingFor(a, t);
  })).length, ok = done.length - up;
  var segs = "";
  for (var i = 0; i < daily.length; i++) segs += '<span class="' + (i < ok ? "ok" : i < ok + up ? "up" : "") + '"></span>';
  var parts = [];
  if (ok) parts.push(ok + " 張已上傳");
  if (up) parts.push(up + " 張待上傳");
  if (todo.length) parts.push(todo.length + " 張還沒做");
  hs += '<div class="dbar" aria-hidden="true">' + segs + '</div><div class="hnote">每日檢點 ' + daily.length + " 張：" + parts.join("、") + "</div>";
 }
 var h1_ = greet() + "，" + esc(m.person.name) + altTag(m.person.alt);
 S.hero = '<div class="hero-in">' + (window.tabsCan && tabsCan() ? heroHead(h1_, esc(sub)) + findBar() : heroTop() + '<div class="hi"><div class="hn"><div class="h1">' + h1_ + '</div><div class="hsub">' + esc(sub) + "</div></div></div>") + '<div class="hs">' + hs + "</div></div>";
 var top = netBlock() + clockBlock() + outboxBlock() + (window.pushCard ? pushCard() : "") + (window.sharedBlock ? sharedBlock() : ""), h = "";
 if (tasks.length) h += '<div class="sec"><span class="sl"><span class="cnt">' + tasks.length + "</span>要做的事</span></div>" + tasks.map(taskHtml).join(""); else h += '<div class="card calm">' + ic("check", 24, 3) + "目前沒有要做的事</div>";
 h += sent.map(sentHtml).join("");
 sentWatch(sent.length);
 var main = h;
 h = "";
 if (subs.length) h += '<div class="sec">月結送審<small>' + dueTxt(subs[0].period) + " 前送出・" + leftTxt(monthDue(subs[0].period, sDay)) + '</small></div><div class="list">' + subs.map((function(x) {
  return '<button class="li" onclick="' + goMonth(x.dept, x.period) + '"><span class="mn"><span class="nm">' + esc(dn(x.dept) + ymLabel(x.period)) + "</span>" + '<span class="mt">' + (demoDept(x.dept) ? "每個人送自己負責的表" : "月曆看過沒問題，就送出您負責的表") + "</span></span>" + pill("na", "pen", "可以送審") + "</button>";
 })).join("") + "</div>";
 if (!ehs && !mgr && done.length && !isDesk()) {
  h += '<div class="sec">今天已完成</div><div class="list">' + done.map((function(a) {
   var job = pendJob(a, t);
   var dot = job ? '<span class="dotic info">' + ic("up", 16, 3) + "</span>" : a.due.todayNoWork ? '<span class="dotic na">' + ic("minus", 16, 3) + "</span>" : '<span class="dotic ok">' + ic("check", 16, 3.2) + "</span>";
   var other = a.due.signer && a.due.signer !== m.person.name;
   var st = job && job.status === "auth" ? '<span class="mt inf">' + esc(job.who || "之前登入的人") + " 已填，等他重新登入後上傳</span>" : job ? '<span class="mt inf">已存手機，等待上傳・' + hm(job.created) + "</span>" : a.due.todayNoWork ? '<span class="mt">今日無作業</span>' : a.due.state === "sheet" ? '<span class="mt inf">在試算表填好了，待您確認</span>' : other ? '<span class="mt okt">' + esc(a.due.signer) + " 已檢點</span>" : '<span class="mt okt">已上傳</span>';
   return '<button class="li" onclick="openFill(' + jsq(a.key) + ')">' + dot + '<span class="mn"><span class="nm">' + esc(dn(a.dept) + F(a.form).name) + "</span>" + st + "</span></button>";
  })).join("") + "</div>";
 }
 if (ehs && window.hubHomeHtml) h += hubHomeHtml();
 if (ehs && window.flowHomeHtml) h += flowHomeHtml();
 if (mgr && !ehs && window.unitHomeHtml && !isDesk()) h += unitHomeHtml();
 if (mgr || ehs) h += overviewHtml();
 if (window.eqRepCard && isDesk()) h += eqRepCard();
 var tl = "";
 if (!ehs) m.depts.forEach((function(d) {
  var picks = m.assigns.filter((function(a) {
   return a.dept === d.id && (a.pick || a.missingEquip);
  }));
  if (!picks.length) return;
  var warn = picks.filter((function(a) {
   return dueNow(a, "overdue") || dueNow(a, "soon");
  })).length;
  if (!mgr) return;
  tl += tile("clip", "其他檢查表", "go('pick',{dept:" + jsq(d.id) + "})", warn ? pill("warn", "", warn + " 張快到期") : "", multi ? d.id : "定期、堆高機、烘箱…");
 }));
 if (!ehs && !mgr && m.assigns.some((function(a) {
  return a.daily || a.pick || a.missingEquip;
 }))) {
  var w2 = m.assigns.filter((function(a) {
   return a.pick && (dueNow(a, "overdue") || dueNow(a, "soon"));
  })).length;
  tl = tile("clip", "填寫檢點表", "go('mine')", w2 ? pill("warn", "", w2 + " 張快到期") : "", "每日、定期檢查與期限") + tl;
 }
 if (!ehs && m.depts.some((function(d) {
  return m.assigns.some((function(a) {
   return a.dept === d.id && a.daily;
  }));
 }))) tl += tile("chat", "請人代填", "go('shareMake')", "", "休假時分享給同事代填");
 if (!ehs && !mgr && m.claimable.length) tl += tile("plus", "申請表單", "go('claim')", "", "想多負責本課其他表或設備");
 if (ehs) tl += tile("chart", "全廠總覽", "go('hub')", "", "檢點、異常、教育訓練、抄表、施工、寄信一頁看");
 if (ehs) tl += tile("up", "送審進度", "S.flowPer=null;go('flow')", "", "每一課送審、歸檔、寄信、存檔走到哪");
 if (mgr && !ehs) tl += tile("chart", "本課總覽", "go('unit')", "", "今天誰沒做、等您審核、異常、教育訓練一頁看");
 var sc_ = !ehs && sendCount();
 if (!ehs && m.depts.some((function(d) {
  return !demoDept(d.id) && !d.mgr;
 })) && mineOnlyMe()) tl += tile("up", "送審進度", "S.mfPer=null;go('flow')", sc_ ? pill("ng", "", "上個月還沒送審") : "", "每張表填了幾天、送審走到哪");
 if (mgr || ehs) tl += tile("review", "審核", "go('packages')", m.pendingReview ? pill("warn", "", m.pendingReview + " 份等您" + (ehs ? "核准" : "審核")) : "", ehs ? "單位負責人核准後，環安衛核准歸檔" : "同仁送審的紀錄");
 if (mgr || ehs || m.assigns.some((function(a) {
  return a.object;
 }))) tl += tile("gear", mgr || ehs ? "設備明細" : "我的設備", "S.eq=null;go('equips')", "", "每台設備的資料、表單、紀錄；記保養維修");
 if (mgr || ehs) tl += tile("swap", "設備與分工", "S.team=null;go('team')", "", "哪台設備、哪張表由誰負責");
 if (mgr && !ehs) tl += tile("pdf", "登錄廠商檢查", "S.vd=null;go('vendor')", "", "廠商報告交給您時，一次登錄多台設備");
 if (ehs) tl += tile("bell", "廣播", "S.bc=null;go('bc')", "", "發通知給指定的人");
 tl += tile("warn", "異常追蹤", "S.tk=null;go('track')", m.tracksConfirm ? pill("warn", "", m.tracksConfirm + " 件等您確認") : m.tracksOpen ? pill("ng", "", m.tracksOpen + " 件待改善") : "", "異常改善與結案");
 if (!ehs) {
  var d1 = m.depts.length === 1 ? m.depts[0].id : "";
  if (d1 && demoDept(d1)) tl += tile("cal", "月曆", goMonth(d1, t.slice(0, 7)), "", "本月每天的紀錄"); else tl += tile("cal", "月曆・補填", d1 ? goMonth(d1, t.slice(0, 7)) : "go('months')", "", d1 ? "本月每天的紀錄，點日期可以補填" : "選部門看月曆、補填");
 }
 if (window.sfTiles) tl += sfTiles(m);
 tl += tile("clock", "提醒設定", "go('remind')");
 tl += tile("chat", "問題回報", "go('support')", "", "問環安衛（可附截圖）");
 if (isDesk()) {
  var kp = deskKpis(m, {
   daily,
   done,
   todo,
   tasks,
   nRev
  });
  var dt = tasks.length ? '<div class="dcard"><div class="dch"><b>要做的事</b><span class="cnt">' + tasks.length + '</span></div><div class="dtl">' + tasks.map(deskTask).join("") + "</div></div>" : '<div class="dcard calmd">' + ic("check", 22, 3) + "<b>目前沒有要做的事</b></div>";
  if (sent.length) dt += sent.map(sentHtml).join("");
  h = top + '<div class="dhead"><div><div class="dh1">' + greet() + "，" + esc(m.person.name) + altTag(m.person.alt) + '</div><div class="dhsub">' + esc(sub) + '</div></div><div class="dsay">' + say + "</div></div>" + kp + '<div class="desk2"><div class="dcol">' + dt + '</div><div class="dcol">' + (window.deskDaily ? deskDaily(m) : "") + h + "</div></div>";
 } else h = top + main + (!ehs && modOn("env") ? '<div class="sec">抄表</div>' + navList(navGroups().more.filter((function(x) {
  return x.k === "env";
 }))) : "") + h + (window.tabsCan && tabsCan() ? "" : '<div class="tiles">' + tl + "</div>") + '<div class="ver">v' + APP_VERSION + "</div>";
 $("app").innerHTML = h;
};

var NET_PAGES = [ "home", "tabChk", "tabEq", "tabRef", "tabMore", "menu", "settings", "pick", "months", "notice", "claim", "mine", "login" ];

function netChange() {
 var n = $("net");
 if (n) n.outerHTML = netTag();
 if (SBIG || !rcIdle() || document.querySelector("#app canvas, #app textarea, #app select, #app input:not([type=checkbox]):not([type=radio]):not([type=file])")) return;
 if (NET_PAGES.indexOf(S.page) >= 0 || document.querySelector("#app .box.err")) render();
}

window.addEventListener("online", (function() {
 netChange();
 if (!S.share && !S.meet) flush();
}));

window.addEventListener("offline", netChange);

var APP_DAY = null, APP_HID = 0;

function appReset() {
 APP_DAY = today();
 S.stack = [];
 S.fill = null;
 S.env = null;
 S.envM = null;
 S.envG = null;
 S.view = null;
 try {
  sessionStorage.removeItem("chk_lobby");
 } catch (e) {}
 go(window.landing ? landing() : "home", {}, true);
}

document.addEventListener("visibilitychange", (function() {
 if (document.visibilityState === "hidden") {
  APP_HID = Date.now();
  return;
 }
 if (S.share || S.meet) return;
 var stale = APP_DAY && APP_DAY !== today() || APP_HID && Date.now() - APP_HID > 30 * 6e4;
 APP_DAY = APP_DAY || today();
 if (stale && S.me && !document.querySelector("#busy")) appReset();
 flush();
 if (!S.meAt || S.meErr || Date.now() - S.meAt > 9e4) refreshMe();
}));

function splashDone() {
 var s = document.getElementById("splash");
 if (!s || s.getAttribute("data-done")) return;
 s.setAttribute("data-done", "1");
 var wait = Math.max(0, 2200 - (Date.now() - (window.SPLASH_T0 || 0)));
 setTimeout((function() {
  s.className = "out";
  setTimeout((function() {
   if (s.parentNode) s.parentNode.removeChild(s);
  }), 750);
 }), wait);
}

var SW_RELOAD = false;

var SAFE_PAGES = [ "home", "tabChk", "tabEq", "tabRef", "tabMore", "menu", "equips", "edu", "eduItem", "eduQuiz", "eduRead", "eduStats", "chem", "cons", "envMonth", "patrol", "login", "url", "notice", "months", "claim", "claimReview", "pick", "mine", "team", "track", "guide", "settings", "remind", "packages", "vendor" ];

function appUpdate() {
 if (S.updating) return;
 var last = 0;
 try {
  last = Number(sessionStorage.getItem("chk_upd") || 0);
 } catch (e) {}
 if (Date.now() - last < 12e4) {
  S.updWait = true;
  toast("新版本還在發布中，1～2 分鐘後會自動再試", "", 4e3);
  setTimeout((function() {
   S.updWait = false;
  }), 6e4);
  return;
 }
 S.updating = true;
 updAsk();
}

function updAsk() {
 if ($("updDlg")) return;
 if (SAFE_PAGES.indexOf(S.page) < 0 || $("busy")) {
  if (!S.updNote) {
   S.updNote = true;
   toast("App 有新版本：這張填完送出、回到首頁後請重新開啟", "", 5e3);
  }
  return setTimeout(updAsk, 2e3);
 }
 var d = document.createElement("div");
 d.id = "updDlg";
 d.setAttribute("role", "alertdialog");
 d.setAttribute("aria-live", "assertive");
 d.innerHTML = '<div class="bx">' + ic("refresh", 40, 2.4) + "<b>App 有新版本</b><p>請按下方按鈕重新開啟 App，完成更新。</p>" + '<p class="sec2">手機裡還沒上傳的紀錄都會保留，更新後自動上傳。</p><button class="btn" id="updGo">重新開啟 App</button></div>';
 document.body.appendChild(d);
 $("updGo").onclick = updGo;
}

function updGo() {
 var d = $("updDlg");
 if (d) d.remove();
 try {
  sessionStorage.setItem("chk_upd", String(Date.now()));
 } catch (e) {}
 busyOn("更新到新版…", "手機裡還沒上傳的檢點會保留，更新後自動上傳");
 var done = function() {
  setTimeout((function() {
   window.removeEventListener("beforeunload", busyGuard);
   location.reload();
  }), 800);
 };
 if ("serviceWorker" in navigator) navigator.serviceWorker.getRegistration().then((function(r) {
  return r && r.update();
 })).then(done, done); else done();
}

function swReg() {
 navigator.serviceWorker.register("sw.js", {
  updateViaCache: "none"
 }).then((function(reg) {
  document.addEventListener("visibilitychange", (function() {
   if (document.visibilityState === "visible") reg.update().catch((function() {}));
  }));
  setInterval((function() {
   if (document.visibilityState === "visible") reg.update().catch((function() {}));
  }), 30 * 6e4);
 })).catch((function() {}));
 var had = !!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener("controllerchange", (function() {
  if (!had || SW_RELOAD) return;
  SW_RELOAD = true;
  updAsk();
 }));
}

function keepStorage() {
 try {
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch((function() {}));
 } catch (e) {}
}

var BF_KEY = "chk.bf";

function bfGet() {
 var b = lsGet(BF_KEY, null);
 return b && b.list && b.i < b.list.length ? b : null;
}

function bfSet(b) {
 if (b) lsSet(BF_KEY, b); else lsDel(BF_KEY);
}

function bfCollect(v) {
 if (isEhs() || !(v.status === "填寫中" || v.status === "退回") || demoDept(v.dept)) return [];
 var t = today(), minD = fillMin() + "-01", out = [];
 (v.model.daily || []).forEach((function(x) {
  var f = S.me.forms[x.form];
  if (!f) return;
  var a = dayA(v.dept, x.form);
  if (!a || fillLock(v.dept, x.form, v.period + "-01")) return;
  blankDays(x, v.period).forEach((function(d) {
   var date = v.period + "-" + pad(d);
   if (date < minD || date >= t || pendingFor(a, date)) return;
   out.push({
    key: a.key,
    date,
    name: f.name
   });
  }));
 }));
 return out.sort((function(p, q) {
  return p.date < q.date ? -1 : p.date > q.date ? 1 : p.name < q.name ? -1 : 1;
 }));
}

function bfButton(v) {
 var list = bfCollect(v);
 if (!list.length) return "";
 var days = list.map((function(x) {
  return x.date;
 })).filter((function(d, i, a) {
  return a.indexOf(d) === i;
 }));
 return '<div class="card bfc"><div class="mr"><b>沒紀錄 ' + list.length + ' 張</b><span class="muted">' + days.length + " 天：" + esc(days.slice(0, 6).map(md).join("、") + (days.length > 6 ? "…" : "")) + "</span></div>" + '<button class="btn ghost" onclick="bfStart()">' + ic("pen", 20, 2.4) + "一次補填（" + list.length + " 張）</button>" + '<div class="muted sm2">沒運作的日子不用補。有做檢查、忘了記的才補：一張一張帶出，那天沒運作就按「跳過這張」。</div></div>';
}

function bfStart() {
 var v = S.view, list = bfCollect(v);
 if (!list.length) return;
 if (!askOk("要補填 " + list.length + " 張嗎？會一張一張帶出，送出後自動跳下一張。\n\n只補有做檢查的日子；那天沒運作就按「跳過這張」。", bfStart, arguments)) return;
 bfSet({
  dept: v.dept,
  period: v.period,
  list,
  i: 0,
  done: 0,
  skip: 0
 });
 bfOpen();
}

function bfOpen() {
 var b = bfGet();
 if (!b) return;
 var x = b.list[b.i];
 S.stack = [];
 openFill(x.key, x.date);
}

function bfCur() {
 var b = bfGet();
 return b && S.fill && b.list[b.i] && b.list[b.i].key === S.fill.key && b.list[b.i].date === S.fill.date ? b : null;
}

function bfBanner() {
 var b = bfCur();
 if (!b) return "";
 return '<div class="bfbar"><div class="bft"><b>補填 ' + (b.i + 1) + " / " + b.list.length + "</b><span>" + esc(md(b.list[b.i].date) + "（" + wk(b.list[b.i].date) + "）") + "</span></div>" + '<div class="bfb"><button class="btn ghost sm" onclick="bfSkip()">跳過這張</button><button class="btn ghost sm" onclick="bfStop()">結束補填</button></div></div>';
}

function bfAfterSave(key, date) {
 var b = bfGet();
 if (!b || !b.list[b.i] || b.list[b.i].key !== key || b.list[b.i].date !== date) return false;
 b.i++;
 b.done++;
 if (b.i < b.list.length) {
  bfSet(b);
  var x = b.list[b.i];
  toast("已存，下一張：" + md(x.date) + " " + x.name, "ok", 2500);
  bfOpen();
  return true;
 }
 bfSet(null);
 toast("補填完成，共 " + b.done + " 張；有網路會自動上傳", "ok", 4e3);
 S.stack = [];
 go("month", {
  dept: b.dept,
  period: b.period
 }, true);
 if (window.todayAsk) todayAsk(b.list.map((function(x) {
  return x.key;
 })), b.list[b.list.length - 1].date);
 return true;
}

function bfSkip() {
 var b = bfGet();
 if (!b) return;
 b.i++;
 b.skip++;
 if (b.i < b.list.length) {
  bfSet(b);
  bfOpen();
 } else {
  bfSet(null);
  toast("補填結束（補 " + b.done + " 張，跳過 " + b.skip + " 張）", "ok", 3500);
  S.stack = [];
  go("month", {
   dept: b.dept,
   period: b.period
  }, true);
 }
}

function bfStop() {
 var b = bfGet();
 if (!b) return;
 if (!askOk("結束補填？還沒補的 " + (b.list.length - b.i) + " 張之後可以在月曆再補。", bfStop, arguments)) return;
 bfSet(null);
 S.fill = null;
 S.stack = [];
 go("month", {
  dept: b.dept,
  period: b.period
 }, true);
}

function appInit() {
 keepStorage();
 setTimeout(splashDone, 3e3);
 var cr = window.cnRoute && cnRoute();
 if (!cr && !lsGet(LS.TOKEN, "") && window.cnVs && cnVs()) cr = {
  kind: "vhome",
  vs: cnVs(),
  f: {}
 };
 if (cr) {
  S.cpub = cr;
  S.page = "consPub";
  window.addEventListener("hashchange", (function() {
   location.reload();
  }));
  render();
  splashDone();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) swReg();
  return;
 }
 var mm = /[#&]meet=(?:\d{4}-)?([0-9a-fA-F]{64}|[0-9a-fA-F]{32})(?![0-9a-fA-F])/.exec(location.hash);
 if (mm) {
  S.meet = {
   token: mm[1].toLowerCase(),
   name: ""
  };
  S.page = "meetJoin";
  window.addEventListener("hashchange", (function() {
   if (location.hash.indexOf(S.meet.token) < 0) location.reload();
  }));
  render();
  splashDone();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) swReg();
  return;
 }
 var pq = new URLSearchParams(location.search), pubM = function(k) {
  var v = pq.get(k) || "", i = v.indexOf(".");
  return i > 0 ? {
   k,
   id: v.slice(0, i),
   sig: v.slice(i + 1)
  } : null;
 };
 S.pub = pubM("f") || pubM("r");
 if (S.pub) {
  S.page = "pubDoc";
  render();
  splashDone();
  return;
 }
 var sm = /[#&]share=([0-9a-fA-F]{64})/.exec(location.hash);
 if (sm) {
  S.share = {
   token: sm[1],
   name: ""
  };
  S.page = "proxy";
  render();
  splashDone();
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) swReg();
  return;
 }
 var cls = /[#&]cls=([A-Za-z0-9]+)/.exec(location.hash);
 if (cls) {
  S.clsGo = cls[1];
  try {
   history.replaceState(null, "", location.pathname + location.search);
  } catch (e) {}
 }
 var deep = new URLSearchParams(location.search).get("r"), deepF = new URLSearchParams(location.search).get("f");
 authRestore().then((function() {
  S.me = lsGet(LS.ME, null);
  if (S.me) S.me = normMe(S.me);
  if (S.me && S.page === "home") {
   S.page = landing();
   S.landed = !!plat();
  }
  return obRefresh();
 })).then((function() {
  render();
  splashDone();
  flush();
  return refreshMe();
 })).then((function() {
  if (S.clsGo && S.me) {
   var cg = S.clsGo;
   S.clsGo = "";
   var cx = (S.me.classDue || []).filter((function(x) {
    return x.id === cg;
   }))[0];
   setTimeout((function() {
    if (cx) classSignAsk(cg, cx.topic); else toast("這堂課您已經簽到過，或名單上沒有您（請找講師）", "", 4e3);
   }), 300);
  }
  if (deepF && S.me && typeof mailFileOpen === "function") {
   try {
    history.replaceState(null, "", location.pathname);
   } catch (e) {}
   mailFileOpen(deepF);
  }
  if (deep && S.me) {
   return apiR("packages", {}).then((function(list) {
    var p = list.filter((function(x) {
     return x.monthId === deep;
    }))[0];
    if (p) go("month", {
     dept: p.dept,
     period: p.period,
     who: p.who || undefined
    });
   })).catch((function() {}));
  }
 }));
 if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) swReg();
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", appInit); else setTimeout(appInit, 0);

document.addEventListener("focusin", (function(e) {
 var t = e.target;
 if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT" && !/^(checkbox|radio|file|button|submit|range|date|month|time)$/.test(t.type))) document.body.classList.add("typing");
}));

document.addEventListener("focusout", (function() {
 document.body.classList.remove("typing");
}));

var HOMESNAP = null, ENVSNAP = {}, PGS = null;

function pgSnap() {
 try {
  if (isDesk()) return null;
  var b = document.createElement("body"), sc = document.createElement("div"), y = window.scrollY, src = [ $("top"), $("app") ], bar_ = $("bar").cloneNode(true);
  b.className = document.body.className.replace(/\btyping\b/, "");
  sc.className = "pgsc";
  src.forEach((function(el) {
   var c = el.cloneNode(true);
   c.style.transform = "";
   var cv = el.querySelectorAll("canvas"), cc = c.querySelectorAll("canvas");
   for (var i = 0; i < cv.length; i++) {
    try {
     cc[i].getContext("2d").drawImage(cv[i], 0, 0);
    } catch (e) {}
   }
   var se = el.querySelectorAll("select"), sd = c.querySelectorAll("select");
   for (i = 0; i < se.length; i++) sd[i].selectedIndex = se[i].selectedIndex;
   c.querySelectorAll("iframe,video,audio").forEach((function(x) {
    x.remove();
   }));
   sc.appendChild(c);
  }));
  b.appendChild(sc);
  b.appendChild(bar_);
  return {
   el: b,
   y,
   w: window.innerWidth
  };
 } catch (e) {
  return null;
 }
}

function pgLayer(sn, cls) {
 var d = document.createElement("div");
 d.className = "pgl " + cls;
 if (sn) d.appendChild(sn.el); else d.innerHTML = '<body-x class="pgnone"></body-x>';
 return d;
}

function pgStage(under, over, noUnder) {
 pgStageEnd();
 var h = document.createElement("div"), r, css = ".pgl{position:absolute;inset:0;overflow:hidden;will-change:transform;contain:strict;background:var(--bg)}.pgl>body{position:absolute;inset:0;margin:0;display:block;padding:0;min-height:0}.pgsc{position:absolute;inset:0;overflow:hidden}.pgo{box-shadow:0 0 22px rgba(12,22,40,.32)}.pgd{position:absolute;inset:0;background:#0B1526;opacity:.28;will-change:opacity}.pgl *{animation:none!important;transition:none!important}.pgnone{position:absolute;left:0;right:0;top:0;height:92px;background:var(--navy)}";
 h.id = "pgstage";
 h.setAttribute("aria-hidden", "true");
 h.style.cssText = "position:fixed;inset:0;z-index:95;overflow:hidden;touch-action:none" + (noUnder ? ";pointer-events:none" : "");
 r = h.attachShadow({
  mode: "open"
 });
 if (!pgStage.css) pgStage.css = [].map.call(document.querySelectorAll("style"), (function(x) {
  return x.textContent;
 })).join("\n") + css;
 try {
  if (!pgStage.sheet) {
   pgStage.sheet = new CSSStyleSheet;
   pgStage.sheet.replaceSync(pgStage.css);
  }
  r.adoptedStyleSheets = [ pgStage.sheet ];
 } catch (e) {
  var st = document.createElement("style");
  st.textContent = pgStage.css;
  r.appendChild(st);
 }
 var u = noUnder ? null : pgLayer(under && under.w === window.innerWidth ? under : null, "pgu"), d = document.createElement("div"), o = pgLayer(over, "pgo");
 d.className = "pgd";
 if (u) r.appendChild(u);
 r.appendChild(d);
 r.appendChild(o);
 document.body.appendChild(h);
 [ [ u, under ], [ o, over ] ].forEach((function(x) {
  var sc = x[0] && x[0].querySelector(".pgsc");
  if (sc) sc.scrollTop = x[1].y;
 }));
 PGS = {
  h,
  u,
  d,
  o,
  w: window.innerWidth,
  under
 };
 pgPos(0);
 return PGS;
}

function pgPos(x) {
 if (!PGS) return;
 var k = Math.max(0, Math.min(1, x / PGS.w));
 PGS.x = x;
 PGS.o.style.transform = "translate3d(" + x + "px,0,0)";
 PGS.d.style.opacity = .28 * (1 - k);
 if (PGS.u) PGS.u.style.transform = "translate3d(" + -.28 * PGS.w * (1 - k) + "px,0,0)";
}

function pgRun(to, ms, fn) {
 var g = PGS, end = false, fin = function() {
  if (end) return;
  end = true;
  fn();
 };
 if (!g) return fn();
 var t = ms + "ms cubic-bezier(.22,.7,.25,1)";
 g.o.offsetWidth;
 g.o.style.transition = "transform " + t;
 g.d.style.transition = "opacity " + t;
 if (g.u) g.u.style.transition = "transform " + t;
 pgPos(to);
 g.o.addEventListener("transitionend", fin);
 setTimeout(fin, ms + 80);
}

function pgStageEnd() {
 if (PGS) {
  PGS.h.remove();
  PGS = null;
 }
}

function pgCalm() {
 try {
  return !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
 } catch (e) {
  return false;
 }
}

function pgSettle(y, done) {
 var t0 = Date.now(), pg = S.page, step = function() {
  var a = $("app"), ld = a.children.length === 1 && a.querySelector(":scope > .loading");
  if (S.page !== pg) return done();
  if (y && window.scrollY < y - 1 && document.documentElement.scrollHeight - window.innerHeight >= y) window.scrollTo(0, y);
  if (!ld || Date.now() - t0 > 600) {
   if (y && !ld) window.scrollTo(0, y);
   return requestAnimationFrame((function() {
    requestAnimationFrame(done);
   }));
  }
  setTimeout(step, 30);
 };
 step();
}

function pgPrev() {
 if (S.cur === "envSys" && S.env && S.env.d) {
  var q = envQ(S.env);
  if (q.view === "key") return ENVSNAP[q.proc ? "list" : "home"] || null;
  if (q.view === "list" || q.view === "confirm") return ENVSNAP.home || null;
 }
 var p = S.stack[S.stack.length - 1];
 return p ? p.snap || null : HOMESNAP;
}

function backTap(fn) {
 var prev = pgPrev(), y = prev ? prev.y : 0, over = isDesk() || pgCalm() || PGS ? null : pgSnap(), pg = S.page;
 if (over) {
  pgStage(null, over, true);
  PGIN_OFF = true;
 }
 try {
  (fn || back)();
 } finally {
  PGIN_OFF = false;
 }
 if (y && S.page !== pg) window.scrollTo(0, y);
 if (over) {
  var g = PGS;
  requestAnimationFrame((function() {
   if (PGS === g) pgRun(g.w, 260, (function() {
    if (PGS === g) pgStageEnd();
   }));
  }));
 }
}

(function() {
 var sx = 0, sy = 0, on = false, live = false, dx = 0, el = null, tr = [], raf = 0, iosApp = navigator.standalone === true;
 var backBtn = function() {
  var dg = document.getElementById("pDlg");
  if (dg) return {
   click: function() {
    dg.remove();
   }
  };
  if (SBIG) return {
   click: function() {
    if (!sigBigInk()) sigBigEnd();
   }
  };
  if (window.PDFV) return {
   click: pdfClose,
   el: PDFV
  };
  var xp = document.querySelector("#xepanel .xex");
  if (xp) return {
   click: function() {
    xp.click();
   },
   el: document.getElementById("xepanel")
  };
  if (document.getElementById("pal")) return {
   click: palClose
  };
  var b = document.getElementById("back");
  if (b && b.offsetParent !== null) return {
   click: function() {
    b.click();
   },
   page: /^back(Tap)?\(\)$/.test(b.getAttribute("onclick")) ? back : null
  };
  return window.tabRoot && tabsCan() && tabRoot(S.page) ? {
   click: function() {
    tabGo("home");
   },
   page: function() {
    tabGo("home");
   }
  } : null;
 };
 var paint = function() {
  raf = 0;
  if (!on || !live) return;
  var x = Math.max(0, dx);
  if (el) el.style.transform = "translate3d(" + x + "px,0,0)"; else pgPos(x);
 };
 var move = function(e) {
  if (!on) return;
  var t = e.touches[0], x = t.clientX - sx, y = t.clientY - sy;
  if (e.touches.length !== 1) return drop();
  if (!live) {
   if (Math.abs(y) > 10 && Math.abs(y) > Math.abs(x)) return drop();
   if (x < 8) return;
   var b = backBtn();
   if (!b) return drop();
   live = true;
   sx = t.clientX;
   x = 0;
   el = b.el || null;
   if (el) {
    el.style.willChange = "transform";
    el.style.transition = "none";
   } else if (b.page && !isDesk() && !pgCalm()) {
    var a = document.activeElement;
    if (a && a.blur && a !== document.body) a.blur();
    var ov = pgSnap();
    if (ov) pgStage(pgPrev(), ov);
   }
  }
  if (e.cancelable) e.preventDefault();
  dx = x;
  tr.push([ e.timeStamp, x ]);
  if (tr.length > 6) tr.shift();
  if (!raf) raf = requestAnimationFrame(paint);
 };
 var off = function() {
  document.removeEventListener("touchmove", move, {
   passive: false
  });
 };
 var home = function() {
  if (el) {
   var q = el;
   q.style.transition = "transform .2s ease-out";
   q.style.transform = "";
  } else if (PGS) {
   var g = PGS;
   pgRun(0, 200, (function() {
    if (PGS === g) pgStageEnd();
   }));
  }
 };
 var drop = function() {
  off();
  if (on && live) home();
  on = live = false;
 };
 document.addEventListener("touchstart", (function(e) {
  if (on) return drop();
  var t = e.touches[0];
  if (SBIG || PGS || e.touches.length !== 1 || t.clientX > 28 || !backBtn()) return;
  sx = t.clientX;
  sy = t.clientY;
  dx = 0;
  tr = [];
  el = null;
  live = false;
  on = true;
  document.addEventListener("touchmove", move, {
   passive: false
  });
 }), {
  passive: true
 });
 document.addEventListener("touchcancel", drop);
 document.addEventListener("touchend", (function() {
  if (!on) return;
  off();
  on = false;
  if (!live) return;
  live = false;
  var a = tr[0], z = tr[tr.length - 1], v = a && z && z[0] > a[0] ? (z[1] - a[1]) / (z[0] - a[0]) : 0, W = window.innerWidth, b = backBtn();
  if (!b || !(dx > W * .33 && v > -.2 || dx > 36 && v > .45)) return home();
  if (el) {
   var q = el;
   q.style.transition = "transform .2s ease-out";
   q.style.transform = "translate3d(" + W + "px,0,0)";
   setTimeout(b.click, 200);
   return;
  }
  if (!PGS || !b.page) {
   pgStageEnd();
   return b.click();
  }
  var g = PGS, y = g.under ? g.under.y : 0;
  pgRun(W, Math.round(Math.max(130, Math.min(280, (W - dx) / Math.max(v, 1.3)))), (function() {
   PGIN_OFF = true;
   try {
    b.page();
   } finally {
    PGIN_OFF = false;
    pgSettle(y, (function() {
     if (PGS === g) pgStageEnd();
    }));
   }
  }));
 }));
 if (window.history && history.pushState && !iosApp && !/[#&](cons|meet)=/.test(location.hash)) {
  try {
   history.pushState({
    ehsGuard: 1
   }, "");
  } catch (e) {}
  window.addEventListener("popstate", (function(e) {
   var b = backBtn();
   drop();
   if (b) {
    if (b.page && !e.hasUAVisualTransition && !/iPhone|iPad/.test(navigator.userAgent)) backTap(b.page); else if (b.page) b.page(); else b.click();
    try {
     history.pushState({
      ehsGuard: 1
     }, "");
    } catch (e2) {}
   }
  }));
 }
})();
