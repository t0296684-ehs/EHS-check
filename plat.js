var PLAT_VER = "0.73.1";

function platHeal() {
 if (!navigator.onLine) return;
 try {
  if (Date.now() - Number(sessionStorage.getItem("chk_heal") || 0) < 6e4) return;
  sessionStorage.setItem("chk_heal", String(Date.now()));
 } catch (e) {
  return;
 }
 var go = function() {
  location.reload();
 };
 if (window.caches && caches.keys) caches.keys().then((function(ks) {
  return Promise.all(ks.map((function(k) {
   return caches.delete(k);
  })));
 })).then(go, go); else go();
}

window.addEventListener("load", (function() {
 if (typeof APP_VERSION === "string" && APP_VERSION !== PLAT_VER) platHeal();
}));

var PLAT_ICON = {
 search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/>',
 spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
 lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 11.5h5"/>',
 wind: '<path d="M3 8h10a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
 drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 helmet: '<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3"/><path d="M10 7.5V5h4v2.5"/><path d="M3 17v2h18v-2"/>',
 copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
 share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
 img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 flask: '<path d="M9 3h6M10 3v6.5L4.6 18.2A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.8L14 9.5V3"/><path d="M7.2 15h9.6"/>',
 link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>'
};

var PLAT_PAGES = {};

var MODS = [ {
 key: "check",
 name: "日常檢點",
 icon: "clip",
 page: "home",
 color: "#2E7D5B"
}, {
 key: "env",
 name: "環保數據",
 icon: "wind",
 page: "env",
 color: "#1C5FB0"
}, {
 key: "cons",
 name: "施工申請",
 icon: "helmet",
 page: "cons",
 color: "#B45309"
}, {
 key: "edu",
 name: "環安衛教育訓練",
 icon: "book",
 page: "edu",
 color: "#6B4FA0"
}, {
 key: "chem",
 name: "危害性化學品",
 icon: "flask",
 page: "chem",
 color: "#C62828",
 hide: true
}, {
 key: "patrol",
 name: "現場巡視",
 icon: "review",
 page: "patrol",
 color: "#9A3A06",
 hide: true
}, {
 key: "files",
 name: "檔案查詢",
 icon: "pdf",
 page: "files",
 color: "#475569",
 hide: true
} ];

function plat() {
 return S.me && S.me.plat || null;
}

function modOn(k) {
 if (k === "files") return !!S.me;
 var p = plat();
 return p && p.mods ? !!p.mods[k] : k === "check" || k === "edu";
}

function modOf(k) {
 return MODS.filter((function(m) {
  return m.key === k;
 }))[0];
}

function workMods() {
 return [ "check", "env" ].filter(modOn);
}

function landing() {
 if (!plat()) return "home";
 if (modOn("check")) return "home";
 return "menu";
}

function goMenu() {
 if (modOn("check")) return tabGo("home");
 S.stack = [];
 go("menu", {}, true);
}

function goMod(k) {
 if (!modOn(k)) return permAsk(k);
 if (k === "files") return fileGo("check");
 go(modOf(k).page);
}

function menuBtn() {
 if (tabsCan()) return "";
 var n = (plat() || {}).eduUnread || 0;
 return '<button class="mbtn" onclick="goMenu()" aria-label="回到主選單">' + ic("grid", 18, 2.4) + "<span>主選單</span>" + (n ? '<i class="mdot" aria-label="有新的教育訓練"></i>' : "") + "</button>";
}

function platHero(say) {
 var m = S.me;
 if (tabsCan() && window.heroHead) return '<div class="hero-in">' + heroHead(greet() + "，" + esc(m.person.name) + altTag(m.person.alt), esc(whoLine())) + findBar() + "</div>";
 return '<div class="hero-in">' + (window.heroTop ? heroTop() : "") + '<div class="hi"><div class="hn"><div class="h1">' + greet() + "，" + esc(m.person.name) + altTag(m.person.alt) + '</div><div class="hsub">' + esc(whoLine()) + "</div></div></div>" + (say ? '<div class="say">' + say + "</div>" : "") + "</div>";
}

function mgrDue() {
 var m = S.me, t = today();
 if (!isMgr() || isEhs() || !m.pendingReview) return null;
 var y = Number(t.slice(0, 4)), mo = Number(t.slice(5, 7)) - 1;
 if (!mo) {
  mo = 12;
  y--;
 }
 var due = monthDue(y + "-" + ("0" + mo).slice(-2), m.reviewDay || 15);
 return {
  due,
  n: dDays(due)
 };
}

function checkSub() {
 var m = S.me, t = today();
 if (isEhs()) return m.pendingReview ? "有 " + m.pendingReview + " 份等您歸檔" : "各課執行狀況、審核、廣播";
 if (isMgr()) {
  var dm = mgrDue();
  if (!dm) return "各課執行狀況、月結審核";
  return "有 " + m.pendingReview + " 份等您審核・" + md(dm.due) + " 前核准・" + (dm.n < 0 ? "逾時 " + -dm.n + " 天" : dm.n === 0 ? "今天到期" : "剩 " + dm.n + " 天");
 }
 if (m.loading) return "正在讀取今天要做的表單…";
 var todo = (m.assigns || []).filter((function(a) {
  return a.daily && F(a.form) && !(pendingFor(a, t) || a.due.todayDone);
 })).length;
 return todo ? "今天還有 " + todo + " 張要做" : "今天的檢點都做完了";
}

function localItems() {
 var m = S.me;
 if (!m || S.share || S.dev) return [];
 var t = today(), out = [];
 try {
  var dr = lsGet(LS.DRAFT, {}), gone = 0, st = {};
  (m.depts || []).forEach((function(x) {
   st[x.id] = x.start || "";
  }));
  Object.keys(dr).forEach((function(k) {
   var d = dr[k], a = d && window.A ? A(d.key) : null;
   if (!a || !d.date || !d.noWork && !Object.keys(d.r || {}).length) return;
   var s0 = st[a.dept] || m.startPeriod || "";
   if (s0 && d.date.slice(0, 7) < s0 || window.fillMin && d.date < fillMin() + "-01") {
    delete dr[k];
    gone++;
    return;
   }
   if (d.mute) return;
   out.push({
    red: true,
    dk: k,
    per: !a.daily,
    title: "上次填到一半還沒送出：" + F(a.form).name + (a.object ? " " + a.object : ""),
    sub: md(d.date) + "（" + wk(d.date) + "）" + (d.date === t ? "・今天" : "・不是今天"),
    btn: "繼續填",
    on: "openFill(" + jsq(d.key) + "," + jsq(d.date) + ")",
    kind: "draft"
   });
  }));
  var ob = (S.outbox || []).filter((function(j) {
   return j.status !== "done" && (j.status === "error" || j.status === "auth" || Date.now() - (j.created || 0) > 10 * 6e4);
  })).length;
  if (ob) out.push({
   red: true,
   title: "手機裡還有 " + ob + " 筆沒上傳",
   sub: navigator.onLine ? "按下去馬上上傳；上傳完主管才看得到" : "目前沒有網路，連上網路會自動上傳",
   btn: "立即上傳",
   on: "flush().then(function(){render()})",
   kind: "outbox"
  });
  for (var i = 0; i < localStorage.length; i++) {
   var lk = localStorage.key(i), mm = /^ehs\.envd\.(.+)\.(\d{4}-\d\d-\d\d)$/.exec(lk || "");
   if (!mm) continue;
   var nv = Object.keys((JSON.parse(localStorage.getItem(lk)) || {}).v || {}).length;
   if (nv) out.push({
    red: true,
    title: mm[1] + "抄表還有 " + nv + " 項抄了沒送出",
    sub: md(mm[2]) + "（" + wk(mm[2]) + "）",
    btn: "去送出",
    on: "S.env=null;go('envSys',{sys:" + jsq(mm[1]) + ",date:" + jsq(mm[2]) + "})",
    kind: "envd"
   });
  }
  if (gone) lsSet(LS.DRAFT, dr);
 } catch (e) {}
 return out;
}

function lobbyItems() {
 var m = S.me;
 if (!m || S.share || S.dev) return [];
 var out = [];
 try {
  if (window.homeTasks && m.depts && m.assigns && m.months) {
   var H = homeTasks(true);
   H.tasks.concat(H.lbSubs || []).forEach((function(x) {
    if (x.lb) out.push({
     red: !!(x.red || x.urgent),
     title: x.title,
     sub: x.tag,
     btn: x.btn,
     on: x.on,
     x2: x.x2
    });
   }));
  }
 } catch (e) {
  if (window.clientErr) clientErr("程式錯誤：開 App 提醒 " + String(e && e.message || e).slice(0, 120));
 }
 localItems().forEach((function(x) {
  if (x.kind === "outbox") out.push(x);
 }));
 return out.filter((function(x) {
  return x.red;
 })).concat(out.filter((function(x) {
  return !x.red;
 })));
}

function lobbyMaybe() {
 var L = lobbyItems();
 if (!L.length || $("lobby")) return;
 var key = L.map((function(x) {
  return x.title;
 })).join("|");
 try {
  if (sessionStorage.getItem("chk_lobby") === key) return;
  sessionStorage.setItem("chk_lobby", key);
 } catch (e) {}
 var d = document.createElement("div");
 d.id = "lobby";
 d.className = "dlg lobby";
 d.setAttribute("role", "alertdialog");
 d.innerHTML = '<div class="bx"><button class="lbx" aria-label="關閉" onclick="lobbyClose()">' + ic("x", 22, 2.6) + "</button>" + '<div class="lbh">' + ic("bell", 26, 2.2) + '<b>開始之前，請先完成</b></div><div class="lbls">' + L.map((function(x, i) {
  return '<div class="lbi' + (x.red ? " red" : "") + '"><div class="lbt"><b>' + esc(x.title) + "</b><small>" + esc(x.sub) + "</small></div>" + '<button class="btn sm' + (i ? " line" : "") + '" onclick="lobbyClose();' + x.on + '">' + esc(x.btn) + "</button>" + (x.x2 ? '<button class="btn sm redline" onclick="lobbyClose();' + x.x2[1] + '">' + esc(x.x2[0]) + "</button>" : "") + "</div>";
 })).join("") + '</div><button class="btn ghost" onclick="lobbyClose()">稍後再說</button></div>';
 d.onclick = function(e) {
  if (e.target === d) lobbyClose();
 };
 document.body.appendChild(d);
}

function lobbyClose() {
 var d = $("lobby");
 if (d) d.remove();
}

var NAV_TABS = [ [ "home", "home", "首頁" ], [ "chk", "pen", "檢點" ], [ "eq", "gear", "設備" ], [ "ref", "book", "SDS／訓練" ], [ "more", "helmet", "施工／環保" ] ];

var NAV_PAGE = {
 home: "home",
 chk: "tabChk",
 eq: "tabEq",
 ref: "tabRef",
 more: "tabMore",
 set: "settings"
};

var NAV_GRP = {
 edu: {
  t: "環安衛教育訓練",
  i: "book",
  s: "課程、實體課、時數、簽到",
  m: [ "edu", "classNew", "meetNew", "eduHours", "signHist" ],
  own: "課程與教材"
 },
 files: {
  t: "查詢與匯出",
  i: "pdf",
  s: "以前的紀錄、工作履歷、補發",
  m: [ "files", "workhist", "exportData" ]
 },
 cons: {
  t: "廠商施工",
  i: "helmet",
  s: "申請案件、工具箱會議、廠商資料",
  m: [ "cons", "meet", "cnVendor" ]
 }
};

function navGroups() {
 var m = S.me, p = plat() || {
  mods: {
   check: true,
   edu: true
  }
 }, ehs = isEhs(), mgr = isMgr(), t = today(), D = isDesk(), G = {
  chk: [],
  eq: [],
  ref: [],
  more: [],
  set: []
 };
 var add = function(g, k, i, tt, s, js, o) {
  G[g].push(Object.assign({
   k,
   i,
   t: tt,
   s,
   js
  }, o || {}));
 };
 var as = m.assigns || [], bd = {
  cons: p.consTodo || 0,
  edu: p.eduReady ? "!" : p.eduUnread || 0,
  patrol: p.mods && p.mods.patrol && !p.patrolN && Number(t.slice(8)) >= 15 ? "!" : 0
 };
 if (modOn("check")) {
  var dd = m.depts.filter((function(d) {
   return as.some((function(a) {
    return a.dept === d.id && a.daily;
   }));
  })), d1 = m.depts.length === 1 ? m.depts[0].id : "", per = t.slice(0, 7);
  var due = as.filter((function(a) {
   return a.pick && a.due && (a.due.state === "overdue" || a.due.state === "soon");
  })).length;
  if (mgr || ehs) add("chk", "review", "review", "審核", ehs ? "單位負責人核准後，環安衛核准歸檔" : "同仁送審的紀錄", "go('packages')", {
   n: m.pendingReview || 0,
   u: "{0} 份"
  });
  if (ehs) add("chk", "hub", "chart", "全廠總覽", "檢點、異常、教育訓練、抄表、施工、寄信一頁看", "go('hub')");
  if (mgr && !ehs) add("chk", "unit", "chart", "本課總覽", "今天誰沒做、等您審核、異常、教育訓練一頁看", "go('unit')");
  if (!ehs) {
   if (dd.length && D) add("chk", "grid", "pen", "填寫檢點表", "", "go('sheetFill',{dept:" + JSON.stringify(dd[0].id) + ",period:" + JSON.stringify(per) + "})"); else if (D && as.some((function(a) {
    return a.pick || a.missingEquip;
   }))) add("chk", "mine", "pen", "填寫檢點表", "", "go('mine')", {
    n: due
   });
   if (!D && dd.length) add("chk", "mine", "pen", "今天的檢點", "每日檢點", "go('mine',{part:'daily'})", {
    n: mgr ? 0 : homeTasks(true).todo.length,
    u: "{0} 張"
   });
   if (!D && as.some((function(a) {
    return (a.pick || a.missingEquip) && !a.aux && !(window.eqRepKey && eqRepKey(a));
   }))) add("chk", "minePick", "clip", "定期檢查", "每月、每年的表和期限", "go('mine',{part:'pick'})", {
    n: due,
    u: "{0} 張快到期"
   });
   add("chk", "month", "cal", d1 && demoDept(d1) ? "月曆" : "月曆・補填", d1 ? demoDept(d1) ? "本月每天的紀錄" : "哪天沒填，點那天補" : "選部門看月曆、補填", d1 ? "go('month',{dept:" + JSON.stringify(d1) + ",period:" + JSON.stringify(per) + "})" : "go('months')");
   if (m.depts.some((function(d) {
    return !demoDept(d.id) && !d.mgr;
   })) && window.mineOnlyMe && mineOnlyMe()) add("chk", "flow", "up", "送審進度", "每張表填了幾天、送審走到哪", "S.mfPer=null;go('flow')", {
    n: window.sendCount ? sendCount() : 0,
    u: "上個月還沒送審",
    h: "月底"
   });
   if (dd.length) add("chk", "share", "chat", "請人代填", "休假時分享給同事代填", "go('shareMake')", {
    h: "請假"
   });
  } else add("chk", "flow", "up", "送審進度", "每一課送審、歸檔、寄信、存檔走到哪", "S.flowPer=null;go('flow')");
  if (modOn("files")) add("chk", "files", "pdf", "檔案查詢", "查自己課三年內的檢點紀錄 PDF・預覽、下載", "goMod('files')", {
   h: "查以前的紀錄"
  });
  add("chk", "workhist", "users", mgr || ehs ? "同仁工作履歷" : "我的工作履歷", "負責的表與設備、填寫、送審、異常紀錄", mgr || ehs ? "go('personPick')" : "go('personHist',{})");
  if (ehs) add("chk", "exportData", "pdf", "匯出與補發", "挑人或部門匯出 PDF：下載、存 Drive／NAS、寄信補發", "go('exportData')");
  if (!ehs && !mgr && (m.claimable || []).length) add("chk", "claim", "plus", "申請表單", "想多負責本課其他表或設備", "go('claim')", {
   h: "其他"
  });
  if (window.eqRepList && eqRepList().length) add("eq", "eqrep", "gear", "設備保養維修紀錄", "", "eqRepGo()", {
   desk: true
  });
  add("eq", "track", "warn", "異常追蹤", "還沒改善的、已結案的", "S.tk=null;go('track')", {
   n: (m.tracksOpen || 0) + (m.tracksConfirm || 0),
   u: "{0} 件"
  });
  if (mgr || ehs || as.some((function(a) {
   return a.object;
  }))) add("eq", "equips", "clip", mgr || ehs ? "設備明細" : "我的設備", "每台設備的資料、表單、紀錄", "S.eq=null;go('equips')");
  if (mgr || ehs || as.some((function(a) {
   return a.object;
  }))) add("eq", "eqhist", "cal", "設備履歷", "一台設備的保養、檢查、異常全部紀錄", "S.eq=null;go('equips',{hist:1})");
  if (mgr || ehs) add("eq", "team", "swap", "設備與分工", "哪台設備、哪張表由誰負責", "S.team=null;go('team')");
  if (mgr && !ehs) add("eq", "claimReview", "plus", "表單申請", "同仁申請負責的表、設備移轉", "S.cr=null;go('claimReview')", {
   n: (m.depts || []).reduce((function(n, d) {
    return n + (d.claimReq || 0);
   }), 0),
   u: "{0} 件"
  });
  if (mgr && !ehs) add("eq", "vendor", "pdf", "登錄廠商檢查", "廠商報告交給您時，一次登錄多台設備", "S.vd=null;go('vendor')");
 }
 var mod = function(g, k, s, u) {
  var x = modOf(k), on = modOn(k);
  if (x.hide && !on) return;
  add(g, k, x.icon, k === "chem" ? "危害性化學品（SDS）" : x.name, on ? s : "沒有權限・點這裡申請", on ? "goMod(" + JSON.stringify(k) + ")" : "permAsk(" + JSON.stringify(k) + ")", {
   n: on ? bd[k] || 0 : 0,
   u,
   lock: !on
  });
 };
 mod("ref", "chem", "查作業現場的化學品與危害");
 mod("ref", "edu", p.eduReady ? p.eduReady + " 堂全員完成・待您確認匯入 NAS" : "線上教材、測驗、實體課簽到", "{0} 則待完成");
 if (modOn("edu")) {
  if (ehs) {
   add("ref", "classNew", "users", "開實體課", "勾選同仁，App 簽到、自動登記時數", "S.cn=null;go('classNew')");
   add("ref", "meetNew", "helmet", "新進人員教育訓練", "現場掃碼簽到", "go('meetNew')");
  }
  add("ref", "eduHours", "clock", mgr || ehs ? "訓練時數" : "我的訓練時數", "近三年", "S.eh=null;go('eduHours')");
  if (mgr || ehs) add("ref", "signHist", "pdf", "簽到紀錄", "預覽、勾選下載 PDF", "meetHistGo('train')");
 }
 mod("more", "cons", "給廠商的申請連結・我承辦的案件", "{0} 件等您處理");
 if (modOn("cons")) {
  G.more[G.more.length - 1].js = "S.cnTab='c';" + G.more[G.more.length - 1].js;
  add("more", "meet", "helmet", "工具箱會議", "施工當天開工前，在現場開", "S.mh=null;go('meet')");
  if (ehs && p.consNew) add("more", "cnVendor", "users", "廠商管理", "聯絡資料、承諾書、登入碼", "S.cnTab='v';go('cons')");
 }
 mod("more", "env", "空污・水污");
 mod("more", "patrol", p.patrolN ? "本月已巡視 " + p.patrolN + " 次" : "本月還沒巡視（EF-00-012-B）");
 if (ehs && modOn("check")) add("ref", "bc", "bell", "廣播", "發通知給指定的人", "S.bc=null;go('bc')");
 if (window.xeOk && xeOk()) add("set", "xe", "chat", "問小恩", "App 怎麼用、環安衛法規，馬上回答", "xeOpen()", {
  phone: true
 });
 add("set", "support", "chat", "問題回報", "問環安衛（可附截圖），看回覆", "go('support')");
 add("set", "guide", "info", "使用教學", "每個功能怎麼用，有圖片", "go('guide')");
 add("set", "settings", "sliders", "設定", "簽名、語言、提醒與通知、登出", "go('settings')", {
  desk: true
 });
 if (window.agentOwner && agentOwner()) add("set", "agent", "spark", "小恩助理團隊", "交辦給 Claude、看做到哪（只有您看得到）", "S.agt=null;go('agent')");
 if (ehs && !S.dev) add("set", "dev", "sliders", "開發者模式", "用同仁的畫面找出卡在哪一步（只看不送出）", "S.dp=null;go('devPick')");
 Object.keys(NAV_GRP).forEach((function(id) {
  var q = NAV_GRP[id], own = null, L = [];
  Object.keys(G).forEach((function(g) {
   G[g].forEach((function(x) {
    if (q.m.indexOf(x.k) < 0 || x.lock) return;
    L.push(x);
    if (x.k === q.m[0]) own = x;
   }));
  }));
  if (!own || L.length < 3) return;
  L.forEach((function(x) {
   x.grp = id;
  }));
  if (q.own) own.t = q.own;
 }));
 if (G.more.length && G.more.every((function(x) {
  return x.lock;
 }))) {
  G.set = G.set.concat(G.more);
  G.more = [];
 }
 return G;
}

function tabsCan() {
 return !!(S.me && S.me.person && !isDesk() && !S.share && !S.pub && !S.meet && !S.cpub && lsGet(LS.TOKEN, ""));
}

var TAB_HIDE = /^(login|url|sign|privacy|proxy|psign|fill|trackFix|sheetFill|envSys|envGrid|consPub|pubDoc|eduQuiz|eduRead|meet(?!$|New$|Hist$).*)$/;

var TAB_OF = {
 home: /^(home|menu)$/,
 eq: /^(tabEq|eqrep|track|equips|eqHist|team.*|vendor|claimReview|eqNew|deptForms|nextOwners)$/,
 ref: /^(tabRef|chem.*|edu.*|class.*|bc.*|meetNew)$/,
 chk: /^(tabChk|mine|pick|month|months|flow|packages|unit|hub|shareMake|claim|files?.*|exportData|personHist|personPick|rv.*|smConfirm)$/,
 none: /^(notice|settings|sign|remind|mailPref|privacy|guide.*|support.*|sup.*|agent.*|ag[A-Z].*|dev.*|x0)$/
};

function tabOf(p) {
 p = String(p || "");
 return Object.keys(TAB_OF).filter((function(k) {
  return TAB_OF[k].test(p);
 }))[0] || "more";
}

function tabGo(k) {
 S.stack = [];
 go(k === "home" ? landing() : NAV_PAGE[k], {}, true);
}

function tabTap(k) {
 var c = lsGet("chk.coach.tabs", "");
 if (c !== "done") lsSet("chk.coach.tabs", c === "more" ? "done" : "more");
 if (window.coachClear) coachClear();
 tabGo(k);
}

function tabRoot(p) {
 return [ "tabChk", "tabEq", "tabRef", "tabMore" ].indexOf(p) >= 0;
}

function tabCount(k, G) {
 if (S.me.loading || !S.me.depts) return 0;
 if (k === "home") return modOn("check") && window.todoCount ? todoCount() : 0;
 var bang = 0, n = 0;
 G[k].forEach((function(x) {
  if (x.lock) return;
  if (x.n === "!") bang = 1; else n += Number(x.n) || 0;
 }));
 return n || (bang ? "!" : 0);
}

function tabsHtml() {
 if (!tabsCan() || TAB_HIDE.test(S.cur || S.page)) return "";
 var on = tabOf(S.cur || S.page), G = null;
 try {
  G = S.me.loading ? null : navGroups();
 } catch (e) {
  if (window.errLog) errLog("tabs", e);
 }
 return '<nav class="tabs" aria-label="主要功能">' + NAV_TABS.filter((function(x) {
  return (modOn("check") || x[0] !== "chk" && x[0] !== "eq") && (x[0] !== "more" || !G || G.more.length);
 })).map((function(x) {
  var n = G ? tabCount(x[0], G) : 0;
  return '<button class="tabi' + (x[0] === on ? " on" : "") + '" data-tab="' + x[0] + '"' + (x[0] === on ? ' aria-current="page"' : "") + ' onclick="tabTap(' + jsq(x[0]) + ')"><span class="tabc">' + ic(x[1], 25, 2.2) + (n ? '<i class="tbadge">' + esc(n > 99 ? "99+" : String(n)) + "</i>" : "") + "</span><small>" + esc(x[2]) + "</small></button>";
 })).join("") + "</nav>";
}

function navSplit(L) {
 var out = [], at = {};
 L.forEach((function(x) {
  if (!x.grp) return out.push(x);
  if (!at[x.grp]) out.push(at[x.grp] = {
   id: x.grp,
   kids: []
  });
  at[x.grp].kids.push(x);
 }));
 return out;
}

function navGrpN(kids) {
 var n = 0, b = 0;
 kids.forEach((function(x) {
  if (x.n === "!") b = 1; else n += Number(x.n) || 0;
 }));
 return n || (b ? "!" : 0);
}

function navToggle(k) {
 S.navX = S.navX === k ? "" : k;
 [].forEach.call(document.querySelectorAll(".nvg"), (function(d) {
  var op = d.getAttribute("data-grp") === S.navX;
  d.classList.toggle("open", op);
  d.querySelector(".nvh").setAttribute("aria-expanded", op);
 }));
}

function navList(L, g) {
 var h = "", open = false;
 var row = function(x) {
  var word = !!x.n && x.n !== "!" && !!x.u && x.u.indexOf("{0}") < 0;
  var n = word || x.n === "!" ? "!" : x.n ? esc((x.u || "{0}").replace("{0}", x.n)) : "";
  return '<button class="li' + (x.lock ? " off" : "") + '" data-nav="' + x.k + '" onclick="' + esc(x.js) + '"><span class="navi">' + ic(x.i, 24, 2.2) + '</span><span class="mn"><span class="nm">' + esc(x.t) + "</span>" + (x.s ? '<span class="mt' + (word ? " ngt" : "") + '">' + esc(word ? x.u : x.s) + "</span>" : "") + "</span>" + (n ? '<i class="navn">' + n + "</i>" : "") + '<span class="chev">' + ic(x.lock ? "lock" : "right", 18) + "</span></button>";
 };
 navSplit(L.filter((function(x) {
  return !x.desk;
 }))).forEach((function(x) {
  var hd = x.kids ? x.kids[0].h : x.h;
  if (hd) {
   if (open) h += "</div>";
   open = false;
   h += '<div class="sec nsec">' + esc(hd) + "</div>";
  }
  if (!open) {
   h += '<div class="list navl g-' + (g || "more") + '">';
   open = true;
  }
  if (!x.kids) {
   h += row(x);
   return;
  }
  var q = NAV_GRP[x.id], op = S.navX === x.id, n = navGrpN(x.kids);
  h += '<div class="nvg' + (op ? " open" : "") + '" data-grp="' + x.id + '"><button class="li nvh" aria-expanded="' + op + '" onclick="navToggle(' + jsq(x.id) + ')"><span class="navi">' + ic(q.i, 24, 2.2) + '</span><span class="mn"><span class="nm">' + esc(q.t) + '</span><span class="mt">' + esc(q.s) + "</span></span>" + (n ? '<i class="navn">' + esc(String(n)) + "</i>" : "") + '<span class="chev">' + ic("right", 18, 2.6) + '</span></button><div class="nvk">' + x.kids.map(row).join("") + "</div></div>";
 }));
 return h ? h + (open ? "</div>" : "") : '<div class="empty">這裡目前沒有您的功能</div>';
}

[ "chk", "eq", "ref", "more" ].forEach((function(g) {
 PLAT_PAGES[NAV_PAGE[g]] = function() {
  var ttl = NAV_TABS.filter((function(x) {
   return x[0] === g;
  }))[0][2];
  setTitle(ttl);
  if (!S.me) {
   $("app").innerHTML = loading("載入中…");
   return;
  }
  var n = g === "eq" && window.eqRepList ? eqRepList().length : 0;
  var sub = {
   chk: "每日、定期、送審",
   eq: n ? "您負責 " + n + " 台設備" : "異常、設備資料",
   ref: "化學品安全資料、教育訓練",
   more: "廠商施工、空污水污數據"
  }[g];
  S.hero = '<div class="hero-in thero">' + heroHead(esc(ttl), esc(sub), true) + "</div>";
  $("app").innerHTML = (n ? eqRepBtns() : "") + navList(navGroups()[g], g);
 };
}));

PLAT_PAGES.menu = function() {
 setTitle("員和環安衛系統");
 var m = S.me;
 if (!m) {
  $("app").innerHTML = loading("載入中…");
  return;
 }
 if (!S.pf && window.prefetch) setTimeout(prefetch, pfWait());
 var p = plat() || {
  mods: {
   check: true,
   edu: true
  },
  eduUnread: 0
 };
 S.hero = platHero("今天要做什麼？");
 var subs = {
  check: checkSub(),
  env: "空污・水污",
  cons: p.consTodo ? p.consTodo + " 件等您處理" : "給廠商的申請連結・我承辦的案件",
  edu: p.eduReady ? p.eduReady + " 堂全員完成・待您確認匯入 NAS" : p.eduUnread ? (p.eduTodo || [])[0] && (!window.I18N || I18N.lang() === "zh") ? p.eduTodo[0].title + (p.eduUnread > 1 ? "・共 " + p.eduUnread + " 則" : "") : p.eduUnread + " 則待完成" : "教育訓練與衛教文宣",
  chem: "查作業現場的化學品與危害",
  files: "查自己課三年內的檢點紀錄 PDF・預覽、下載",
  patrol: p.patrolN ? "本月已巡視 " + p.patrolN + " 次" : "本月還沒巡視（EF-00-012-B）"
 };
 var tc = window.todoCount ? todoCount() : 0;
 var badge = {
  check: tc || (mgrDue() && mgrDue().n <= 3 ? "!" : 0),
  cons: p.consTodo || 0,
  edu: p.eduReady ? "!" : p.eduUnread,
  patrol: p.mods && p.mods.patrol && !p.patrolN && Number(today().slice(8)) >= 15 ? "!" : 0
 };
 var h = '<div class="mcards">' + MODS.filter((function(x) {
  return !x.hide || modOn(x.key);
 })).map((function(x) {
  var on = modOn(x.key);
  return '<button class="mcard' + (on ? "" : " locked") + '" style="--c:' + x.color + '" onclick="' + (on ? "goMod(" + jsq(x.key) + ")" : "permAsk(" + jsq(x.key) + ")") + '">' + '<span class="mi">' + ic(x.icon, 30, 2.1) + '</span><span class="mx"><b>' + esc(x.name) + "</b><small>" + esc(on ? subs[x.key] : "沒有權限・點這裡申請") + "</small></span>" + (on ? (badge[x.key] ? '<span class="mb">' + badge[x.key] + "</span>" : "") + ic("chev", 20, 2.6) : ic("lock", 20, 2.4)) + "</button>";
 })).join("") + "</div>";
 h = pushCard() + h;
 if (window.sharedBlock) h = sharedBlock() + h;
 h += agentCard();
 h += supportCard();
 h += devCard();
 h += '<div class="ver">v' + APP_VERSION + "</div>";
 $("app").innerHTML = h;
};

function permAsk(k) {
 var x = modOf(k);
 if (!x) return;
 var d = $("pDlg");
 if (d) d.remove();
 d = document.createElement("div");
 d.id = "pDlg";
 d.className = "dlg";
 d.setAttribute("role", "alertdialog");
 d.innerHTML = '<div class="bx">' + ic("lock", 36, 2.2) + "<b>您沒有「" + esc(x.name) + "」權限</b><p>請先向單位負責人申請，再按「申請開通」。</p>" + '<button class="btn" id="pGo" onclick="permReq(' + jsq(k) + ')">申請開通</button><button class="btn ghost" onclick="$(\'pDlg\').remove()">取消</button></div>';
 d.onclick = function(e) {
  if (e.target === d) d.remove();
 };
 document.body.appendChild(d);
}

function permReq(k) {
 var b = $("pGo");
 b.disabled = true;
 b.innerHTML = '<span class="spin"></span>送出中…';
 api("permReq", {
  mod: k
 }).then((function(r) {
  var d = $("pDlg");
  if (d) d.remove();
  toast(r.already ? "您已經有這個權限，重新打開 App 就會出現" : r.denied ? "環安衛中心沒有開通這個功能給您，不用再申請；有需要請直接洽環安衛中心" : r.dup ? "您 " + md(r.dup) + " 已經申請過了，環安衛中心會處理，不用再按" : "已通知環安衛中心，開通後重新打開 App 就能用", r.denied ? "" : "ok", 5e3);
  if (r.already) refreshMe();
 })).catch((function(e) {
  b.disabled = false;
  b.textContent = "申請開通";
  toast(esc(e.message), "err", 4e3);
 }));
}

function lockedBox(k) {
 return '<div class="box warn"><div class="r">' + ic("lock", 22) + '<div class="bt"><b>您沒有「' + esc(modOf(k).name) + '」權限</b><div class="m">請先向單位負責人申請。</div></div></div>' + '<button class="btn" onclick="permAsk(' + jsq(k) + ')">申請開通</button></div>';
}

var PDFV = null;

function pdfClose() {
 if (PDFV) {
  PDFV.remove();
  PDFV = null;
 }
}

document.addEventListener("keydown", (function(e) {
 if (e.key === "Escape" && PDFV) pdfClose();
}));

function pdfShow(get) {
 var ipad = navigator.maxTouchPoints > 1 && /Mac|iPad/.test(navigator.platform || "");
 var inl = navigator.pdfViewerEnabled !== false, desk = inl && !ipad && window.innerWidth >= 900, w = null, me = null, wait = "PDF 讀取中，約 5～10 秒…";
 if (desk) {
  pdfClose();
  me = PDFV = document.createElement("div");
  me.className = "pview pdfv";
  me.setAttribute("role", "dialog");
  me.setAttribute("aria-label", "PDF");
  me.innerHTML = '<div class="pdfh"><b data-raw="1"></b><span class="pdfk"></span><button class="btn ghost sm" onclick="pdfClose()">關閉</button></div><div class="pdfb">' + loading(wait) + "</div>";
  document.body.appendChild(me);
 } else if (inl) {
  w = window.open("", "_blank");
  toast(wait);
  try {
   w.document.write('<!doctype html><meta name="viewport" content="width=device-width"><title>PDF</title><body style="margin:0;height:90vh;display:grid;place-items:center;text-align:center;font:700 20px/1.6 sans-serif;color:#14233C;background:#EEF2F7">' + esc(window.I18N ? I18N.tr(wait) : wait));
   w.document.close();
  } catch (e) {}
 } else busyOn("PDF 下載中…", "好了會存到「下載」資料夾");
 return get().then((function(r) {
  var blob = new Blob([ b64bytes(r.data || r.base64) ], {
   type: "application/pdf"
  }), name = String(r.name || "PDF").replace(/(\.pdf)?$/i, ".pdf");
  if (!inl) {
   busyOff();
   saveFile(blob, name);
   return toast("PDF 已下載，請到「下載」資料夾打開", "ok", 5e3);
  }
  var url = URL.createObjectURL(blob);
  if (!desk) {
   if (w && !w.closed) w.location = url; else saveFile(blob, name);
   return;
  }
  if (PDFV !== me) return;
  me.querySelector("b").textContent = name;
  me.querySelector(".pdfk").innerHTML = '<button class="btn ghost sm" id="pdfDl">下載</button><button class="btn ghost sm" id="pdfTab">另開分頁</button>';
  $("pdfDl").onclick = function() {
   saveFile(blob, name);
  };
  $("pdfTab").onclick = function() {
   window.open(url, "_blank");
  };
  me.querySelector(".pdfb").innerHTML = '<iframe title="PDF" src="' + url + '"></iframe>';
 })).catch((function(e) {
  if (w) w.close();
  if (!inl) busyOff();
  if (desk) {
   if (PDFV === me) me.querySelector(".pdfb").innerHTML = '<div style="max-width:560px">' + errBox("PDF 打不開", e.message) + "</div>";
   return;
  }
  toast(esc(e.message), "err", 5e3);
 }));
}

function copyText(txt, okMsg) {
 var done = function() {
  toast(okMsg || "已複製", "ok");
 };
 var old = function() {
  var el = document.createElement("textarea");
  el.value = txt;
  el.setAttribute("readonly", "");
  el.style.position = "fixed";
  el.style.opacity = "0";
  document.body.appendChild(el);
  el.select();
  var ok = false;
  try {
   ok = document.execCommand("copy");
  } catch (e) {}
  el.remove();
  if (ok) done(); else linkDlg("", txt);
 };
 if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, old); else old();
}

function shareLink(text, url) {
 if (navigator.share) navigator.share({
  text: text + "\n" + url
 }).catch((function(e) {
  if (!e || e.name !== "AbortError") linkDlg(text, url);
 })); else copyText(text + "\n" + url, "已複製，可以貼到 LINE");
}

function linkDlg(text, url, open) {
 var all = text ? text + "\n" + url : url, late = function() {
  toast("手機沒有放行，請長按網址選「拷貝」", "err", 4e3);
 };
 var copy = function(t, msg) {
  var old = function() {
   var el = $("lkUrl"), ok = false;
   if (el) {
    el.value = t;
    el.removeAttribute("readonly");
    el.focus();
    el.select();
    el.setSelectionRange(0, t.length);
    try {
     ok = document.execCommand("copy");
    } catch (e) {}
    el.value = url;
    el.setAttribute("readonly", "");
    el.blur();
   }
   if (ok) toast(msg, "ok"); else late();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then((function() {
   toast(msg, "ok");
  }), old); else old();
 };
 dlg("<b>連結好了</b>" + (text ? '<p style="white-space:pre-line">' + esc(text) + "</p>" : "") + '<textarea id="lkUrl" class="inp" rows="3" readonly onclick="this.select()" style="width:100%;font-size:13px;word-break:break-all">' + esc(url) + "</textarea>", [], true);
 var box = $("pDlg").querySelector(".dbtns"), add = function(label, cls, fn) {
  var b = document.createElement("button");
  b.className = "btn" + (cls ? " " + cls : "");
  b.textContent = label;
  b.onclick = fn;
  box.appendChild(b);
 };
 if (navigator.share) add("傳到 LINE 或其他 App", "", (function() {
  navigator.share({
   text: all
  }).catch((function(e) {
   if (!e || e.name !== "AbortError") copy(all, "已複製，可以貼到 LINE");
  }));
 }));
 add("複製連結", navigator.share ? "ghost" : "", (function() {
  copy(all, "已複製，可以貼到 LINE");
 }));
 if (open) add("打開看看", "ghost", (function() {
  openUrl(url);
 }));
 add("關閉", "ghost", (function() {
  var d = $("pDlg");
  if (d) d.remove();
 }));
}

function openUrl(url) {
 url = String(url || "").trim();
 if (!/^(https?:|mailto:|tel:)/i.test(url)) return toast("這個連結格式不對，請洽環安衛中心", "err", 3500);
 if (!/^http/i.test(url)) {
  location.href = url;
  return;
 }
 var w = window.open(url, "_blank");
 if (w) w.opener = null; else location.href = url;
}

function openAir(url, gas, nav) {
 try {
  if (gas && /^https:\/\/script\.google\.com\//.test(gas) && !localStorage.getItem("ehs.gas_url")) localStorage.setItem("ehs.gas_url", gas);
 } catch (e) {}
 (nav || function(u) {
  location.href = u;
 })(url);
}

PLAT_PAGES.env = function() {
 setTitle("環保數據");
 if (!modOn("env")) {
  $("app").innerHTML = lockedBox("env");
  return;
 }
 if (!S.envL) {
  $("app").innerHTML = loading("讀取中…");
  apiR("envMe", {}, {
   fresh: function(r) {
    if (S.envL) S.envL = r.systems;
   }
  }).then((function(r) {
   S.envL = r.systems;
   if (S.page === "env") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到環保數據", e.message) + '<button class="btn navy" onclick="render()">再試一次</button>';
  }));
  return;
 }
 var col = {
  空污: "#1C5FB0",
  水污: "#0E7490"
 }, icn = {
  空污: "wind",
  水污: "drop"
 };
 var due = ((S.me || {}).envDue || []).map((function(x) {
  var mo = Number(x.period.slice(5)), miss = (x.missing || []).length;
  return '<button class="li" onclick="S.envM=null;go(\'envMonth\',{sys:' + jsq(x.sys) + ",period:" + jsq(x.period) + '})"><span class="mn"><span class="nm">' + esc(x.need === "confirm" ? x.name + " " + mo + " 月抄表紀錄等您確認" : "送出 " + x.name + " " + mo + " 月抄表紀錄") + '</span><span class="mt">' + esc(x.need === "confirm" ? "確認後歸檔" : miss ? miss + " 個平日沒抄，可以先補填再送出" : "每天都有抄，檢查一下就可以送出") + "</span></span>" + pill("warn", "", "未完成") + "</button>";
 })).join("");
 $("app").innerHTML = (due ? '<div class="sec">未完成</div><div class="list">' + due + '</div><div class="sec">抄表</div>' : "") + '<div class="mcards">' + S.envL.map((function(x) {
  var off = !x.url && !x.n, sub = x.url ? "開啟員和環保系統（抄法不變）" : x.n ? x.n + " 項・" + (x.layers === 3 ? "抄表 → 主管確認 → 環安衛確認" : "抄表 → 環安衛確認") : "項目還沒設定";
  return '<button class="mcard' + (off ? " locked" : "") + '" style="--c:' + (col[x.sys] || "#3D4754") + '"' + (off ? " disabled" : ' onclick="' + (x.url ? "openAir(" + jsq(x.url) + "," + jsq(x.gas || "") + ")" : "S.env=null;go('envSys',{sys:" + jsq(x.sys) + "})") + '"') + '><span class="mi">' + ic(icn[x.sys] || "clip", 30, 2.1) + '</span><span class="mx"><b>' + esc(x.name) + "</b><small>" + esc(sub) + "</small></span>" + ic(x.url ? "ext" : "chev", 20, 2.4) + "</button>" + (x.trial ? '<button class="mcard" style="--c:#0F766E" onclick="S.env=null;go(\'envSys\',{sys:' + jsq(x.sys) + '})"><span class="mi">' + ic("pen", 28, 2.1) + '</span><span class="mx"><b>' + esc(x.name) + "・新版試用</b><small>12/1 切換前只有環安衛看得到；正式紀錄仍以上面的舊系統為準</small></span>" + ic("chev", 20, 2.4) + "</button>" : "");
 })).join("") + '</div><div class="muted upnote">空污目前開啟原本的「員和環保系統」；之後會整合進本系統。</div>';
};

function envNorm(v) {
 return String(v == null ? "" : v).replace(/[０-９]/g, (function(c) {
  return String.fromCharCode(c.charCodeAt(0) - 65248);
 })).replace(/[．。]/g, ".").replace(/[,，\s]/g, "");
}

function envNum(v) {
 var t = envNorm(v);
 return /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
}

function envNaN(it, v) {
 return (it.type === "累計" || it.type === "數值" || it.type === "存量") && envNorm(v) !== "" && !isFinite(envVal(it, v));
}

function envQtyNorm(v) {
 return String(v == null ? "" : v).replace(/[０-９]/g, (function(c) {
  return String.fromCharCode(c.charCodeAt(0) - 65248);
 })).replace(/[×xX＊]/g, "*").replace(/＋/g, "+").replace(/[．。]/g, ".").replace(/[\s,，]|kg|KG|公斤/g, "");
}

function envQty(v) {
 var t = envQtyNorm(v);
 if (!/^\d+(\.\d+)?([*+]\d+(\.\d+)?)*$/.test(t)) return NaN;
 var sum = 0;
 t.split("+").forEach((function(term) {
  sum += term.split("*").reduce((function(a, x) {
   return a * Number(x);
  }), 1);
 }));
 return Math.round(sum * 1e3) / 1e3;
}

function envVal(it, v) {
 return it && it.type === "存量" ? envQty(v) : envNum(v);
}

function envQtyShow(v) {
 return envQtyNorm(v).replace(/\*/g, "×").replace(/\+/g, "＋");
}

function envCtl(it, v) {
 var q = envQty(v);
 return it.ctl && isFinite(q) ? Math.round(q / it.ctl * 100) / 100 : NaN;
}

function envOdd(it, E) {
 if (it.type !== "累計") return "";
 var l = E.d.last[it.code], v = envNum(E.v[it.code]);
 if (!l || !isFinite(v)) return "";
 var lv = Number(l.val);
 if (v < lv) return "比上次讀數 " + l.val + " 小：是抄錯了，還是換了新表？請再看一次表頭";
 if (lv > 0 && v >= lv * 10) return "比上次讀數 " + l.val + " 大 10 倍以上：是不是多打了一位數或少了小數點？";
 return "";
}

function envOver(it, v, use) {
 if (it.type === "勾選") return v === "x";
 if (it.type === "選項") return it.opts.length && v !== "" && v !== it.opts[0];
 var n = it.type === "累計" ? use : envVal(it, v);
 if (it.type === "累計" && S.env && envOdd(it, S.env)) return true;
 return isFinite(n) && (it.min !== null && n < it.min || it.max !== null && n > it.max);
}

function envFx(f) {
 f = String(f || "").replace(/\s/g, "");
 return /^([^*\/+]+)([*\/+])([^*\/+]+)$/.exec(f) || /^([\w]+(?:-[\w]+)?)(-)([\w]+(?:-[\w]+)?)$/.exec(f);
}

function envFxRun(it, get) {
 var m = envFx(it.formula);
 if (!m) return "";
 var g = function(c) {
  return /^\d+(\.\d+)?$/.test(c) ? Number(c) : get(c);
 }, a = g(m[1]), b = g(m[3]);
 var r = m[2] === "/" ? b ? a / b : NaN : m[2] === "*" ? a * b : m[2] === "+" ? a + b : a - b;
 return isFinite(r) ? String(Math.round(r * 1e3) / 1e3) : "";
}

function envCalc(it, E) {
 var cum = {};
 E.d.items.forEach((function(x) {
  if (x.type === "累計") cum[x.code] = 1;
 }));
 return envFxRun(it, (function(c) {
  var u = cum[c] ? envUse(c, E) : NaN;
  return isFinite(u) ? u : envNum(E.v[c]);
 }));
}

function envDeps(calc, code) {
 return (calc || []).filter((function(c) {
  var m = envFx(c.formula);
  return m && (m[1] === code || m[3] === code);
 }));
}

function envDepTxt(calc, it, v) {
 if (v === "" || v == null || !isFinite(envNum(v))) return "";
 return envDeps(calc, it.code).map((function(c) {
  var r = envFxRun(c, (function(k) {
   return k === it.code ? envNum(v) : NaN;
  }));
  return r === "" ? "" : (c.metric || c.name) + " " + envFmt(c, r) + (c.unit ? " " + c.unit : "");
 })).filter(String).join("・");
}

function envUse(code, E) {
 var l = E.d.last[code], v = envNum(E.v[code]);
 return l && isFinite(v) ? Math.round((v - Number(l.val)) * 1e3) / 1e3 : NaN;
}

function envDraftKey(E) {
 return "ehs.envd." + E.sys + "." + E.date;
}

function envDraftSave(E) {
 try {
  localStorage.setItem(envDraftKey(E), JSON.stringify({
   v: E.v,
   n: E.n
  }));
 } catch (e) {}
}

function envDraftLoad(E) {
 try {
  var o = JSON.parse(localStorage.getItem(envDraftKey(E)) || "null");
  if (o) {
   E.v = o.v || {};
   E.n = o.n || {};
  }
 } catch (e) {}
}

function envDraftDrop(E) {
 try {
  localStorage.removeItem(envDraftKey(E));
 } catch (e) {}
}

function envPend(E) {
 var m = {};
 (S.outbox || []).filter((function(j) {
  return j.action === "envSubmit" && j.body && j.body.sys === E.sys && j.body.date === E.date && (j.status === "pending" || j.status === "auth");
 })).forEach((function(j) {
  Object.keys(j.body.values || {}).forEach((function(k) {
   m[k] = j.body.values[k];
  }));
 }));
 return m;
}

function envSent(E, code) {
 var p = envPend(E);
 return p[code] !== undefined ? p[code] : E.d.values[code] ? E.d.values[code].expr || E.d.values[code].val : undefined;
}

function envHas(E, code) {
 return E.v[code] !== undefined || envSent(E, code) !== undefined;
}

function envFmt(it, v) {
 if (it && it.type === "勾選" && (v === "ok" || v === "x")) return v === "ok" ? "✓ 正常" : "✕ 異常";
 if (it && it.type === "存量" && v !== undefined && v !== null && v !== "") {
  var q = envQty(v);
  return isFinite(q) ? /[*+]/.test(envQtyNorm(v)) ? envQtyShow(v) + "＝" + q : String(q) : String(v);
 }
 if (v === undefined || v === null || v === "" || !isFinite(Number(v))) return v == null ? "" : String(v);
 return it.fmt === "小數2位" ? Number(v).toFixed(2) : it.fmt === "小數1位" ? Number(v).toFixed(1) : String(v);
}

function envDec(it) {
 return it.fmt === "小數2位" ? 2 : it.fmt === "小數1位" ? 1 : 0;
}

function envProcs(d) {
 var o = [], seen = {};
 d.items.forEach((function(it) {
  var g = it.group || "其他";
  if (!seen[g]) {
   seen[g] = 1;
   o.push(g);
  }
 }));
 return o;
}

function envQ(E) {
 return E.q || (E.q = {
  view: "home",
  proc: "",
  idx: -1,
  buf: ""
 });
}

function envStopHint(it, v) {
 return it.stop && v !== "" && Number(v) === 0;
}

function envQuick(E) {
 var q = envQ(E);
 if (q.view === "list") return envQList(E);
 if (q.view === "key") return envQKey(E);
 if (q.view === "confirm") return envQConfirm(E);
 var d = E.d, lock = ENV_LK.indexOf(d.status) >= 0, items = d.items, done = items.filter((function(it) {
  return envHas(E, it.code);
 })).length;
 var local = Object.keys(E.v).length, sent = items.filter((function(it) {
  return E.v[it.code] === undefined && envSent(E, it.code) !== undefined;
 })).length, pct = items.length ? Math.round(done / items.length * 100) : 0;
 var wind = items.filter((function(it) {
  return /風速/.test(it.metric || it.name) && !envHas(E, it.code);
 }));
 var h = outboxBlock() + envOtherDrafts(E) + (d.trial ? '<div class="box warn"><div class="r">' + ic("info", 22) + '<div class="bt"><b>試用中（12/1 切換前）</b><div class="m">正式紀錄仍以原本的員和環保系統為準。切換當天兩邊合併：同一天同一項以舊系統為準，舊系統沒有的保留這裡抄的。</div></div></div></div>' : "") + '<div class="card"><div class="mr"><b>' + esc(md(E.date) + "（" + wk(E.date) + "）") + '</b><label class="btn ghost sm eqd">' + ic("cal", 18, 2.2) + '換日期<input type="date" max="' + today() + '" value="' + E.date + '" onchange="envDate(this.value)"></label></div>' + '<div class="eqp"><b>' + done + "</b><span>／" + items.length + " 項</span><i>" + pct + '%</i></div><div class="eqbar' + (done === items.length ? " ok" : "") + '"><i style="width:' + pct + '%"></i></div>' + (sent || local ? '<div class="muted sm2">' + (sent ? "已送出 " + sent + " 項" : "") + (sent && local ? "・" : "") + (local ? "手機上還有 " + local + " 項沒送" : "") + "</div>" : "") + (lock ? '<div class="box warn"><div class="r">' + ic("lock", 22) + '<div class="bt"><div class="m">這個月已送出確認（' + esc(d.status) + "），不能再改。</div></div></div></div>" : "") + "</div>";
 if (wind.length && done) h += '<div class="box info"><div class="r">' + ic("wind", 22) + '<div class="bt"><b>風速還有 ' + wind.length + ' 項沒量</b><div class="m">' + esc(wind.slice(0, 4).map((function(it) {
  return it.dev || it.code;
 })).join("、") + (wind.length > 4 ? " 等" : "")) + "。今天沒量就留空白，不要補數字。</div></div></div></div>";
 var air = E.sys === "空污";
 h += '<div class="sec">' + (air ? "選擇製造程序" : "選擇區塊（抄完一項自動跳下一項）") + '</div><div class="mcards">' + envProcs(d).map((function(g) {
  var its = items.filter((function(it) {
   return (it.group || "其他") === g;
  })), n = its.filter((function(it) {
   return envHas(E, it.code);
  })).length, cats = {};
  its.forEach((function(it) {
   cats[it.cat || ""] = (cats[it.cat || ""] || 0) + 1;
  }));
  return '<button class="mcard' + (n === its.length ? " eqdone" : "") + '" style="--c:#1C5FB0" onclick="envProc(' + jsq(g) + ')"><span class="mi eqg">' + esc(air ? g : g.slice(0, 2)) + '</span><span class="mx"><b>' + esc(g + (air ? " 製造程序" : "")) + "</b><small>" + esc(Object.keys(cats).map((function(k) {
   return (k || "其他") + " " + cats[k];
  })).join("・")) + '</small></span><span class="eqn">' + n + "/" + its.length + "</span>" + ic("chev", 20, 2.4) + "</button>";
 })).join("") + "</div>";
 h += '<div class="btns"><button class="btn ghost" onclick="go(\'envMonth\',{sys:' + jsq(E.sys) + ",period:" + jsq(E.date.slice(0, 7)) + '})">' + ic("cal", 18, 2.2) + "本月紀錄</button>" + (window.innerWidth >= 900 && envGridOk(d) ? '<button class="btn ghost" onclick="S.envG=null;go(\'envGrid\',{sys:' + jsq(E.sys) + ",period:" + jsq(E.date.slice(0, 7)) + '})">' + ic("grid", 18, 2.2) + "整月表格（補登）</button>" : '<button class="btn ghost" onclick="goMenu()">' + ic("grid", 18, 2.2) + "回首頁</button>") + "</div>" + '<div class="eqsp"></div>';
 $("app").innerHTML = h;
 if (!lock) bar('<button class="btn"' + (local ? "" : " disabled") + " onclick=\"envQ(S.env).view='confirm';render()\">" + ic("check", 22, 2.6) + esc(local ? "送出 " + local + " 項" : done === items.length ? "今天已全部送出" : sent ? "其餘項目還沒抄" : "還沒抄") + "</button>");
}

var ENV_LK = [ "待主管確認", "待環安衛確認", "已歸檔" ];

function envOtherDrafts(E) {
 var pre = "ehs.envd." + E.sys + ".", o = [];
 try {
  for (var i = 0; i < localStorage.length; i++) {
   var k = localStorage.key(i);
   if (k.indexOf(pre) !== 0 || k === envDraftKey(E)) continue;
   var n = Object.keys((JSON.parse(localStorage.getItem(k)) || {}).v || {}).length;
   if (n) o.push([ k.slice(pre.length), n ]);
  }
 } catch (e) {}
 if (!o.length) return "";
 o.sort((function(a, b) {
  return a[0] < b[0] ? -1 : 1;
 }));
 return '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>還有別天抄了沒送</b><div class="m">' + o.map((function(x) {
  return '<button class="lnk" onclick="envDate(' + jsq(x[0]) + ')">' + esc(md(x[0]) + "（" + x[1] + " 項）") + "</button>";
 })).join("、") + "</div></div></div></div>";
}

function envDate(v) {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || v > today()) return toast("日期不正確", "err");
 S.env = null;
 go("envSys", {
  sys: S.arg.sys,
  date: v
 }, true);
}

function subBack() {
 if (S.cur !== "envSys" || !S.env || !S.env.d) return false;
 var q = envQ(S.env);
 if (q.view === "key") {
  q.view = q.proc ? "list" : "home";
  render();
  return true;
 }
 if (q.view === "list" || q.view === "confirm") {
  q.view = "home";
  render();
  return true;
 }
 return false;
}

function envProc(g) {
 var q = envQ(S.env);
 ENVSNAP.home = pgSnap();
 q.proc = g;
 q.view = "list";
 window.scrollTo(0, 0);
 render();
}

function envQList(E) {
 var q = envQ(E), its = E.d.items.filter((function(it) {
  return (it.group || "其他") === q.proc;
 })), c0 = null, h = '<div class="card"><div class="mr"><b>' + esc(q.proc + (E.sys === "空污" ? " 製造程序" : "") + "・" + md(E.date)) + '</b><button class="btn ghost sm" onclick="goMenu()">' + ic("grid", 18, 2.2) + "回首頁</button></div></div>";
 its.forEach((function(it) {
  if (it.cat !== c0) {
   if (c0 !== null) h += "</div>";
   c0 = it.cat;
   var cs = its.filter((function(x) {
    return x.cat === c0;
   }));
   h += '<div class="sec">' + esc((c0 || "項目") + "　" + cs.filter((function(x) {
    return envHas(E, x.code);
   })).length + "/" + cs.length) + '</div><div class="list">';
  }
  var loc = E.v[it.code] !== undefined, v = loc ? E.v[it.code] : envSent(E, it.code), has = v !== undefined;
  var use = it.type === "累計" && has ? envUseOf(it, E, v) : NaN, over = has && envOverQ(it, E, v), rng = envRng(it);
  h += '<button class="li eqi' + (has ? " done" : "") + '" onclick="envKey(' + E.d.items.indexOf(it) + ')"><span class="eqc">' + (has ? ic("check", 18, 3) : "") + '</span><span class="mn"><span class="nm">' + esc((it.dev || it.code) + "・" + (it.metric || it.name)) + "</span>" + '<span class="mt">' + esc(String(it.name).replace(it.dev, "").replace(it.metric, "").trim() + (rng ? "・" + rng : "")) + '</span></span><span class="eqv' + (over ? " bad" : "") + '">' + (has ? esc(envFmt(it, v) + (it.unit ? " " + it.unit : "")) + (isFinite(use) ? "<small>用量 " + esc(use) + "</small>" : envStopHint(it, v) ? "<small>停機</small>" : envDepTxt(E.d.calc, it, v) ? "<small>" + esc(envDepTxt(E.d.calc, it, v)) + "</small>" : "") + (loc ? "" : '<small class="okt">已送出</small>') : '<span class="muted">未填</span>') + "</span></button>";
 }));
 if (c0 !== null) h += "</div>";
 var sameN = its.filter((function(it) {
  return it.type === "存量" && !envHas(E, it.code) && E.d.last[it.code];
 })).length;
 var okN = its.filter((function(it) {
  return envChoice(it) && !envHas(E, it.code);
 })).length;
 if (okN && ENV_LK.indexOf(E.d.status) < 0) h = h.replace('<div class="sec">', '<button class="btn ghost" id="envAllOk" style="width:100%;margin:8px 0" onclick="envAllOk()">' + ic("check", 20, 2.6) + "其餘 " + okN + ' 項全部正常（有異常的再點進去改）</button><div class="sec">');
 if (sameN && ENV_LK.indexOf(E.d.status) < 0) h = h.replace('<div class="sec">', '<button class="btn ghost" id="envSameAll" style="width:100%;margin:8px 0" onclick="envSameAll()">' + ic("check", 20, 2.6) + "其餘 " + sameN + ' 項跟上次一樣（有變的再點進去改）</button><div class="sec">');
 $("app").innerHTML = h + '<div class="eqsp"></div>';
 var local = Object.keys(E.v).length;
 bar('<button class="btn"' + (local ? "" : " disabled") + " onclick=\"envQ(S.env).view='confirm';render()\">" + ic("check", 22, 2.6) + esc(local ? "送出 " + local + " 項" : "還沒有要送的") + "</button>");
}

function envRng(it) {
 return it.min !== null || it.max !== null ? (it.type === "累計" ? "日用量 " : "標準 ") + (it.min !== null ? it.min : "") + "～" + (it.max !== null ? it.max : "") + (it.unit ? " " + it.unit : "") : "";
}

function envUseOf(it, E, v) {
 var l = E.d.last[it.code], n = envNum(v);
 return l && isFinite(n) && n >= Number(l.val) ? Math.round((n - Number(l.val)) * 1e3) / 1e3 : NaN;
}

function envLow(it, E, v) {
 var l = E.d.last[it.code], n = envNum(v);
 return it.type === "累計" && l && isFinite(n) && n < Number(l.val);
}

function envOverQ(it, E, v) {
 if (it.type === "勾選") return v === "x";
 if (it.type === "選項") return !!(it.opts && it.opts.length && v !== it.opts[0]);
 if (envStopHint(it, v)) return false;
 var n = it.type === "累計" ? envUseOf(it, E, v) : envVal(it, v);
 return isFinite(n) && (it.min !== null && n < it.min || it.max !== null && n > it.max);
}

function envKey(i) {
 var q = envQ(S.env), it = S.env.d.items[i];
 if (q.view !== "key") ENVSNAP[q.proc ? "list" : "home"] = pgSnap();
 q.idx = i;
 q.view = "key";
 q.buf = S.env.v[it.code] !== undefined ? String(S.env.v[it.code]) : "";
 window.scrollTo(0, 0);
 render();
}

function envQKey(E) {
 var q = envQ(E), it = E.d.items[q.idx];
 if (!it) {
  q.view = "list";
  return envQList(E);
 }
 if (envChoice(it)) return envQPick(E, it);
 var lock = ENV_LK.indexOf(E.d.status) >= 0, buf = q.buf, l = E.d.last[it.code], sent = envSent(E, it.code);
 var use = buf !== "" && it.type === "累計" ? envUseOf(it, E, buf) : NaN, msg = "";
 if (it.type === "存量") {
  var qq = envQty(buf), cm = envCtl(it, buf);
  msg = buf === "" ? "照紙本寫：桶數 × 單重 ＋ 零散，例 6×160＋20" : isFinite(qq) ? "＝ " + qq + " " + (it.unit || "kg") + (isFinite(cm) ? "・管制量 " + it.ctl + "，倍數 " + cm : "") : "算式還沒打完";
 } else if (buf !== "" && envStopHint(it, buf)) msg = "0＝當天停機，不算超標"; else if (isFinite(use)) msg = "今日用量 " + use + (it.unit ? " " + it.unit : ""); else msg = envDepTxt(E.d.calc, it, buf);
 msg = '<div class="hint eqhint">' + esc(msg) + "</div>";
 var keys = it.type === "存量" ? [ "1", "2", "3", "4", "5", "6", "7", "8", "9", "×", "0", "＋", ".", "00", "⌫" ] : [ "1", "2", "3", "4", "5", "6", "7", "8", "9", envDec(it) ? "." : "00", "0", "⌫" ];
 var same = l ? '<div class="muted sm2 eqlast">上次（' + esc(md(l.date)) + "）" + esc(envFmt(it, it.type === "存量" ? l.expr || l.val : l.val) + (it.unit ? " " + it.unit : "")) + "</div>" + (it.type === "存量" && !lock ? '<button class="btn ghost" style="width:100%;margin-top:6px" onclick="envSame()">' + ic("check", 20, 2.6) + "跟上次一樣 → 下一個</button>" : "") : "";
 var h = '<div class="card eqk"><div class="eqkh"><small>' + esc([ it.group, it.cat, md(E.date) ].filter((function(x) {
  return x;
 })).join("・")) + "</small><b>" + esc(it.name) + "</b><span>" + esc(envRng(it) || (it.type === "累計" ? "累計讀數（自動算日用量）" : it.type === "存量" ? "庫存量（" + (it.unit || "kg") + "）" + (it.ctl ? "・管制量 " + it.ctl : "") : "未設定標準範圍")) + "</span></div>" + '<div class="eqd">' + (buf === "" ? "<i>—</i>" : esc(it.type === "存量" ? envQtyShow(buf) : buf)) + "<small>" + esc(it.unit || "") + "</small></div>" + msg + (sent !== undefined && E.v[it.code] === undefined ? '<div class="muted sm2">已送出 ' + esc(envFmt(it, sent)) + "；重新輸入會改成新的數字</div>" : "") + "</div>" + '<div class="eqpad">' + keys.map((function(k) {
  return '<button class="' + (k === "⌫" ? "fn" : "") + '"' + (lock ? " disabled" : "") + ' onclick="envPress(' + jsq(k) + ')">' + k + "</button>";
 })).join("") + "</div>" + same + '<div class="btns">' + (E.v[it.code] !== undefined ? '<button class="btn ghost" onclick="envUnset()">清除這項</button>' : "<span></span>") + '<button class="btn ghost" onclick="envQ(S.env).view=\'list\';render()">先回列表</button></div>' + '<div class="eqsp"></div>';
 $("app").innerHTML = h;
 if (!lock) bar('<button class="btn"' + (buf === "" || !isFinite(envVal(it, buf)) ? " disabled" : "") + ' onclick="envNext()">' + ic("check", 22, 2.6) + "儲存 → 下一個</button>");
}

function envPress(k) {
 var q = envQ(S.env), it = S.env.d.items[q.idx], dec = envDec(it), b = q.buf;
 if (it.type === "存量") {
  var term = b.split(/[*+]/).pop();
  if (k === "⌫") b = b.slice(0, -1); else if (k === "×" || k === "＋") {
   if (/\d$/.test(b)) b += k === "×" ? "*" : "+";
  } else if (k === ".") {
   if (term.indexOf(".") < 0) b += (term === "" ? "0" : "") + ".";
  } else if (b.length >= 40) return; else if (k === "00") {
   if (term !== "" && term !== "0") b += "00";
  } else b = term === "0" ? b.slice(0, -1) + k : b + k;
  q.buf = b;
  return render();
 }
 if (k === "⌫") b = b.slice(0, -1); else if (k === ".") {
  if (b.indexOf(".") < 0) b = (b || "0") + ".";
 } else if (k === "00") {
  if (b !== "" && b !== "0") b += "00";
 } else if (b.indexOf(".") >= 0 && b.split(".")[1].length >= dec) return; else if (b.length >= 9) return; else b = b === "0" ? k : b + k;
 q.buf = b;
 render();
}

function envChoice(it) {
 return !!it && (it.type === "勾選" || it.type === "選項");
}

function envChoiceOpts(it) {
 return it.type === "勾選" ? [ [ "ok", "✓ 正常" ], [ "x", "✕ 異常" ] ] : (it.opts || []).map((function(o) {
  return [ o, o ];
 }));
}

function envGridOk(d) {
 return !(d.items || []).some(envChoice);
}

function envQPick(E, it) {
 var q = envQ(E), lock = ENV_LK.indexOf(E.d.status) >= 0, cur = E.v[it.code] !== undefined ? E.v[it.code] : envSent(E, it.code);
 var h = '<div class="card eqk"><div class="eqkh"><small>' + esc([ it.group, md(E.date) ].filter((function(x) {
  return x;
 })).join("・")) + "</small><b>" + esc(it.name) + "</b><span>" + esc(it.note && it.note.length < 40 ? it.note : "點一下就存，接著下一項") + "</span></div></div>" + '<div class="eqpick">' + envChoiceOpts(it).map((function(o, k) {
  return '<button class="btn' + (k ? " ghost" : "") + (cur === o[0] ? " on" : "") + '" style="width:100%;margin:6px 0;min-height:64px;font-size:20px' + (k && cur === o[0] ? ";background:var(--ng);color:#fff" : "") + '"' + (lock ? " disabled" : "") + ' onclick="envPick(' + jsq(o[0]) + ')">' + esc(o[1]) + "</button>";
 })).join("") + "</div>" + '<div class="btns">' + (E.v[it.code] !== undefined ? '<button class="btn ghost" onclick="envUnset()">清除這項</button>' : "<span></span>") + '<button class="btn ghost" onclick="envQ(S.env).view=\'list\';render()">先回列表</button></div><div class="eqsp"></div>';
 $("app").innerHTML = h;
 bar("");
}

function envPick(v) {
 var q = envQ(S.env);
 q.buf = v;
 envNext();
}

function envAllOk() {
 var E = S.env, q = envQ(E), n = 0;
 E.d.items.forEach((function(it) {
  if ((it.group || "其他") !== q.proc || !envChoice(it) || envHas(E, it.code)) return;
  var o = envChoiceOpts(it)[0];
  if (o) {
   E.v[it.code] = o[0];
   n++;
  }
 }));
 envDraftSave(E);
 toast(n + " 項已填正常；有異常的點進去改，再按送出", "ok", 4e3);
 render();
}

function envUnset() {
 var q = envQ(S.env), it = S.env.d.items[q.idx];
 delete S.env.v[it.code];
 delete S.env.n[it.code];
 envDraftSave(S.env);
 q.view = "list";
 render();
}

function envSame() {
 var E = S.env, q = envQ(E), it = E.d.items[q.idx], l = E.d.last[it.code];
 if (!l) return;
 q.buf = envQtyNorm(l.expr || l.val);
 envNext();
}

function envSameAll() {
 var E = S.env, q = envQ(E), n = 0;
 E.d.items.forEach((function(it) {
  if ((it.group || "其他") !== q.proc || it.type !== "存量" || envHas(E, it.code)) return;
  var l = E.d.last[it.code];
  if (l) {
   E.v[it.code] = envQtyNorm(l.expr || l.val);
   n++;
  }
 }));
 envDraftSave(E);
 toast(n ? "已帶入上次的數量 " + n + " 項；有變的點進去改，再按送出" : "沒有上次的紀錄可以帶入", n ? "ok" : "err", 4e3);
 render();
}

function envNext() {
 var E = S.env, q = envQ(E), it = E.d.items[q.idx], ch = envChoice(it), v = ch ? q.buf : it.type === "存量" ? envQtyNorm(q.buf) : envNorm(q.buf);
 if (ch ? v === "" : !isFinite(envVal(it, v))) return;
 if (!ch && envOverQ(it, E, v) && !askOk(it.name + "：" + envFmt(it, v) + (it.unit ? " " + it.unit : "") + " 超出" + envRng(it) + "。\n\n確定沒抄錯？（按「取消」重新輸入）", envNext, arguments)) return;
 E.v[it.code] = v;
 envDraftSave(E);
 var its = E.d.items, nx = -1;
 for (var k = 1; k < its.length; k++) {
  var j = (q.idx + k) % its.length;
  if ((its[j].group || "其他") === q.proc && !envHas(E, its[j].code)) {
   nx = j;
   break;
  }
 }
 if (nx < 0 && E.sys !== "空污") {
  var gs = envProcs(E.d), ng = "";
  for (var g = 1; g <= gs.length && !ng; g++) {
   var cand = gs[(gs.indexOf(q.proc) + g) % gs.length];
   if (its.some((function(x) {
    return (x.group || "其他") === cand && !envHas(E, x.code);
   }))) ng = cand;
  }
  if (ng && ng !== q.proc) {
   for (var m = 0; m < its.length; m++) if ((its[m].group || "其他") === ng && !envHas(E, its[m].code)) {
    nx = m;
    break;
   }
   toast(q.proc + " 抄完了，接著 " + ng, "ok");
   q.proc = ng;
  }
 }
 if (nx < 0) {
  q.view = "list";
  toast(q.proc + " 都抄完了", "ok");
 } else {
  q.idx = nx;
  q.buf = "";
 }
 window.scrollTo(0, 0);
 render();
}

function envQConfirm(E) {
 var ks = E.d.items.filter((function(it) {
  return E.v[it.code] !== undefined;
 })), bad = 0;
 if (!ks.length) {
  envQ(E).view = "home";
  return envQuick(E);
 }
 var h = '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><div class="m">' + esc("送出 " + ks.length + " 項・抄表日期 " + md(E.date)) + '</div><div class="m">沒抄的項目不會動到；之後再抄可以再送。</div></div></div></div><div class="list">';
 ks.forEach((function(it) {
  var v = E.v[it.code], o = envOverQ(it, E, v), u = it.type === "累計" ? envUseOf(it, E, v) : NaN;
  if (o) bad++;
  h += '<button class="li" onclick="envKey(' + E.d.items.indexOf(it) + ')"><span class="mn"><span class="nm">' + esc(it.name) + '</span><span class="mt">' + esc((it.group || "") + (isFinite(u) ? "・今日用量 " + u + " " + (it.unit || "") : "")) + '</span></span><span class="eqv' + (o ? " bad" : "") + '">' + esc(envFmt(it, v) + " " + (it.unit || "")) + "</span></button>" + (o ? '<div class="eqnote"><textarea class="note" placeholder="' + esc(envChoice(it) ? "異常：寫狀況與處置" : "超出" + envRng(it) + "：原因與處置（選填）") + '" oninput="S.env.n[' + jsq(it.code) + ']=this.value;envDraftSave(S.env)">' + esc(E.n[it.code] || "") + "</textarea></div>" : "");
 }));
 var cmT = 0, cmN = 0;
 E.d.items.forEach((function(it) {
  if (it.type !== "存量" || !it.ctl) return;
  var v = E.v[it.code] !== undefined ? E.v[it.code] : envSent(E, it.code), c = envCtl(it, v);
  if (isFinite(c)) {
   cmT += c;
   cmN++;
  }
 }));
 if (cmN) h += '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><div class="m">' + esc("管制倍數合計 " + Math.round(cmT * 100) / 100 + "（有填管制量的 " + cmN + " 項）") + "</div></div></div></div>";
 h += "</div>" + (bad ? '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><div class="m">有 ' + bad + " 項超出範圍，請確認是否要重新量測。</div></div></div></div>" : "") + '<div class="btns"><button class="btn ghost" onclick="envQ(S.env).view=\'home\';render()">再改一下</button><button class="btn ghost" onclick="envCopy()">複製明細</button></div>';
 $("app").innerHTML = h;
 bar('<button class="btn" onclick="envQSend()">' + ic("check", 22, 2.6) + "確認送出 " + ks.length + " 項</button>");
}

function envCopy() {
 var E = S.env, t = E.sys + "抄表 " + E.date + "\n" + E.d.items.filter((function(it) {
  return E.v[it.code] !== undefined;
 })).map((function(it) {
  return it.name + "：" + envFmt(it, E.v[it.code]) + " " + (it.unit || "");
 })).join("\n");
 try {
  navigator.clipboard.writeText(t).then((function() {
   toast("已複製", "ok");
  }));
 } catch (e) {
  prompt("複製以下文字：", t);
 }
}

function envQSend() {
 var E = S.env;
 if (S.dev) return devBlock(E.sys + "抄表");
 if (E.sending) return;
 E.sending = true;
 var vals = {}, notes = {};
 Object.keys(E.v).forEach((function(k) {
  vals[k] = envNorm(E.v[k]);
  if (E.n[k]) notes[k] = E.n[k];
 }));
 var job = {
  id: newId(),
  action: "envSubmit",
  token: lsGet(LS.TOKEN, ""),
  who: S.me.person.name,
  key: "env|" + E.sys + "|" + E.date,
  body: {
   sys: E.sys,
   date: E.date,
   values: vals,
   notes
  },
  created: Date.now(),
  status: "pending",
  label: E.sys + "抄表 " + md(E.date) + "（" + Object.keys(vals).length + " 項）"
 };
 obPut(job).then((function() {
  (S.outbox = S.outbox || []).push(job);
  envDraftDrop(E);
  E.v = {};
  E.n = {};
  E.sending = false;
  envQ(E).view = "home";
  S.envM = null;
  S.envG = null;
  toast((navigator.onLine ? "已送出 " : "已存在手機，有網路自動上傳：") + job.label, "ok", 3e3);
  flush();
  render();
 })).catch((function(e) {
  E.sending = false;
  toast("手機存檔失敗：" + esc(e.message), "err", 5e3);
 }));
}

document.addEventListener("keydown", (function(e) {
 if (S.page !== "envSys" || !S.env || !S.env.q || S.env.q.view !== "key") return;
 var ae = document.activeElement || {};
 if (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName || "")) return;
 if (/^[0-9.]$/.test(e.key)) {
  e.preventDefault();
  envPress(e.key);
 } else if (e.key === "Backspace") {
  e.preventDefault();
  envPress("⌫");
 } else if (e.key === "Enter") {
  e.preventDefault();
  envNext();
 } else if (e.key === "Escape") {
  e.preventDefault();
  e.stopPropagation();
  envQ(S.env).view = "list";
  render();
 }
}), true);

function envGKeyLS(G) {
 return "ehs.envg." + G.sys + "." + G.period;
}

function envGDraft(G, save) {
 try {
  if (save) {
   if (Object.keys(G.ed).length) localStorage.setItem(envGKeyLS(G), JSON.stringify(G.ed)); else localStorage.removeItem(envGKeyLS(G));
  } else return JSON.parse(localStorage.getItem(envGKeyLS(G)) || "{}") || {};
 } catch (e) {
  return {};
 }
}

function envGDays(per) {
 return new Date(Number(per.slice(0, 4)), Number(per.slice(5)), 0).getDate();
}

function envGDate(G, c) {
 return G.period + "-" + pad(c);
}

function envGRec(G, r, c) {
 var it = G.m.items[r], x = G.m.days[c] && G.m.days[c].v[it.code];
 return x || null;
}

function envGVal(G, r, c) {
 var it = G.m.items[r], e = G.ed[envGDate(G, c)];
 if (e && e[it.code] !== undefined) return e[it.code];
 var x = envGRec(G, r, c);
 return x ? String(x.val) : "";
}

function envGDirty(G, r, c) {
 var e = G.ed[envGDate(G, c)];
 return !!(e && e[G.m.items[r].code] !== undefined);
}

function envGLock(G, c) {
 return envGDate(G, c) > today() || ENV_LK.indexOf(G.m.status) >= 0;
}

function envGUse(G, r, c) {
 var v = envNum(envGVal(G, r, c));
 if (!isFinite(v)) return "";
 for (var k = c - 1; k >= 1; k--) {
  var p = envNum(envGVal(G, r, k));
  if (isFinite(p)) return v >= p ? String(Math.round((v - p) * 1e3) / 1e3) : "";
 }
 var x = envGRec(G, r, c);
 return x && !envGDirty(G, r, c) ? String(x.use || "") : "";
}

function envGBad(G, r, c) {
 var it = G.m.items[r], v = envGVal(G, r, c);
 if (v === "") return false;
 if (!isFinite(envVal(it, v))) return true;
 if (envStopHint(it, v)) return false;
 var n = it.type === "累計" ? Number(envGUse(G, r, c) || NaN) : envVal(it, v);
 return isFinite(n) && (it.min !== null && n < it.min || it.max !== null && n > it.max);
}

PLAT_PAGES.envGrid = function() {
 var sys = S.arg.sys, per = S.arg.period || today().slice(0, 7);
 setTitle(sys + "抄表・整月表格");
 var G = S.envG;
 if (!G || G.sys !== sys || G.period !== per) {
  $("app").innerHTML = loading("讀取這個月的紀錄…");
  api("envMonth", {
   sys,
   period: per
  }).then((function(r) {
   var c0 = per === today().slice(0, 7) ? Number(today().slice(8)) : 1;
   r.calc = r.items.filter((function(it) {
    return it.type === "計算";
   }));
   r.items = r.items.filter((function(it) {
    return it.type !== "計算";
   }));
   S.envG = {
    sys,
    period: per,
    m: r,
    ed: {},
    sel: {
     r0: 0,
     c0,
     r1: 0,
     c1: c0
    },
    undo: [],
    edit: null
   };
   S.envG.ed = envGDraft(S.envG);
   if (S.page === "envGrid") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到紀錄", e.message);
  }));
  return;
 }
 var M = G.m, n = envGDays(per), t = today(), lock = ENV_LK.indexOf(M.status) >= 0;
 var prev = ymd(new Date(Number(per.slice(0, 4)), Number(per.slice(5)) - 2, 1)).slice(0, 7), next = ymd(new Date(Number(per.slice(0, 4)), Number(per.slice(5)), 1)).slice(0, 7);
 var h = '<div class="card"><div class="sfnav"><button class="btn ghost sm" onclick="envGGo(' + jsq(prev) + ')">‹ 上個月</button><b>' + esc(ymLabel(per)) + "</b>" + (next <= t.slice(0, 7) ? '<button class="btn ghost sm" onclick="envGGo(' + jsq(next) + ')">下個月 ›</button>' : "") + '<span class="sfsp"></span>' + (isDesk() ? "" : '<button class="btn ghost sm" onclick="S.env=null;go(\'envSys\',{sys:' + jsq(sys) + '})">手機抄表畫面</button>') + pill(M.status === "已歸檔" ? "ok" : "info", "", M.status) + "</div>" + (lock ? "" : '<div class="sfhelp">' + ic("info", 16, 2.4) + "<span>點格子直接打數字，也可以從 Excel 貼上。0＝停機。</span></div>") + (M.trial ? '<div class="sfhelp">' + ic("warn", 16, 2.4) + "<span>試用中：切換當天兩邊合併，同一天同一項以舊系統為準，舊系統沒有的保留這裡抄的。</span></div>" : "") + "</div>";
 h = outboxBlock() + h;
 h += '<div class="eqinfo" id="eqinfo"></div><div class="sfgrid eqgrid" id="eqg" tabindex="0"><table><thead><tr><th class="t">項目</th>';
 for (var d = 1; d <= n; d++) {
  var dt = per + "-" + pad(d), dw = new Date(dt + "T12:00:00").getDay();
  h += '<th class="' + (dw === 0 || dw === 6 ? "we" : "") + (dt === t ? " td" : "") + '" data-c="' + d + '">' + d + "<small>" + esc(wk(dt)) + "</small></th>";
 }
 h += "</tr></thead><tbody>";
 var g0 = null;
 M.items.forEach((function(it, r) {
  if (it.group !== g0) {
   g0 = it.group;
   h += '<tr class="sfg"><td class="t">' + esc((g0 || "") + " 製造程序") + '</td><td colspan="' + n + '"></td></tr>';
  }
  h += '<tr><td class="t" data-r="' + r + '" title="' + esc(envRng(it)) + '">' + esc(it.name) + (it.unit ? '<small class="muted"> ' + esc(it.unit) + "</small>" : "") + "</td>";
  for (var c = 1; c <= n; c++) h += '<td data-r="' + r + '" data-c="' + c + '" id="eq_' + r + "_" + c + '"></td>';
  h += "</tr>";
  if (it.type === "累計") {
   h += '<tr class="sfsg eqdu"><td class="t">└ 日用量' + (it.unit ? "（" + esc(it.unit) + "）" : "") + "</td>";
   for (var c2 = 1; c2 <= n; c2++) h += '<td id="eu_' + r + "_" + c2 + '"></td>';
   h += "</tr>";
  }
  envDeps(M.calc, it.code).forEach((function(f, k) {
   h += '<tr class="sfsg eqdu"><td class="t" title="' + esc(f.note || "") + '">└ ' + esc((f.metric || f.name) + "（自動算" + (f.unit ? "，" + f.unit : "") + "）") + "</td>";
   for (var c3 = 1; c3 <= n; c3++) h += '<td id="ef_' + r + "_" + k + "_" + c3 + '"></td>';
   h += "</tr>";
  }));
 }));
 h += "</tbody></table></div>";
 $("app").innerHTML = h;
 for (var r = 0; r < M.items.length; r++) envGPaintRow(r);
 envGMouse();
 envGPaintSel();
 envGBar();
 var g = $("eqg");
 if (g) {
  g.focus({
   preventScroll: true
  });
  var cur = $("eq_0_" + G.sel.c0);
  if (cur && G.sel.c0 > 10) g.scrollLeft = cur.offsetLeft - 320;
 }
};

function envGGo(per) {
 var G = S.envG;
 if (G && Object.keys(G.ed).length) envGDraft(G, true);
 S.envG = null;
 go("envGrid", {
  sys: S.arg.sys,
  period: per
 }, true);
}

function envGPaintRow(r) {
 var G = S.envG, it = G.m.items[r], n = envGDays(G.period);
 for (var c = 1; c <= n; c++) {
  var td = $("eq_" + r + "_" + c);
  if (!td) continue;
  var ed = G.edit && G.edit.r === r && G.edit.c === c, v = ed ? G.edit.buf : envGVal(G, r, c), x = envGRec(G, r, c);
  td.className = (envGDirty(G, r, c) ? "dt" : "") + (envGBad(G, r, c) ? " bad" : "") + (envGLock(G, c) ? " lk" : "") + (ed ? " eqed" : "") + (x && x.note ? " nt" : "");
  td.textContent = ed ? v : envFmt(it, v);
  var u = $("eu_" + r + "_" + c);
  if (u) u.textContent = envGUse(G, r, c);
  envDeps(G.m.calc, it.code).forEach((function(f, k) {
   var el = $("ef_" + r + "_" + k + "_" + c);
   if (el) {
    var x = envNum(v), o = v === "" || !isFinite(x) ? "" : envFxRun(f, (function(q) {
     return q === it.code ? x : NaN;
    }));
    el.textContent = o === "" ? "" : envFmt(f, o);
   }
  }));
 }
}

function envGRect() {
 var s = S.envG.sel;
 return {
  r0: Math.min(s.r0, s.r1),
  r1: Math.max(s.r0, s.r1),
  c0: Math.min(s.c0, s.c1),
  c1: Math.max(s.c0, s.c1)
 };
}

function envGPaintSel() {
 var G = S.envG, R = envGRect();
 document.querySelectorAll("#eqg td.sel,#eqg td.uc").forEach((function(x) {
  x.classList.remove("sel");
  x.classList.remove("uc");
 }));
 for (var r = R.r0; r <= R.r1; r++) for (var c = R.c0; c <= R.c1; c++) {
  var td = $("eq_" + r + "_" + c);
  if (td) td.classList.add("sel");
 }
 var cur = $("eq_" + G.sel.r1 + "_" + G.sel.c1);
 if (cur) {
  cur.classList.add("uc");
  cur.scrollIntoView({
   block: "nearest",
   inline: "nearest"
  });
 }
 envGInfo();
}

function envGInfo() {
 var G = S.envG, el = $("eqinfo");
 if (!el) return;
 var r = G.sel.r1, c = G.sel.c1, it = G.m.items[r];
 if (!it) {
  el.innerHTML = "";
  return;
 }
 var v = envGVal(G, r, c), x = envGRec(G, r, c), u = it.type === "累計" ? envGUse(G, r, c) : "", R = envGRect(), cnt = (R.r1 - R.r0 + 1) * (R.c1 - R.c0 + 1);
 el.innerHTML = "<b>" + esc(it.name) + "</b><span>" + esc(md(envGDate(G, c)) + "（" + wk(envGDate(G, c)) + "）") + "</span>" + (v !== "" ? "<span>" + esc(envFmt(it, v) + (it.unit ? " " + it.unit : "")) + (envStopHint(it, v) ? "（停機）" : "") + "</span>" : '<span class="muted">沒抄</span>') + (u !== "" ? "<span>日用量 " + esc(u) + "</span>" : "") + (envRng(it) ? '<span class="muted">' + esc(envRng(it)) + "</span>" : "") + (envGBad(G, r, c) ? '<span class="nbad">超出範圍</span>' : "") + (x && x.note ? "<span>說明：" + esc(x.note) + "</span>" : "") + (cnt > 1 ? '<span class="muted">已選 ' + cnt + " 格</span>" : "");
}

function envGBar() {
 var G = S.envG;
 if (S.page !== "envGrid" || !G) return;
 if (ENV_LK.indexOf(G.m.status) >= 0) return bar("");
 var nd = Object.keys(G.ed).length, nc = Object.keys(G.ed).reduce((function(s, k) {
  return s + Object.keys(G.ed[k]).length;
 }), 0);
 bar('<button class="btn" id="eqBtn"' + (nc ? "" : " disabled") + ' onclick="envGSave()">' + ic("check", 22, 2.6) + esc(nc ? "儲存 " + nc + " 格（" + nd + " 天）" : "沒有改動") + "</button>");
}

function envGSetCell(r, c, v, undo) {
 var G = S.envG, it = G.m.items[r], date = envGDate(G, c);
 if (!it || envGLock(G, c)) return false;
 var x = envGRec(G, r, c), orig = x ? String(x.val) : "", cur = envGVal(G, r, c);
 if (v === cur) return false;
 if (undo) undo.push([ r, c, G.ed[date] && G.ed[date][it.code] !== undefined ? G.ed[date][it.code] : undefined ]);
 var e = G.ed[date] = G.ed[date] || {};
 if (v === orig) delete e[it.code]; else e[it.code] = v;
 if (!Object.keys(e).length) delete G.ed[date];
 return true;
}

function envGApply(fn) {
 var G = S.envG, R = envGRect(), undo = [], rows = {};
 for (var r = R.r0; r <= R.r1; r++) for (var c = R.c0; c <= R.c1; c++) {
  var v = fn(r, c);
  if (v !== null && envGSetCell(r, c, v, undo)) rows[r] = 1;
 }
 if (undo.length) {
  G.undo.push(undo);
  if (G.undo.length > 50) G.undo.shift();
  envGDraft(G, true);
 }
 Object.keys(rows).forEach((function(r) {
  envGPaintRow(Number(r));
 }));
 envGInfo();
 envGBar();
 return undo.length;
}

function envGUndo() {
 var G = S.envG, u = G.undo.pop();
 if (!u) return toast("沒有可以復原的", "", 1500);
 u.reverse().forEach((function(x) {
  var date = envGDate(G, x[1]), code = G.m.items[x[0]].code;
  if (x[2] === undefined) {
   if (G.ed[date]) {
    delete G.ed[date][code];
    if (!Object.keys(G.ed[date]).length) delete G.ed[date];
   }
  } else (G.ed[date] = G.ed[date] || {})[code] = x[2];
  envGPaintRow(x[0]);
 }));
 envGDraft(G, true);
 envGInfo();
 envGBar();
}

function envGMove(dr, dc, ext) {
 var G = S.envG, s = G.sel, nr = G.m.items.length, n = envGDays(G.period);
 var r = Math.max(0, Math.min(nr - 1, s.r1 + dr)), c = Math.max(1, Math.min(n, s.c1 + dc));
 G.sel = ext ? {
  r0: s.r0,
  c0: s.c0,
  r1: r,
  c1: c
 } : {
  r0: r,
  c0: c,
  r1: r,
  c1: c
 };
 envGPaintSel();
}

function envGCommit() {
 var G = S.envG, e = G.edit;
 if (!e) return true;
 var v = envNorm(e.buf);
 if (G.m.items[e.r].type === "存量") v = envQtyNorm(e.buf);
 if (v !== "" && !isFinite(envVal(G.m.items[e.r], v))) {
  toast(G.m.items[e.r].name + "：這不是數字（小數點用「.」；庫存可寫 6*160+20）", "err", 3e3);
  return false;
 }
 G.edit = null;
 var u = [];
 if (envGSetCell(e.r, e.c, v, u)) {
  G.undo.push(u);
  envGDraft(G, true);
 }
 envGPaintRow(e.r);
 envGInfo();
 envGBar();
 return true;
}

function envGKey(e) {
 var G = S.envG;
 if (S.page !== "envGrid" || !G || document.activeElement !== $("eqg")) return;
 if (document.querySelector(".dlg,#busy")) return;
 var k = e.key, ctl = e.ctrlKey || e.metaKey, lock = ENV_LK.indexOf(G.m.status) >= 0;
 if (G.edit) {
  if (k === "Escape") {
   e.preventDefault();
   var r0 = G.edit.r;
   G.edit = null;
   return envGPaintRow(r0);
  }
  if (k === "Backspace") {
   e.preventDefault();
   G.edit.buf = G.edit.buf.slice(0, -1);
   return envGPaintRow(G.edit.r);
  }
  if (k.length === 1 && /[0-9.\-]/.test(k) && !ctl) {
   e.preventDefault();
   G.edit.buf += k;
   return envGPaintRow(G.edit.r);
  }
  if ([ "Enter", "Tab", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight" ].indexOf(k) >= 0) {
   if (!envGCommit()) {
    e.preventDefault();
    return;
   }
  } else if (!ctl) {
   e.preventDefault();
   return;
  }
 }
 if (ctl && (k === "z" || k === "Z")) {
  e.preventDefault();
  return envGUndo();
 }
 if (ctl && (k === "s" || k === "S")) {
  e.preventDefault();
  return envGSave();
 }
 if (ctl && (k === "a" || k === "A")) {
  e.preventDefault();
  G.sel = {
   r0: 0,
   c0: 1,
   r1: G.m.items.length - 1,
   c1: envGDays(G.period)
  };
  return envGPaintSel();
 }
 if (ctl || e.altKey) return;
 var mv = {
  ArrowUp: [ -1, 0 ],
  ArrowDown: [ 1, 0 ],
  ArrowLeft: [ 0, -1 ],
  ArrowRight: [ 0, 1 ]
 }[k];
 if (mv) {
  e.preventDefault();
  return envGMove(mv[0], mv[1], e.shiftKey);
 }
 if (k === "Tab") {
  e.preventDefault();
  return envGMove(0, e.shiftKey ? -1 : 1, false);
 }
 if (k === "Enter") {
  e.preventDefault();
  return envGMove(e.shiftKey ? -1 : 1, 0, false);
 }
 if (k === "Home") {
  e.preventDefault();
  return envGMove(0, -99, e.shiftKey);
 }
 if (k === "End") {
  e.preventDefault();
  return envGMove(0, 99, e.shiftKey);
 }
 if (lock) return;
 if (k === "Delete" || k === "Backspace") {
  e.preventDefault();
  return envGApply((function() {
   return "";
  }));
 }
 if (k === "F2") {
  e.preventDefault();
  if (envGLock(G, G.sel.c1)) return;
  G.edit = {
   r: G.sel.r1,
   c: G.sel.c1,
   buf: envGVal(G, G.sel.r1, G.sel.c1)
  };
  return envGPaintRow(G.sel.r1);
 }
 if (k.length === 1 && /[0-9.\-]/.test(k)) {
  e.preventDefault();
  if (envGLock(G, G.sel.c1)) return toast("未來的日子還不能填", "", 1500);
  G.sel = {
   r0: G.sel.r1,
   c0: G.sel.c1,
   r1: G.sel.r1,
   c1: G.sel.c1
  };
  envGPaintSel();
  G.edit = {
   r: G.sel.r1,
   c: G.sel.c1,
   buf: k
  };
  envGPaintRow(G.sel.r1);
 }
}

document.addEventListener("keydown", envGKey);

function envGMouse() {
 var g = $("eqg");
 if (!g) return;
 var down = false, G = S.envG;
 var cell = function(t) {
  var td = t.closest && t.closest("td[data-r],th[data-c]");
  return td && g.contains(td) ? td : null;
 };
 g.onmousedown = function(e) {
  var td = cell(e.target);
  if (!td || e.button !== 0) return;
  if (G.edit && !envGCommit()) return;
  var nr = G.m.items.length, n = envGDays(G.period);
  if (td.tagName === "TH") {
   var c = Number(td.getAttribute("data-c"));
   G.sel = {
    r0: 0,
    c0: c,
    r1: nr - 1,
    c1: c
   };
  } else if (!td.hasAttribute("data-c")) {
   var r = Number(td.getAttribute("data-r"));
   G.sel = {
    r0: r,
    c0: 1,
    r1: r,
    c1: n
   };
  } else {
   var r2 = Number(td.getAttribute("data-r")), c2 = Number(td.getAttribute("data-c"));
   G.sel = e.shiftKey ? {
    r0: G.sel.r0,
    c0: G.sel.c0,
    r1: r2,
    c1: c2
   } : {
    r0: r2,
    c0: c2,
    r1: r2,
    c1: c2
   };
   down = true;
  }
  e.preventDefault();
  g.focus({
   preventScroll: true
  });
  envGPaintSel();
 };
 g.onmouseover = function(e) {
  if (!down || !(e.buttons & 1)) {
   down = false;
   return;
  }
  var td = cell(e.target);
  if (!td || !td.hasAttribute("data-c") || td.tagName === "TH") return;
  var r = Number(td.getAttribute("data-r")), c = Number(td.getAttribute("data-c"));
  if (G.sel.r1 === r && G.sel.c1 === c) return;
  G.sel.r1 = r;
  G.sel.c1 = c;
  envGPaintSel();
 };
 g.onmouseup = function() {
  down = false;
 };
 g.ondblclick = function(e) {
  var td = cell(e.target);
  if (!td || !td.hasAttribute("data-c") || td.tagName === "TH") return;
  envGKey({
   key: "F2",
   preventDefault: function() {}
  });
 };
 g.oncopy = function(e) {
  var R = envGRect(), rows = [];
  for (var r = R.r0; r <= R.r1; r++) {
   var row = [];
   for (var c = R.c0; c <= R.c1; c++) row.push(envGVal(G, r, c));
   rows.push(row.join("\t"));
  }
  e.clipboardData.setData("text/plain", rows.join("\n"));
  e.preventDefault();
  toast("已複製", "", 1200);
 };
 g.onpaste = function(e) {
  var txt = e.clipboardData && e.clipboardData.getData("text/plain") || "";
  if (!txt || ENV_LK.indexOf(G.m.status) >= 0) return;
  e.preventDefault();
  if (G.edit && !envGCommit()) return;
  var R = envGRect(), rows = txt.replace(/\r/g, "").replace(/\n$/, "").split("\n").map((function(l) {
   return l.split("\t");
  }));
  var single = rows.length === 1 && rows[0].length === 1, bad = 0;
  if (!single) {
   G.sel = {
    r0: R.r0,
    c0: R.c0,
    r1: Math.min(G.m.items.length - 1, R.r0 + rows.length - 1),
    c1: Math.min(envGDays(G.period), R.c0 + rows[0].length - 1)
   };
   envGPaintSel();
  }
  var n = envGApply((function(r, c) {
   var s = single ? rows[0][0] : (rows[r - R.r0] || [])[c - R.c0];
   s = envNorm(s == null ? "" : s);
   if (s === "") return null;
   if (!isFinite(envNum(s))) {
    bad++;
    return null;
   }
   return s;
  }));
  if (bad) toast("有 " + bad + " 格不是數字，沒有貼上", "err", 2600); else if (n) toast("已貼上 " + n + " 格", "ok", 1500);
 };
}

function envGSave() {
 var G = S.envG;
 if (!G || G.edit && !envGCommit()) return;
 if (S.dev) return devBlock(G.sys + "抄表");
 var days = Object.keys(G.ed).sort();
 if (!days.length) return toast("沒有要存的", "", 1500);
 var jobs = days.map((function(dt) {
  var e = G.ed[dt], vals = {}, clear = [];
  Object.keys(e).forEach((function(k) {
   if (e[k] === "") clear.push(k); else vals[k] = e[k];
  }));
  return {
   id: newId(),
   action: "envSubmit",
   token: lsGet(LS.TOKEN, ""),
   who: S.me.person.name,
   key: "env|" + G.sys + "|" + dt,
   body: {
    sys: G.sys,
    date: dt,
    values: vals,
    clear,
    notes: {}
   },
   created: Date.now(),
   status: "pending",
   label: G.sys + "抄表 " + md(dt) + "（表格 " + Object.keys(e).length + " 格）"
  };
 }));
 Promise.all(jobs.map(obPut)).then((function() {
  S.outbox = (S.outbox || []).concat(jobs);
  days.forEach((function(dt) {
   var d = Number(dt.slice(8)), e = G.ed[dt], day = G.m.days[d] = G.m.days[d] || {
    who: S.me.person.name,
    at: "",
    v: {}
   };
   Object.keys(e).forEach((function(k) {
    if (e[k] === "") delete day.v[k]; else day.v[k] = {
     val: e[k],
     use: "",
     over: false,
     note: (day.v[k] || {}).note || ""
    };
   }));
  }));
  G.ed = {};
  G.undo = [];
  envGDraft(G, true);
  S.env = null;
  S.envM = null;
  for (var r = 0; r < G.m.items.length; r++) envGPaintRow(r);
  envGInfo();
  envGBar();
  toast("已存 " + days.length + " 天，背景上傳中", "ok", 2500);
  flush();
 })).catch((function(e) {
  toast("存檔失敗：" + esc(e.message), "err", 5e3);
 }));
}

function envSentOk(j) {
 var E = S.env, b = j.body || {};
 S.envM = null;
 if (S.envG && S.envG.sys === b.sys) S.envG.stale = 1;
 if (!E || E.sys !== b.sys || E.date !== b.date) return;
 Object.keys(b.values || {}).forEach((function(k) {
  E.d.values[k] = {
   val: b.values[k],
   note: (b.notes || {})[k] || ""
  };
 }));
 (b.clear || []).forEach((function(k) {
  delete E.d.values[k];
 }));
 if (S.page === "envSys" && envQ(E).view !== "key") setTimeout(render, 0);
}

PLAT_PAGES.envSys = function() {
 var sys = S.arg.sys, date = S.arg.date || today();
 setTitle(sys + "抄表");
 var E = S.env;
 if (!E || E.sys !== sys || E.date !== date) {
  $("app").innerHTML = loading("讀取項目…");
  apiR("envMe", {
   sys,
   date
  }).then((function(d) {
   var v = {}, n = {};
   Object.keys(d.values || {}).forEach((function(k) {
    v[k] = d.values[k].expr || d.values[k].val;
    n[k] = d.values[k].note;
   }));
   S.env = {
    sys,
    date,
    d,
    v,
    n
   };
   if (d.partial) {
    S.env.v = {};
    S.env.n = {};
    envDraftLoad(S.env);
    d.calc = d.items.filter((function(it) {
     return it.type === "計算";
    }));
    d.items = d.items.filter((function(it) {
     return it.type !== "計算";
    }));
   }
   if (S.page === "envSys") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到抄表項目", e.message);
  }));
  return;
 }
 if (E.d.partial && isDesk() && !S.arg.date && envGridOk(E.d)) {
  S.envG = null;
  return go("envGrid", {
   sys,
   period: today().slice(0, 7)
  }, true);
 }
 if (E.d.partial) return envQuick(E);
 var d = E.d, lock = [ "待主管確認", "待環安衛確認", "已歸檔" ].indexOf(d.status) >= 0, g0 = "", done = Object.keys(d.values || {}).length > 0;
 var h = '<div class="card"><div class="mr"><b>' + esc(md(date) + "（" + wk(date) + "）") + "</b>" + (done ? pill("ok", "check", "這天已抄") : pill("warn", "", "還沒抄")) + "</div>" + '<div class="btns"><button class="btn ghost" onclick="go(\'envMonth\',{sys:' + jsq(sys) + ",period:" + jsq(date.slice(0, 7)) + '})">' + ic("cal", 18, 2.2) + "本月紀錄</button>" + (date !== today() ? '<button class="btn ghost" onclick="S.env=null;go(\'envSys\',{sys:' + jsq(sys) + '},true)">回到今天</button>' : "<span></span>") + "</div>" + (lock ? '<div class="box warn"><div class="r">' + ic("lock", 22) + '<div class="bt"><div class="m">這個月已送出確認（' + esc(d.status) + "），不能再改。</div></div></div></div>" : "") + "</div>";
 d.items.forEach((function(it) {
  if (it.group !== g0) {
   g0 = it.group;
   h += '<div class="sec">' + esc(g0 || "項目") + "</div>";
  }
  var v = E.v[it.code] == null ? "" : E.v[it.code], use = it.type === "累計" ? envUse(it.code, E) : NaN;
  var calc = it.type === "計算" ? envCalc(it, E) : "", over = it.type === "計算" ? envOver(Object.assign({}, it, {
   type: "數值"
  }), calc) : envOver(it, v, use);
  var rng = it.min !== null || it.max !== null ? "範圍 " + (it.min !== null ? it.min : "") + "～" + (it.max !== null ? it.max : "") + (it.unit ? " " + it.unit : "") : "";
  var inp = "";
  var nan = envNaN(it, v), odd = envOdd(it, E);
  if (it.type === "累計" || it.type === "數值") inp = '<input class="field num' + (over || nan ? " bad" : "") + '" inputmode="decimal" value="' + esc(v) + '"' + (lock ? " disabled" : "") + ' oninput="envSet(' + jsq(it.code) + ',this.value)" placeholder="' + esc(it.unit || "") + '">'; else if (it.type === "勾選") inp = '<div class="seg">' + [ [ "ok", "✓ 正常" ], [ "x", "✕ 異常" ] ].map((function(o) {
   return '<button class="' + (v === o[0] ? "on" + (o[0] === "x" ? " ngc" : "") : "") + '"' + (lock ? " disabled" : "") + ' onclick="envSet(' + jsq(it.code) + "," + jsq(o[0]) + ',1)">' + o[1] + "</button>";
  })).join("") + "</div>"; else if (it.type === "選項") inp = '<div class="seg">' + it.opts.map((function(o, k) {
   return '<button class="' + (v === o ? "on" + (k ? " ngc" : "") : "") + '"' + (lock ? " disabled" : "") + ' onclick="envSet(' + jsq(it.code) + "," + jsq(o) + ',1)">' + esc(o) + "</button>";
  })).join("") + "</div>"; else if (it.type === "文字") inp = '<input class="field" value="' + esc(v) + '"' + (lock ? " disabled" : "") + ' oninput="envSet(' + jsq(it.code) + ',this.value)">'; else inp = '<div class="calcv' + (over ? " bad" : "") + '">' + esc(calc === "" ? "（自動計算）" : calc + (it.unit ? " " + it.unit : "")) + "</div>";
  var meta = [ rng, it.type === "累計" && d.last[it.code] ? "上次 " + md(d.last[it.code].date) + "：" + d.last[it.code].val + (isFinite(use) ? "・日用量 " + use + (it.unit ? " " + it.unit : "") : "") : it.type === "累計" ? "第一次抄：只記讀數" : "" ].filter(String).join("・");
  h += '<div class="card envi' + (over || nan ? " over" : "") + '" id="ev_' + esc(it.code) + '"><div class="eh"><b>' + esc(it.name) + "</b>" + (meta ? "<small>" + esc(meta) + "</small>" : "") + "</div>" + inp + (nan ? '<div class="hint nbad">這不是數字，請重新輸入（小數點用「.」）</div>' : odd ? '<div class="hint nbad">' + esc(odd) + "</div>" : "") + (over && it.needNote !== false ? '<textarea class="note" placeholder="超出範圍或異常：寫原因與處置（必填）"' + (lock ? " disabled" : "") + ' oninput="S.env.n[' + jsq(it.code) + ']=this.value">' + esc(E.n[it.code] || "") + "</textarea>" : "") + "</div>";
 }));
 $("app").innerHTML = h;
 if (!lock) envBar();
};

function envSet(code, v, re) {
 S.env.v[code] = v;
 if (re) {
  var y = window.scrollY;
  render();
  window.scrollTo(0, y);
 } else {
  envRefreshCard(code);
  envBar();
 }
}

function envRefreshCard(code) {
 var y = window.scrollY, el = document.activeElement, pos = el && el.selectionStart;
 render();
 window.scrollTo(0, y);
 var box = $("ev_" + code), inp = box && box.querySelector("input");
 if (inp) {
  inp.focus();
  try {
   inp.setSelectionRange(pos, pos);
  } catch (e) {}
 }
}

function envMissing() {
 var E = S.env, miss = [], note = [], nan = [];
 E.d.items.forEach((function(it) {
  if (it.type === "計算") return;
  var v = E.v[it.code];
  if (v == null || String(v).trim() === "") {
   miss.push(it);
   return;
  }
  if (envNaN(it, v)) {
   nan.push(it);
   return;
  }
  if (envOver(it, v, it.type === "累計" ? envUse(it.code, E) : NaN) && it.needNote !== false && txtWhy(E.n[it.code], {
   want: "請寫原因與處置"
  })) note.push(it);
 }));
 return {
  miss,
  note,
  nan
 };
}

function envBar() {
 if (S.page !== "envSys" || !S.env) return;
 var m = envMissing(), t = m.miss.length ? "還有 " + m.miss.length + " 項沒填・跳到「" + m.miss[0].name + "」" : m.nan.length ? "「" + m.nan[0].name + "」不是數字・跳過去" : m.note.length ? "「" + m.note[0].name + "」要寫說明・跳過去" : "送出 " + md(S.env.date) + " 的抄表";
 bar('<button class="btn" id="envBtn" onclick="envGo()">' + ic(m.miss.length || m.nan.length || m.note.length ? "down" : "check", 22, 2.6) + esc(t) + "</button>");
}

function envGo() {
 var E = S.env, m = envMissing(), first = m.miss[0] || m.nan[0] || m.note[0];
 if (first) {
  var el = $("ev_" + first.code);
  if (el) el.scrollIntoView({
   behavior: "smooth",
   block: "center"
  });
  return;
 }
 if (S.dev) return devBlock(E.sys + "抄表");
 if (E.sending) return;
 E.sending = true;
 var vals = {};
 Object.keys(E.v).forEach((function(k) {
  var it = E.d.items.filter((function(x) {
   return x.code === k;
  }))[0];
  vals[k] = it && (it.type === "累計" || it.type === "數值") ? envNorm(E.v[k]) : it && it.type === "存量" ? envQtyNorm(E.v[k]) : E.v[k];
 }));
 var body = {
  sys: E.sys,
  date: E.date,
  values: vals,
  notes: E.n
 };
 var job = {
  id: newId(),
  action: "envSubmit",
  token: lsGet(LS.TOKEN, ""),
  who: S.me.person.name,
  key: "env|" + E.sys + "|" + E.date,
  body,
  created: Date.now(),
  status: "pending",
  label: E.sys + "抄表 " + md(E.date)
 };
 obPut(job).then((function() {
  toast((navigator.onLine ? "已送出 " : "已存在手機，有網路自動上傳：") + E.sys + "抄表 " + md(E.date), "ok", 3e3);
  S.env = null;
  S.envM = null;
  flush();
  back();
 })).catch((function(e) {
  E.sending = false;
  toast("手機存檔失敗：" + esc(e.message), "err", 5e3);
 }));
}

PLAT_PAGES.envMonth = function() {
 var sys = S.arg.sys, per = S.arg.period || today().slice(0, 7);
 setTitle(sys + "抄表・" + ymLabel(per));
 var M = S.envM;
 if (!M || M.sys !== sys || M.period !== per) {
  $("app").innerHTML = loading("讀取這個月的紀錄…");
  apiR("envMonth", {
   sys,
   period: per
  }, {
   fresh: function(r) {
    if (S.envM && S.envM.sys === r.sys && S.envM.period === r.period) S.envM = r;
   }
  }).then((function(r) {
   S.envM = r;
   if (S.page === "envMonth") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到紀錄", e.message);
  }));
  return;
 }
 var t = today(), rows = envCal(M, sys, per, t);
 var act = "", st = M.status;
 if ((st === "填寫中" || st === "退回") && per < t.slice(0, 7)) act = '<button class="btn" onclick="envAct(\'submit\')">' + ic("check", 20, 3) + "檢查並送出 " + Number(per.slice(5)) + " 月抄表紀錄</button>"; else if (st === "待主管確認" && M.canMgr || st === "待環安衛確認" && M.canEhs) act = '<label class="nl" for="envCm">退回原因：<b>寫要改哪一天、哪一項</b>（確認不用填，抄表的人看得到）</label><textarea id="envCm" class="note plain" oninput="rsnLive(this)" placeholder="退回時必填，例：11/5 放流流量計讀數不對，請補 11/12">' + esc(S.envCm || "") + '</textarea><div class="muted sm2 rsnTip" id="rsnTip"></div>' + '<div class="btns"><button class="btn redline rt"' + rtDis(S.envCm) + ' onclick="envAct(\'return\')">退回給抄表的人</button><button class="btn" onclick="envAct(\'approve\')">' + ic("check", 20, 3) + "確認 " + Number(per.slice(5)) + " 月抄表紀錄</button></div>";
 $("app").innerHTML = '<div class="card"><div class="mr"><b>本月狀態</b>' + pill(st === "已歸檔" ? "ok" : st === "退回" ? "ng" : "info", "", st) + "</div>" + '<div class="muted sm2">' + esc(M.layers === 3 ? "流程：抄表人送出 → 單位負責人（" + (M.mgr || "未設定") + "）確認 → 環安衛確認" : "流程：抄表人送出 → 環安衛確認") + "</div>" + (per < t.slice(0, 7) && (st === "填寫中" || st === "退回") ? '<div class="muted sm2">' + esc("沒抄到的日子先補填，再送出。") + "</div>" : "") + (st === "退回" && M.reason ? '<div class="box err"><div class="r">' + ic("ret", 22) + '<div class="bt"><b>退回原因</b><div class="m">' + esc(M.reason) + "</div></div></div></div>" : "") + "</div>" + rows;
 if (act) bar(act);
};

function envCal(M, sys, per, t) {
 var y = Number(per.slice(0, 4)), mo = Number(per.slice(5)), n = new Date(y, mo, 0).getDate(), first = new Date(y, mo - 1, 1).getDay();
 var need = (M.items || []).filter((function(it) {
  return it.type !== "計算";
 })).map((function(it) {
  return it.code;
 }));
 var h = '<div class="card"><div class="calw">' + wkNames().map((function(c) {
  return "<span>" + c + "</span>";
 })).join("") + '</div><div class="cal">', cnt = {
  ok: 0,
  bad: 0,
  part: 0,
  miss: 0
 };
 for (var i = 0; i < first; i++) h += "<span></span>";
 for (var d = 1; d <= n; d++) {
  var date = per + "-" + pad(d), dow = (first + d - 1) % 7, fut = date > t, x = M.days[d], cls = "cd", mark = "", lab = "";
  var over = x ? Object.keys(x.v).filter((function(k) {
   return x.v[k].over;
  })).length : 0, got = x ? need.filter((function(c) {
   return x.v[c];
  })).length : 0;
  if (x && over) {
   cls += " bad";
   mark = "<small>" + over + " 異常</small>";
   lab = over + " 項異常";
   cnt.bad++;
  } else if (x && got < need.length) {
   cls += " ok late";
   mark = '<small class="lt">' + got + "/" + need.length + "</small>";
   lab = "抄了 " + got + "／" + need.length + " 項";
   cnt.part++;
  } else if (x) {
   cls += " ok";
   mark = ic("check", 12, 3.6);
   lab = "已抄";
   cnt.ok++;
  } else if (!fut && dow > 0 && dow < 6) {
   cls += " miss";
   lab = "還沒抄";
   cnt.miss++;
  } else lab = fut ? "" : "假日";
  h += '<button class="' + cls + '" aria-label="' + mo + "/" + d + " " + lab + '"' + (fut ? " disabled" : " onclick=\"S.env=null;go('envSys',{sys:" + jsq(sys) + ",date:" + jsq(date) + '})"') + ">" + d + mark + "</button>";
 }
 h += '</div><div class="legend"><span><i style="background:var(--okbg)"></i>✓ 已抄</span><span><i style="background:var(--ng)"></i>有異常</span>' + (cnt.part ? '<span><i style="box-shadow:inset 0 0 0 2px var(--amber)"></i>只抄一部分</span>' : "") + (cnt.miss ? '<span><i style="border:2px dashed #B5BEC9"></i>平日還沒抄</span>' : "") + "</div>" + '<div class="muted sm2">' + esc("已抄 " + (cnt.ok + cnt.part + cnt.bad) + " 天・有異常 " + cnt.bad + " 天・平日還沒抄 " + cnt.miss + " 天") + '</div><div class="muted sm2">點日期可以看或補那一天</div></div>';
 return h;
}

function envSum(M) {
 var n = new Date(Number(M.period.slice(0, 4)), Number(M.period.slice(5)), 0).getDate(), m0 = Number(M.period.slice(5)), t = today();
 var items = (M.items || []).filter((function(it) {
  return it.type !== "計算";
 })), o = {
  miss: [],
  part: [],
  bad: [],
  days: 0
 };
 for (var d = 1; d <= n; d++) {
  var ds = M.period + "-" + pad(d), w = new Date(ds + "T12:00:00").getDay(), x = M.days[d];
  if (!x) {
   if (ds <= t && w > 0 && w < 6) o.miss.push(m0 + "/" + d);
   continue;
  }
  o.days++;
  var lack = items.filter((function(it) {
   return !x.v[it.code];
  }));
  if (lack.length) o.part.push(m0 + "/" + d + " 少 " + lack.length + " 項（" + lack.slice(0, 3).map((function(it) {
   return it.name;
  })).join("、") + (lack.length > 3 ? "…" : "") + "）");
  items.forEach((function(it) {
   var r = x.v[it.code];
   if (r && r.over) o.bad.push(m0 + "/" + d + " " + it.name + "：" + envFmt(it, r.val) + (it.unit ? " " + it.unit : "") + (r.note ? "（" + r.note + "）" : "（沒寫說明）"));
  }));
 }
 return o;
}

function envAskPage(a) {
 if ($("envCm")) S.envCm = $("envCm").value;
 go("envConfirm", {
  act: a
 });
}

function envConfirmGo() {
 var a = S.arg.act;
 S.envOk = true;
 back();
 setTimeout((function() {
  envAct(a);
 }), 0);
}

PLAT_PAGES.envConfirm = function() {
 var M = S.envM;
 if (!M) return back();
 var a = S.arg.act, s = envSum(M), m0 = Number(M.period.slice(5)), sub = a === "submit";
 setTitle((sub ? "送出 " : "確認 ") + ymLabel(M.period));
 var box = function(cls, icon, title, list, tail) {
  return list.length ? '<div class="box ' + cls + '"><div class="r">' + ic(icon, 24) + '<div class="bt"><b>' + esc(title) + "</b>" + list.slice(0, 40).map((function(l) {
   return '<div class="m">・' + esc(l) + "</div>";
  })).join("") + (list.length > 40 ? '<div class="m">' + esc("…還有 " + (list.length - 40) + " 筆") + "</div>" : "") + (tail ? '<div class="m">' + esc(tail) + "</div>" : "") + "</div></div></div>" : "";
 };
 var h = '<div class="h2">' + esc(sub ? "送出前請確認" : "確認前請看過") + '</div><div class="lead">' + esc(M.sys + "抄表・" + ymLabel(M.period) + "，" + (sub ? "送出後這個月就鎖定，不能再修改，除非確認的人退回。" : "確認後" + (a === "approve" && M.status === "待主管確認" ? "送環安衛中心。" : "歸檔，隔天操作紀錄 PDF 存到 NAS。"))) + "</div>" + box("warn", "warn", "這幾天是平日，但沒有抄表紀錄（共 " + s.miss.length + " 天）", s.miss.length ? [ s.miss.join("、") ] : [], sub ? "請確認這幾天確實沒有運轉；如果是漏抄，請回去點那一天補。" : "請確認這幾天確實沒有運轉；漏抄請寫原因退回。") + box("warn", "warn", "只抄了一部分的日子", s.part, "") + box("err", "warn", "超出範圍或異常", s.bad, sub ? "" : "請確認說明與處置合理。") + (!s.miss.length && !s.part.length && !s.bad.length ? '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><div class="m">平日都有抄、項目都齊，也沒有異常。</div></div></div></div>' : "") + '<div class="card"><div class="sml">' + esc("這個月抄了 " + s.days + " 天・平日沒抄 " + s.miss.length + " 天・異常 " + s.bad.length + " 項") + "</div></div>" + '<label class="ck smck"><input type="checkbox" id="evChk" onchange="$(\'evGo\').disabled=!this.checked">' + esc(s.miss.length ? "上面沒抄的日子確實沒有運轉（不是漏抄），" + (sub ? "仍要送出 " : "確認 ") + m0 + " 月的紀錄" : sub ? "我已確認 " + m0 + " 月的紀錄沒有漏抄，要送出" : "我已看過 " + m0 + " 月的紀錄，確認無誤") + "</label>";
 $("app").innerHTML = h;
 bar('<button class="btn ghost" onclick="back()">' + ic("cal", 20, 2.2) + esc(sub ? "回去修改" : "回去看紀錄") + '</button><button class="btn" id="evGo" disabled onclick="envConfirmGo()">' + ic("check", 22, 2.6) + esc(sub ? "確認送出" : "確認") + "</button>");
};

function envMonthPend(M) {
 return (S.outbox || []).filter((function(j) {
  return j.action === "envSubmit" && j.body && j.body.sys === M.sys && String(j.body.date).slice(0, 7) === M.period && (j.status === "pending" || j.status === "auth");
 }));
}

function envUpFirst(M) {
 var n = envMonthPend(M).length;
 if (!navigator.onLine) return dlg("<b>還不能送出</b><p>手機裡還有 " + n + " 筆這個月的抄表沒上傳（目前沒有網路）。連上網路會自動上傳，上傳完再送出。</p>", [ [ "知道了", null, "" ] ], true);
 busyOn("先把手機裡的 " + n + " 筆抄表上傳…", "上傳完才能送出，請稍候");
 var wait = function() {
  return S.flushing ? new Promise((function(ok) {
   setTimeout(ok, 800);
  })).then(wait) : flush();
 };
 var fail = function(m) {
  busyOff();
  dlg("<b>還不能送出</b><p>" + esc(m) + "</p>", [ [ "知道了", null, "" ] ], true);
 };
 wait().then((function() {
  return obRefresh();
 })).then((function() {
  var left = envMonthPend(M).length;
  if (left) return fail("還有 " + left + " 筆抄表沒上傳完（網路或系統忙），資料都還在手機裡，會自動再傳。上傳完再送出。");
  return api("envMonth", {
   sys: M.sys,
   period: M.period
  }).then((function(r) {
   busyOff();
   S.envM = r;
   if (S.page !== "envMonth") return;
   if (r.status !== "填寫中" && r.status !== "退回") return render();
   envAskPage("submit");
  }));
 })).catch((function(e) {
  fail(e.message || "上傳沒有成功，請再試一次");
 }));
}

function envAct(a) {
 var M = S.envM, reason = "";
 if (a === "return") {
  reason = ($("envCm") || {}).value || "";
  S.envCm = reason;
  var rw = txtWhy(reason, {
   want: "請寫要改哪一天、哪一項"
  });
  if (rw) {
   toast(rw === "還沒寫" ? "退回要寫原因：要改哪一天、哪一項" : esc(rw), "err", 4500);
   var c0 = $("envCm");
   if (c0) {
    c0.classList.add("bad");
    c0.focus();
   }
   return;
  }
  if (!askOk("把 " + ymLabel(M.period) + " " + M.sys + "抄表紀錄退回給抄表的人？\n\n退回原因：" + reason, envAct, arguments)) return;
 } else if (!S.envOk) {
  if (a === "submit" && envMonthPend(M).length) return envUpFirst(M);
  return envAskPage(a);
 }
 S.envOk = false;
 busyOn("處理中…");
 api("envMonthAct", {
  sys: M.sys,
  period: M.period,
  act: a,
  reason
 }).then((function(r) {
  busyOff();
  S.envCm = "";
  toast(r.status === "已歸檔" ? "已歸檔，操作紀錄 PDF 明天存到 NAS" : "已更新：" + r.status, "ok");
  S.envM = null;
  if (S.me) S.me.envDue = (S.me.envDue || []).filter((function(x) {
   return !(x.sys === M.sys && x.period === M.period);
  }));
  render();
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 4500);
 }));
}

function form2Url(withMe) {
 var L = (plat() || {}).links || {}, u = L.form2 || "";
 if (!u) return "";
 if (withMe === false || !L.form2Handler) return u;
 return u + (u.indexOf("?") >= 0 ? "&" : "?") + "usp=pp_url&" + L.form2Handler + "=" + encodeURIComponent(S.me.person.name);
}

var CONS_PILL = {
 待簽名: "warn",
 施工人員簽名中: "info",
 待審核: "info",
 申請中: "info",
 已核准: "ok",
 補件退回: "ng",
 已駁回: "ng",
 已取消: "na",
 已結案: "na"
};

var F1_MSG = "員和工業承攬商建檔（Form 1）：第一次合作請先填這份，填完會收到承諾書，請用印後回傳，謝謝。";

var F2_MSG = "員和工業入廠施工申請（Form 2）：請在施工前 3 個工作天填好，送出後會收到簽名連結，謝謝。";

PLAT_PAGES.cons = function() {
 setTitle("施工申請");
 var L = (plat() || {}).links || {};
 var btns = function(form) {
  return '<div class="btns r3"><button class="btn" onclick="consLink(' + form + ",'share')\">" + ic("share", 18, 2.4) + "傳給廠商</button>" + '<button class="btn ghost" onclick="consLink(' + form + ",'copy')\">" + ic("copy", 18, 2.2) + "複製連結</button>" + '<button class="btn ghost" onclick="consLink(' + form + ",'open')\">" + ic("ext", 18, 2.2) + "打開看看</button></div>";
 };
 var card = function(n, title, desc) {
  return '<div class="card fcard"><div class="fh"><span class="fn">' + n + "</span><b>" + esc(title) + '</b></div><div class="muted">' + esc(desc) + "</div>" + btns(n) + "</div>";
 };
 var h = '<button class="card fcard tbm" onclick="S.mh=null;go(\'meet\')"><div class="fh">' + ic("helmet", 22, 2.2) + "<b>工具箱會議</b></div>" + '<div class="muted">施工當天開工前在現場開：施工人員用手機掃 QR Code 簽名、看完簡報，完成後自動產生紀錄寄出並存檔。</div></button>' + '<div class="sec">給廠商的連結<small>用 LINE 傳給廠商窗口</small></div>' + (L.form1 ? card(1, "廠商建檔（Form 1）", "第一次來員和施工的廠商先填一次。填完系統會寄承諾書，要蓋公司大小章回傳。同一家廠商之後不用再填。") : "") + (L.form2 ? card(2, "入廠施工申請（Form 2）", "每個工程一份，請廠商在施工前 3 個工作天填好。從您的 App 傳出去的連結，會先問您要不要帶入您是「員和承辦人員」。") : "") + '<button class="btn line" onclick="gOpenFrom(\'7-3\')">' + ic("info", 18, 2.4) + "申請流程：廠商和我各要做什麼</button>";
 h += '<div class="sec">我承辦的案件<small>以 Form 2「員和承辦人員」為準</small></div><div id="consList">' + consListHtml() + "</div>";
 if (L.findme) h += '<div class="card"><b>廠商說沒收到簽名信？</b><div class="muted">把這個網址傳給廠商，系統會把簽名連結重寄到他建檔時登記的信箱。</div>' + '<div class="btns"><button class="btn ghost" onclick="shareLink(' + jsq("員和工業：找回簽名連結（系統會重寄到貴公司登記的信箱）") + "," + jsq(L.findme) + ')">' + ic("share", 18, 2.4) + "傳給廠商</button>" + '<button class="btn ghost" onclick="copyText(' + jsq(L.findme) + "," + jsq("連結已複製") + ')">' + ic("copy", 18, 2.2) + "複製連結</button></div></div>";
 $("app").innerHTML = h;
 if (!S.cons || S.cons.at < Date.now() - 12e4) consLoad();
};

function consLink(form, how) {
 var L = (plat() || {}).links || {};
 var run = function(url, msg) {
  if (how === "share") shareLink(msg, url); else if (how === "copy") copyText(url, "連結已複製"); else openUrl(url);
 };
 if (form === 1) return run(L.form1, F1_MSG);
 if (!L.form2Handler) return run(form2Url(false), F2_MSG);
 dlg('<b>要帶入您的資料嗎？</b><p>這個 Form 2 連結會先幫廠商填好：</p><div class="kv"><span>員和承辦人員</span><b>' + esc(S.me.person.name) + "</b></div>" + '<p class="sm">帶入後，案件會出現在您的「我承辦的案件」，輪到您簽名時可以直接在 App 裡簽。</p>', [ [ "帶入我的名字", function() {
  run(form2Url(true), F2_MSG);
 }, "" ], [ "不要帶入", function() {
  run(form2Url(false), F2_MSG);
 }, "ghost" ] ]);
}

var WAIT_T0 = 0, WAIT_LAST = "";

function waitTick() {
 var on = Array.prototype.some.call(document.querySelectorAll(".spin"), (function(e) {
  return e.offsetParent !== null && !/sm/.test(e.className) && !(e.closest && e.closest(".rdi"));
 }));
 var el = document.getElementById("waitTip");
 if (!on || document.hidden) {
  WAIT_T0 = 0;
  WAIT_LAST = "";
  if (el) el.remove();
  return;
 }
 if (!WAIT_T0) {
  WAIT_T0 = Date.now();
  return;
 }
 var sec = Math.round((Date.now() - WAIT_T0) / 1e3);
 if (sec < 3) return;
 var msg = sec < 15 ? "系統正在處理，通常要 5～15 秒，這是正常的" : sec < 40 ? "還在處理中，網路比較慢時會久一點，請再等一下" : "比平常久，系統還在處理，請不要關掉；資料不會不見";
 var html = "<b>" + msg + "</b><span>已等 " + sec + " 秒</span>";
 if (html === WAIT_LAST && el) return;
 if (!el) {
  el = document.createElement("div");
  el.id = "waitTip";
  el.setAttribute("role", "status");
  el.setAttribute("aria-live", "polite");
  document.body.appendChild(el);
 }
 el.innerHTML = html;
 WAIT_LAST = html;
}

setInterval(waitTick, 1e3);

var ASK_PASS = null;

function askOk(msg, fn, args, red) {
 msg = String(msg == null ? "" : msg);
 if (ASK_PASS === msg) {
  ASK_PASS = null;
  return true;
 }
 if (navigator.webdriver && !window.__askDlg) return confirm(msg);
 dlg('<div class="dmsg">' + esc(msg) + "</div>", [ [ "確定", function() {
  ASK_PASS = msg;
  try {
   fn.apply(null, args ? Array.prototype.slice.call(args) : []);
  } finally {
   ASK_PASS = null;
  }
 }, red ? "red" : "" ] ]);
 return false;
}

function infoDlg(msg) {
 msg = String(msg == null ? "" : msg);
 if (navigator.webdriver && !window.__askDlg) return alert(msg);
 dlg('<div class="dmsg">' + esc(msg) + "</div>", [ [ "知道了", null ] ], true);
}

function dlg(html, buttons, noCancel) {
 var d = $("pDlg");
 if (d) d.remove();
 d = document.createElement("div");
 d.id = "pDlg";
 d.className = "dlg";
 d.setAttribute("role", "alertdialog");
 d.innerHTML = '<div class="bx">' + html + '<div class="dbtns"></div></div>';
 var box = d.querySelector(".dbtns");
 (buttons || []).concat(noCancel ? [] : [ [ "取消", null, "ghost" ] ]).forEach((function(b) {
  var el = document.createElement("button");
  el.className = "btn" + (b[2] ? " " + b[2] : "");
  el.textContent = b[0];
  el.onclick = function() {
   d.remove();
   if (b[1]) b[1]();
  };
  box.appendChild(el);
 }));
 d.onclick = function(e) {
  if (e.target === d) d.remove();
 };
 document.body.appendChild(d);
}

function consLoad(fresh) {
 if (!navigator.onLine) {
  S.cons = S.cons || {
   off: true,
   list: []
  };
  var el0 = $("consList");
  if (el0) el0.innerHTML = consListHtml();
  return;
 }
 var done = function(r) {
  S.cons = {
   at: Date.now(),
   list: r.list,
   total: r.total,
   demo: r.demo,
   today: r.today
  };
  consSigFix();
  var el = $("consList");
  if (el && S.page === "cons") el.innerHTML = consListHtml();
 };
 var fail = function(e) {
  S.cons = {
   at: Date.now(),
   err: e.message,
   list: []
  };
  var el = $("consList");
  if (el && S.page === "cons") el.innerHTML = consListHtml();
 };
 if (fresh) return api("consCases", {
  fresh: true
 }, {
  quiet: true
 }).then((function(r) {
  rcClear();
  done(r);
 })).catch(fail);
 apiR("consCases", {}, {
  quiet: true
 }).then(done).catch(fail);
}

function consSigMark(id, what) {
 try {
  var o = JSON.parse(localStorage.getItem("cons_sig") || "{}");
  o[id] = {
   what,
   at: Date.now()
  };
  localStorage.setItem("cons_sig", JSON.stringify(o));
 } catch (e) {}
}

function consSigFix() {
 var o = {};
 try {
  o = JSON.parse(localStorage.getItem("cons_sig") || "{}");
 } catch (e) {}
 var keep = {}, now = Date.now();
 (S.cons.list || []).forEach((function(x) {
  var m = o[x.id];
  if (!m || now - m.at > 30 * 6e4) return;
  keep[x.id] = m;
  if (!x.handlerSigned) {
   x.handlerSigned = true;
   x.canSubmit = !!x.sign && x.status === "施工人員簽名中";
  }
  if (m.what === "submit" && x.status === "施工人員簽名中") {
   x.status = "待審核";
   x.canSubmit = false;
   x.sign = null;
  }
 }));
 try {
  localStorage.setItem("cons_sig", JSON.stringify(keep));
 } catch (e) {}
}

function consStage(x) {
 var t = S.cons && S.cons.today || today();
 if (x.status === "已核准") return x.end && x.end < t ? "已完工" : x.start && x.start > t ? "已核准・待進場" : "施工中";
 return x.status;
}

var CONS_DONE_ST = [ "已結案", "已駁回", "已取消", "已完工" ];

function consIsDone(x) {
 return CONS_DONE_ST.indexOf(consStage(x)) >= 0;
}

function consYear(x) {
 var d = x.start || x.apply || "";
 return d ? String(Number(d.slice(0, 4)) - 1911) : "—";
}

function consTodo(x) {
 return !!(x.sign && (!x.handlerSigned || x.canSubmit));
}

function consListHtml() {
 var c = S.cons;
 if (!c) return loading("讀取案件…");
 if (c.off) return '<div class="muted">連上網路後顯示案件</div>';
 if (c.err) return '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><div class="m">' + esc(c.err) + "</div></div></div></div>";
 if (!c.list.length) return '<div class="empty">目前沒有您承辦的案件</div>';
 var f = S.consF = S.consF || {
  tab: "on",
  year: "",
  dept: "",
  q: ""
 };
 var on = c.list.filter((function(x) {
  return !consIsDone(x);
 })), off = c.list.filter(consIsDone);
 var h = '<div class="seg2 cstab"><button class="' + (f.tab === "on" ? "on" : "") + "\" onclick=\"consF('tab','on')\">進行中 " + on.length + "</button>" + '<button class="' + (f.tab === "off" ? "on" : "") + "\" onclick=\"consF('tab','off')\">已完成 " + off.length + "</button></div>";
 var src = f.tab === "on" ? on : off;
 var years = [], depts = [];
 src.forEach((function(x) {
  var y = consYear(x);
  if (years.indexOf(y) < 0) years.push(y);
  var d = x.dept || "未指定";
  if (depts.indexOf(d) < 0) depts.push(d);
 }));
 years.sort((function(a, b) {
  return b < a ? -1 : 1;
 }));
 if (f.tab === "off" && years.length > 1) {
  if (f.year && years.indexOf(f.year) < 0) f.year = "";
  var yr = f.year || years[0];
  h += '<div class="chips">' + years.map((function(y) {
   return '<button class="chip' + (y === yr ? " on" : "") + "\" onclick=\"consF('year'," + jsq(y) + ')">' + esc(y === "—" ? "未填日期" : y + " 年") + "</button>";
  })).join("") + "</div>";
  src = src.filter((function(x) {
   return consYear(x) === yr;
  }));
 }
 var multi = c.list.some((function(x) {
  return !x.mine;
 }));
 if (multi && depts.length > 1) {
  if (f.dept && depts.indexOf(f.dept) < 0) f.dept = "";
  h += '<div class="chips">' + [ "" ].concat(depts).map((function(d) {
   return '<button class="chip' + (d === f.dept ? " on" : "") + "\" onclick=\"consF('dept'," + jsq(d) + ')">' + esc(d || "全部部門") + "</button>";
  })).join("") + "</div>";
  if (f.dept) src = src.filter((function(x) {
   return (x.dept || "未指定") === f.dept;
  }));
 }
 if (c.list.length > 8) h += '<input class="field" type="search" placeholder="搜尋廠商、工程、案件編號" value="' + esc(f.q) + '" oninput="S.consF.q=this.value;consListOnly()">';
 h += '<div id="consRows">' + consRows(src) + "</div>";
 return h;
}

function consF(k, v) {
 S.consF[k] = S.consF[k] === v && k !== "tab" ? "" : v;
 if (k === "tab") {
  S.consF.year = "";
 }
 var el = $("consList");
 if (el) el.innerHTML = consListHtml();
}

function consListOnly() {
 var el = $("consList");
 if (el) el.innerHTML = consListHtml();
 var q = el && el.querySelector("input[type=search]");
 if (q) {
  q.focus();
  q.setSelectionRange(q.value.length, q.value.length);
 }
}

function consRows(src) {
 var f = S.consF, q = (f.q || "").trim().toLowerCase();
 if (q) src = src.filter((function(x) {
  return (x.id + " " + x.vendor + " " + x.work + " " + x.area + " " + x.owner).toLowerCase().indexOf(q) >= 0;
 }));
 if (!src.length) return '<div class="empty">' + (q ? "找不到「" + esc(f.q) + "」" : f.tab === "on" ? "目前沒有進行中的案件" : "沒有已完成的案件") + "</div>";
 if (f.tab === "on") src = src.filter(consTodo).concat(src.filter((function(x) {
  return !consTodo(x);
 })));
 return '<div class="list">' + src.map((function(x) {
  var i = S.cons.list.indexOf(x), st = consStage(x);
  var hint = x.status === "待簽名" ? "等廠商監督人員簽名" : x.status === "施工人員簽名中" ? x.handlerSigned ? x.canSubmit ? "您已簽，可以提交審核" : "您已簽，等施工人員簽完" : "施工人員簽完後，換您簽名" : x.status === "暫緩－文件不齊" ? "暫緩：承諾書還沒簽回" : x.status === "待審核" ? "環安衛審核中" : x.status === "補件退回" ? "退回補件，請提醒廠商" : "";
  var act = "";
  if (x.sign && !x.handlerSigned) act = '<button class="btn" onclick="event.stopPropagation();consSign(' + i + ')">' + ic("pen", 18, 2.4) + "在 App 內簽名</button>"; else {
   if (x.handlerSigned && x.mine && [ "施工人員簽名中", "待審核" ].indexOf(x.status) >= 0) act = '<span class="csok">' + ic("check", 16, 3) + "您已簽名完成</span>";
   if (x.sign && x.canSubmit) act += '<button class="btn" onclick="event.stopPropagation();consSubmit(' + i + ')">' + ic("up", 18, 2.6) + "提交審核</button>";
  }
  var pc = st === "施工中" ? "ok" : st === "已核准・待進場" ? "info" : st === "已完工" ? "na" : CONS_PILL[x.status] || "na";
  return '<div class="li cs" role="button" tabindex="0" onclick="consOpen(' + i + ')"><span class="mn"><span class="mt">' + esc(x.id + (x.owner && !x.mine ? "・承辦 " + x.owner : "")) + '</span><span class="nm">' + esc(x.vendor) + "</span>" + '<span class="mt">' + esc([ x.work, x.area ].filter(String).join("・")) + '</span><span class="mt">' + esc((x.start ? md(x.start) : "") + (x.end && x.end !== x.start ? "～" + md(x.end) : "")) + (hint ? "・" + esc(hint) : "") + "</span>" + act + '</span><span class="csr">' + pill(pc, "", st) + ic("chev", 18, 2.6) + "</span></div>";
 })).join("") + "</div>";
}

function consOpen(i) {
 var x = S.cons.list[i];
 if (!x) return;
 var d0 = $("pDlg");
 if (d0) d0.remove();
 var dd = document.createElement("div");
 dd.id = "pDlg";
 dd.className = "dlg";
 var row = function(k, v, raw) {
  return v ? '<div class="chr"><b>' + esc(k) + "</b><span>" + (raw ? v : esc(v)) + "</span></div>" : "";
 };
 var tel = String(x.phone || "").replace(/[^\d+#]/g, "");
 var days = x.start ? x.start === x.end || !x.end ? md(x.start) : md(x.start) + "～" + md(x.end) : "";
 var spec = x.spec && !/無特殊作業|以上皆非/.test(x.spec) ? x.spec : "無";
 var ok = function(b) {
  return b ? '<span class="cy">' + ic("check", 14, 3) + "已簽</span>" : '<span class="cn">未簽</span>';
 };
 var ws = x.workers || [];
 var act = "";
 if (x.sign && !x.handlerSigned) act = '<button class="btn" onclick="$(\'pDlg\').remove();consSign(' + i + ')">' + ic("pen", 18, 2.4) + "在 App 內簽名</button>"; else if (x.sign && x.canSubmit) act = '<button class="btn" onclick="$(\'pDlg\').remove();consSubmit(' + i + ')">' + ic("up", 18, 2.6) + "提交審核</button>";
 dd.innerHTML = '<div class="bx chd"><button class="chclose" aria-label="關閉" onclick="$(\'pDlg\').remove()">' + ic("x", 26, 2.8) + "</button>" + '<div class="muted">' + esc(x.id) + '</div><div class="mr"><b class="chn">' + esc(x.vendor) + "</b></div>" + '<div class="chf"><span>' + esc(consStage(x)) + "</span>" + (x.handlerSigned ? "<span>承辦人已簽名</span>" : "") + "</div>" + '<div class="chsec">施工內容</div>' + row("工程名稱", x.work) + row("施工區域", x.area) + row("施工期間", days) + row("申請日", x.apply ? md(x.apply) : "") + row("特殊作業", spec) + row("環境潛在危害", x.env) + row("備註", x.note) + '<div class="chsec">廠商聯絡</div>' + (x.contact || tel || x.email ? row("聯絡人", x.contact) + row("電話", tel ? '<a href="tel:' + esc(tel) + '">' + esc(x.phone) + "</a>" : "", true) + row("Email", x.email) : '<div class="muted">廠商主檔沒有聯絡資料</div>') + row("現場監督人員", x.sup) + '<div class="chsec">施工人員' + (ws.length ? "（" + ws.length + " 人）" : "") + "</div>" + (ws.length ? '<div class="cswk">' + ws.map((function(n) {
  return "<span>" + esc(n) + "</span>";
 })).join("") + "</div>" : '<div class="muted">Form 2 沒有填施工人員</div>') + '<div class="chsec">簽名進度</div>' + row("廠商監督人員", ok(x.repSigned), true) + (ws.length || x.wSigned ? row("施工人員", x.wSigned + " / " + (ws.length || "—") + " 人", false) : "") + row("員和承辦人員" + (x.owner ? "（" + x.owner + "）" : ""), ok(x.handlerSigned), true) + (act ? '<div class="btns" style="margin-top:12px">' + act + "</div>" : "") + "</div>";
 document.body.appendChild(dd);
 dd.addEventListener("click", (function(e) {
  if (e.target === dd) dd.remove();
 }));
}

function consApi(sign, body) {
 if (sign.api === "demo") return new Promise((function(res) {
  setTimeout((function() {
   res({
    ok: true,
    workersDone: true,
    demo: true
   });
  }), 600);
 }));
 return fetch(sign.api, {
  method: "POST",
  redirect: "follow",
  body: JSON.stringify(Object.assign({
   caseId: sign.caseId,
   token: sign.token
  }, body))
 }).then((function(r) {
  return r.text();
 })).then((function(t) {
  var j;
  try {
   j = JSON.parse(t);
  } catch (e) {
   var x = new Error("承攬商系統還沒裝 App 簽名功能");
   x.noApi = true;
   throw x;
  }
  return j;
 }));
}

function consSign(i) {
 var x = S.cons.list[i], sig = S.me.signature;
 if (!sig || !sig.image) return dlg("<b>還沒有您的簽名</b><p>請先到「設定 → 我的簽名」簽好，之後就能直接帶入。</p>", [ [ "去簽名", function() {
  go("sign");
 }, "" ] ]);
 var last = x.repSigned && (x.workers || []).length > 0 && x.wSigned >= x.workers.length;
 dlg("<b>" + (last ? "簽名並提交審核？" : "用您的簽名簽這個案件？") + "</b><p>" + esc(x.id + "・" + x.vendor) + "<br>" + esc(x.work) + '</p><img class="sigprev" src="' + esc(sig.image) + '" alt="我的簽名">' + '<p class="sm">會以「員和承辦人員 ' + esc(S.me.person.name) + "」簽名，簽完不能撤回。" + (last ? "監督人員與施工人員都已簽名，簽完會直接送環安衛審核。" : "") + "</p>", [ [ last ? "簽名並提交審核" : "確認簽名", function() {
  consSignGo(i);
 }, "" ], [ "改開簽名頁自己簽", function() {
  consFallback(x);
 }, "ghost" ] ]);
}

function consSignGo(i) {
 var x = S.cons.list[i];
 if (!navigator.onLine) return toast("沒有網路，簽名要連上網路", "err", 3500);
 busyOn("簽名中…", "約 5～10 秒");
 consApi(x.sign, {
  action: "handlerSign",
  name: S.me.person.name,
  dataUrl: S.me.signature.image
 }).then((function(r) {
  busyOff();
  if (!r.ok && /已簽|已經簽/.test(r.error || "")) {
   consSigMark(x.id, "sign");
   x.handlerSigned = true;
   x.canSubmit = x.status === "施工人員簽名中";
   toast("這個案件您已經簽過名了", "ok", 3500);
   var el2 = $("consList");
   if (el2) el2.innerHTML = consListHtml();
   return consLoad(true);
  }
  if (!r.ok) return toast(esc(r.error || "簽名沒有成功"), "err", 5e3);
  x.handlerSigned = true;
  x.canSubmit = x.status === "施工人員簽名中";
  if (!x.demo) consSigMark(x.id, "sign");
  if (r.workersDone) return consSubmit(i, true);
  toast("已簽名；等施工人員都簽完再提交審核", "ok", 4e3);
  var el = $("consList");
  if (el) el.innerHTML = consListHtml();
  if (!x.demo) setTimeout((function() {
   consLoad(true);
  }), 1500);
 })).catch((function(e) {
  busyOff();
  if (e.noApi) {
   toast("承攬商系統還不能在 App 內簽名，改開原本的簽名頁", "", 3500);
   consFallback(x);
  } else toast(esc(e.message), "err", 4e3);
 }));
}

function consSubmit(i, afterSign) {
 var x = S.cons.list[i];
 busyOn(afterSign ? "已簽名，提交審核中…" : "提交審核中…");
 consApi(x.sign, {
  action: "submitForReview"
 }).then((function(r) {
  busyOff();
  if (!r.ok) {
   var el0 = $("consList");
   if (el0) el0.innerHTML = consListHtml();
   return toast(esc(r.error || "提交沒有成功"), "err", 6e3);
  }
  x.status = "待審核";
  x.canSubmit = false;
  x.sign = null;
  if (!x.demo) {
   consSigMark(x.id, "submit");
   setTimeout((function() {
    consLoad(true);
   }), 1500);
  }
  toast(afterSign ? "已簽名並提交審核，環安衛會收到通知" : "已提交審核，環安衛會收到通知", "ok", 4500);
  var el = $("consList");
  if (el) el.innerHTML = consListHtml();
 })).catch((function(e) {
  busyOff();
  if (e.noApi) consFallback(x); else toast(esc(e.message), "err", 4e3);
 }));
}

function consFallback(x) {
 if (x.handlerLink) openUrl(x.handlerLink); else toast("示範區不會開啟正式簽名頁", "", 3e3);
}

function gOpenFrom(no) {
 go("guide", {
  sec: no
 });
}

var EDU_CAT_COLOR = {
 教育訓練: "info",
 衛教文宣: "ok"
};

var EDU_LANG = {
 zh: "中文",
 th: "ภาษาไทย",
 en: "English"
};

function eduPreview(x) {
 return isEhs() && !S.dev && !!x && x.forMe === false;
}

function minsToH(m) {
 var n = Number(m);
 return n > 0 ? String(Math.round(n / 60 * 100) / 100) : "";
}

function eduDur(h) {
 var m = Math.round(Number(h) * 60);
 return !(m > 0) ? "" : m % 60 ? m + " 分鐘" : m / 60 + " 小時";
}

function eduMinsChips(id, key) {
 return '<div class="minchips">' + [ 30, 60, 90, 120, 180 ].map((function(m) {
  return '<button class="chip" onclick="var e=$(\'' + id + "');e.value=" + m + ';e.oninput()">' + m + " 分</button>";
 })).join("") + "</div>";
}

function eduState(x) {
 if (isEhs() && x.forMe === false) return x.course ? [ "na", "", x.due ? "期限 " + md(x.due) : "開課中" ] : null;
 if (x.course) return x.done ? [ "ok", "check", "已完成" ] : x.due && x.due < today() ? [ "ng", "", "已逾期" ] : [ "warn", "", x.due ? "期限 " + md(x.due) : "待完成" ];
 return x.needAck ? x.acked ? [ "ok", "check", "已確認" ] : [ "warn", "", "請看完確認" ] : x.opened ? null : [ "ng", "", "新" ];
}

function eduRow(x) {
 var st = eduState(x), meta = x.cat + (x.course && x.hours ? "・" + eduDur(x.hours) : "") + "・" + x.time.slice(5, 10).replace("-", "/") + (x.files.length ? "・" + x.files.length + " 個附件" : "");
 return '<button class="li' + (x.opened ? "" : " unread") + "\" onclick=\"go('eduItem',{id:" + jsq(x.id) + '})"><span class="mn"><span class="mt">' + esc(meta) + '</span><span class="nm">' + (x.opened ? "" : '<i class="ndot"></i>') + esc(x.title) + "</span></span>" + (st ? pill(st[0], st[1], st[2]) : "") + "</button>";
}

PLAT_PAGES.edu = function() {
 setTitle("環安衛教育訓練");
 var e = S.edu;
 if (!e) {
  $("app").innerHTML = loading("讀取文宣…");
  apiR("eduList", {}, {
   fresh: function(r) {
    if (S.edu) {
     S.edu.list = r.list;
     S.edu.cats = r.cats;
    }
   }
  }).then((function(r) {
   S.edu = {
    list: r.list,
    cats: r.cats,
    cat: ""
   };
   if (S.page === "edu") render();
  })).catch((function(x) {
   $("app").innerHTML = errBox("讀不到教育訓練", x.message) + '<button class="btn navy" onclick="render()">再試一次</button>';
  }));
  return;
 }
 var h = "";
 if (isEhs()) h += '<div class="btns"><button class="btn" onclick="S.ep=null;go(\'eduPost\')">' + ic("plus", 18, 2.4) + '發布教育訓練／文宣</button><button class="btn ghost" onclick="S.es=null;go(\'eduStats\')">' + ic("review", 18, 2.4) + "閱讀紀錄</button></div>" + edDraftHtml();
 var isTodo = function(x) {
  return x.forMe !== false && (x.course ? !x.done : x.needAck ? !x.acked : !x.opened);
 };
 var todoL = e.list.filter(isTodo).sort((function(a, b) {
  return String(a.due || "9999").localeCompare(String(b.due || "9999")) || (b.course ? 1 : 0) - (a.course ? 1 : 0);
 }));
 var view = e.view || (todoL.length ? "todo" : "all");
 var tabs = [ [ "todo", "待完成", todoL.length ] ].concat([ [ "all", "全部" ], [ "lib", "教材庫" ], [ "risk", "高風險作業" ] ]);
 h += '<div class="seg2 cstab" style="grid-template-columns:repeat(' + tabs.length + ',minmax(0,1fr))">' + tabs.map((function(v) {
  return '<button class="' + (view === v[0] ? "on" : "") + '" onclick="S.edu.view=' + jsq(v[0]) + ';render()"><span>' + esc(v[1]) + "</span>" + (v[2] ? " <b data-raw>" + v[2] + "</b>" : "") + "</button>";
 })).join("") + "</div>";
 if (view === "lib") {
  $("app").innerHTML = h + eduLibHtml(e);
  return;
 }
 if (view === "risk") {
  $("app").innerHTML = h + riskHtml();
  return;
 }
 if (view === "todo") {
  h += todoL.length ? '<div class="muted upnote" style="margin:4px 2px 8px">期限近的在上面</div>' + '<div class="list">' + todoL.map(eduRow).join("") + "</div>" : '<div class="empty">都完成了，沒有待完成的</div>';
  $("app").innerHTML = h;
  return;
 }
 h += '<div class="seg">' + [ "" ].concat(e.cats).map((function(c) {
  return '<button class="' + (e.cat === c ? "on" : "") + '" onclick="S.edu.cat=' + jsq(c) + ';render()">' + esc(c || "全部") + "</button>";
 })).join("") + "</div>";
 var list = e.list.filter((function(x) {
  return !e.cat || x.cat === e.cat;
 }));
 if (!list.length) h += '<div class="empty">目前沒有' + esc(e.cat || "文宣") + "</div>"; else h += '<div class="list">' + list.map(eduRow).join("") + "</div>";
 h += '<div class="muted upnote">教育訓練看完要按「我已完成」（會自動簽到）；衛教文宣看完就好。</div>';
 $("app").innerHTML = h;
};

PLAT_PAGES.eduItem = function() {
 setTitle("環安衛教育訓練");
 var id = S.arg.id, x = S.eduItem && S.eduItem.id === id ? S.eduItem : null;
 if (!x) {
  $("app").innerHTML = loading("讀取中…");
  api("eduGet", {
   id
  }).then((function(r) {
   S.eduItem = r;
   r._t0 = Date.now();
   S.eq = {
    ans: [],
    wrong: []
   };
   if (S.edu) S.edu.list.forEach((function(y) {
    if (y.id === id) {
     y.opened = true;
    }
   }));
   if (r.firstOpen && !r.course && !r.needAck) eduDec();
   if (r.noticeRead) eduNoticeLocal(r.title);
   if (S.page === "eduItem") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到這則文宣", e.message);
  }));
  return;
 }
 var info = [ x.time.slice(0, 10).replace(/-/g, "/"), x.by ].concat(x.course ? [ x.hours ? eduDur(x.hours) : "", x.teacher ? "講師 " + x.teacher : "", x.due ? "期限 " + md(x.due) : "" ] : []).filter(String).join("・");
 var h = '<div class="card edi"><div class="mt">' + pill(EDU_CAT_COLOR[x.cat] || "na", "", x.cat) + "　" + esc(info) + "</div>" + '<h2 class="gh">' + esc(x.title) + "</h2>" + (x.body ? '<div class="edb">' + esc(x.body) + "</div>" : "") + "</div>";
 var pl = Object.keys(x.pages || {});
 if (pl.length) {
  var my0 = window.I18N ? I18N.lang() : "zh";
  pl.sort((function(a, b) {
   return (a === my0 ? 0 : a === "zh" ? 1 : 2) - (b === my0 ? 0 : b === "zh" ? 1 : 2);
  }));
  h += '<div class="sec">' + (x.course ? "教材" : "內容") + (x.readDone ? '<small class="okt">' + ic("check", 14, 3) + "已看完</small>" : "<small>選一種語言，從第一頁看到最後一頁</small>") + '</div><div class="rdl">' + pl.map((function(lg, i) {
   return '<button class="btn' + (i ? " line" : "") + "\" onclick=\"go('eduRead',{id:" + jsq(x.id) + ",lang:" + jsq(lg) + '})">' + ic("book", 20, 2.4) + "<span data-raw>" + esc(EDU_LANG[lg] || lg) + "</span><small>" + x.pages[lg].length + " 頁</small></button>";
  })).join("") + "</div>";
 }
 if (x.files.length && pl.length) {
  h += '<details class="edoth"><summary>原始檔案（' + x.files.length + '）</summary><div class="list">' + x.files.map((function(f) {
   return '<button class="li" onclick="eduOpen(' + jsq(x.id) + "," + jsq(f.id) + ')">' + ic(/^image/.test(f.mime) ? "img" : "pdf", 22, 2.2) + '<span class="mn"><span class="nm">' + esc(f.name) + '</span><span class="mt">' + esc(fsz(f.size)) + "</span></span>" + ic("chev", 18, 2.6) + "</button>";
  })).join("") + '</div></details><div id="eduView"></div>';
 } else if (x.files.length) {
  var my = window.I18N ? I18N.lang() : "zh", lg = function(f) {
   return f.lang || "zh";
  };
  var multi = x.files.some((function(f) {
   return lg(f) !== "zh";
  }));
  var mine = x.files.filter((function(f) {
   return lg(f) === my;
  }));
  if (!mine.length) mine = x.files.filter((function(f) {
   return lg(f) === "zh";
  }));
  if (!mine.length || isEhs()) mine = x.files.slice().sort((function(a, b) {
   return (lg(a) === my ? 0 : 1) - (lg(b) === my ? 0 : 1);
  }));
  var rest = x.files.filter((function(f) {
   return mine.indexOf(f) < 0;
  }));
  var row = function(f) {
   return '<button class="li" onclick="eduOpen(' + jsq(x.id) + "," + jsq(f.id) + ')">' + ic(/^image/.test(f.mime) ? "img" : "pdf", 22, 2.2) + '<span class="mn"><span class="nm">' + esc(f.name) + '</span><span class="mt">' + esc(fsz(f.size)) + "</span></span>" + (multi ? '<span class="pill p-na" data-raw>' + esc(EDU_LANG[lg(f)] || "中文") + "</span>" : "") + ic("chev", 18, 2.6) + "</button>";
  };
  h += '<div class="sec">' + (x.course ? "教材" : "附件") + '</div><div class="list">' + mine.map(row).join("") + "</div>" + (rest.length ? '<details class="edoth"><summary>其他語言版本（' + rest.length + '）</summary><div class="list">' + rest.map(row).join("") + "</div></details>" : "") + '<div id="eduView"></div>';
 }
 if (x.videos && x.videos.length) h += eduVideoHtml(x);
 if (x.link) h += '<button class="btn line" onclick="openUrl(' + jsq(x.link) + ')">' + ic("link", 18, 2.4) + "打開相關連結</button>";
 var vLeft = eduLeft(x), ehsView = eduPreview(x);
 if (x.course && x.quiz.length && !x.done) {
  var needRead = pl.length && !x.readDone && !ehsView;
  h += '<div class="sec" id="quizTop">考試</div><div class="card qintro"><div class="qi">' + ic("clip", 26, 2.2) + "</div><div><b>" + x.quiz.length + " 題選擇題・" + (x.pass || 100) + " 分及格</b>" + '<div class="muted">' + (ehsView ? "環安衛可以先預覽考題（不簽到）" : vLeft ? "上課時間滿了才能考試" : needRead ? "先看完教材才能考試" : "上完課按下面「我已上課完成，去考試」") + "・沒過要整份重考</div>" + (x.lastScore != null && x.tries ? '<div class="ngt">上次 ' + x.lastScore + " 分，沒有到 " + (x.pass || 100) + " 分（已考 " + x.tries + " 次）</div>" : "") + "</div></div>";
 }
 $("app").innerHTML = h;
 eduVideoInit(x);
 if (ehsView) {
  if (x.course && x.quiz.length) bar('<button class="btn line" onclick="eduQuizGo()">' + ic("clip", 20, 2.4) + "預覽考題（環安衛不簽到）</button>");
  return;
 }
 var rd0 = pl.length && !x.readDone ? '<button class="btn" onclick="go(\'eduRead\',{id:' + jsq(x.id) + ",lang:" + jsq(pl[0]) + '})">' + ic("book", 22, 2.6) + "開始閱讀</button>" : "";
 if (!x.course && pl.length) {
  bar(x.acked || x.readDone ? '<div class="donebar">' + ic("check", 20, 3) + "已閱讀" + (x.ackAt ? "・" + esc(x.ackAt.slice(5).replace("-", "/")) : "") + "</div>" : rd0);
  return;
 }
 if (x.course && !x.done && rd0) {
  bar(rd0);
  return;
 }
 if (x.course) {
  if (x.done) bar('<div class="donebar">' + ic("check", 20, 3) + "已完成・" + esc(x.doneAt.slice(5).replace("-", "/")) + (x.score ? "・測驗 " + esc(x.score) : "") + "・已簽到</div>"); else if (vLeft) bar(eduLockBtn(x, vLeft)); else if (x.quiz.length) bar(eduGoQuizBtn()); else if (!x.quiz.length) bar('<button class="btn" id="doneBtn" onclick="eduDone()">' + ic("check", 22, 3) + "我已完成（帶入簽名）</button>");
 } else if (x.needAck && !x.acked) bar('<button class="btn" id="ackBtn" onclick="eduAck()">' + ic("check", 22, 3) + "我已閱讀，了解內容</button>"); else if (x.acked) bar('<div class="donebar">' + ic("check", 20, 3) + "已確認閱讀・" + esc(x.ackAt.slice(5).replace("-", "/")) + "</div>");
};

PLAT_PAGES.eduRead = function() {
 var id = S.arg.id, lang = S.arg.lang, x = S.eduItem && S.eduItem.id === id ? S.eduItem : null;
 setTitle(x ? x.title : "閱讀教材");
 if (!x) {
  go("eduItem", {
   id
  });
  return;
 }
 var pg = (x.pages || {})[lang] || [];
 S.rd = {
  id,
  lang,
  n: pg.length,
  got: 0,
  busy: false,
  done: !!x.readDone,
  moved: false
 };
 $("app").innerHTML = '<div class="rdh"><span data-raw>' + esc(EDU_LANG[lang] || lang) + "</span>・共 " + pg.length + " 頁</div>" + pg.map((function(p, i) {
  return '<div class="rdp" id="rdp' + i + '"><div class="rdn">' + (i + 1) + " / " + pg.length + '</div><div class="rdi"><span class="spin"></span></div>' + (p.t ? '<div class="rdt" data-raw>' + esc(p.t) + "</div>" : "") + "</div>";
 })).join("") + '<div id="rdEnd" class="rdend">' + (S.rd.done ? "已看完" : "— 最後一頁 —") + "</div>";
 rdBar();
 rdLoad();
 window.onscroll = function() {
  if (S.page !== "eduRead") {
   window.onscroll = null;
   return;
  }
  if (window.scrollY > 40) S.rd.moved = true;
  rdLoad();
  rdCheck();
 };
};

function rdLabel(x) {
 if (!x || !x.course) return "我已完成閱讀";
 if (x.quiz && x.quiz.length) return "我已完成閱讀，去考試";
 return "我已完成閱讀（帶入簽名）";
}

function rdBar() {
 var r = S.rd;
 if (!r) return;
 var x = S.eduItem && S.eduItem.id === r.id ? S.eduItem : null;
 if (r.done && (!x || !x.course || x.done)) {
  bar('<div class="donebar">' + ic("check", 20, 3) + (x && x.course ? "已完成・已簽到" : "已閱讀") + "</div>");
  return;
 }
 if (r.done || r.atEnd) {
  bar('<button class="btn" id="rdFin" onclick="rdFinish()">' + ic("check", 22, 3) + esc(rdLabel(x)) + "</button>");
  return;
 }
 bar('<div class="rdbar"><div class="rdpg"><i style="width:' + Math.round(100 * rdSeen() / Math.max(1, r.n)) + '%"></i></div><span>看到第 ' + rdSeen() + " / " + r.n + " 頁，滑到最後一頁就可以按完成</span></div>");
}

function rdFinish() {
 var r = S.rd, x = S.eduItem;
 if (!r || !x || r.saving) return;
 var after = function() {
  if (!x.course) {
   toast("已記錄閱讀，謝謝", "ok", 3e3);
   back();
   return;
  }
  var left = eduLeft(x);
  if (left) {
   toast(eduLockTxt(x, left), "warn", 4e3);
   back();
   return;
  }
  if (x.quiz && x.quiz.length) {
   S.stack.pop();
   S.page = "eduItem";
   S.arg = {
    id: x.id
   };
   eduQuizGo();
   return;
  }
  eduDone(false, true);
 };
 if (r.done) return after();
 if (r.ehsOnly) {
  toast("已看到最後（環安衛預覽，不記錄）", "ok", 3e3);
  back();
  return;
 }
 r.saving = true;
 var bt = $("rdFin");
 if (bt) {
  bt.disabled = true;
  bt.innerHTML = '<span class="spin"></span>送出中…';
 }
 api("eduRead", {
  id: r.id,
  lang: r.lang
 }).then((function(o) {
  r.saving = false;
  r.done = true;
  x.readDone = o.at || now16();
  if (!x.course) {
   if (!x.acked && x.needAck && !o.ehs && !o.dev) eduDec();
   x.acked = true;
   x.ackAt = o.ackAt || x.ackAt;
  }
  if (S.edu) S.edu.list.forEach((function(y) {
   if (y.id === r.id && !y.course) y.acked = true;
  }));
  var end = $("rdEnd");
  if (end) end.textContent = "已看完";
  if (o.ehs || o.dev) {
   toast(o.ehs ? "已看到最後（環安衛預覽，不記錄）" : "開發者模式不記錄", "ok", 3e3);
   back();
   return;
  }
  after();
 })).catch((function(e) {
  r.saving = false;
  rdBar();
  toast(esc(e.message), "err", 4e3);
 }));
}

function rdSeen() {
 var n = 0, H = window.innerHeight;
 for (var i = 0; i < S.rd.n; i++) {
  var e = $("rdp" + i);
  if (e && e.getBoundingClientRect().top < H * .8) n = i + 1;
 }
 return n;
}

function rdLoad() {
 var r = S.rd;
 if (!r || r.busy || r.got >= r.n) return;
 var last = $("rdp" + Math.max(0, r.got - 1));
 if (r.got && last && last.getBoundingClientRect().top > window.innerHeight * 2.5) return;
 r.busy = true;
 api("eduPages", {
  id: r.id,
  lang: r.lang,
  from: r.got,
  n: 3
 }).then((function(o) {
  o.pages.forEach((function(p) {
   var e = $("rdp" + p.i);
   if (!e) return;
   e.querySelector(".rdi").innerHTML = '<img src="data:' + p.mime + ";base64," + p.data + '" alt="第 ' + (p.i + 1) + ' 頁">';
  }));
  r.got += o.pages.length;
  r.busy = false;
  rdBar();
  if (S.page === "eduRead") {
   rdLoad();
   rdCheck();
  }
 })).catch((function(e) {
  r.busy = false;
  toast(esc(e.message), "err", 4e3);
 }));
}

function rdCheck() {
 var r = S.rd;
 if (!r || r.done || r.atEnd) {
  if (r && !r.done) rdBar();
  return;
 }
 rdBar();
 var end = $("rdEnd");
 if (!end || r.got < r.n) return;
 if (end.getBoundingClientRect().top > window.innerHeight) return;
 r.atEnd = true;
 rdBar();
}

function now16() {
 var d = new Date;
 return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
}

function eduDec() {
 var p = plat(), id = S.eduItem && S.eduItem.id;
 if (!p || !p.eduUnread) return;
 p.eduUnread = Math.max(0, p.eduUnread - 1);
 if (p.eduTodo && id) p.eduTodo = p.eduTodo.filter((function(x) {
  return x.id !== id;
 }));
 var raw = lsGet(LS.ME, null);
 if (raw && raw.plat) {
  raw.plat.eduUnread = p.eduUnread;
  raw.plat.eduTodo = p.eduTodo;
  lsSet(LS.ME, raw);
 }
}

function eduNoticeLocal(title) {
 if (!title || !S.me) return;
 var hit = function(x) {
  return !x.read && /^(教育訓練|衛教文宣|教育訓練提醒)$/.test(x.type || "") && (String(x.title || "").indexOf(title) >= 0 || String(x.body || "").indexOf(title) >= 0);
 };
 var n = 0;
 (S.me.notices || []).forEach((function(x) {
  if (hit(x)) {
   x.read = true;
   n++;
  }
 }));
 if (n) S.me.unread = Math.max(0, (S.me.unread || 0) - n);
 var raw = lsGet(LS.ME, null);
 if (raw) {
  var k = 0;
  (raw.notices || []).forEach((function(x) {
   if (hit(x)) {
    x.read = true;
    k++;
   }
  }));
  raw.unread = Math.max(0, (raw.unread || 0) - k);
  lsSet(LS.ME, raw);
 }
}

function fsz(n) {
 n = Number(n) || 0;
 return n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
}

function eduOpen(id, fid) {
 if (!navigator.onLine) return toast("沒有網路，附件要連上網路才能看", "err", 3500);
 busyOn("開啟附件…");
 api("eduFile", {
  id,
  file: fid
 }).then((function(r) {
  busyOff();
  if (r.mime === "application/pdf") return pdfShow((function() {
   return Promise.resolve(r);
  }));
  var bin = atob(r.data), arr = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  var url = URL.createObjectURL(new Blob([ arr ], {
   type: r.mime
  }));
  if (/^image/.test(r.mime)) {
   var v = $("eduView");
   if (v) {
    v.innerHTML = '<img class="edimg" src="' + url + '" alt="' + esc(r.name) + '">';
    v.scrollIntoView({
     behavior: "smooth"
    });
   }
   return;
  }
  var w = window.open(url, "_blank");
  if (!w) {
   var a = document.createElement("a");
   a.href = url;
   a.download = r.name;
   document.body.appendChild(a);
   a.click();
   a.remove();
  }
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 4e3);
 }));
}

function eduAck() {
 var b = $("ackBtn");
 b.disabled = true;
 b.innerHTML = '<span class="spin"></span>送出中…';
 api("eduAck", {
  id: S.eduItem.id
 }).then((function(r) {
  S.eduItem.acked = true;
  S.eduItem.ackAt = r.ackAt;
  eduDec();
  if (S.edu) S.edu.list.forEach((function(y) {
   if (y.id === S.eduItem.id) y.acked = true;
  }));
  toast("已記錄，謝謝", "ok");
  render();
 })).catch((function(e) {
  b.disabled = false;
  b.innerHTML = ic("check", 22, 3) + "我已閱讀，了解內容";
  toast(esc(e.message), "err", 4e3);
 }));
}

function eduDone(dry, quick) {
 var x = S.eduItem, q = S.eq || {
  ans: []
 }, sig = S.me.signature;
 for (var i = 0; i < x.quiz.length; i++) if (q.ans[i] == null) {
  toast("第 " + (i + 1) + " 題還沒作答", "err");
  if (S.page === "eduQuiz") {
   S.eq.i = i;
   render();
  }
  return;
 }
 if (dry) {
  busyOn("批改中…");
  return api("eduDone", {
   id: x.id,
   answers: q.ans,
   dry: true
  }).then((function(r) {
   busyOff();
   S.eq.res = {
    dry: true,
    pass: r.done,
    score: r.score,
    need: r.pass,
    right: r.right,
    total: r.total,
    wrong: r.wrong || []
   };
   render();
  })).catch((function(e) {
   busyOff();
   toast(esc(e.message), "err", 4500);
  }));
 }
 if (!sig || !sig.image) return dlg("<b>還沒有您的簽名</b><p>請先到「設定 → 我的簽名」簽好，完成時會自動帶入。</p>", [ [ "去簽名", function() {
  go("sign");
 }, "" ] ]);
 if (S.dev) return devBlock("教育訓練完成簽到");
 var send = function() {
  busyOn("送出中…");
  api("eduDone", {
   id: x.id,
   answers: q.ans
  }).then((function(r) {
   busyOff();
   if (!r.done) {
    x.tries = r.tries;
    x.lastScore = r.score;
    S.eq = {
     ans: [],
     i: 0,
     res: {
      pass: false,
      score: r.score,
      need: r.pass,
      right: r.right,
      total: r.total,
      tries: r.tries
     }
    };
    render();
    return;
   }
   x.done = true;
   x.doneAt = r.doneAt;
   x.score = r.score || "";
   eduDec();
   if (S.edu) S.edu.list.forEach((function(y) {
    if (y.id === x.id) y.done = true;
   }));
   if (S.page === "eduQuiz") {
    S.eq.res = {
     pass: true,
     score: r.score
    };
    render();
   } else {
    toast("已完成，簽名已帶入簽到表，謝謝", "ok", 3500);
    if (S.page === "eduRead") back(); else render();
   }
  })).catch((function(e) {
   busyOff();
   if (S.page === "eduRead") rdBar();
   toast(esc(e.message), "err", 4500);
  }));
 };
 if (quick) return send();
 dlg("<b>完成這堂教育訓練？</b><p>" + esc(x.title) + (x.hours ? "（" + eduDur(x.hours) + "）" : "") + '</p><img class="sigprev" src="' + esc(sig.image) + '" alt="我的簽名"><p class="sm">會用您的簽名寫進教育訓練簽到表。</p>', [ [ "確認完成", send, "" ] ]);
}

var EDU_TOPICS = [ "一般安全衛生教育訓練", "危害辨識教育訓練", "呼吸防護教育訓練", "安全防災教育訓練", "環安衛教育訓練", "堆高機回訓", "新進人員教育訓練" ];

function edDraftHtml() {
 if (!isEhs()) return "";
 if (!S.edD) {
  S.edD = {
   list: null
  };
  apiR("eduDrafts", {}).then((function(r) {
   S.edD.list = r.list || [];
   if (S.page === "edu" && S.edD.list.length) render();
  })).catch((function() {
   S.edD.list = [];
  }));
  return "";
 }
 var L = S.edD.list || [];
 if (!L.length) return "";
 return '<div class="sec">待發文宣（' + L.length + "）</div>" + L.map((function(d) {
  return '<div class="card"><div class="mr"><b>' + esc(d.title) + "</b>" + pill("info", "", d.from || "小恩") + '</div><div class="muted sm2">' + esc(d.time) + " 產生・還沒發給任何人</div>" + '<div class="edd">' + esc(String(d.body).slice(0, 140)) + (String(d.body).length > 140 ? "…" : "") + "</div>" + '<div class="btns"><button class="btn" onclick="edDraftUse(' + jsq(d.id) + ')">' + ic("pen", 18, 2.4) + '修改並選人發布</button><button class="btn ghost" onclick="edDraftDrop(' + jsq(d.id) + ')">不發</button></div></div>';
 })).join("");
}

function edDraftUse(id) {
 S.epDraft = (S.edD.list || []).filter((function(d) {
  return d.id === id;
 }))[0];
 S.ep = null;
 go("eduPost");
}

function edDraftDrop(id) {
 if (!askOk("這則不發了？（之後不會再出現在待發文宣）", edDraftDrop, arguments, true)) return;
 api("eduDraftSet", {
  id
 }).then((function() {
  S.edD.list = S.edD.list.filter((function(d) {
   return d.id !== id;
  }));
  toast("已移除", "ok");
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

PLAT_PAGES.eduPost = function() {
 setTitle(S.ep && S.ep.cat === "衛教文宣" ? "發布衛教文宣" : "發布教育訓練");
 if (!isEhs()) return back();
 if (!S.ep) {
  $("app").innerHTML = loading("讀取人員名單…");
  apiR("bcPeople", {}).then((function(r) {
   S.ep = {
    depts: r.depts,
    cat: "教育訓練",
    title: "",
    body: "",
    link: "",
    files: [],
    mode: "all",
    depts2: {},
    names: {},
    mgrOnly: false,
    needAck: true,
    mail: false,
    up: 0,
    hours: "",
    teacher: S.me.person.name,
    due: "",
    quiz: [],
    topic: "",
    videos: [],
    pass: "80"
   };
   var d = S.epDraft;
   S.epDraft = null;
   if (d) Object.assign(S.ep, {
    cat: d.cat || "衛教文宣",
    title: d.title,
    body: d.body,
    needAck: false,
    draftId: d.id,
    mode: "name"
   });
   if (S.page === "eduPost") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到人員名單", e.message);
  }));
  return;
 }
 var b = S.ep, course = b.cat === "教育訓練", h = "";
 if (b.draftId) h += '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><div class="m">這是小恩產生的文宣草稿：內容可以直接改，選好要發給誰再按發布。</div></div></div></div>';
 h += '<div class="sec">1. 類別</div><div class="seg">' + [ "教育訓練", "衛教文宣" ].map((function(c) {
  return '<button class="' + (b.cat === c ? "on" : "") + '" onclick="S.ep.cat=' + jsq(c) + ";S.ep.needAck=" + (c === "教育訓練") + ';render()">' + c + "</button>";
 })).join("") + "</div>" + '<div class="muted sm2">' + (course ? "全員完成後產生 P-05-01-A 簽到表" : "不出簽到表，只記錄誰看過") + "</div>";
 h += '<div class="sec">2. 內容</div><div class="card ev"><label class="nl" for="epT">標題</label><input id="epT" class="field" maxlength="60" placeholder="例：有機溶劑危害告知" value="' + esc(b.title) + '" oninput="S.ep.title=this.value;epBar()">' + '<label class="nl" for="epB">說明</label><textarea id="epB" class="note plain" maxlength="3000" placeholder="重點、要注意的事" oninput="S.ep.body=this.value;epBar()">' + esc(b.body) + "</textarea>";
 if (course) h += '<div class="btns r3"><div><label class="nl" for="epH">上課時間（分鐘）</label><input id="epH" class="field" inputmode="numeric" placeholder="例：30、40、60" value="' + esc(b.hours) + '" oninput="S.ep.hours=this.value.replace(/[^0-9]/g,\'\');epBar()">' + eduMinsChips("epH") + "</div>" + '<div><label class="nl" for="epR">講師</label><input id="epR" class="field" value="' + esc(b.teacher) + '" oninput="S.ep.teacher=this.value"></div>' + '<div><label class="nl" for="epD">完成期限</label><input id="epD" class="field" type="date" value="' + esc(b.due) + '" onchange="S.ep.due=this.value"></div></div>';
 if (course) h += '<label class="nl" for="epTp">主題（NAS 歷年教育訓練資料裡的資料夾名稱）</label><input id="epTp" class="field" list="eduTopics" placeholder="例：一般安全衛生教育訓練" value="' + esc(b.topic) + '" oninput="S.ep.topic=this.value">' + '<datalist id="eduTopics">' + EDU_TOPICS.map((function(x) {
  return '<option value="' + esc(x) + '">';
 })).join("") + '</datalist><div class="muted sm2">同主題的課放同一個資料夾</div>';
 h += '<label class="nl">' + (course ? "教材" : "附件") + "（PDF、JPG、PNG，每個 10MB 以內，最多 5 個）</label>" + (b.files.length ? '<div class="list">' + b.files.map((function(f, i) {
  return '<div class="li">' + ic(/^image/.test(f.mime) ? "img" : "pdf", 22, 2.2) + '<span class="mn"><span class="nm">' + esc(f.name) + '</span><span class="mt">' + fsz(f.size) + "</span></span>" + '<select class="field sel" onchange="S.ep.files[' + i + '].lang=this.value">' + [ "zh", "th", "en" ].map((function(l) {
   return '<option value="' + l + '"' + ((f.lang || "zh") === l ? " selected" : "") + ">" + EDU_LANG[l] + "</option>";
  })).join("") + "</select>" + '<button class="lnk" onclick="S.ep.files.splice(' + i + ',1);render()">移除</button></div>';
 })).join("") + "</div>" : "") + (b.up ? loading("上傳中…（" + b.up + " 個）") : "") + (b.files.length < 5 ? '<label class="btn ghost filebtn">' + ic("plus", 18, 2.4) + '選擇檔案<input type="file" accept="application/pdf,image/jpeg,image/png" multiple onchange="epFiles(this)" hidden></label>' : "") + (b.files.length ? '<div class="muted sm2">同一份教材有中文、泰文版，各傳一個並選語言；同仁手機選泰文就先看到泰文版。</div>' : "") + (course ? '<label class="nl">YouTube 影片（選填，最多 8 支）</label>' + b.videos.map((function(u, i) {
  return '<div class="mr2"><input class="field" inputmode="url" placeholder="https://www.youtube.com/watch?v=…" value="' + esc(u) + '" oninput="S.ep.videos[' + i + ']=this.value;epBar()"><button class="lnk" onclick="S.ep.videos.splice(' + i + ',1);render()">移除</button></div>';
 })).join("") + (b.videos.length < 8 ? '<button class="btn ghost" onclick="S.ep.videos.push(\'\');render()">' + ic("plus", 18, 2.4) + "加一支影片</button>" : "") + (b.videos.length ? '<div class="muted sm2">貼公開的 YouTube 網址。從第一次打開課程算起，滿上面的時數才能考試或完成。</div>' : "") : "") + '<label class="nl" for="epL">相關連結（選填）</label><input id="epL" class="field" inputmode="url" placeholder="https://" value="' + esc(b.link) + '" oninput="S.ep.link=this.value">' + "</div>";
 if (course) {
  h += '<div class="sec">考題<small>選填，最多 20 題</small></div>' + (b.quiz.length ? '<div class="card"><label class="nl" for="epPass">及格分數（滿分 100，沒到要整份重考）</label><input id="epPass" class="field" inputmode="numeric" value="' + esc(b.pass) + '" oninput="S.ep.pass=this.value;epBar()"><div class="muted sm2">例：5 題、及格 80 分＝最多錯 1 題。沒過不會告訴同仁哪幾題錯，要整份重考。</div></div>' : "") + b.quiz.map((function(q, i) {
   return '<div class="card"><div class="mr"><b>第 ' + (i + 1) + ' 題</b><button class="lnk" onclick="S.ep.quiz.splice(' + i + ',1);render()">刪除</button></div>' + '<textarea class="note plain qtext" rows="2" placeholder="題目" oninput="S.ep.quiz[' + i + '].q=this.value;epBar()">' + esc(q.q) + "</textarea>" + q.opts.map((function(o, k) {
    return '<div class="qopt"><input type="radio" id="qa' + i + "_" + k + '" name="qa' + i + '"' + (q.ans === k ? " checked" : "") + ' onchange="S.ep.quiz[' + i + "].ans=" + k + '" aria-label="正確答案"><input class="field" placeholder="選項 ' + (k + 1) + '" value="' + esc(o) + '" oninput="S.ep.quiz[' + i + "].opts[" + k + ']=this.value;epBar()"></div>';
   })).join("") + '<div class="muted sm2">點選項左邊的圓圈＝正確答案；選項留空的不會出現</div></div>';
  })).join("") + (b.quiz.length < 20 ? "<button class=\"btn ghost\" onclick=\"S.ep.quiz.push({q:'',opts:['','',''],ans:0});render()\">" + ic("plus", 18, 2.4) + "加一題</button>" : "");
 }
 h += '<div class="sec">3. 發給誰</div><div class="seg">' + [ [ "all", "全部人員" ], [ "dept", "指定部門" ], [ "name", "指定人員" ] ].map((function(t) {
  return '<button class="' + (b.mode === t[0] ? "on" : "") + '" onclick="S.ep.mode=' + jsq(t[0]) + ';render()">' + t[1] + "</button>";
 })).join("") + "</div>";
 if (b.mode === "dept") h += '<div class="chips wrap">' + b.depts.map((function(d) {
  return '<button class="chip' + (b.depts2[d.id] ? " on" : "") + '" onclick="S.ep.depts2[' + jsq(d.id) + "]=!S.ep.depts2[" + jsq(d.id) + '];render()">' + esc(d.id) + "・" + d.people.length + " 人</button>";
 })).join("") + "</div>";
 if (b.mode !== "name") h += '<label class="ck"><input type="checkbox"' + (b.mgrOnly ? " checked" : "") + ' onchange="S.ep.mgrOnly=this.checked;render()">只發給單位負責人</label>';
 if (b.mode === "name") h += epPickHtml(b);
 h += '<div class="card">' + (course ? "" : '<label class="ck"><input type="checkbox"' + (b.needAck ? " checked" : "") + ' onchange="S.ep.needAck=this.checked">要同仁看完按「我已閱讀」</label>') + '<label class="ck"><input type="checkbox"' + (b.mail ? " checked" : "") + ' onchange="S.ep.mail=this.checked">另外寄 Email 給有信箱的人</label></div>';
 $("app").innerHTML = h;
 epBar();
};

function epCount() {
 var b = S.ep, set = {};
 b.depts.forEach((function(d) {
  d.people.forEach((function(x) {
   var hit = b.mode === "all" || b.mode === "dept" && b.depts2[d.id];
   if (b.mode === "name" ? b.names[x.name] : hit && (!b.mgrOnly || x.role === "單位負責人")) set[x.name] = 1;
  }));
 }));
 if (b.mode !== "name") delete set[S.me.person.name];
 return Object.keys(set).length;
}

function epBar() {
 if (S.page !== "eduPost" || !S.ep) return;
 var b = S.ep, n = epCount(), vs = (b.videos || []).filter((function(u) {
  return String(u).trim();
 })), miss = [];
 if (!b.title.trim()) miss.push("標題");
 if (!(b.body.trim() || b.files.length || b.link.trim() || vs.length)) miss.push("說明或教材");
 if (b.cat === "教育訓練" && vs.length && !(Number(b.hours) > 0)) miss.push("上課時間（影片課要填）");
 if (b.cat === "教育訓練" && b.quiz.some((function(q) {
  return !String(q.q).trim() || q.opts.filter((function(o) {
   return String(o).trim();
  })).length < 2 || !String(q.opts[q.ans] || "").trim();
 }))) miss.push("考題（題目，兩個以上選項，正確答案）");
 if (b.cat === "教育訓練" && b.quiz.length && !(Number(b.pass) >= 1 && Number(b.pass) <= 100)) miss.push("及格分數");
 if (!n) miss.push("要發給誰");
 var ok = !miss.length && !b.up;
 bar('<button class="btn"' + (ok ? "" : " disabled") + ' onclick="epSend()">' + ic("book", 22, 2.4) + (b.up ? "附件上傳中…" : ok ? "發布（" + n + " 人）" : "還沒填：" + miss.join("、")) + "</button>");
}

var EDU_MAX = 10 * 1024 * 1024;

function epFiles(inp) {
 var fs = [].slice.call(inp.files || []).slice(0, 5 - S.ep.files.length);
 inp.value = "";
 fs.forEach((function(f) {
  if (!/^(application\/pdf|image\/jpeg|image\/png)$/.test(f.type)) return toast(esc(f.name) + "：只收 PDF、JPG、PNG", "err", 4e3);
  if (f.size > EDU_MAX) return toast(esc(f.name) + "：超過 10MB，請先壓縮", "err", 4e3);
  S.ep.up++;
  render();
  var rd = new FileReader;
  rd.onload = function() {
   api("eduUp", {
    name: f.name,
    mime: f.type,
    data: String(rd.result).split(",")[1]
   }).then((function(r) {
    r.lang = /泰|thai|_th\b|th\./i.test(f.name) ? "th" : /_en\b|english/i.test(f.name) ? "en" : "zh";
    S.ep.files.push(r);
   })).catch((function(e) {
    toast(esc(f.name + "：" + e.message), "err", 5e3);
   })).then((function() {
    S.ep.up--;
    if (S.page === "eduPost") render();
   }));
  };
  rd.onerror = function() {
   S.ep.up--;
   toast(esc(f.name) + "：讀不到這個檔案", "err");
   render();
  };
  rd.readAsDataURL(f);
 }));
}

function epSend() {
 var b = S.ep, n = epCount();
 if (!askOk("發布「" + b.title.trim() + "」給 " + n + " 人？", epSend, arguments)) return;
 if (!navigator.onLine) return toast("沒有網路，要連上網路才能發布", "err", 3500);
 var to = b.mode === "all" ? {
  all: true
 } : b.mode === "dept" ? {
  depts: Object.keys(b.depts2).filter((function(k) {
   return b.depts2[k];
  }))
 } : {
  names: Object.keys(b.names).filter((function(k) {
   return b.names[k];
  }))
 };
 if (b.mode !== "name" && b.mgrOnly) to.roles = [ "單位負責人" ];
 busyOn("發布中…");
 api("eduPost", {
  cat: b.cat,
  title: b.title,
  body: b.body,
  link: b.link.trim(),
  files: b.files,
  to,
  needAck: b.needAck,
  mail: b.mail,
  hours: minsToH(b.hours),
  teacher: b.teacher,
  due: b.due,
  quiz: b.quiz,
  pass: b.quiz.length ? b.pass : "",
  topic: b.topic.trim() || b.title.trim(),
  draftId: b.draftId || "",
  videos: (b.videos || []).filter((function(u) {
   return String(u).trim();
  })).map((function(u) {
   return {
    url: String(u).trim()
   };
  }))
 }).then((function(r) {
  busyOff();
  toast("已發布給 " + r.n + " 人", "ok", 3e3);
  S.ep = null;
  S.edu = null;
  S.es = null;
  S.edD = null;
  back();
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 4500);
 }));
}

PLAT_PAGES.eduStats = function() {
 setTitle("閱讀紀錄");
 if (!isEhs()) return back();
 if (!S.es) {
  $("app").innerHTML = loading("讀取中…");
  apiR("eduStats", {}, {
   fresh: function(r) {
    if (S.es) S.es.list = r.list;
   }
  }).then((function(r) {
   S.es = {
    list: r.list,
    open: {}
   };
   if (S.page === "eduStats") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到閱讀紀錄", e.message);
  }));
  return;
 }
 var s = S.es;
 if (!s.list.length) {
  $("app").innerHTML = '<div class="empty">還沒有發布過文宣</div>';
  return;
 }
 $("app").innerHTML = '<div class="list">' + s.list.map((function(x) {
  var a = x.act || {
   n: x.n,
   opened: x.opened,
   done: x.course ? x.done : x.needAck ? x.acked : x.opened,
   notDone: x.notDone,
   notOpen: [],
   idle: 0,
   idleDepts: []
  };
  var done = a.done, op = s.open[x.id], off = x.status === "下架";
  var lab = x.course ? "完成 " : x.needAck ? "已確認 " : "已讀 ", nd = x.course ? "還沒完成：" : x.needAck ? "還沒確認：" : "還沒打開：";
  return '<div class="li cs' + (off ? " off" : "") + '"><button class="mn" onclick="S.es.open[' + jsq(x.id) + "]=!S.es.open[" + jsq(x.id) + '];render()"><span class="mt">' + esc(x.cat + "・" + x.time.slice(5).replace("-", "/") + "・" + x.to + (off ? "・已下架" : "")) + "</span>" + '<span class="nm">' + esc(x.title) + '</span><span class="mt">打開 ' + a.opened + "/" + a.n + (x.course ? "・完成 " + a.done + "/" + a.n + (x.quiz ? "・測驗 " + x.quiz + " 題" : "") + (x.due ? "・期限 " + md(x.due) : "") : x.needAck ? "・確認 " + a.done + "/" + a.n : "") + "</span>" + (a.idle ? '<span class="mt">' + esc("另有 " + a.idle + " 人還沒開始用 App（不算進人數）") + "</span>" : "") + (op ? '<span class="mt' + (a.notDone.length ? " wn" : "") + '">' + esc(a.notDone.length ? nd + a.notDone.join("、") : "全部都完成了") + "</span>" + (a.idleDepts.length ? '<span class="mt">' + esc("還沒開始用 App：" + a.idleDepts.join("、")) + "</span>" : "") + (x.remind ? '<span class="mt">' + esc("已提醒：" + x.remind) + "</span>" : "") : "") + "</button>" + '<span class="cs2">' + pill(done === a.n ? "ok" : "warn", done === a.n ? "check" : "", lab + done + "/" + a.n) + (x.course ? /^待匯出/.test(x.exported) ? pill("info", "", "待匯入 NAS") : /^已匯出/.test(x.exported) ? pill("ok", "check", "已匯入 NAS") : "" : "") + (x.course && x.done && !/^待匯出/.test(x.exported) ? '<button class="lnk" onclick="eduArch(' + jsq(x.id) + "," + x.done + "," + x.n + ')">' + (/^已匯出/.test(x.exported) ? "再匯入一次" : "確認簽到完成・匯入 NAS") + "</button>" : "") + '<button class="lnk" onclick="eduHide(' + jsq(x.id) + "," + (off ? "true" : "false") + ')">' + (off ? "重新上架" : "下架") + "</button></span></div>";
 })).join("") + '</div><div class="muted upnote">人數只算最近 14 天用過 App 和已經做完的人。</div>';
};

function eduArch(id, done, n) {
 if (!askOk((done < n ? "還有 " + (n - done) + " 人沒完成，沒完成的不會列在簽到表。\n\n" : "") + "確認這堂課的簽到完成，匯入 NAS？\n電腦每天 12:15 會把簽到表（P-05-01-A，分 BU／PU）和教材放進「歷年教育訓練資料／民國年／主題」。", eduArch, arguments)) return;
 api("eduArchive", {
  id
 }).then((function(r) {
  S.es = null;
  toast("已確認，" + r.n + " 人；明天 12:15 前匯入 NAS", "ok", 4e3);
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4500);
 }));
}

function eduHide(id, show) {
 if (!show && !askOk("下架後同仁就看不到這則（閱讀紀錄會保留）。確定下架？", eduHide, arguments, true)) return;
 api("eduHide", {
  id,
  show
 }).then((function() {
  S.es = null;
  S.edu = null;
  toast(show ? "已重新上架" : "已下架", "ok");
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

var PV_KEY = "chk.patrol";

PLAT_PAGES.patrol = function() {
 setTitle("現場巡視");
 if (!modOn("patrol")) return back();
 var P = S.pv;
 if (!P) {
  $("app").innerHTML = loading("讀取中…");
  apiR("patrolInfo", {}, {
   fresh: function(r) {
    if (S.pv) S.pv = r;
   }
  }).then((function(r) {
   S.pv = r;
   if (S.page === "patrol") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到巡視紀錄", e.message);
  }));
  return;
 }
 var t = today(), ms = [], d = new Date(Number(t.slice(0, 4)), Number(t.slice(5, 7)) - 1, 1);
 for (var i = 0; i < 12; i++) {
  ms.unshift(d.getFullYear() + "-" + pad(d.getMonth() + 1));
  d.setMonth(d.getMonth() - 1);
 }
 var draft = lsGet(PV_KEY, null);
 var h = '<div class="card"><div class="mr"><b>本月巡視</b>' + (P.list.length ? pill("ok", "check", P.list.length + " 次") : pill("ng", "", "還沒巡視")) + "</div>" + '<div class="pvm">' + ms.map((function(m) {
  var n = P.months[m] || 0;
  return '<span class="' + (n ? "ok" : m < t.slice(0, 7) ? "ng" : "") + '"><b>' + Number(m.slice(5)) + "月</b>" + n + "</span>";
 })).join("") + "</div>" + '<div class="muted sm2">每月至少一次，可抽查部分區域。缺失會開「異常追蹤」給責任單位。</div></div>';
 if (P.list.length) h += '<div class="sec">本月紀錄</div><div class="list">' + P.list.map((function(x) {
  var st = !x.defects ? pill("ok", "check", "全部符合") : x.closed >= x.defects ? pill("ok", "check", "缺失已全部改善") : pill("warn", "", "已改善 " + x.closed + " / " + x.defects);
  return '<div class="li cs"><span class="mn"><span class="mt">' + esc(md(x.date) + " " + x.time + "・" + x.cat) + '</span><span class="nm">' + esc(x.areas.join("、")) + "</span>" + '<span class="mt">' + esc(x.exported ? /^已匯出/.test(x.exported) ? /改善完成 已匯出/.test(x.exported) ? "已存 NAS（含改善完成版）" : "已存 NAS" : x.exported : "等電腦存 NAS") + "</span></span>" + st + "</div>";
 })).join("") + "</div>";
 $("app").innerHTML = h;
 bar('<button class="btn" onclick="pvStart()">' + ic("review", 22, 2.4) + (draft ? "繼續填寫巡視（" + md(draft.date) + "）" : "開始巡視") + "</button>");
};

function pvStart() {
 var d = lsGet(PV_KEY, null), now = new Date, U = S.pv.units.map((function(u) {
  return u.name;
 }));
 if (!d) d = {
  date: today(),
  time: pad(now.getHours()) + ":" + pad(now.getMinutes()) + "～",
  cat: S.pv.cats[0],
  areas: [],
  with_: "",
  res: {},
  defects: []
 };
 d.areas = (d.areas || []).filter((function(a) {
  return U.indexOf(a) >= 0;
 }));
 if (S.pv.cats.indexOf(d.cat) < 0) d.cat = S.pv.cats[0];
 d.defects = (d.defects || []).map((function(x) {
  return {
   item: x.item,
   unit: U.indexOf(x.unit) >= 0 ? x.unit : "",
   place: x.place || "",
   picks: x.picks || [],
   extra: x.extra != null ? x.extra : x.fact || "",
   laws: x.laws || [],
   lawNote: x.lawNote != null ? x.lawNote : x.law || "",
   due: x.due || "",
   photos: x.photos || []
  };
 }));
 delete d.cosign;
 S.pd = d;
 go("patrolNew");
}

function pvSave() {
 if (S.pd && !S.dev) lsSet(PV_KEY, S.pd);
}

function pvFact(x) {
 var it = S.pv.items[x.item - 1], a = x.picks.map((function(k) {
  return it.d[k][0];
 }));
 if (x.extra.trim()) a.push(x.extra.trim());
 return a.join("；");
}

function pvUnitChips(on, click, only) {
 var parts = [], us = S.pv.units.filter((function(u) {
  return !only || only.indexOf(u.name) >= 0;
 }));
 us.forEach((function(u) {
  if (parts.indexOf(u.part) < 0) parts.push(u.part);
 }));
 return parts.map((function(pt) {
  return '<div class="pvg"><span class="pvgl">' + esc(pt) + '</span><div class="chips wrap">' + us.filter((function(u) {
   return u.part === pt;
  })).map((function(u) {
   return '<button class="chip' + (on(u.name) ? " on" : "") + '" onclick="' + click(u.name) + '">' + esc(u.name.replace(/^(BU|PU) /, "")) + "</button>";
  })).join("") + "</div></div>";
 })).join("");
}

function pvLawName(c) {
 return String(c).replace("§", " 第 ") + " 條";
}

PLAT_PAGES.patrolNew = function() {
 setTitle("現場巡視");
 var P = S.pv, d = S.pd;
 if (!P || !d) return back();
 var h = '<div class="sec">一、巡視基本資料</div><div class="card ev">' + '<div class="btns"><div><label class="nl" for="pvD">巡視日期</label><input id="pvD" class="field" type="date" max="' + today() + '" value="' + esc(d.date) + '" onchange="S.pd.date=this.value;pvSave()"></div>' + '<div><label class="nl" for="pvT">巡視時間</label><input id="pvT" class="field" value="' + esc(d.time) + '" placeholder="09:00～10:00" oninput="S.pd.time=this.value;pvSave()"></div></div>' + '<label class="nl">巡視類別</label><div class="chips wrap">' + P.cats.map((function(c) {
  return '<button class="chip' + (d.cat === c ? " on" : "") + '" onclick="S.pd.cat=' + jsq(c) + ';pvSave();keepY(render)">' + esc(c) + "</button>";
 })).join("") + "</div>" + '<label class="nl">巡視區域（可複選；抽查就勾這次去的區域）</label>' + pvUnitChips((function(n) {
  return d.areas.indexOf(n) >= 0;
 }), (function(n) {
  return "pvArea(" + jsq(n) + ")";
 })) + '<label class="nl" for="pvW">會同人員（選填）</label><input id="pvW" class="field" value="' + esc(d.with_) + '" placeholder="例：王小明（BU）" oninput="S.pd.with_=this.value;pvSave()"></div>';
 var n = P.items.filter((function(x, i) {
  return d.res[i + 1];
 })).length;
 h += '<div class="sec">二、查核重點<small>' + n + " / " + P.items.length + '</small></div><button class="btn ghost" onclick="pvAllOk()">' + ic("check", 18, 3) + "還沒填的全部「○ 符合」</button>" + P.items.map((function(it, i) {
  var k = i + 1, v = d.res[k];
  return '<div class="card pvi' + (v === "ng" ? " over" : "") + '" id="pv_' + k + '"><b>' + k + ". " + esc(it.t) + '</b><div class="seg">' + [ [ "ok", "○ 符合" ], [ "ng", "× 待改善" ], [ "na", "－ 未實查" ] ].map((function(o) {
   return '<button class="' + (v === o[0] ? "on" + (o[0] === "ng" ? " ngc" : "") : "") + '" onclick="pvRes(' + k + "," + jsq(o[0]) + ')">' + o[1] + "</button>";
  })).join("") + "</div></div>";
 })).join("");
 var ngs = Object.keys(d.res).filter((function(k) {
  return d.res[k] === "ng";
 })).map(Number).sort((function(a, b) {
  return a - b;
 }));
 h += '<div class="sec">三、發現缺失與改善要求</div>';
 if (!ngs.length) h += '<div class="muted upnote">打「×」的項目會在這裡填缺失。</div>';
 d.defects.forEach((function(x, j) {
  var it = P.items[x.item - 1], J = "S.pd.defects[" + j + "]", u = P.units.filter((function(y) {
   return y.name === x.unit;
  }))[0];
  var few = d.areas.length && !x.allU && (!x.unit || d.areas.indexOf(x.unit) >= 0);
  h += '<div class="card ev pvd" id="pvd_' + j + '"><div class="mr"><b>缺失 ' + (j + 1) + "・第 " + x.item + ' 項</b><button class="lnk" onclick="pvDelDef(' + j + ')">刪除</button></div><div class="muted sm2">' + esc(it.t) + "</div>" + '<label class="nl">責任單位</label>' + pvUnitChips((function(nm) {
   return x.unit === nm;
  }), (function(nm) {
   return J + ".unit=" + jsq(nm) + ";pvSave();keepY(render)";
  }), few ? d.areas : null) + (few ? '<button class="lnk" onclick="' + J + '.allU=1;keepY(render)">其他單位…</button>' : "") + (u && !u.app ? '<div class="muted sm2">這個單位還沒用 App，缺失由環安衛中心追蹤。</div>' : "") + '<label class="nl">缺失事實（點選，可複選）</label><div class="pvpk">' + it.d.map((function(p, k) {
   var on = x.picks.indexOf(k) >= 0;
   return '<button class="pvp' + (on ? " on" : "") + '" onclick="pvPick(' + j + "," + k + ')">' + (on ? ic("check", 14, 3) : "") + "<span>" + esc(p[0]) + "</span>" + (p[1] ? "<small>" + esc(pvLawName(p[1])) + "</small>" : "") + "</button>";
  })).join("") + "</div>" + '<textarea class="note plain" placeholder="補充說明（選填）：位置、數量、看到的情形" oninput="' + J + '.extra=this.value;pvSave();pvBar()">' + esc(x.extra) + "</textarea>" + '<label class="nl">法規依據（點選，可複選）</label><div class="chips wrap">' + it.law.map((function(c) {
   var on = x.laws.indexOf(c) >= 0;
   return '<button class="chip' + (on ? " on" : "") + '" onclick="pvLaw(' + j + "," + jsq(c) + ')">' + esc(pvLawName(c)) + "</button>";
  })).join("") + "</div>" + '<input class="field" value="' + esc(x.lawNote) + '" placeholder="其他法規或公司規定（選填）" oninput="' + J + '.lawNote=this.value;pvSave()">' + '<label class="nl">位置／設備（選填）</label><input class="field" value="' + esc(x.place) + '" placeholder="例：二樓攪拌區 3 號槽" oninput="' + J + '.place=this.value;pvSave()">' + '<label class="nl">改善期限</label><div class="btns"><input class="field" type="date" value="' + esc(x.due) + '" onchange="' + J + '.due=this.value;pvSave();keepY(render)">' + '<div class="chips wrap">' + [ [ 7, "1 週" ], [ 14, "2 週" ], [ 30, "1 個月" ] ].map((function(o) {
   return '<button class="chip' + (x.due === pvDue(o[0]) ? " on" : "") + '" onclick="' + J + ".due=pvDue(" + o[0] + ');pvSave();keepY(render)">' + o[1] + "</button>";
  })).join("") + "</div></div>" + '<label class="nl">現場照片</label><div class="pics sm">' + x.photos.map((function(ph, k) {
   return '<div class="pic"><img src="' + esc(ph.t) + '" alt="照片"><button class="px" aria-label="移除這張" onclick="' + J + ".photos.splice(" + k + ',1);pvSave();keepY(render)">' + ic("x", 16, 3) + "</button></div>";
  })).join("") + (x.photos.length < 4 ? '<label class="pic add">' + ic("plus", 22, 2.6) + '<span>拍照／選照片</span><input type="file" accept="image/*" hidden onchange="pvPic(this,' + j + ')"></label>' : "") + "</div></div>";
 }));
 if (ngs.length) h += '<div class="btns">' + ngs.map((function(k) {
  return '<button class="btn ghost" onclick="pvAddDef(' + k + ')">' + ic("plus", 16, 2.4) + "第 " + k + " 項再加一筆</button>";
 })).join("") + "</div>";
 h += '<div class="muted upnote">送出時帶入您的簽名（' + esc(S.me.person.name) + "）。</div>";
 $("app").innerHTML = h;
 pvBar();
};

function pvDue(n) {
 var x = new Date(S.pd.date + "T00:00:00");
 x.setDate(x.getDate() + n);
 return ymd(x);
}

function pvArea(a) {
 var d = S.pd, i = d.areas.indexOf(a);
 if (i >= 0) d.areas.splice(i, 1); else d.areas.push(a);
 pvSave();
 keepY(render);
}

function pvRes(k, v) {
 var d = S.pd;
 d.res[k] = v;
 if (v === "ng" && !d.defects.some((function(x) {
  return x.item === k;
 }))) pvAddDef(k, true);
 if (v !== "ng") d.defects = d.defects.filter((function(x) {
  return x.item !== k || x.picks.length || x.extra.trim() || x.photos.length;
 }));
 pvSave();
 keepY(render);
}

function pvAllOk() {
 var d = S.pd;
 for (var k = 1; k <= S.pv.items.length; k++) if (!d.res[k]) d.res[k] = "ok";
 pvSave();
 keepY(render);
}

function pvAddDef(k, silent) {
 var d = S.pd;
 d.defects.push({
  item: k,
  unit: d.areas.length === 1 ? d.areas[0] : "",
  place: "",
  picks: [],
  extra: "",
  laws: [],
  lawNote: "",
  due: pvDue(14),
  photos: []
 });
 d.defects.sort((function(a, b) {
  return a.item - b.item;
 }));
 pvSave();
 if (!silent) keepY(render);
}

function pvPick(j, k) {
 var x = S.pd.defects[j], it = S.pv.items[x.item - 1], i = x.picks.indexOf(k), law = it.d[k][1];
 if (i >= 0) {
  x.picks.splice(i, 1);
  if (law && !x.picks.some((function(q) {
   return it.d[q][1] === law;
  }))) x.laws = x.laws.filter((function(c) {
   return c !== law;
  }));
 } else {
  x.picks.push(k);
  x.picks.sort((function(a, b) {
   return a - b;
  }));
  if (law && x.laws.indexOf(law) < 0) x.laws.push(law);
 }
 pvSave();
 keepY(render);
}

function pvLaw(j, c) {
 var x = S.pd.defects[j], i = x.laws.indexOf(c);
 if (i >= 0) x.laws.splice(i, 1); else x.laws.push(c);
 pvSave();
 keepY(render);
}

function pvDelDef(j) {
 if (!askOk("刪除這筆缺失？", pvDelDef, arguments, true)) return;
 S.pd.defects.splice(j, 1);
 pvSave();
 keepY(render);
}

function pvPic(inp, j) {
 var file = inp.files && inp.files[0];
 inp.value = "";
 photoUp(file, {
  __api: "patrolPhoto"
 }, (function(p) {
  S.pd.defects[j].photos.push(p);
  pvSave();
  keepY(render);
 }));
}

function pvMissing() {
 var d = S.pd, m = [];
 if (!d.areas.length) m.push([ "勾巡視區域", null ]);
 for (var k = 1; k <= S.pv.items.length; k++) if (!d.res[k]) {
  m.push([ "第 " + k + " 項還沒填", "pv_" + k ]);
  break;
 }
 d.defects.forEach((function(x, j) {
  if (!x.unit) m.push([ "缺失 " + (j + 1) + " 要選責任單位", "pvd_" + j ]); else if (pvFact(x).replace(/\s/g, "").length < 4) m.push([ "缺失 " + (j + 1) + " 要點選或寫缺失事實", "pvd_" + j ]); else if (!x.due) m.push([ "缺失 " + (j + 1) + " 要選改善期限", "pvd_" + j ]);
 }));
 return m;
}

function pvBar() {
 if (S.page !== "patrolNew") return;
 var m = pvMissing();
 bar(m.length ? '<button class="btn" onclick="pvJump()">' + ic("down", 22, 2.6) + esc(m[0][0]) + "</button>" : '<button class="btn" onclick="pvSend()">' + ic("check", 22, 3) + "送出巡視紀錄</button>");
}

function pvJump() {
 var m = pvMissing()[0];
 if (m && m[1] && $(m[1])) $(m[1]).scrollIntoView({
  behavior: "smooth",
  block: "center"
 }); else toast(m ? m[0] : "", "err");
}

function pvSend() {
 var d = S.pd;
 if (S.dev) return devBlock("現場巡視紀錄");
 if (!askOk("送出這次巡視？" + (d.defects.length ? "缺失會開「異常追蹤」通知責任單位。" : ""), pvSend, arguments)) return;
 if (!navigator.onLine) return toast("沒有網路，巡視紀錄要連上網路才能送出（已存在手機）", "err", 4e3);
 busyOn("送出中…");
 api("patrolSave", {
  date: d.date,
  time: d.time,
  cat: d.cat,
  areas: d.areas,
  with_: d.with_,
  results: d.res,
  defects: d.defects.map((function(x) {
   return {
    item: x.item,
    unit: x.unit,
    place: x.place,
    fact: pvFact(x),
    laws: x.laws,
    lawNote: x.lawNote,
    due: x.due,
    photos: x.photos.map((function(p) {
     return p.id;
    }))
   };
  }))
 }).then((function(r) {
  busyOff();
  lsDel(PV_KEY);
  S.pd = null;
  S.pv = null;
  toast("已送出" + (r.tracks ? "，" + r.tracks + " 項缺失已開異常追蹤" + (r.self && r.self.length ? "（" + r.self.join("、") + " 由環安衛中心追蹤）" : "") : "，全部符合"), "ok", 5e3);
  back();
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 5e3);
 }));
}

var GHS_PIC = {
 explode: [ "爆炸" ],
 flame: [ "易燃" ],
 oxid: [ "助燃" ],
 gas: [ "高壓氣體" ],
 corrode: [ "腐蝕" ],
 skull: [ "劇毒" ],
 health: [ "健康危害" ],
 warn: [ "有害／刺激" ],
 env: [ "危害環境" ]
};

function ghsIcon(k, size) {
 var g = GHS_PIC[k];
 if (!g) return "";
 return '<img class="ghs" src="ghs-' + k + '.svg" width="' + size + '" height="' + size + '" alt="' + esc(g[0]) + '" onerror="ghsFail(this)">';
}

function ghsFail(img) {
 var s = document.createElement("span");
 s.className = "ghst";
 s.textContent = img.alt || "危害";
 img.replaceWith(s);
}

PLAT_PAGES.chem = function() {
 setTitle("危害性化學品");
 var C = S.chem;
 if (!C) {
  $("app").innerHTML = loading("讀取中…");
  apiR("chemList", {}).then((function(r) {
   S.chem = r;
   S.chemQ = "";
   S.chemP = r.parts[0] || "PU";
   if (S.page === "chem") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到化學品清單", e.message);
  }));
  return;
 }
 var q = (S.chemQ || "").trim().toLowerCase(), part = C.parts.length > 1 ? S.chemP : C.parts[0];
 var list = C.list.filter((function(x) {
  return x.part === part && (!q || (x.name + " " + x.other + " " + x.cas + " " + x.idx + " " + x.use).toLowerCase().indexOf(q) >= 0);
 }));
 var h = '<div class="card chh"><div class="chm"><b>' + (part === "PU" ? "PU 部" : "BU 建材部") + "</b><span>" + "共 " + C.list.filter((function(x) {
  return x.part === part;
 })).length + " 項" + "</span>" + (C.updated ? "<span>" + esc(md(C.updated)) + "</span><span>更新</span>" : "") + '</div><div class="muted sm2">點一項看危害重點；SDS 正本在現場資料夾，依「索引碼」找。</div>' + (C.parts.length > 1 ? '<div class="seg2">' + C.parts.map((function(p) {
  return '<button class="' + (p === part ? "on" : "") + '" onclick="S.chemP=' + jsq(p) + ';render()">' + esc(p === "PU" ? "PU 部" : "BU 建材部") + "</button>";
 })).join("") + "</div>" : "") + '<input id="chQ" class="field" type="search" placeholder="搜尋品名、CAS、索引碼" value="' + esc(S.chemQ || "") + '" oninput="S.chemQ=this.value;chemList()"></div>';
 h += '<div id="chL"></div>';
 $("app").innerHTML = h;
 chemList();
};

function chemList() {
 var C = S.chem, q = (S.chemQ || "").trim().toLowerCase(), part = C.parts.length > 1 ? S.chemP : C.parts[0];
 var list = C.list.filter((function(x) {
  return x.part === part && (!q || (x.name + " " + x.other + " " + x.cas + " " + x.idx + " " + x.use).toLowerCase().indexOf(q) >= 0);
 }));
 var el = $("chL");
 if (!el) return;
 var grp = null;
 el.innerHTML = list.length ? list.map((function(x) {
  var i = C.list.indexOf(x), head = "";
  if (x.sheet !== grp) {
   head = (grp === null ? "" : "</div>") + '<div class="chg">' + esc(x.sheet) + '</div><div class="list">';
   grp = x.sheet;
  }
  return head + '<button class="li chi" onclick="chemOpen(' + i + ')"><span class="mn"><span class="nm">' + esc(x.name) + '</span><span class="mt">' + (x.other ? "<span>" + esc(x.other) + "</span>" : "") + (x.idx ? '<span class="chx"><i>索引碼</i> ' + esc(x.idx) + "</span>" : "") + "</span></span>" + '<span class="chp">' + (x.pic.length ? x.pic.slice(0, 3).map((function(k) {
   return ghsIcon(k, 26);
  })).join("") : x.hazNone ? '<span class="ch0">非危害</span>' : "") + "</span>" + ic("chev", 18, 2.6) + "</button>";
 })).join("") + "</div>" : '<div class="empty">' + (q ? "找不到「" + esc(S.chemQ) + "」" : "目前沒有資料") + "</div>";
}

function chemOpen(i) {
 var x = S.chem.list[i];
 if (!x) return;
 var dd = document.createElement("div");
 dd.id = "pDlg";
 dd.className = "dlg";
 var row = function(k, v) {
  return v ? '<div class="chr"><b>' + esc(k) + "</b><span>" + esc(v) + "</span></div>" : "";
 };
 dd.innerHTML = '<div class="bx chd"><button class="chclose" aria-label="關閉" onclick="$(\'pDlg\').remove()">' + ic("x", 26, 2.8) + '</button><div class="mr"><b class="chn">' + esc(x.name) + "</b></div>" + (x.other ? '<div class="muted">' + esc(x.other) + "</div>" : "") + (x.pic.length ? '<div class="chpics">' + x.pic.map((function(k) {
  return "<span>" + ghsIcon(k, 46) + "<small>" + esc(GHS_PIC[k][0]) + "</small></span>";
 })).join("") + "</div>" : "") + (x.flag ? '<div class="chf">' + x.flag.split("、").map((function(f) {
  return "<span>" + esc(f) + "</span>";
 })).join("") + "</div>" : "") + '<div class="chsec">危害分類</div>' + (x.haz.length ? '<ul class="chz">' + x.haz.map((function(h) {
  return "<li>" + esc(h) + "</li>";
 })).join("") + "</ul>" + (x.hazSrc ? '<div class="chs">' + esc(x.hazSrc) + "</div>" : "") : x.hazNone ? '<div class="chok">' + esc(x.hazSrc || "SDS 載明非危害物質") + "，不需危害圖式。仍請依 SDS 第八項穿戴防護具。</div>" : '<div class="muted">' + (x.hazSrc ? esc(x.hazSrc) + "。" : "") + "危害重點請看現場 SDS 第二項（索引碼 " + esc(x.idx || "—") + "）。</div>") + chemPts(x) + '<div class="chsec">基本資料</div>' + row("CAS No.", x.cas) + row("使用情形", x.use) + '<div class="tip">不舒服、皮膚或眼睛有異狀，馬上告訴主管。現場 SDS 依索引碼 ' + esc(x.idx || "—") + " 找。</div></div>";
 document.body.appendChild(dd);
 dd.addEventListener("click", (function(e) {
  if (e.target === dd) dd.remove();
 }));
}

var PTS_K = {
 handle: [ [ "處置", "作業時" ], [ "儲存", "儲存" ] ],
 ppe: [ [ "呼吸", "呼吸防護" ], [ "手部", "手套" ], [ "眼睛", "眼睛防護" ], [ "身體", "身體防護" ] ],
 firstaid: [ [ "吸入", "吸入" ], [ "皮膚", "沾到皮膚" ], [ "眼睛", "噴到眼睛" ], [ "食入", "誤食" ] ],
 leak: [ [ "洩漏時", "洩漏時" ], [ "清理", "清理" ] ],
 fire: [ [ "滅火劑", "滅火劑" ] ]
};

function chemLines(s) {
 return esc(s).replace(/([^\d\s])\s*(?=\d{1,2}[.．、](?!\d))/g, "$1<br>");
}

function chemPts(x) {
 var p = x.pts;
 if (!p) return "";
 var blk = function(sec) {
  var d = p[sec] || {};
  return PTS_K[sec].filter((function(k) {
   return d[k[0]];
  })).map((function(k) {
   return '<div class="chr"><b>' + esc(k[1]) + "</b><span>" + chemLines(d[k[0]]) + "</span></div>";
  })).join("");
 };
 var work = blk("handle") + blk("ppe"), act = (blk("firstaid") ? '<div class="chsub">急救</div>' + blk("firstaid") : "") + (blk("leak") ? '<div class="chsub">洩漏</div>' + blk("leak") : "") + (blk("fire") ? '<div class="chsub">火災</div>' + blk("fire") : "");
 var src = p.src === "sds" ? "摘自 SDS 第四～八項" : p.src === "ref" ? "這份 SDS 是掃描件，摘自同成分的 SDS（" + (p.ref || "") + "）" : "依危害分類整理的一般原則，細節以現場 SDS 為準";
 return (work ? '<div class="chsec">作業時注意</div>' + work : "") + (act ? '<div class="chsec">出事怎麼做</div>' + act : "") + '<div class="chs">' + esc(src) + "</div>";
}

var MEET_KIND_NAME = {
 toolbox: "工具箱會議",
 newhire: "新進人員教育訓練",
 class: "實體教育訓練"
};

function meetTok(id, t, day) {
 var k = "meet_qr:" + id;
 try {
  if (t) {
   localStorage.setItem(k, t);
   if (day) localStorage.setItem("meet_qrd:" + id, day);
  }
  return t || localStorage.getItem(k) || sessionStorage.getItem(k) || "";
 } catch (e) {
  return t || "";
 }
}

function meetTokDay(id) {
 try {
  return localStorage.getItem("meet_qrd:" + id) || "";
 } catch (e) {
  return "";
 }
}

function meetRead(id, v) {
 var k = "meet_rd:" + id;
 try {
  if (v) localStorage.setItem(k, "1");
  return !!localStorage.getItem(k);
 } catch (e) {
  return !!v;
 }
}

function pageUrl(k) {
 return location.origin + location.pathname.replace(/[^\/]*$/, "") + k + ".html";
}

function meetLink(t, date) {
 return pageUrl("meet") + "#meet=" + (date ? date.slice(5, 7) + date.slice(8, 10) + "-" : "") + t;
}

function meetShareText(m, qrDay) {
 var d = m.date, day = Number(d.slice(5, 7)) + "月" + Number(d.slice(8, 10)) + "日（" + wk(d) + "）", kind = MEET_KIND_NAME[m.kind] || "會議";
 var subj = m.kind === "newhire" ? (m.topic || "") + (m.place ? "・" + m.place : "") : [ m.vendor, m.work, m.area ].filter(Boolean).join("・") + (m.caseId ? "（" + m.caseId + "）" : "");
 return "【" + day + " " + kind + (m.stale ? "・補簽到區】" : "簽到區】") + "\n" + subj + "\n" + (m.stale ? "這個補簽連結只限 " + md(qrDay) + " 當天有效；打開後先看完簡報，再簽名完成（紀錄會註明補簽日期）" : "只限 " + md(qrDay) + " 當天有效；打開後先看完簡報，再簽名完成");
}

function meetQrSvg(url, px) {
 if (!window.qrcode) return '<div class="muted">（QR Code 元件沒有載入，請用下方「複製連結」）</div>';
 var q = qrcode(0, "M");
 q.addData(url);
 q.make();
 var n = q.getModuleCount(), cell = Math.max(2, Math.floor((px || 240) / (n + 8)));
 return q.createSvgTag({
  cellSize: cell,
  margin: cell * 4,
  scalable: true
 });
}

function meetStatusPill(st) {
 return st === "已完成" ? pill("ok", "check", "已完成") : st === "紙本完成" ? pill("ok", "check", "紙本完成") : st === "進行中" ? pill("warn", "clock", "進行中") : st === "已取消" ? pill("na", "", "已取消") : "";
}

function mhLoad() {
 return apiR("meetHome", {
  d: today()
 }, {
  fresh: function(r) {
   S.mh = r;
  }
 });
}

PLAT_PAGES.meet = function() {
 setTitle("工具箱會議");
 var h0 = S.mh;
 if (!h0 || S.arg.reload) {
  $("app").innerHTML = loading("讀取今天施工的案件…");
  (S.arg.reload ? api("meetHome", {}) : mhLoad()).then((function(r) {
   S.mh = r;
   if (S.page === "meet") {
    S.arg.reload = 0;
    render();
   }
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到資料", e.message) + '<button class="btn navy" onclick="render()">再試一次</button>';
  }));
  return;
 }
 var h = '<div class="box info"><div class="r">' + ic("helmet", 22) + '<div class="bt"><b>施工當天開工前，在現場開</b><div class="m">施工人員用手機掃 QR Code，看完簡報後簽名。沒帶手機的，用您的手機當面簽。</div></div></div></div>';
 var tbl = h0.list.filter((function(x) {
  return x.kind === "toolbox";
 }));
 var live = tbl.filter((function(x) {
  return x.status === "進行中";
 }));
 if (live.length) h += '<div class="sec">進行中的會議</div><div class="list">' + live.map((function(x) {
  return '<button class="li" onclick="go(\'meetRoom\',{id:' + jsq(x.id) + '})"><span class="mn"><span class="nm">' + esc(x.kind === "newhire" ? x.topic : x.vendor) + '</span><span class="mt">' + esc((x.kind === "newhire" ? "新進人員教育訓練" : x.work) + "・已簽 " + x.signed + " 人、完成 " + x.finished + " 人") + "</span>" + (x.stale ? '<span class="mt" style="color:var(--ng);font-weight:700">' + esc(md(x.date) + " 的會議沒有完成，請補簽或取消") + "</span>" : "") + "</span>" + (x.stale ? pill("ng", "warn", "沒有完成") : pill("warn", "clock", "回到會議")) + "</button>";
 })).join("") + "</div>";
 h += '<div class="sec">今天施工的案件<small>承攬商系統裡，今天在施工期間的案件</small></div>';
 if (h0.casesErr) h += errBox("讀不到承攬商案件", h0.casesErr); else if (!h0.cases.length) h += '<div class="empty">今天沒有施工中的案件。臨時進場的廠商請用下方「臨時工具箱會議」。</div>'; else h += h0.cases.map((function(c) {
  var meta = esc(c.work) + "・" + esc(c.area) + "<br>" + esc(md(c.start || today()) + "～" + md(c.end || c.start || today())) + (c.spec.length ? "・特殊作業：" + esc(c.spec.join("、")) : "・無特殊作業") + (c.mine ? "・<b>我承辦</b>" : "");
  var act;
  if (c.todayStatus === "已完成" || c.todayStatus === "紙本完成") act = '<div class="right">' + meetStatusPill(c.todayStatus) + "</div>"; else if (c.todayStatus === "進行中") act = ""; else if (!c.ok) act = '<div class="muted" style="margin-top:6px">' + ic("warn", 16) + " 目前是「" + esc(c.status) + "」，核准後才能開工、開會</div>"; else act = '<div class="btns r12" style="margin-top:10px"><button class="btn ghost" onclick="meetPaper(' + jsq(c.id) + "," + jsq(c.vendor) + ')">已完成紙本簽署</button>' + '<button class="btn" onclick="meetStart(' + jsq(c.id) + ',this)">' + ic("check", 18, 2.6) + "開始工具箱會議</button></div>";
  return '<div class="card"><div class="fh"><b>' + esc(c.vendor) + '</b><span class="muted" style="margin-left:6px">' + esc(c.id) + '</span></div><div class="muted">' + meta + "</div>" + act + "</div>";
 })).join("");
 h += '<div class="btns" style="margin-top:12px"><button class="btn ghost" onclick="go(\'meetTemp\')">' + ic("plus", 18, 2.4) + "臨時工具箱會議</button>" + '<button class="btn ghost" onclick="meetHistGo(\'toolbox\')">' + ic("review", 18, 2.4) + "會議紀錄</button></div>";
 var past = tbl.filter((function(x) {
  return x.status !== "進行中";
 }));
 if (past.length) h += '<div class="sec">今天的紀錄</div><div class="list">' + past.map((function(x) {
  return '<div class="li"><span class="mn"><span class="nm">' + esc(x.kind === "newhire" ? x.topic : x.vendor) + '</span><span class="mt">' + esc((x.kind === "newhire" ? "新進人員" : x.work) + (x.finished ? "・" + x.finished + " 人" : "") + (x.sent ? "・已寄 " + x.sent : "")) + "</span></span>" + meetStatusPill(x.status) + "</div>";
 })).join("") + "</div>";
 $("app").innerHTML = h;
};

function meetBusy(btn, txt) {
 if (!btn) return;
 btn.disabled = true;
 btn.className = "btn busy";
 btn.innerHTML = '<span class="spin"></span>' + esc(txt);
}

function meetStart(caseId, btn) {
 meetBusy(btn, "開會中…");
 api("meetCreate", {
  kind: "toolbox",
  caseId
 }).then(meetOpened).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
  S.mh = null;
  render();
 }));
}

function meetOpened(r, replace) {
 meetTok(r.id, r.token);
 S.mh = null;
 go("meetRoom", {
  id: r.id
 }, !!replace);
 if (r.resumed) toast("這場會議已經開過，換了新的 QR Code（舊的失效）", "", 4e3);
}

function meetPaper(caseId, vendor) {
 if (!askOk(vendor + "\n\n今天的工具箱會議已經用紙本開完、施工人員也簽好名了？\n按確定會留下紀錄（紙本請交環安衛中心歸檔）。", meetPaper, arguments)) return;
 api("meetPaper", {
  caseId
 }).then((function(r) {
  toast(r.already ? "今天已經有紀錄了" : "已記錄：紙本工具箱會議完成", "ok");
  S.mh = null;
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
 }));
}

PLAT_PAGES.meetTemp = function() {
 setTitle("臨時工具箱會議");
 var sp = S.mh && S.mh.specList || [ "動火", "高架", "局限", "吊掛" ];
 var h = '<div class="lead">承攬商系統裡沒有的臨時施工（例：臨時叫修）。填好就可以開會。</div>' + '<label class="nl req" for="mtV">廠商名稱</label><input class="field" id="mtV" maxlength="40" placeholder="公司全名">' + '<label class="nl req" for="mtW">工程名稱（主要工作）</label><input class="field" id="mtW" maxlength="60" placeholder="例：冷卻水塔馬達更換">' + '<label class="nl req" for="mtA">施工區域</label><input class="field" id="mtA" maxlength="40" placeholder="例：PU 部一廠 2F">' + '<div class="nl">今天的特殊作業（勾選的會自動加入那一種的安全簡報）</div><div class="chk">' + sp.map((function(s) {
  return '<label><input type="checkbox" value="' + esc(s) + '" class="mtS"> ' + esc(s) + "作業</label>";
 })).join("") + "</div>" + '<label class="nl" for="mtE">其他潛在風險（選填）</label><input class="field" id="mtE" maxlength="100" placeholder="例：鄰近有機溶劑儲槽">' + '<div id="mtErr"></div>';
 $("app").innerHTML = h;
 bar('<button class="btn" id="mtBtn" onclick="meetTempGo()">' + ic("check", 22, 2.6) + "開始工具箱會議</button>");
};

function meetTempGo() {
 var v = function(id) {
  return ($(id).value || "").trim();
 };
 var spec = [].slice.call(document.querySelectorAll(".mtS")).filter((function(x) {
  return x.checked;
 })).map((function(x) {
  return x.value;
 }));
 if (v("mtV").length < 2 || v("mtW").length < 2 || v("mtA").length < 2) return toast("請填廠商名稱、工程名稱、施工區域", "err");
 meetBusy($("mtBtn"), "開會中…");
 api("meetCreate", {
  kind: "toolbox",
  vendor: v("mtV"),
  work: v("mtW"),
  area: v("mtA"),
  spec,
  env: v("mtE")
 }).then(meetOpened).catch((function(e) {
  $("mtErr").innerHTML = errBox("沒有開成", e.message);
  btnBack("mtBtn");
 }));
}

PLAT_PAGES.meetNew = function() {
 setTitle("新進人員教育訓練");
 if (!S.mh) {
  $("app").innerHTML = loading("讀取中…");
  mhLoad().then((function(r) {
   S.mh = r;
   if (S.page === "meetNew") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到資料", e.message) + '<button class="btn navy" onclick="render()">再試一次</button>';
  }));
  return;
 }
 var t = today(), nh = S.mh.list.filter((function(x) {
  return x.kind === "newhire";
 }));
 var liveN = nh.filter((function(x) {
  return x.status === "進行中";
 }));
 var top = liveN.length ? '<div class="sec">進行中<small>點一下回到 QR Code 與簽到名單</small></div><div class="list">' + liveN.map((function(x) {
  return '<button class="li" onclick="go(\'meetRoom\',{id:' + jsq(x.id) + '})"><span class="mn"><span class="nm">' + esc(x.topic) + '</span><span class="mt">' + esc(md(x.date) + " " + x.start + "～" + x.end + "・已簽 " + x.signed + " 人、完成 " + x.finished + " 人") + "</span></span>" + pill("warn", "clock", "回到會議") + "</button>";
 })).join("") + "</div>" : "";
 top += '<button class="btn ghost" style="margin:6px 0 4px" onclick="meetHistGo(\'train\')">' + ic("review", 18, 2.4) + "教育訓練簽到紀錄（預覽、下載 PDF）</button>";
 var h = top + '<div class="sec">開新的一堂課</div><div class="lead">新人用手機掃 QR Code，看完簡報後簽名。結束時按「完成會議」。</div>' + '<label class="nl req" for="mnT">課程名稱</label><input class="field" id="mnT" maxlength="40" value="新進人員一般安全衛生教育訓練">' + '<label class="nl req" for="mnD">上課日期</label><input class="field" id="mnD" type="date" max="' + t + '" value="' + t + '">' + '<div class="mr2"><div><label class="nl req" for="mnS">開始</label><input class="field" id="mnS" type="time" value="13:00"></div>' + '<div><label class="nl req" for="mnE">結束</label><input class="field" id="mnE" type="time" value="16:00"></div></div>' + '<div class="muted">一般安全衛生教育訓練新僱勞工至少 3 小時。</div>' + '<label class="nl" for="mnP">地點</label><input class="field" id="mnP" maxlength="30" value="會議室"><div id="mnErr"></div>';
 $("app").innerHTML = h;
 bar('<button class="btn" id="mnBtn" onclick="meetNewGo()">' + ic("check", 22, 2.6) + "開始，顯示 QR Code</button>");
};

function meetNewGo() {
 var v = function(id) {
  return ($(id).value || "").trim();
 };
 if (v("mnE") <= v("mnS")) return toast("結束時間要晚於開始時間", "err");
 meetBusy($("mnBtn"), "開始中…");
 api("meetCreate", {
  kind: "newhire",
  topic: v("mnT"),
  date: v("mnD"),
  start: v("mnS"),
  end: v("mnE"),
  place: v("mnP")
 }).then((function(r) {
  meetOpened(r, true);
 })).catch((function(e) {
  $("mnErr").innerHTML = errBox("沒有開成", e.message);
  btnBack("mnBtn");
 }));
}

PLAT_PAGES.meetRoom = function() {
 var id = S.arg.id, st = S.ms && S.ms.meet.id === id ? S.ms : null;
 setTitle("工具箱會議");
 if (!st) {
  $("app").innerHTML = loading("讀取會議…");
  meetPoll(true);
  return;
 }
 var m = st.meet, tok = meetTok(id), read = meetRead(id), host = st.host !== false;
 if (m.stale && (!st.qrToday || meetTokDay(id) !== st.today)) tok = "";
 setTitle(MEET_KIND_NAME[m.kind]);
 if (m.kind === "class") {
  $("app").innerHTML = classRoomHtml(st, id);
  meetPoll(false);
  return;
 }
 var h = '<div class="card"><div class="fh"><b>' + esc(m.kind === "newhire" ? m.topic : m.vendor) + '</b></div><div class="muted">' + esc(m.kind === "newhire" ? md(m.date) + " " + m.start + "～" + m.end + "・" + (m.place || "") : md(m.date) + " " + (m.start || "") + "・" + (m.caseId || "臨時") + "・" + m.work + "・" + m.area) + (m.spec.length ? "<br>特殊作業：" + esc(m.spec.join("、")) : "") + "</div></div>";
 if (m.stale) h += '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>' + esc(md(m.date) + " 的工具箱會議還沒完成") + '</b><div class="m">' + (host ? "請產生今天的補簽 QR，傳給施工負責人，補完按「完成會議」。當天沒開成或改用紙本，按「取消這場會議」。" : "主持人還沒按完成，沒有產生紀錄。補簽、完成或取消由主持人操作。") + "</div></div></div></div>";
 if (!host && m.status === "進行中") h += '<div class="muted" style="margin:0 2px 8px">' + esc("主持人：" + m.host + "。您可以看簽到狀況，簽到與完成會議由主持人操作。") + "</div>";
 if (m.status !== "進行中") {
  h += '<div class="box ok"><div class="r">' + ic("check", 22) + '<div class="bt"><b>這場會議' + esc(m.status) + "</b>" + (m.sent ? '<div class="m">PDF 寄給：' + esc(m.sent) + "</div>" : "") + "</div></div></div>" + (m.pdf ? '<button class="btn ghost" style="width:100%;margin-bottom:8px" onclick="meetPdfOpen(' + jsq(id) + ')">' + ic("pdf", 18, 2.2) + "看 PDF 紀錄</button>" : "");
 } else if (!host) {} else if (tok) {
  var url = meetLink(tok, m.date), shareTx = meetShareText(m, st.today || today());
  h += '<div class="sec">' + (m.stale ? "①　施工人員掃 QR 補簽" : "①　" + (m.kind === "newhire" ? "新進同仁" : "施工人員") + "掃 QR 簽到") + "</div>";
  h += '<div class="card qrcard"><div class="fh" style="justify-content:center"><b>' + esc(md(m.date) + " " + MEET_KIND_NAME[m.kind] + (m.stale ? "・補簽到區" : "簽到區")) + '</b></div><div class="muted" style="text-align:center;color:var(--orT);font-weight:700;margin-bottom:6px">' + esc(m.stale ? "這個補簽 QR 和連結只在今天（" + md(st.today || today()) + "）有效；明天還要補簽，再產生新的" : "這個 QR Code 和連結只在今天（" + md(st.today || today()) + "）有效") + "</div>" + '<div class="qr">' + meetQrSvg(url, 260) + '</div><div class="muted" style="text-align:center">請' + (m.kind === "newhire" ? "新進同仁" : "施工人員") + "用手機相機掃描</div>" + '<div class="btns r3"><button class="btn ghost" onclick="shareLink(' + jsq(shareTx) + "," + jsq(url) + ')">' + ic("share", 18, 2.4) + "傳連結</button>" + '<button class="btn ghost" onclick="copyText(' + jsq(shareTx + "\n" + url) + ",'連結和說明已複製')\">" + ic("copy", 18, 2.2) + "複製</button>" + '<button class="btn ghost" onclick="meetNewQr()">' + ic("refresh", 18, 2.2) + "換新 QR</button></div></div>";
 } else if (m.stale) {
  h += '<div class="sec">①　施工人員掃 QR 補簽</div><div class="card"><div class="muted">' + esc(st.qrToday ? "今天已經在別的手機或電腦產生過補簽 QR。已經傳給廠商，就請廠商用那個連結；在這裡產生新的，之前傳出去的會失效。" : "開會當天的 QR Code 只在 " + md(m.date) + " 有效。補簽 QR 只限今天使用。") + '</div><button class="btn" onclick="meetNewQr(1)">' + ic("refresh", 18, 2.4) + "產生今天的補簽 QR</button></div>";
 } else {
  h += '<div class="sec">①　' + (m.kind === "newhire" ? "新進同仁" : "施工人員") + '掃 QR 簽到</div><div class="card"><div class="muted">這支手機沒有這場會議的 QR Code。重新產生後，還沒完成的人要重掃。</div><button class="btn" onclick="meetNewQr()">' + ic("refresh", 18, 2.4) + "顯示 QR Code</button></div>";
 }
 var done = st.atts.filter((function(a) {
  return a.done;
 })).length;
 var rsl = (st.roster || []).filter((function(w) {
  return !w.inMeet;
 }));
 if (m.status === "進行中" && !host && rsl.length) h += '<div class="sec">申請名單上還沒簽到 ' + rsl.length + ' 人</div><div class="list">' + rsl.map((function(w) {
  return '<div class="li"><span class="mn"><span class="nm">' + esc(w.name) + "</span></span></div>";
 })).join("") + "</div>";
 if (m.status === "進行中" && host) {
  h += '<div class="card" style="border:2px solid var(--info)"><div class="fh">' + ic("pen", 22, 2.4) + "<b>②　沒帶手機的人：用這支手機簽</b></div>" + '<div class="muted">先讓他看簡報或聽您說明，再請本人簽名。可以一位接一位簽。</div>' + '<button class="btn" style="margin-top:10px" onclick="go(\'meetSign\',{id:' + jsq(id) + '})">' + ic("plus", 20, 2.6) + "幫沒帶手機的人簽名</button>" + (rsl.length ? '<div class="sec" style="margin-top:12px">申請名單上還沒簽到 ' + rsl.length + " 人</div>" + rsl.map((function(w) {
   return '<div class="li"><span class="mn"><span class="nm">' + esc(w.name) + '</span><span class="mt">' + (w.signed ? "施工申請時已簽名" : "施工申請時沒簽名，請當面簽或掃 QR") + "</span></span>" + '<button class="btn ghost sm" onclick="go(\'meetSign\',{id:' + jsq(id) + ",name:" + jsq(w.name) + '})">' + ic("pen", 16, 2.2) + "當面簽</button>" + (w.signed && !m.stale ? '<button class="btn ghost sm" onclick="meetRosterAsk(' + w.seq + "," + jsq(w.name) + ')">' + ic("check", 16, 2.2) + "用申請簽名</button>" : "") + "</div>";
  })).join("") : st.roster && st.roster.length ? '<div class="box ok" style="margin-top:10px"><div class="r">' + ic("check", 20) + '<div class="bt"><b>申請名單上的人都簽到了</b></div></div></div>' : "") + "</div>";
  h += '<div class="sec">③　主持人看簡報<small>' + (read ? "已看完" : "看完會回到這一頁") + "</small></div>" + '<div style="margin:0 0 6px"><button class="btn ghost" style="width:100%" onclick="go(\'meetView\',{id:' + jsq(id) + '})">' + ic("book", 18, 2.4) + (read ? "再看一次簡報" : "看簡報") + "</button></div>";
 }
 if (m.status === "進行中" && st.demo) h += '<div class="muted sm" style="margin:4px 2px">示範區：施工人員掃 QR、看完簡報後重新簽名。</div>';
 h += '<div class="sec">' + (m.status === "進行中" && host ? "④　確認簽到名單" : "簽到名單") + "<small>已簽 " + st.atts.length + " 人，完成 " + done + " 人（每 5 秒更新）</small></div>";
 h += st.atts.length ? '<div class="list">' + st.atts.map((function(a) {
  var stp = a.done ? /主持人/.test(a.how) ? pill("ok", "check", "當面簽") : pill("ok", "check", "已完成") : pill("warn", "clock", "看簡報中");
  if (m.kind === "toolbox" && a.signedDay && a.signedDay > m.date) stp = pill("info", "", "補簽 " + md(a.signedDay)) + stp;
  return '<div class="li"><span class="mn"><span class="nm">' + esc(a.name) + '</span><span class="mt">' + esc(a.unit + "・" + a.signedAt + " 簽名" + (a.readAt ? "・" + a.readAt + " 完成" : "")) + "</span></span>" + stp + (m.status === "進行中" && host ? '<button class="btn ghost sm" aria-label="移除 ' + esc(a.name) + '" onclick="meetDel(' + a.seq + "," + jsq(a.name) + ')">' + ic("trash", 16, 2.2) + "</button>" : "") + "</div>";
 })).join("") + "</div>" : '<div class="empty">還沒有人簽到</div>';
 if (m.status === "進行中" && host) {
  h += '<button class="btn ghost sm" style="margin-top:14px" onclick="meetCancel()">取消這場會議</button>';
  bar('<button class="btn" onclick="meetFinishAsk(' + jsq(id) + ')">' + ic("check", 22, 2.8) + "完成會議，產生紀錄（" + done + " 人）</button>");
 } else if (!host) bar('<button class="btn" onclick="back()">返回</button>'); else bar(m.kind === "newhire" ? '<button class="btn" onclick="S.mh=null;S.stack=[];go(\'edu\',{},true)">回教育訓練</button>' : '<button class="btn" onclick="S.mh=null;go(\'meet\',{},true)">回工具箱會議</button>');
 $("app").innerHTML = h;
 meetPoll(false);
};

function meetFinishAsk(id) {
 if (meetRead(id)) return go("meetFinish", {
  id
 });
 dlg("<b>主持人還沒在這支手機看完簡報</b><p>紀錄上要註明主持人有說明。您已經在現場口頭說明過了嗎？</p>", [ [ "我已在現場口頭說明，直接完成", function() {
  S.mTalk = id;
  go("meetFinish", {
   id
  });
 }, "" ], [ "先看簡報", function() {
  go("meetView", {
   id
  });
 }, "ghost" ] ]);
}

function meetRosterAsk(seq, name) {
 dlg("<b>用 " + esc(name) + " 施工申請時的簽名？</b><p>這會把他在施工申請時本人簽的名，直接當作今天的出席簽名，紀錄上會加註「＊沿用施工申請簽名、主持人點名」。</p>" + '<p class="sm">請確認本人今天真的在現場、也聽過宣導。人就在旁邊的話，請他「當面簽」，紀錄比較有證明力。</p>', [ [ "確認本人在場，用申請簽名", function() {
  meetRosterGo([ seq ]);
 }, "" ], [ "改成當面簽", function() {
  go("meetSign", {
   id: S.arg.id,
   name
  });
 }, "ghost" ] ]);
}

function meetRosterGo(seqs) {
 toast("帶入中…", "", 1500);
 api("meetRoster", {
  id: S.arg.id,
  seqs
 }).then((function(r) {
  toast(r.added.length ? "已用申請簽名簽到：" + r.added.join("、") : r.skipped.join("；") || "他已經在簽到名單", r.added.length ? "ok" : "err", 4500);
  meetPoll(true);
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
 }));
}

function meetPoll(now) {
 clearTimeout(S.mpT);
 var go1 = function() {
  if (S.page !== "meetRoom" || document.visibilityState === "hidden") {
   if (S.page === "meetRoom") S.mpT = setTimeout(go1, 5e3);
   return;
  }
  var id = S.arg.id;
  api("meetState", {
   id
  }, {
   quiet: true
  }).then((function(r) {
   if (S.page !== "meetRoom" || S.arg.id !== id) return;
   var sig = JSON.stringify([ r.meet.status, r.atts ]), old = S.ms && S.ms.meet.id === id ? JSON.stringify([ S.ms.meet.status, S.ms.atts ]) : "";
   S.ms = r;
   if (sig !== old) render(); else S.mpT = setTimeout(go1, 5e3);
  })).catch((function(e) {
   if (!S.ms) $("app").innerHTML = errBox("讀不到會議", e.message);
   S.mpT = setTimeout(go1, 8e3);
  }));
 };
 if (now) go1(); else S.mpT = setTimeout(go1, 5e3);
}

function meetNewQr(fresh) {
 var id = S.arg.id;
 if (!fresh && meetTok(id) && !askOk("換新的 QR Code？已經掃過、還沒完成的人要重掃。", meetNewQr, arguments)) return;
 if (fresh && S.ms && S.ms.qrToday && !askOk("今天已經產生過補簽 QR，之前傳出去的連結會失效，廠商要改用新的連結。確定產生新的？", meetNewQr, arguments)) return;
 api("meetQr", {
  id
 }).then((function(r) {
  meetTok(id, r.token, S.ms && S.ms.today || today());
  if (S.ms && S.ms.meet.id === id) S.ms.qrToday = true;
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function meetDel(seq, name) {
 if (!askOk("把「" + name + "」從簽到名單移除？", meetDel, arguments, true)) return;
 api("meetRemove", {
  id: S.arg.id,
  seq
 }).then((function() {
  S.ms = null;
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function meetCancel() {
 if (!askOk("取消這場會議？QR Code 會失效，簽到紀錄不會產生 PDF。", meetCancel, arguments, true)) return;
 var mk0 = S.ms && S.ms.meet.kind;
 api("meetCancel", {
  id: S.arg.id
 }).then((function() {
  S.mh = null;
  S.ms = null;
  go(mk0 === "newhire" ? "meetNew" : mk0 === "class" ? "edu" : "meet", {}, true);
  toast("已取消", "ok");
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

PLAT_PAGES.meetSign = function() {
 setTitle("新增簽名");
 var m = S.ms && S.ms.meet;
 var h = '<div class="lead">請本人在這支手機上簽名（先看完簡報或聽完您說明）。當面簽的視為現場已聽講說明。</div>' + '<label class="nl req" for="msN">姓名</label><input class="field" id="msN" maxlength="20" placeholder="請寫全名" value="' + esc(S.arg.name || "") + '">' + '<label class="nl req" for="msU">' + (m && m.kind !== "toolbox" ? "單位（部門）" : "公司") + '</label><input class="field" id="msU" maxlength="30" value="' + esc(m && m.kind === "toolbox" ? m.vendor : m && m.kind === "class" ? ((S.ms.expect || []).filter((function(x) {
  return x.name === S.arg.name;
 }))[0] || {}).dept || "" : "") + '">' + '<div class="h2" style="margin-top:14px">請用手指簽全名</div>' + sigPad() + '<div id="msErr"></div>';
 $("app").innerHTML = h;
 bar('<div class="btns r12"><button class="btn ghost" onclick="S.ms=null;back()">回會議</button><button class="btn" id="msBtn" onclick="meetSignGo()">' + ic("check", 22, 2.8) + "加入簽到</button></div>");
 sigInit();
};

function meetSignGo() {
 var name = ($("msN").value || "").trim(), unit = ($("msU").value || "").trim();
 var nw = nameWhy(name);
 if (nw) {
  $("msN").classList.add("bad");
  $("msN").focus();
  return toast(esc(nw), "err", 4e3);
 }
 if (!unit) return toast("請寫公司或單位", "err");
 if (!SIG.drawn) return sigNudge();
 var img = sigExport();
 if (!img) return toast("簽名太小，請簽大一點", "err");
 meetBusy($("msBtn"), "加入中…");
 api("meetAddSign", {
  id: S.arg.id,
  name,
  unit,
  image: img
 }).then((function() {
  S.ms = null;
  if (S.arg.name) {
   toast(name + " 已加入", "ok");
   return back();
  }
  toast(name + " 已加入，可以接著簽下一位", "ok", 4e3);
  window.scrollTo(0, 0);
  render();
 })).catch((function(e) {
  $("msErr").innerHTML = errBox("沒有加入", e.message);
  btnBack("msBtn");
 }));
}

function mrStart(o) {
 S.mr = {
  n: o.total,
  got: 0,
  busy: false,
  moved: false,
  done: false,
  load: o.load,
  end: o.end
 };
 var h = '<div class="rdh">共 ' + o.total + " 頁・滑到最後一頁才算看完</div>";
 for (var i = 0; i < o.total; i++) h += '<div class="rdp" id="mrp' + i + '"><div class="rdn">' + (i + 1) + " / " + o.total + '</div><div class="rdi"><span class="spin"></span></div></div>';
 h += '<div id="mrEnd" class="rdend">— 最後一頁 —</div>';
 $("app").innerHTML = (o.head || "") + h;
 mrBar();
 mrLoad();
 var pg = S.page;
 window.onscroll = function() {
  if (S.page !== pg) {
   window.onscroll = null;
   return;
  }
  if (window.scrollY > 40) S.mr.moved = true;
  mrLoad();
  mrCheck();
 };
}

function mrSeen() {
 var n = 0, H = window.innerHeight;
 for (var i = 0; i < S.mr.n; i++) {
  var e = $("mrp" + i);
  if (e && e.getBoundingClientRect().top < H * .8) n = i + 1;
 }
 return n;
}

function mrBar() {
 var r = S.mr;
 if (!r || r.done) return;
 bar('<div class="rdbar"><div class="rdpg"><i style="width:' + Math.round(100 * mrSeen() / Math.max(1, r.n)) + '%"></i></div><span>看到第 ' + mrSeen() + " / " + r.n + " 頁，滑到最後一頁才算看完</span></div>");
}

function mrLoad() {
 var r = S.mr;
 if (!r || r.busy || r.got >= r.n) return;
 var last = $("mrp" + Math.max(0, r.got - 1));
 if (r.got && last && last.getBoundingClientRect().top > window.innerHeight * 2.5) return;
 r.busy = true;
 r.load(r.got).then((function(o) {
  o.pages.forEach((function(p) {
   var e = $("mrp" + p.i);
   if (e) e.querySelector(".rdi").innerHTML = '<img src="data:' + p.mime + ";base64," + p.data + '" alt="第 ' + (p.i + 1) + ' 頁"' + (p.w && p.h ? ' width="' + p.w + '" height="' + p.h + '"' : "") + ">";
  }));
  r.got += o.pages.length;
  r.busy = false;
  mrBar();
  mrLoad();
  mrCheck();
 })).catch((function(e) {
  r.busy = false;
  toast(esc(e.message), "err", 4e3);
  setTimeout(mrLoad, 4e3);
 }));
}

function mrCheck() {
 var r = S.mr;
 if (!r || r.done) return;
 mrBar();
 var end = $("mrEnd");
 if (!end || r.got < r.n || !r.moved && r.n > 1) return;
 if (end.getBoundingClientRect().top > window.innerHeight) return;
 r.done = true;
 end.textContent = "已看完";
 r.end();
}

PLAT_PAGES.meetView = function() {
 var id = S.arg.id;
 setTitle("簡報");
 var st = S.ms && S.ms.meet.id === id ? S.ms : null;
 if (!st) {
  back();
  return;
 }
 mrStart({
  total: st.total,
  load: function(from) {
   return api("meetDeck", {
    id,
    from,
    n: 3
   }, {
    quiet: true
   });
  },
  end: function() {
   meetRead(id, true);
   bar('<button class="btn" onclick="back()">' + ic("check", 22, 3) + "已看完，回到會議</button>");
   toast("已看完，可以按完成會議了", "ok");
  }
 });
};

PLAT_PAGES.meetFinish = function() {
 var id = S.arg.id, st = S.ms && S.ms.meet.id === id ? S.ms : null;
 setTitle("完成會議");
 if (!st) {
  back();
  return;
 }
 var m = st.meet, ck = S.mck && S.mck.id === id ? S.mck : null;
 if (m.kind === "toolbox" && !ck) {
  $("app").innerHTML = loading("讀取…");
  api("meetChecks", {
   id
  }).then((function(r) {
   S.mck = Object.assign({
    id
   }, r);
   render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到", e.message);
  }));
  return;
 }
 var done = st.atts.filter((function(a) {
  return a.done;
 })), wait = st.atts.filter((function(a) {
  return !a.done;
 }));
 var h = '<div class="box info"><div class="r">' + ic("check", 22) + '<div class="bt"><b>' + done.length + ' 人已完成簽到</b><div class="m">' + esc(done.map((function(a) {
  return a.name;
 })).join("、") || "—") + "</div></div></div></div>";
 if (wait.length) h += '<div class="sec">簽了名、還沒看完簡報<small>在現場聽過您說明的請勾選，才算出席；沒勾的不列入紀錄</small></div><div class="chk col">' + wait.map((function(a) {
  return '<label><input type="checkbox" class="mfI" value="' + a.seq + '"> ' + esc(a.name) + "（" + esc(a.unit) + "）</label>";
 })).join("") + "</div>";
 if (m.kind === "toolbox") {
  var c = ck.checks, box = function(k, x) {
   return '<label><input type="checkbox" class="mfC" data-k="' + k + '" value="' + esc(x) + '"' + (c[k].indexOf(x) >= 0 ? " checked" : "") + "> " + esc(x) + "</label>";
  };
  h += '<div class="lead" style="margin-top:12px">以下是紀錄表（EF-45-011-A）要勾的項目，已依今天的特殊作業預先勾好，請依現場實際情形調整。</div>';
  h += '<div class="sec">二、安全宣導內容</div>' + ck.haz.map((function(g) {
   return '<div class="nl">' + esc(g[0]) + '</div><div class="chk">' + g[1].map((function(x) {
    return box("haz", x);
   })).join("") + "</div>";
  })).join("");
  h += '<div class="sec">三、現場安全衛生措施</div>' + ck.ppe.map((function(g) {
   return '<div class="nl">' + esc(g[0]) + '</div><div class="chk">' + g[1].filter((function(x) {
    return x && x.charAt(0) !== "#";
   })).map((function(x) {
    return box("ppe", x);
   })).join("") + "</div>";
  })).join("");
  h += '<div class="sec">四、其他潛在風險說明</div><textarea class="field" id="mfR" rows="3" maxlength="300">' + esc(c.risk || "") + "</textarea>";
  h += '<div class="sec">五、特殊作業項目</div><div class="chk">' + ck.sp.reduce((function(a, l) {
   return a.concat(l);
  }), []).map((function(x) {
   return box("sp", x);
  })).join("") + "</div>";
 }
 h += '<div id="mfErr"></div>';
 $("app").innerHTML = h;
 bar('<button class="btn" id="mfBtn" onclick="meetFinishGo()">' + ic("check", 22, 2.8) + "完成，產生紀錄並寄出</button>");
};

function meetFinishGo() {
 var id = S.arg.id, m = S.ms.meet;
 var inc = [].slice.call(document.querySelectorAll(".mfI")).filter((function(x) {
  return x.checked;
 })).map((function(x) {
  return Number(x.value);
 }));
 var checks = null;
 if (m.kind === "toolbox") {
  checks = {
   haz: [],
   ppe: [],
   sp: [],
   other: {},
   risk: ($("mfR").value || "").trim()
  };
  [].slice.call(document.querySelectorAll(".mfC")).forEach((function(x) {
   if (x.checked) checks[x.getAttribute("data-k")].push(x.value);
  }));
 }
 meetBusy($("mfBtn"), "產生紀錄、寄信中…（約 10～30 秒）");
 api("meetFinish", {
  id,
  hostRead: meetRead(id),
  hostTalk: S.mTalk === id,
  include: inc,
  checks
 }).then((function(r) {
  S.ms = null;
  S.mh = null;
  toast(r.already ? "這場會議已經完成過了" : "已完成，紀錄已寄給：" + (r.sent || []).join("、"), "ok", 6e3);
  S.stack = [];
  go("meetRoom", {
   id
  }, true);
 })).catch((function(e) {
  $("mfErr").innerHTML = errBox("沒有完成", e.message);
  btnBack("mfBtn");
 }));
}

function meetHistGo(kind) {
 S.mhist = null;
 S.mhq = null;
 S.msel = {};
 go("meetHist", {
  kind
 });
}

function meetHistL() {
 var k = S.arg.kind;
 return (S.mhist || []).filter((function(x) {
  return !k || (k === "train" ? x.kind !== "toolbox" : x.kind === k);
 }));
}

function meetHistTitle() {
 return S.arg.kind === "train" ? "教育訓練簽到紀錄" : S.arg.kind === "newhire" ? "新進人員簽到紀錄" : "會議紀錄";
}

function meetHistName(x) {
 return x.kind === "toolbox" ? (x.vendor || "") + " " + (x.caseId || "臨時") : x.topic || MEET_KIND_NAME[x.kind];
}

PLAT_PAGES.meetHist = function() {
 setTitle(meetHistTitle());
 var q = S.mhq || (S.mhq = {
  from: "",
  to: ""
 });
 S.msel = S.msel || {};
 if (!S.mhist) {
  $("app").innerHTML = loading("讀取紀錄…");
  apiR("meetList", {
   from: q.from,
   to: q.to
  }, {
   fresh: function(r) {
    if (S.mhist) {
     S.mhist = r.list;
     S.mhMore = !!r.more;
    }
   }
  }).then((function(r) {
   S.mhist = r.list;
   S.mhMore = !!r.more;
   if (S.page === "meetHist") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到紀錄", e.message);
  }));
  return;
 }
 var L = meetHistL(), n = L.filter((function(x) {
  return x.pdf;
 })).length, cur = today().slice(0, 7);
 var h = '<div class="card"><div class="muted">要看哪幾個月（依上課／會議日期）</div><div class="mhq"><input type="month" class="field" id="mhF" max="' + cur + '" value="' + esc(q.from) + '"><span>到</span>' + '<input type="month" class="field" id="mhT" max="' + cur + '" value="' + esc(q.to) + '"><button class="btn ghost sm" onclick="mhQuery()">查詢</button></div>' + '<div class="mt">' + (q.from ? esc(ymLabel(q.from) + (q.to && q.to !== q.from ? "～" + ymLabel(q.to) : "")) + "・" + L.length + ' 場 <button class="btn ghost sm" onclick="mhQuery(1)">回到最近 90 天</button>' : "目前顯示最近 90 天・" + L.length + " 場") + "</div>" + (S.mhMore ? '<div class="mt" style="color:#B45309">場次太多只列出最近 300 場，請把月份範圍縮小</div>' : "") + "</div>";
 if (n) h += '<div class="sec"><span class="sl">點一下看預覽；勾選後可一次下載</span><button class="btn ghost sm" onclick="mhAll()">全選／全不選</button></div>';
 h += L.length ? '<div class="list">' + L.map((function(x) {
  var on = !!S.msel[x.id];
  return '<div class="li' + (on ? " sel" : "") + '" id="mh_' + esc(x.id) + '">' + (x.pdf ? '<input type="checkbox" class="mhck" aria-label="選取這份 PDF"' + (on ? " checked" : "") + ' onchange="mhPick(' + jsq(x.id) + ',this.checked)">' : '<span class="mhck"></span>') + '<span class="mn"' + (x.pdf ? ' style="cursor:pointer" onclick="go(\'meetPv\',{id:' + jsq(x.id) + '})"' : "") + '><span class="mt">' + esc(md(x.date) + "・" + MEET_KIND_NAME[x.kind] + "・主持 " + x.host) + '</span><span class="nm">' + esc(meetHistName(x)) + "</span>" + '<span class="mhst">' + (x.stale ? pill("ng", "warn", "沒有完成") : meetStatusPill(x.status)) + (x.finished ? '<span class="mt">' + esc(x.finished + " 人完成") + "</span>" : "") + "</span></span>" + (x.pdf ? '<button class="btn ghost sm" onclick="go(\'meetPv\',{id:' + jsq(x.id) + '})">' + ic("pdf", 16, 2.2) + "預覽</button>" : x.status === "已完成" || x.status === "進行中" ? '<button class="btn ghost sm" onclick="go(\'meetRoom\',{id:' + jsq(x.id) + '})">' + (x.status === "進行中" && !x.stale ? "回到會議" : "明細") + "</button>" : "") + "</div>";
 })).join("") + "</div>" : '<div class="empty">' + (q.from ? "這段期間沒有紀錄" : "最近 90 天沒有紀錄") + "</div>";
 $("app").innerHTML = h + "";
 mhBar();
};

function mhQuery(reset) {
 var f = reset ? "" : ($("mhF") || {}).value || "", t = reset ? "" : ($("mhT") || {}).value || "";
 if (!reset && !f && !t) return toast("請先選月份", "err");
 if (!f) f = t;
 if (!t) t = f;
 if (f > t) {
  var x = f;
  f = t;
  t = x;
 }
 S.mhq = {
  from: f,
  to: t
 };
 S.mhist = null;
 S.msel = {};
 render();
}

function mhSelIds() {
 return meetHistL().filter((function(x) {
  return x.pdf && S.msel[x.id];
 })).map((function(x) {
  return x.id;
 }));
}

function mhBar() {
 if (S.page !== "meetHist") return;
 var n = mhSelIds().length;
 bar(n ? '<button class="btn ghost" onclick="S.msel={};render()">取消勾選</button><button class="btn" onclick="mhDl(mhSelIds())">' + ic("pdf", 22, 2.8) + "下載勾選的 " + n + " 份</button>" : "");
}

function mhPick(id, on) {
 if (on) S.msel[id] = 1; else delete S.msel[id];
 var r = $("mh_" + id);
 if (r) r.classList.toggle("sel", !!on);
 mhBar();
}

function mhAll() {
 var L = meetHistL().filter((function(x) {
  return x.pdf;
 })), all = L.every((function(x) {
  return S.msel[x.id];
 }));
 L.forEach((function(x) {
  if (all) delete S.msel[x.id]; else S.msel[x.id] = 1;
 }));
 render();
}

function mhDl(ids) {
 if (!ids.length) return;
 var files = [], seen = {}, i = 0;
 busyOn("下載 PDF 中…", "共 " + ids.length + " 份");
 var step = function() {
  if (i >= ids.length) return Promise.resolve();
  var id = ids[i++], t = $("busy") && $("busy").querySelector("b");
  if (t) t.textContent = "下載 PDF 中…（" + i + "/" + ids.length + "）";
  return api("meetPdf", {
   id
  }).then((function(r) {
   var nm = r.name || id + ".pdf", k = nm.toLowerCase();
   if (seen[k]) {
    seen[k]++;
    nm = nm.replace(/(\.pdf)?$/i, "(" + seen[k] + ").pdf");
   } else seen[k] = 1;
   files.push({
    name: nm,
    bytes: b64bytes(r.data)
   });
   return step();
  }));
 };
 step().then((function() {
  busyOff();
  var one = files.length === 1;
  saveFile(one ? new Blob([ files[0].bytes ], {
   type: "application/pdf"
  }) : mkZip(files), one ? files[0].name : meetHistTitle() + "_" + today().replace(/-/g, "") + "_" + files.length + "份.zip");
  toast("已下載 " + files.length + " 份" + (one ? "" : "（打包成 zip）"), "ok", 4e3);
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 5e3);
 }));
}

PLAT_PAGES.meetPv = function() {
 var L = meetHistL().filter((function(x) {
  return x.pdf;
 })), id = S.arg.id, i = -1;
 L.forEach((function(x, k) {
  if (x.id === id) i = k;
 }));
 var x = L[i];
 setTitle("PDF 預覽");
 if (!x) {
  $("app").innerHTML = '<div class="empty">找不到這份紀錄</div>';
  return;
 }
 S.mthumb = S.mthumb || {};
 var nav = function(k, label, icn) {
  return L[k] ? '<button class="btn ghost sm" onclick="go(\'meetPv\',{id:' + jsq(L[k].id) + '},true)">' + label + "</button>" : "<span></span>";
 };
 $("app").innerHTML = '<div class="card"><div class="mt">' + esc(md(x.date) + "・" + MEET_KIND_NAME[x.kind] + "・主持 " + x.host + (x.finished ? "・" + x.finished + " 人完成" : "")) + "</div>" + '<div class="nm" style="font-size:17px;font-weight:700">' + esc(meetHistName(x)) + '</div><div class="mt" id="mpvInfo" data-raw="1"></div>' + '<button class="btn ghost sm" style="margin-top:6px" onclick="go(\'meetRoom\',{id:' + jsq(id) + '})">簽到明細</button></div>' + '<div class="mpvnav">' + nav(i - 1, "‹ 上一份") + '<span class="mt">' + (i + 1) + " / " + L.length + "</span>" + nav(i + 1, "下一份 ›") + "</div>" + '<div class="mpv" id="mpvImg" onclick="meetPdfOpen(' + jsq(id) + ')">' + loading("讀取預覽…") + "</div>" + '<label class="ck" style="margin-top:8px"><input type="checkbox"' + (S.msel && S.msel[id] ? " checked" : "") + ' onchange="S.msel=S.msel||{};if(this.checked)S.msel[' + jsq(id) + "]=1;else delete S.msel[" + jsq(id) + ']"><span>勾選這份（回列表一起下載）</span></label>';
 bar('<button class="btn ghost" onclick="meetPdfOpen(' + jsq(id) + ')">' + ic("pdf", 20, 2.2) + '開啟完整 PDF</button><button class="btn" onclick="mhDl([' + jsq(id) + '])">下載這份</button>');
 var paint = function(r) {
  if (S.page !== "meetPv" || S.arg.id !== id) return;
  var e = $("mpvImg"), inf = $("mpvInfo");
  if (inf && r.size) inf.textContent = (r.name || "") + "・" + Math.max(1, Math.round(r.size / 1024)) + " KB";
  if (!e) return;
  e.innerHTML = r.img ? '<img alt="PDF 第一頁預覽" src="data:' + esc(r.type || "image/png") + ";base64," + r.img + '"><div class="mt">' + (r.small ? "預覽圖較小，" : "") + "這是第一頁；點一下開啟完整 PDF</div>" : '<div class="empty">雲端還在產生這份的預覽圖，請按下面「開啟完整 PDF」看</div>';
 };
 var pre = function(k) {
  var y = L[k];
  if (y && !S.mthumb[y.id]) api("meetThumb", {
   id: y.id
  }, {
   quiet: true
  }).then((function(r) {
   S.mthumb[y.id] = r;
  })).catch((function() {}));
 };
 if (S.mthumb[id]) {
  paint(S.mthumb[id]);
  pre(i + 1);
  return;
 }
 api("meetThumb", {
  id
 }).then((function(r) {
  if (!r.none) S.mthumb[id] = r;
  paint(r);
  pre(i + 1);
 })).catch((function(e) {
  var el = $("mpvImg");
  if (el && S.arg.id === id) el.innerHTML = '<div class="empty">' + esc(e.message) + "</div>";
 }));
};

function meetPdfOpen(id) {
 pdfShow((function() {
  return api("meetPdf", {
   id
  });
 }));
}

var FILE_KINDS = [ [ "check", "作業檢點紀錄" ], [ "train", "教育訓練簽到" ], [ "toolbox", "工具箱會議" ], [ "mail", "寄給我的大檔案" ] ];

function fileGo(kind) {
 if (kind === "train" || kind === "toolbox") return meetHistGo(kind);
 S.fhist = null;
 S.fsel = {};
 S.fq = {
  kind: kind || "check",
  from: "",
  to: "",
  dept: "",
  form: "",
  mine: !fileBoss()
 };
 go("files", {});
}

function fileForm(x) {
 return String(x.name || "").replace(/\.pdf$/i, "").replace(/[（(].*$/, "");
}

function fileL() {
 var q = S.fq || {};
 return (S.fhist || []).filter((function(x) {
  return (!q.mine || x.mine) && (!q.dept || x.dept === q.dept) && (!q.form || fileForm(x) === q.form);
 }));
}

function fileBoss() {
 return isEhs() || (S.me && S.me.depts || []).some((function(d) {
  return d.mgr;
 }));
}

PLAT_PAGES.files = function() {
 setTitle("檔案查詢");
 var q = S.fq || (S.fq = {
  kind: "check",
  from: "",
  to: "",
  dept: "",
  form: "",
  mine: !fileBoss()
 });
 S.fsel = S.fsel || {};
 var chips = '<div class="fchips">' + FILE_KINDS.map((function(k) {
  return '<button class="btn ' + (q.kind === k[0] ? "" : "ghost ") + 'sm" onclick="fileGo(' + jsq(k[0]) + ')">' + esc(k[1]) + "</button>";
 })).join("") + "</div>";
 if (!S.fhist) {
  $("app").innerHTML = chips + loading("讀取檔案…");
  api("fileFind", {
   kind: q.kind,
   from: q.from,
   to: q.to
  }).then((function(r) {
   S.fhist = r.list;
   S.fwait = r.wait || [];
   S.fMore = !!r.more;
   S.fq.rf = r.from;
   S.fq.rt = r.to;
   if (S.page === "files") render();
  })).catch((function(e) {
   $("app").innerHTML = chips + errBox("讀不到檔案", e.message);
  }));
  return;
 }
 var all = S.fhist, L = fileL(), cur = today().slice(0, 7);
 var depts = [];
 all.forEach((function(x) {
  if (x.dept && depts.indexOf(x.dept) < 0) depts.push(x.dept);
 }));
 depts.sort();
 var fnames = [];
 if (q.kind === "check") all.forEach((function(x) {
  var k = fileForm(x);
  if (k && fnames.indexOf(k) < 0) fnames.push(k);
 }));
 fnames.sort();
 var h = chips + '<div class="card"><div class="muted">' + (q.kind === "mail" ? "要看哪幾個月（依寄出日期）" : "要看哪幾個月（依檢點月份）") + '</div><div class="mhq"><input type="month" class="field" id="fqF" min="' + fileMin() + '" max="' + cur + '" value="' + esc(q.from) + '"><span>到</span>' + '<input type="month" class="field" id="fqT" min="' + fileMin() + '" max="' + cur + '" value="' + esc(q.to) + '"><button class="btn ghost sm" onclick="fileQuery()">查詢</button></div>' + (q.kind === "check" ? '<label class="ck" style="margin:0 0 8px;display:flex;gap:8px;align-items:center"><input type="checkbox" id="fqMine"' + (q.mine ? " checked" : "") + ' onchange="S.fq.mine=this.checked;S.fsel={};render()"><span>只看我負責的表</span></label>' : "") + (fnames.length > 1 ? '<div class="mhq"><select class="field" id="fqM" onchange="S.fq.form=this.value;S.fsel={};render()"><option value="">全部表單（' + fnames.length + " 種）</option>" + fnames.map((function(d) {
  return "<option" + (q.form === d ? " selected" : "") + ' value="' + esc(d) + '" data-raw="1">' + esc(d) + "</option>";
 })).join("") + "</select></div>" : "") + (depts.length > 1 ? '<div class="mhq"><select class="field" id="fqD" onchange="S.fq.dept=this.value;S.fsel={};render()"><option value="">全部單位（' + depts.length + " 課）</option>" + depts.map((function(d) {
  return "<option" + (q.dept === d ? " selected" : "") + ' value="' + esc(d) + '">' + esc(d) + "</option>";
 })).join("") + "</select></div>" : "") + '<div class="mt">' + esc(ymLabel(q.rf) + (q.rt !== q.rf ? "～" + ymLabel(q.rt) : "")) + "・" + L.length + " 份" + (q.from ? ' <button class="btn ghost sm" onclick="fileQuery(1)">回到最近 3 個月</button>' : "") + "</div>" + (S.fMore ? '<div class="mt" style="color:#B45309">檔案太多只列出前 400 份，請把月份範圍縮小</div>' : "") + "</div>";
 if (q.kind === "check") h += fileWait();
 if (L.length) h += '<div class="sec"><span class="sl">點一下看預覽；勾選後可一次下載</span><button class="btn ghost sm" onclick="fileAll()">全選／全不選</button></div>';
 var last = "";
 h += L.length ? '<div class="list">' + L.map((function(x) {
  var on = !!S.fsel[x.id], grp = x.period ? ymLabel(x.period) + "・" + x.dept : "", g = "";
  if (grp && grp !== last) {
   last = grp;
   g = '<div class="li fgrp"><b>' + esc(grp) + "</b></div>";
  }
  return g + '<div class="li' + (on ? " sel" : "") + '" id="fh_' + esc(x.id) + '"><input type="checkbox" class="mhck" aria-label="選取這份 PDF"' + (on ? " checked" : "") + ' onchange="filePick(' + jsq(x.id) + ',this.checked)">' + '<span class="mn" style="cursor:pointer" onclick="go(\'filePv\',{id:' + jsq(x.id) + '})"><span class="nm" data-raw="1">' + esc(x.name.replace(/\.pdf$/i, "")) + '</span><span class="mt">' + (x.who ? '<span data-raw="1">' + esc(x.who) + "・</span>" : "") + esc(x.whole ? "整份（單位負責人簽核）" : x.who ? "已核准（整課歸檔前先提供）" : x.date ? md(x.date) + "・" + Math.max(1, Math.round(x.size / 1024)) + " KB" : "分表") + "</span></span>" + '<button class="btn ghost sm" onclick="go(\'filePv\',{id:' + jsq(x.id) + '})">' + ic("pdf", 16, 2.2) + "預覽</button></div>";
 })).join("") + "</div>" : '<div class="empty">這段期間沒有檔案</div>';
 $("app").innerHTML = h + (q.kind === "check" ? '<div class="muted upnote">已歸檔的 PDF 也存在 NAS 職安\\16項計畫\\02_機械設備或器具之管理\\作業檢點表\\檢點紀錄。</div>' : "");
 fileBar();
};

function fileWait() {
 var q = S.fq || {}, W = (S.fwait || []).filter((function(x) {
  return (!q.mine || x.mine) && (!q.dept || x.dept === q.dept);
 }));
 if (!W.length) return "";
 var T = {
  mgr: "已送審，等單位負責人審核；核准後才會產生 PDF",
  ehs: "已送審，等環安衛核准；核准後才會產生 PDF",
  arch: "整課歸檔中，整份 PDF 正在產生"
 };
 return '<div class="card fwait"><b>還沒產生好的檔案</b><div class="muted">系統會依核准先後自動產生，不用重送，晚點再來看</div><div class="list">' + W.map((function(x) {
  return '<div class="li"><span class="mn"><span class="nm"><span data-raw="1">' + esc(x.who || x.dept) + "・</span>" + esc(ymLabel(x.period)) + '</span><span class="mt">' + esc(T[x.st] || (x.made ? "已核准，PDF 產生中（" + x.made + "/" + x.total + "）" : "已核准，尚未排到，共 " + x.total + " 份 PDF")) + "</span></span></div>";
 })).join("") + "</div></div>";
}

function fileMin() {
 var t = today(), y = Number(t.slice(0, 4)) - 3;
 return y + t.slice(4, 7);
}

function fileQuery(reset) {
 var f = reset ? "" : ($("fqF") || {}).value || "", t = reset ? "" : ($("fqT") || {}).value || "";
 if (!reset && !f && !t) return toast("請先選月份", "err");
 if (!f) f = t;
 if (!t) t = f;
 if (f > t) {
  var x = f;
  f = t;
  t = x;
 }
 S.fq.from = f;
 S.fq.to = t;
 S.fhist = null;
 S.fsel = {};
 render();
}

function fileSelIds() {
 return fileL().filter((function(x) {
  return S.fsel[x.id];
 })).map((function(x) {
  return x.id;
 }));
}

function fileBar() {
 if (S.page !== "files") return;
 var n = fileSelIds().length;
 bar(n ? '<button class="btn ghost" onclick="S.fsel={};render()">取消勾選</button><button class="btn" onclick="fileDl(fileSelIds())">' + ic("pdf", 22, 2.8) + "下載勾選的 " + n + " 份</button>" : "");
}

function filePick(id, on) {
 if (on) S.fsel[id] = 1; else delete S.fsel[id];
 var r = $("fh_" + id);
 if (r) r.classList.toggle("sel", !!on);
 fileBar();
}

function fileAll() {
 var L = fileL(), all = L.every((function(x) {
  return S.fsel[x.id];
 }));
 L.forEach((function(x) {
  if (all) delete S.fsel[x.id]; else S.fsel[x.id] = 1;
 }));
 render();
}

function fileDl(ids) {
 if (!ids.length) return;
 var files = [], seen = {}, i = 0, kind = S.fq.kind;
 busyOn("下載 PDF 中…", "共 " + ids.length + " 份");
 var step = function() {
  if (i >= ids.length) return Promise.resolve();
  var id = ids[i++], t = $("busy") && $("busy").querySelector("b");
  if (t) t.textContent = "下載 PDF 中…（" + i + "/" + ids.length + "）";
  return api("fileGet", {
   kind,
   id
  }).then((function(r) {
   var nm = (r.name || id).replace(/(\.pdf)?$/i, ".pdf"), k = nm.toLowerCase();
   if (seen[k]) {
    seen[k]++;
    nm = nm.replace(/(\.pdf)?$/i, "(" + seen[k] + ").pdf");
   } else seen[k] = 1;
   files.push({
    name: nm,
    bytes: b64bytes(r.data)
   });
   return step();
  }));
 };
 step().then((function() {
  busyOff();
  var one = files.length === 1;
  saveFile(one ? new Blob([ files[0].bytes ], {
   type: "application/pdf"
  }) : mkZip(files), one ? files[0].name : "檔案查詢_" + today().replace(/-/g, "") + "_" + files.length + "份.zip");
  toast("已下載 " + files.length + " 份" + (one ? "" : "（打包成 zip）"), "ok", 4e3);
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 5e3);
 }));
}

function fileOpen(id) {
 var k = S.fq.kind;
 pdfShow((function() {
  return api("fileGet", {
   kind: k,
   id
  });
 }));
}

PLAT_PAGES.filePv = function() {
 var L = fileL(), id = S.arg.id, i = -1;
 L.forEach((function(x, k) {
  if (x.id === id) i = k;
 }));
 var x = L[i];
 setTitle("PDF 預覽");
 if (!x) {
  $("app").innerHTML = '<div class="empty">找不到這份檔案</div>';
  return;
 }
 S.fthumb = S.fthumb || {};
 var nav = function(k, label) {
  return L[k] ? '<button class="btn ghost sm" onclick="go(\'filePv\',{id:' + jsq(L[k].id) + '},true)">' + label + "</button>" : "<span></span>";
 };
 $("app").innerHTML = '<div class="card"><div class="mt">' + esc(x.period ? ymLabel(x.period) + "・" + x.dept : x.date ? md(x.date) : "") + "</div>" + '<div class="nm" style="font-size:17px;font-weight:700" data-raw="1">' + esc(x.name.replace(/\.pdf$/i, "")) + '</div><div class="mt" id="fpvInfo" data-raw="1"></div></div>' + '<div class="mpvnav">' + nav(i - 1, "‹ 上一份") + '<span class="mt">' + (i + 1) + " / " + L.length + "</span>" + nav(i + 1, "下一份 ›") + "</div>" + '<div class="mpv" id="fpvImg" onclick="fileOpen(' + jsq(id) + ')">' + loading("讀取預覽…") + "</div>" + '<label class="ck" style="margin-top:8px"><input type="checkbox"' + (S.fsel && S.fsel[id] ? " checked" : "") + ' onchange="S.fsel=S.fsel||{};if(this.checked)S.fsel[' + jsq(id) + "]=1;else delete S.fsel[" + jsq(id) + ']"><span>勾選這份（回列表一起下載）</span></label>';
 bar('<button class="btn ghost" onclick="fileOpen(' + jsq(id) + ')">' + ic("pdf", 20, 2.2) + '開啟完整 PDF</button><button class="btn" onclick="fileDl([' + jsq(id) + '])">下載這份</button>');
 var paint = function(r) {
  if (S.page !== "filePv" || S.arg.id !== id) return;
  var e = $("fpvImg"), inf = $("fpvInfo");
  if (inf && r.size) inf.textContent = Math.max(1, Math.round(r.size / 1024)) + " KB";
  if (!e) return;
  e.innerHTML = r.img ? '<img alt="PDF 第一頁預覽" src="data:' + esc(r.type || "image/png") + ";base64," + r.img + '"><div class="mt">' + (r.small ? "預覽圖較小，" : "") + "這是第一頁；點一下開啟完整 PDF</div>" : '<div class="empty">雲端還在產生這份的預覽圖，請按下面「開啟完整 PDF」看</div>';
 };
 var pre = function(k) {
  var y = L[k];
  if (y && !S.fthumb[y.id]) api("fileThumb", {
   kind: S.fq.kind,
   id: y.id
  }, {
   quiet: true
  }).then((function(r) {
   S.fthumb[y.id] = r;
  })).catch((function() {}));
 };
 if (S.fthumb[id]) {
  paint(S.fthumb[id]);
  pre(i + 1);
  return;
 }
 api("fileThumb", {
  kind: S.fq.kind,
  id
 }).then((function(r) {
  if (!r.none) S.fthumb[id] = r;
  paint(r);
  pre(i + 1);
 })).catch((function(e) {
  var el = $("fpvImg");
  if (el && S.arg.id === id) el.innerHTML = '<div class="empty">' + esc(e.message) + "</div>";
 }));
};

function pubOpen(id, sig, dl) {
 var get = function() {
  return api("pubFile", {
   id,
   sig
  });
 };
 var nm = S.pubF && S.pubF.name || "", pdf = !nm || /\.pdf$/i.test(nm);
 if (!dl && pdf) return pdfShow(get);
 toast(pdf ? "PDF 下載中…" : "下載中…");
 get().then((function(r) {
  if (!pdf) return saveFile(new Blob([ b64bytes(r.data) ]), r.name || nm);
  saveFile(new Blob([ b64bytes(r.data) ], {
   type: "application/pdf"
  }), (r.name || id).replace(/(\.pdf)?$/i, ".pdf"));
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
 }));
}

function pubAll() {
 var L = S.pubR && S.pubR.list || [], files = [], i = 0;
 busyOn("下載 PDF 中…", "共 " + L.length + " 份");
 var step = function() {
  if (i >= L.length) return Promise.resolve();
  var x = L[i++];
  return api("pubFile", {
   id: x.id,
   sig: x.sig
  }).then((function(r) {
   files.push({
    name: (r.name || x.name).replace(/(\.pdf)?$/i, ".pdf"),
    bytes: b64bytes(r.data)
   });
   return step();
  }));
 };
 step().then((function() {
  busyOff();
  saveFile(mkZip(files), S.pubR.dept + "_" + S.pubR.period + "_" + files.length + "份.zip");
  toast("已下載 " + files.length + " 份（打包成 zip）", "ok", 4e3);
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 5e3);
 }));
}

PLAT_PAGES.pubDoc = function() {
 var P = S.pub;
 setTitle("員和環安衛系統・檔案");
 var fail = function(e) {
  var old = /有效期限/.test(e.message);
  $("app").innerHTML = '<div class="card"><div class="dmsg">' + esc(e.message) + "</div>" + (old ? '<button class="btn" style="margin-top:10px" onclick="location.href=location.pathname+' + jsq("?" + P.k + "=" + P.id) + '">登入 App 查看</button>' : "") + "</div>";
 };
 if (P.k === "f") {
  if (!S.pubF) {
   $("app").innerHTML = loading("讀取檔案…");
   api("pubFile", {
    id: P.id,
    sig: P.sig,
    meta: 1
   }).then((function(r) {
    S.pubF = r;
    render();
   })).catch(fail);
   return;
  }
  var kb = Math.max(1, Math.round((S.pubF.size || 0) / 1024));
  $("app").innerHTML = '<div class="card"><div class="nm" style="font-size:17px;font-weight:700" data-raw="1">' + esc(S.pubF.name) + '</div><div class="mt">' + esc(kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : kb + " KB") + "</div></div>" + '<div class="muted upnote">這個連結只看得到這一份檔案，不能修改。</div>';
  if (!/\.pdf$/i.test(S.pubF.name || "")) return bar('<button class="btn" onclick="pubOpen(' + jsq(P.id) + "," + jsq(P.sig) + ',1)">下載這份</button>');
  bar('<button class="btn ghost" onclick="pubOpen(' + jsq(P.id) + "," + jsq(P.sig) + ',1)">下載這份</button><button class="btn" onclick="pubOpen(' + jsq(P.id) + "," + jsq(P.sig) + ')">' + ic("pdf", 20, 2.2) + "開啟 PDF</button>");
  return;
 }
 if (!S.pubR) {
  $("app").innerHTML = loading("讀取檔案…");
  api("pubPack", {
   id: P.id,
   sig: P.sig
  }).then((function(r) {
   S.pubR = r;
   render();
  })).catch(fail);
  return;
 }
 var R = S.pubR;
 $("app").innerHTML = '<div class="card"><div class="mt">' + esc(ymLabel(R.period)) + '</div><div class="nm" style="font-size:17px;font-weight:700">' + esc(R.dept) + '</div><div class="mt">' + esc("作業檢點紀錄・" + R.list.length + " 份 PDF") + "</div></div>" + (R.list.length ? '<div class="list">' + R.list.map((function(x) {
  return '<div class="li"><span class="mn"><span class="nm" data-raw="1">' + esc(x.name.replace(/\.pdf$/i, "")) + '</span><span class="mt">' + esc(x.whole ? "整份（單位負責人簽核）" : "分表") + "</span></span>" + '<button class="btn ghost sm" onclick="pubOpen(' + jsq(x.id) + "," + jsq(x.sig) + ')">' + ic("pdf", 16, 2.2) + "開啟</button></div>";
 })).join("") + "</div>" : '<div class="empty">這份紀錄還沒有 PDF</div>') + '<div class="muted upnote">這個連結只看得到這一課這個月的紀錄，不能修改。</div>';
 bar(R.list.length > 1 ? '<button class="btn" onclick="pubAll()">' + ic("pdf", 22, 2.8) + "全部下載（" + R.list.length + " 份 zip）</button>" : "");
};

function mailFileOpen(id) {
 api("mailFile", {
  id,
  meta: 1
 }).then((function(r) {
  var kb = Math.max(1, Math.round((r.size || 0) / 1024)), sz = kb >= 1024 ? (kb / 1024).toFixed(1) + " MB" : kb + " KB";
  dlg('<div class="dmsg"><b data-raw>' + esc(r.name) + "</b><br>" + esc(sz) + "</div>", [ [ "開啟 PDF", function() {
   pdfShow((function() {
    return api("mailFile", {
     id
    });
   }));
  } ] ]);
 })).catch((function(e) {
  infoDlg(e.message);
 }));
}

function meetAk() {
 var k = "meet_ak:" + S.meet.token.slice(0, 16), v = "";
 try {
  v = localStorage.getItem(k) || "";
 } catch (e) {}
 if (!/^[0-9a-f]{32}$/.test(v)) {
  v = "";
  var a = new Uint8Array(16);
  (window.crypto || window.msCrypto).getRandomValues(a);
  for (var i = 0; i < 16; i++) v += ("0" + a[i].toString(16)).slice(-2);
  try {
   localStorage.setItem(k, v);
  } catch (e) {}
 }
 return v;
}

function meetPub(action, body) {
 return api(action, Object.assign({
  meet: S.meet.token,
  akey: meetAk()
 }, body || {}), {
  token: "-"
 });
}

PLAT_PAGES.meetJoin = function() {
 var mt = S.meet;
 setTitle("現場簽到");
 if (!mt.d) {
  $("app").innerHTML = loading("讀取會議…");
  meetPub("meetOpen").then((function(d) {
   mt.d = d;
   render();
  })).catch((function(e) {
   $("app").innerHTML = errBox(e.biz ? "這個 QR Code 不能用" : "連不上系統", e.message) + (e.biz ? "" : '<button class="btn navy" onclick="render()">再試一次</button>');
  }));
  return;
 }
 var d = mt.d, kind = MEET_KIND_NAME[d.kind];
 S.hero = '<div class="hero-in"><div class="brand"><span class="logo"><img src="icon-192.png" alt="" style="width:100%;height:100%;border-radius:inherit;display:block"></span>員和工業・' + esc(kind) + "</div>" + '<div class="hn"><div class="h1">' + esc(d.kind === "newhire" ? d.topic : d.vendor) + '</div><div class="hsub">' + esc(d.kind === "newhire" ? md(d.date) + "・" + (d.place || "") + "・主持 " + d.host : md(d.date) + "（" + wk(d.date) + "）・" + d.work + "・" + d.area + "・主持 " + d.host) + "</div></div></div>";
 if (d.me && d.me.done) {
  $("app").innerHTML = '<div class="box ok"><div class="r">' + ic("check", 26) + '<div class="bt"><b>' + esc(d.me.name) + '，您已完成簽到</b><div class="m">' + esc(d.me.readAt) + " 完成。謝謝您，可以關閉這個頁面。</div></div></div></div>" + '<div class="muted upnote">施工時請遵守主持人說明的安全規定；有任何異常立即停工並通知員和承辦人員。</div>' + '<div class="card" style="margin-top:14px;border:2px solid var(--info)"><div class="fh">' + ic("team", 22, 2.2) + "<b>同事沒帶手機？</b></div>" + '<div class="muted">請同事用這支手機接著簽到（每個人都要本人簽名）。</div>' + '<button class="btn" style="margin-top:10px" onclick="meetNextPerson()">' + ic("plus", 20, 2.6) + "換下一位用這支手機簽到</button></div>";
  bar("");
  return;
 }
 var lateBox = d.late ? '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>' + esc("補簽：這是 " + md(d.date) + " 的工具箱會議") + '</b><div class="m">' + esc("請先看完簡報再簽名，紀錄上會註明補簽日期。這個連結只在今天（" + md(d.qrDay || today()) + "）有效。") + "</div></div></div></div>" : "";
 if (!d.me && !meetJRead()) {
  var head0 = lateBox + '<div class="steps"><div class="cur"><i></i><span>1 看簡報</span></div><div><i></i><span>2 簽名・完成</span></div></div>';
  mrStart({
   total: d.total,
   head: head0,
   load: function(from) {
    return meetPub("meetPagesPub", {
     from,
     n: 3
    });
   },
   end: function() {
    meetJRead(true);
    bar('<button class="btn" onclick="window.scrollTo(0,0);render()">' + ic("arrow", 22, 2.6) + "看完了，下一步簽名</button>");
   }
  });
  return;
 }
 if (!d.me) {
  var h = lateBox + '<div class="steps"><div class="done"><i></i><span>' + ic("check", 14, 3.2) + '1 已看完簡報</span></div><div class="cur"><i></i><span>2 簽名・完成</span></div></div>' + (mt.next ? '<div class="box info"><div class="r">' + ic("team", 22) + '<div class="bt"><b>下一位同事簽到</b><div class="m">剛才一起看過簡報的直接簽名；還沒看過的請先<a href="javascript:void 0" onclick="meetJReadReset()">看簡報</a>。</div></div></div></div>' : "") + '<label class="nl req" for="mjN">您的姓名</label><input class="field" id="mjN" maxlength="20" autocomplete="name" placeholder="請寫全名" value="' + esc(mt.name || "") + '" oninput="S.meet.name=this.value">' + '<label class="nl req" for="mjU">' + (d.kind === "newhire" ? "單位（部門）" : "公司") + '</label><input class="field" id="mjU" maxlength="30" value="' + esc(mt.unit != null ? mt.unit : d.kind === "newhire" ? "" : d.vendor) + '" oninput="S.meet.unit=this.value">' + '<div class="h2" style="margin-top:14px">請用手指簽全名</div>' + sigPad() + '<div id="mjErr"></div>';
  $("app").innerHTML = h;
  bar('<button class="btn" id="mjBtn" onclick="meetJoinSign()">' + ic("check", 22, 2.8) + "簽名，完成簽到</button>");
  sigInit();
  return;
 }
 var head = '<div class="steps"><div class="done"><i></i><span>' + ic("check", 14, 3.2) + '1 已簽名</span></div><div class="cur"><i></i><span>2 看完簡報・完成</span></div></div>';
 mrStart({
  total: d.total,
  head,
  load: function(from) {
   return meetPub("meetPagesPub", {
    from,
    n: 3
   });
  },
  end: function() {
   bar('<button class="btn" id="mjDone" onclick="meetJoinDone()">' + ic("check", 22, 3) + "我已看完，完成簽到</button>");
  }
 });
};

function meetNextPerson() {
 var mt = S.meet;
 try {
  localStorage.removeItem("meet_ak:" + mt.token.slice(0, 16));
 } catch (e) {}
 mt.name = "";
 mt.d = null;
 mt.next = true;
 window.scrollTo(0, 0);
 render();
}

function meetJReadReset() {
 try {
  localStorage.removeItem("meet_rd:" + S.meet.token.slice(0, 16));
 } catch (e) {}
 S.meet.next = false;
 window.scrollTo(0, 0);
 render();
}

function meetJRead(v) {
 var k = "meet_rd:" + S.meet.token.slice(0, 16);
 try {
  if (v) localStorage.setItem(k, "1");
  return localStorage.getItem(k) === "1";
 } catch (e) {
  return !!v;
 }
}

function meetJoinSign() {
 var name = ($("mjN").value || "").trim(), unit = ($("mjU").value || "").trim();
 var nw = nameWhy(name);
 if (nw) {
  $("mjN").classList.add("bad");
  $("mjN").focus();
  return toast(esc(nw), "err", 4e3);
 }
 if (!unit) {
  $("mjU").classList.add("bad");
  return toast("請寫公司或單位", "err");
 }
 if (!SIG.drawn) return sigNudge();
 var img = sigExport();
 if (!img) return toast("簽名太小，請簽大一點", "err");
 meetBusy($("mjBtn"), "送出中…");
 meetPub("meetSign", {
  name,
  unit,
  image: img,
  read: true
 }).then((function() {
  S.meet.d = null;
  window.scrollTo(0, 0);
  render();
  toast("已完成簽到，謝謝您", "ok", 4e3);
 })).catch((function(e) {
  $("mjErr").innerHTML = errBox("沒有送出", e.message);
  var b = $("mjBtn");
  b.disabled = false;
  b.className = "btn";
  b.textContent = "再送一次";
 }));
}

function meetJoinDone() {
 meetBusy($("mjDone"), "送出中…");
 meetPub("meetReadPub").then((function() {
  S.meet.d = null;
  window.scrollTo(0, 0);
  render();
  toast("已完成簽到，謝謝您", "ok", 4e3);
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
  var b = $("mjDone");
  if (b) {
   b.disabled = false;
   b.className = "btn";
   b.textContent = "再送一次";
  }
 }));
}

var DEV_READ = [ "me", "rxCheck", "ehsFlow", "chemList", "overview", "notices", "dayView", "monthView", "packages", "tracks", "photoGet", "getPdf", "team", "nextList", "eduList", "eduGet", "eduFile", "eduHours", "consCases", "consHome", "consDetail", "consVendors", "envMe", "envMonth", "ping", "meetHome", "meetState", "meetList", "meetDeck", "meetChecks", "supportMine", "supportPic", "supportAll", "xeMine", "xeAll" ];

var DEV_SELF = [ "bootstrap", "devLogs" ];

function devBanner() {
 return S.dev ? '<div class="devbar">' + ic("sliders", 18, 2.4) + "<span>開發者模式・" + esc(S.dev.name) + ' 的畫面（只看不送出）</span><button onclick="devEnd()">結束</button></div>' : "";
}

function devBlock(what) {
 var d = $("pDlg");
 if (d) d.remove();
 d = document.createElement("div");
 d.id = "pDlg";
 d.className = "dlg";
 d.setAttribute("role", "alertdialog");
 d.innerHTML = '<div class="bx">' + ic("sliders", 36, 2.2) + "<b>開發者模式：到這一步會送出</b><p>" + esc(S.dev.name) + " 按下去就會送出" + (what ? "「" + esc(what) + "」" : "資料") + '。這裡只檢查畫面，不會用他的名義送出。</p><button class="btn" onclick="$(\'pDlg\').remove()">知道了</button><button class="btn ghost" onclick="$(\'pDlg\').remove();devEnd()">結束開發者模式</button></div>';
 document.body.appendChild(d);
}

function resetCaches() {
 S.pkgs = null;
 S.tk = null;
 S.edu = null;
 S.cons = null;
 S.es = null;
 S.ep = null;
 S.eduItem = null;
 S.team = null;
 S.bc = null;
 S.view = null;
 S.fill = null;
 S.ov = null;
 S.guide = null;
}

function devStart(name) {
 busyOn("切換到 " + name + " 的畫面…");
 S.dev = {
  name
 };
 api("me", {}).then((function(m) {
  busyOff();
  resetCaches();
  S.me = normMe(m);
  S.stack = [];
  S.landed = true;
  go(landing(), {}, true);
  toast("開發者模式：現在看到的是 " + esc(name) + " 的畫面", "ok", 3500);
 })).catch((function(e) {
  busyOff();
  S.dev = null;
  toast(esc(e.message), "err", 4e3);
 }));
}

function devEnd() {
 S.dev = null;
 resetCaches();
 var raw = lsGet(LS.ME, null);
 S.me = raw ? normMe(raw) : null;
 S.stack = [];
 go(S.me ? landing() : "home", {}, true);
 refreshMe();
}

var PAGE_NAME = {
 home: "首頁",
 menu: "首頁",
 tabChk: "檢點",
 tabEq: "設備",
 tabRef: "SDS／訓練",
 tabMore: "施工／環保",
 eqrep: "設備回報",
 fill: "填寫單張檢點表",
 month: "月份紀錄",
 smConfirm: "月結送審確認",
 sign: "簽名",
 login: "登入",
 mine: "填寫檢點表（清單）",
 sheetFill: "填寫檢點表（表格）",
 flow: "送審進度",
 unit: "本課總覽",
 claim: "申請表單",
 hub: "全廠總覽",
 track: "異常追蹤",
 trackFix: "填寫改善",
 notice: "通知",
 guide: "使用教學",
 settings: "設定",
 shareMake: "請人代填",
 packages: "審核紀錄",
 team: "設備與分工",
 edu: "教育訓練",
 eduItem: "教育訓練內容",
 eduPost: "發布教育訓練",
 cons: "施工申請",
 env: "環保數據",
 envGrid: "抄表整月表格",
 months: "月結紀錄（舊）",
 pick: "其他檢查表",
 remind: "提醒設定",
 bc: "廣播",
 proxy: "代填",
 psign: "代填簽名",
 nextOwners: "下月負責人",
 teamEdit: "設備與分工",
 teamPerson: "設備與分工",
 teamEq: "設備與分工",
 eqNew: "新增設備",
 deptForms: "本課要用的表",
 devPick: "開發者模式",
 devPerson: "開發者模式",
 support: "問題回報",
 supportNew: "問題回報・新問題",
 supAdmin: "全部問題回報",
 supAdminItem: "問題回報（環安衛）",
 xiaoen: "問小恩",
 supportItem: "問題回報・對話",
 agent: "小恩助理團隊"
};

var TRAIL = [];

function trailPush(p) {
 var d = new Date, f = S.fill && S.me && S.me.forms ? S.me.forms[S.fill.form] : null;
 var lab = (PAGE_NAME[p] || p) + (p === "fill" && f ? "（" + f.name.slice(0, 12) + "）" : "");
 if (TRAIL.length && TRAIL[TRAIL.length - 1].p === p) return;
 TRAIL.push({
  p,
  s: lab + " " + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2)
 });
 if (TRAIL.length > 15) TRAIL.shift();
}

var CLOG = {
 last: {},
 n: 0,
 t0: Date.now()
};

function clientErr(msg) {
 try {
  if (S.dev || S.share || !S.me || !lsGet(LS.TOKEN, "") || !navigator.onLine) return;
  var m = String(msg || "").replace(/<[^>]+>/g, "").trim().slice(0, 300);
  if (!m) return;
  var now = Date.now();
  if (CLOG.last[m] && now - CLOG.last[m] < 6e4) return;
  if (now - CLOG.t0 > 6e5) {
   CLOG.t0 = now;
   CLOG.n = 0;
  }
  if (++CLOG.n > 6) return;
  CLOG.last[m] = now;
  api("clientLog", {
   error: m,
   page: PAGE_NAME[S.cur] || S.cur,
   trail: TRAIL.map((function(x) {
    return x.s;
   })),
   appVer: APP_VERSION,
   ua: navigator.userAgent.slice(0, 80),
   lang: window.I18N ? I18N.lang() : "zh"
  }, {
   quiet: true,
   noRetry: true
  }).catch((function() {}));
 } catch (e) {}
}

window.addEventListener("error", (function(e) {
 if (window.APP_VERSION) clientErr("程式錯誤：" + (e.message || "") + (e.filename ? "（" + String(e.filename).split("/").pop() + ":" + e.lineno + "）" : ""));
}));

window.addEventListener("unhandledrejection", (function(e) {
 var r = e.reason;
 if (r && !r.biz && !r.dev && window.APP_VERSION) clientErr("程式錯誤：" + String(r && r.message || r).slice(0, 200));
}));

PLAT_PAGES.devPick = function() {
 setTitle("開發者模式");
 if (!isEhs() || S.dev) return back();
 if (!S.dp) {
  $("app").innerHTML = loading("讀取人員名單…");
  Promise.all([ api("bootstrap", {}), api("devLogs", {}) ]).then((function(r) {
   S.dp = {
    boot: r[0],
    hot: r[1].people || []
   };
   if (S.page === "devPick") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到人員名單", e.message);
  }));
  return;
 }
 var d = S.dp, me = S.me.person.name;
 var h = '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><div class="m">選一位同仁，看他的 App 畫面。只能看，不能送出。</div></div></div></div>';
 if (d.hot.length) h += '<div class="sec">最近 30 天有錯誤回報<small>點進去看他卡在哪</small></div><div class="list">' + d.hot.map((function(x) {
  return '<button class="li" onclick="go(\'devPerson\',{name:' + jsq(x.name) + '})"><span class="mn"><span class="nm">' + esc(x.name) + '</span><span class="mt">最近一次 ' + esc(x.last.slice(5).replace("-", "/")) + "</span></span>" + pill("ng", "", x.n + " 則") + "</button>";
 })).join("") + "</div>";
 h += (d.boot.depts || []).map((function(dp) {
  var ps = (d.boot.people[dp] || []).filter((function(p) {
   return p.name !== me;
  }));
  if (!ps.length) return "";
  return '<div class="sec">' + esc(dp) + '</div><div class="list">' + ps.map((function(p) {
   return '<button class="li" onclick="go(\'devPerson\',{name:' + jsq(p.name) + '})"><span class="mn"><span class="nm">' + esc(p.name) + '</span><span class="mt">' + esc(p.role) + "</span></span>" + ic("chev", 18, 2.6) + "</button>";
  })).join("") + "</div>";
 })).join("");
 $("app").innerHTML = h;
};

PLAT_PAGES.devPerson = function() {
 var name = S.arg.name;
 setTitle("開發者模式・" + name);
 if (!isEhs() || S.dev) return back();
 if (!S.dl || S.dl.name !== name) {
  $("app").innerHTML = loading("讀取錯誤回報…");
  api("devLogs", {
   name
  }).then((function(r) {
   S.dl = {
    name,
    list: r.list
   };
   if (S.page === "devPerson") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到錯誤回報", e.message);
  }));
  return;
 }
 var h = '<div class="sec">' + esc(name) + " 最近 30 天的錯誤回報</div>";
 h += S.dl.list.length ? '<div class="list">' + S.dl.list.map((function(x) {
  return '<div class="li cs"><span class="mn"><span class="mt">' + esc(x.time.slice(5).replace("-", "/") + "・" + x.page + "・v" + x.ver + (x.lang && x.lang !== "zh" ? "・" + x.lang : "")) + "</span>" + '<span class="nm">' + esc(x.err) + '</span><span class="mt">經過：' + esc(x.trail || "（沒有）") + '</span><span class="mt">' + esc(x.dev) + "</span></span></div>";
 })).join("") + "</div>" : '<div class="empty">最近沒有錯誤回報</div>';
 $("app").innerHTML = h;
 bar('<button class="btn" onclick="devStart(' + jsq(name) + ')">' + ic("sliders", 22, 2.4) + "用 " + esc(name) + " 的畫面進入</button>");
};

function devCard() {
 if (!isEhs() || S.dev) return "";
 return '<div class="mcards"><button class="mcard" style="--c:#3D4754" onclick="S.dp=null;go(\'devPick\')"><span class="mi">' + ic("sliders", 30, 2.1) + "</span>" + '<span class="mx"><b>開發者模式</b><small>用同仁的畫面找出卡在哪一步（只看不送出）</small></span>' + ic("chev", 20, 2.6) + "</button></div>";
}

var RISK = [ {
 icons: [ "iso-W021" ],
 zh: [ "動火作業", [ "火災、爆炸", "灼傷、眼睛傷害（強光、火花）", "感電（電銲機）" ], [ "作業前申請動火許可，核准才能做", "清除周圍可燃物，移不走的用防火毯蓋住", "現場備妥滅火器（至少一具）", "乙炔、氧氣鋼瓶直立固定、裝防回火裝置", "作業後確認火種熄滅，留人監看" ], "職業安全衛生設施規則（火災爆炸之防止）；動火作業許可證 EF-45-005-A" ],
 en: [ "Hot work", [ "Fire, explosion", "Burns, eye injury (glare, sparks)", "Electric shock (welder)" ], [ "Get a hot-work permit first; work only after approval", "Remove nearby combustibles; cover what cannot be moved with a fire blanket", "Keep at least one extinguisher on site", "Acetylene/oxygen cylinders upright, secured, with flashback arrestors", "After work, make sure all sparks are out and keep watch" ], "Occupational Safety and Health Facilities Rules (fire & explosion); Hot-work permit EF-45-005-A" ],
 th: [ "งานใช้ความร้อน (เชื่อม/ตัด)", [ "ไฟไหม้ ระเบิด", "แผลไหม้ ตาบาดเจ็บ (แสงจ้า สะเก็ดไฟ)", "ไฟดูด (ตู้เชื่อม)" ], [ "ขอใบอนุญาตก่อน ได้รับอนุมัติแล้วจึงทำ", "เก็บของติดไฟรอบๆ ออก ที่ย้ายไม่ได้ให้คลุมผ้ากันไฟ", "มีถังดับเพลิงที่หน้างานอย่างน้อย 1 ถัง", "ถังอะเซทิลีน/ออกซิเจนตั้งตรง ยึดแน่น มีอุปกรณ์กันไฟย้อน", "เสร็จงานตรวจว่าไม่มีไฟค้าง และมีคนเฝ้าดู" ], "กฎความปลอดภัยฯ (การป้องกันไฟไหม้/ระเบิด); ใบอนุญาต EF-45-005-A" ]
}, {
 icons: [ "iso-W008", "iso-M018" ],
 zh: [ "高架作業", [ "墜落", "物體飛落", "施工架、合梯倒塌" ], [ "2 公尺以上使用全身式安全帶，鉤在穩固處", "施工架、合梯要穩，開口處設護欄", "工具放工具袋，防止掉落", "下方設圍籬或警示，禁止人員通過" ], "職業安全衛生設施規則（墜落災害防止）；高架作業許可證 EF-45-008-A" ],
 en: [ "Work at height", [ "Falls", "Falling objects", "Scaffold or ladder collapse" ], [ "Above 2 m wear a full-body harness hooked to a secure point", "Scaffolds and ladders stable; guardrails at openings", "Keep tools in a tool bag so nothing falls", "Fence or mark the area below; no one walks underneath" ], "OSH Facilities Rules (fall prevention); Height work permit EF-45-008-A" ],
 th: [ "งานบนที่สูง", [ "ตกจากที่สูง", "ของตกใส่", "นั่งร้าน/บันไดล้ม" ], [ "สูงเกิน 2 เมตร ใส่เข็มขัดนิรภัยเต็มตัว เกี่ยวกับจุดที่แข็งแรง", "นั่งร้าน บันไดต้องมั่นคง ช่องเปิดมีราวกั้น", "ใส่เครื่องมือในกระเป๋าเครื่องมือ กันตก", "ด้านล่างกั้นเขตหรือติดป้าย ห้ามคนเดินผ่าน" ], "กฎความปลอดภัยฯ (การป้องกันการตก); ใบอนุญาต EF-45-008-A" ]
}, {
 icons: [ "iso-W016" ],
 zh: [ "局限空間作業", [ "缺氧", "中毒（硫化氫、一氧化碳等）", "可燃性氣體火災爆炸" ], [ "作業前申請許可，關閉相連管路閥門", "進入前測定：O2 ≥ 18%、LEL ≤ 30%、H2S ≤ 10ppm、CO ≤ 35ppm", "持續通風，外面一定要有監視人員", "備妥救援器材；有人倒下不可貿然進去救" ], "職業安全衛生設施規則（局限空間）、缺氧症預防規則；局限空間作業許可證 EF-45-007-A" ],
 en: [ "Confined space", [ "Oxygen deficiency", "Poisoning (H2S, CO, etc.)", "Flammable gas fire/explosion" ], [ "Get a permit; close all connected pipe valves", "Measure before entry: O2 ≥ 18%, LEL ≤ 30%, H2S ≤ 10 ppm, CO ≤ 35 ppm", "Keep ventilating; an attendant must stay outside", "Have rescue gear ready; never rush in to rescue someone" ], "OSH Facilities Rules (confined spaces), Hypoxia Prevention Rules; Permit EF-45-007-A" ],
 th: [ "ที่อับอากาศ", [ "ขาดออกซิเจน", "ก๊าซพิษ (H2S, CO ฯลฯ)", "ก๊าซติดไฟ ไฟไหม้/ระเบิด" ], [ "ขอใบอนุญาต ปิดวาล์วท่อที่ต่อเข้ามาทั้งหมด", "วัดก่อนเข้า: O2 ≥ 18%, LEL ≤ 30%, H2S ≤ 10 ppm, CO ≤ 35 ppm", "ระบายอากาศตลอด ต้องมีคนเฝ้าอยู่ข้างนอก", "เตรียมอุปกรณ์กู้ภัย ถ้ามีคนล้ม ห้ามรีบเข้าไปช่วย" ], "กฎความปลอดภัยฯ (ที่อับอากาศ) กฎป้องกันภาวะขาดออกซิเจน; ใบอนุญาต EF-45-007-A" ]
}, {
 icons: [ "iso-W015" ],
 zh: [ "吊掛作業", [ "吊物掉落", "起重機翻覆", "被撞、被夾" ], [ "起重機、操作人員、吊掛人員證照齊全（一機三證）", "作業前檢查吊具、鋼索、防脫舌片", "設管制區，吊物下方禁止有人", "指派專人指揮" ], "起重升降機具安全規則；吊掛作業許可證 EF-45-006-A" ],
 en: [ "Lifting", [ "Load falling", "Crane tipping over", "Struck by / caught between" ], [ "Crane, operator and rigger all certified", "Check slings, wire ropes and hook latches before use", "Set a restricted zone; no one under the load", "Assign a signal person" ], "Safety Rules for Cranes and Lifts; Lifting permit EF-45-006-A" ],
 th: [ "งานยก", [ "ของที่ยกตกลงมา", "เครนล้ม", "ถูกชน/ถูกหนีบ" ], [ "เครน ผู้ควบคุม และผู้ผูกยก มีใบรับรองครบ", "ก่อนทำงานตรวจสลิง ลวด และลิ้นกันหลุดของตะขอ", "กั้นเขต ห้ามคนอยู่ใต้ของที่ยก", "มีคนให้สัญญาณโดยเฉพาะ" ], "กฎความปลอดภัยเครื่องจักรยก; ใบอนุญาต EF-45-006-A" ]
}, {
 icons: [ "iso-W012" ],
 zh: [ "電氣作業", [ "感電", "電弧灼傷", "電氣火災" ], [ "停電作業要上鎖、掛牌，並驗電確認", "使用絕緣手套與絕緣工具", "臨時用電接漏電斷路器，電線架高、不經過積水", "電線破損立即更換，不私接電源" ], "職業安全衛生設施規則（電氣危害之防止）" ],
 en: [ "Electrical work", [ "Electric shock", "Arc burns", "Electrical fire" ], [ "Lock out, tag out and test before work", "Use insulated gloves and tools", "Temporary power through an RCD; cables raised, away from water", "Replace damaged cables at once; no unauthorized connections" ], "OSH Facilities Rules (electrical hazards)" ],
 th: [ "งานไฟฟ้า", [ "ไฟดูด", "แผลไหม้จากอาร์ก", "ไฟไหม้จากไฟฟ้า" ], [ "ตัดไฟต้องล็อก แขวนป้าย และวัดไฟก่อน", "ใช้ถุงมือและเครื่องมือฉนวน", "ไฟชั่วคราวต้องผ่านเบรกเกอร์กันไฟรั่ว สายยกสูง ไม่ผ่านน้ำขัง", "สายชำรุดเปลี่ยนทันที ห้ามต่อไฟเอง" ], "กฎความปลอดภัยฯ (อันตรายจากไฟฟ้า)" ]
}, {
 icons: [ "iso-W014" ],
 zh: [ "堆高機作業", [ "撞到行人", "翻覆", "被夾、物體掉落" ], [ "有堆高機操作證照才能開", "每天作業前做檢點，異常不使用", "行駛繫安全帶、不超速，貨叉放低", "下車拉手煞車、拔鑰匙，貨叉落地" ], "職業安全衛生管理辦法（作業前檢點）、職業安全衛生設施規則（車輛機械）" ],
 en: [ "Forklifts", [ "Hitting pedestrians", "Tipping over", "Caught / falling loads" ], [ "Drive only with a forklift licence", "Do the pre-use check every day; do not use if abnormal", "Seat belt on, no speeding, forks low when moving", "Leaving the truck: handbrake on, key out, forks on the floor" ], "OSH Management Regulations (pre-use checks), OSH Facilities Rules (vehicles)" ],
 th: [ "รถยก (โฟล์คลิฟท์)", [ "ชนคนเดินเท้า", "รถพลิกคว่ำ", "ถูกหนีบ/ของตก" ], [ "ขับได้เฉพาะคนที่มีใบอนุญาตขับรถยก", "ตรวจก่อนใช้ทุกวัน ผิดปกติห้ามใช้", "คาดเข็มขัด ไม่ขับเร็ว ลดงาให้ต่ำขณะวิ่ง", "ลงจากรถ ดึงเบรกมือ ถอดกุญแจ วางงาลงพื้น" ], "ระเบียบการจัดการความปลอดภัยฯ (ตรวจก่อนใช้) กฎความปลอดภัยฯ (ยานพาหนะ)" ]
}, {
 icons: [ "ghs-flame", "ghs-health" ],
 zh: [ "有機溶劑作業", [ "吸入中毒（頭暈、神經傷害）", "皮膚吸收", "火災" ], [ "作業前打開局部排氣，氣罩靠近溶劑", "戴有機濾罐口罩與耐溶劑手套", "容器隨時加蓋，沾溶劑抹布放有蓋桶", "周圍禁止火源" ], "有機溶劑中毒預防規則" ],
 en: [ "Organic solvents", [ "Poisoning by inhalation (dizziness, nerve damage)", "Absorption through skin", "Fire" ], [ "Turn on local exhaust first; hood close to the solvent", "Wear an organic-vapour respirator and solvent-resistant gloves", "Keep containers closed; solvent rags in a lidded bin", "No ignition sources nearby" ], "Organic Solvent Poisoning Prevention Rules" ],
 th: [ "งานตัวทำละลายอินทรีย์", [ "สูดดมเป็นพิษ (เวียนหัว ทำลายประสาท)", "ซึมผ่านผิวหนัง", "ไฟไหม้" ], [ "เปิดระบบดูดอากาศก่อน ให้ฮูดอยู่ใกล้ตัวทำละลาย", "ใส่หน้ากากไส้กรองไอระเหยอินทรีย์ และถุงมือกันตัวทำละลาย", "ปิดฝาภาชนะเสมอ ผ้าเปื้อนใส่ถังมีฝา", "ห้ามมีแหล่งไฟใกล้ๆ" ], "กฎป้องกันพิษจากตัวทำละลายอินทรีย์" ]
}, {
 icons: [ "iso-M016" ],
 zh: [ "粉塵作業", [ "塵肺症（長期吸入）", "眼睛、皮膚刺激", "粉塵爆炸" ], [ "先開集塵設備再作業", "戴 N95 以上防塵口罩並貼合臉部", "用吸塵器或濕式清掃，不乾掃、不用壓縮空氣吹", "投料輕放，空袋折好不拍打" ], "粉塵危害預防標準" ],
 en: [ "Dust work", [ "Pneumoconiosis (long-term inhalation)", "Eye and skin irritation", "Dust explosion" ], [ "Turn on dust collection before working", "Wear an N95 or better mask, fitted to your face", "Clean with a vacuum or wet method; never dry-sweep or blow with air", "Pour gently; fold empty bags, do not shake them" ], "Dust Hazard Prevention Standards" ],
 th: [ "งานฝุ่น", [ "โรคปอดจากฝุ่น (สูดนาน)", "ระคายเคืองตาและผิว", "ฝุ่นระเบิด" ], [ "เปิดเครื่องดูดฝุ่นก่อนทำงาน", "ใส่หน้ากาก N95 ขึ้นไป แนบหน้าพอดี", "ทำความสะอาดด้วยเครื่องดูดหรือแบบเปียก ห้ามกวาดแห้งหรือเป่าลม", "เทวัตถุดิบเบาๆ พับถุงเปล่า ห้ามสะบัด" ], "มาตรฐานป้องกันอันตรายจากฝุ่น" ]
}, {
 icons: [ "iso-W023", "ghs-corrode" ],
 zh: [ "危害性化學品", [ "灼傷、中毒", "洩漏、火災" ], [ "用之前看容器標示與安全資料表（SDS）", "依標示穿戴手套、護目鏡、口罩", "分裝容器一定要貼標示", "洩漏用吸附棉處理並通知主管" ], "危害性化學品標示及通識規則" ],
 en: [ "Hazardous chemicals", [ "Burns, poisoning", "Spills, fire" ], [ "Read the container label and SDS before use", "Wear the gloves, goggles and mask shown on the label", "Always label smaller containers you fill", "Clean spills with absorbent pads and tell your supervisor" ], "Hazardous Chemicals Labelling and Communication Rules" ],
 th: [ "สารเคมีอันตราย", [ "แผลไหม้ เป็นพิษ", "รั่วไหล ไฟไหม้" ], [ "อ่านฉลากและเอกสาร SDS ก่อนใช้", "ใส่ถุงมือ แว่นตา หน้ากาก ตามฉลาก", "ภาชนะที่แบ่งใส่ต้องติดฉลากเสมอ", "สารหกใช้แผ่นดูดซับ และแจ้งหัวหน้า" ], "กฎการติดฉลากและสื่อสารสารเคมีอันตราย" ]
} ];

var RISK_T = {
 zh: [ "主要危害", "一定要做", "法規依據" ],
 en: [ "Main hazards", "Must do", "Legal basis" ],
 th: [ "อันตรายหลัก", "ต้องทำ", "กฎหมายที่เกี่ยวข้อง" ]
};

function riskLang() {
 var l = window.I18N ? I18N.lang() : "zh";
 return RISK[0][l] ? l : "zh";
}

function riskHtml() {
 var l = riskLang(), T = RISK_T[l], open = S.riskOpen;
 return '<div class="muted sm" style="margin:4px 0 10px">' + esc(l === "zh" ? "點開看主要危害與該做的防護" : l === "th" ? "แตะเพื่อดูอันตรายหลักและสิ่งที่ต้องทำ" : "Tap to see the main hazards and what to do") + "</div>" + '<div class="list">' + RISK.map((function(r, i) {
  var d = r[l], on = open === i;
  return '<div class="li rk' + (on ? " on" : "") + '" role="button" tabindex="0" onclick="S.riskOpen=' + (on ? "null" : i) + ';render()" style="display:block">' + '<div style="display:flex;align-items:center;gap:10px">' + r.icons.map((function(n) {
   return '<img src="' + n + '.svg" alt="" style="width:44px;height:44px;flex-shrink:0">';
  })).join("") + '<b style="font-size:18px;flex:1" data-no-i18n>' + esc(d[0]) + "</b>" + ic("chev", 18, 2.6) + "</div>" + (on ? '<div style="margin-top:10px" data-no-i18n><div class="sec" style="margin:6px 0 2px">' + esc(T[0]) + '</div><ul style="margin:0 0 6px 18px">' + d[1].map((function(x) {
   return "<li>" + esc(x) + "</li>";
  })).join("") + "</ul>" + '<div class="sec" style="margin:6px 0 2px">' + esc(T[1]) + '</div><ol style="margin:0 0 6px 18px">' + d[2].map((function(x) {
   return "<li><b>" + esc(x) + "</b></li>";
  })).join("") + "</ol>" + '<div class="muted sm">' + esc(T[2]) + "：" + esc(d[3]) + "</div></div>" : "") + "</div>";
 })).join("") + "</div>";
}

function eduLibHtml(e) {
 var mats = e.list.filter((function(x) {
  return Object.keys(x.pages || {}).length || x.files && x.files.length || x.course;
 }));
 if (!mats.length) return '<div class="empty">還沒有教材</div>';
 var g = {}, order = [];
 mats.forEach((function(x) {
  var k = x.topic || x.cat || "其他";
  if (!g[k]) {
   g[k] = [];
   order.push(k);
  }
  g[k].push(x);
 }));
 return '<div class="muted sm" style="margin:4px 0 10px">依主題分類，隨時可以再看</div>' + order.map((function(k) {
  return '<div class="sec">' + esc(k) + "<small>" + g[k].length + '</small></div><div class="list">' + g[k].map((function(x) {
   var st = eduState(x);
   return '<button class="li" onclick="go(\'eduItem\',{id:' + jsq(x.id) + '})"><span class="mn"><span class="mt">' + esc(x.cat + "・" + x.time.slice(0, 10).replace(/-/g, "/")) + '</span><span class="nm">' + esc(x.title) + "</span></span>" + (st ? pill(st[0], st[1], st[2]) : "") + "</button>";
  })).join("") + "</div>";
 })).join("");
}

var DESK_W = 1024;

function isDesk() {
 return window.innerWidth >= DESK_W && !S.share && !S.cpub && !S.meet;
}

function sideKey(p, a) {
 if (p === "sheetFill") return a && a.review ? "review" : "grid";
 if (p === "eqHist" || p === "equips" && a && a.hist) return "eqhist";
 if (p === "personHist" || p === "personPick") return "workhist";
 if (p === "meetNew" || p === "classNew" || p === "eduHours") return S.sideLast = p;
 if (p === "meetHist") return S.sideLast = a && a.kind === "train" ? "signHist" : "meet";
 if (p === "meet") return S.sideLast = "meet";
 if (p === "cons" && S.cnTab === "v" && isEhs()) return S.sideLast = "cnVendor";
 if (p === "claimReview") return isMgr() && !isEhs() ? "claimReview" : "team";
 var m = {
  eqrep: "eqrep",
  equips: "equips",
  eqHist: "equips",
  files: "files",
  home: "home",
  mine: "mine",
  fill: "mine",
  pick: "mine",
  month: "month",
  months: "month",
  packages: "review",
  team: "team",
  track: "track",
  trackFix: "track",
  claim: "claim",
  claimReview: "team",
  vendor: "vendor",
  teamEq: "team",
  teamEdit: "team",
  teamPerson: "team",
  eqNew: "team",
  deptForms: "team",
  shareMake: "share",
  notice: "notice",
  bc: "bc",
  guide: "guide",
  settings: "settings",
  remind: "settings",
  menu: "menu",
  unit: "unit",
  hub: "hub",
  flow: "flow",
  exportData: "exportData",
  rvBatch: "review",
  rvConfirm: "review",
  smConfirm: "month",
  mailPref: "settings",
  classNew: "edu",
  devPerson: "dev",
  nextOwners: "team",
  support: "support",
  supportNew: "support",
  supportItem: "support",
  supAdmin: "support",
  supAdminItem: "support",
  agent: "agent",
  devPick: "dev"
 };
 if (String(p).indexOf("meet") === 0) return S.sideLast || "cons";
 var k = m[p] || [ "edu", "chem", "cons", "env", "patrol" ].filter((function(x) {
  return String(p).indexOf(x) === 0;
 }))[0] || "";
 if (k) S.sideLast = k;
 return k;
}

function sideReset() {
 S.stack = [];
 S.sf = null;
}

var SIDE_REG = [];

function sItem(key, icon, label, js, badge, locked) {
 var on = sideKey(S.cur, S.arg) === key;
 if (!locked) SIDE_REG.push({
  icon,
  label,
  js: "sideReset();" + js
 });
 return '<button class="sitem' + (on ? " on" : "") + (locked ? " lk" : "") + '"' + (on ? ' aria-current="page"' : "") + ' onclick="' + esc("sideReset();" + js) + '">' + ic(icon, 20, 2.3) + "<span>" + esc(label) + "</span>" + (badge ? '<i class="sb">' + esc(String(badge)) + "</i>" : locked ? ic("lock", 16, 2.4) : "") + "</button>";
}

function drawSide() {
 var el = $("side");
 if (!el) return;
 var desk = isDesk(), on = desk && S.me && lsGet(LS.TOKEN, "") && [ "login", "url", "sign", "proxy", "psign" ].indexOf(S.cur) < 0;
 document.body.classList.toggle("desk", desk);
 document.body.classList.toggle("hasside", !!on);
 document.body.setAttribute("data-page", S.cur || "");
 document.body.classList.toggle("sidemin", !!on && sideMin());
 if (!on) {
  el.innerHTML = "";
  return;
 }
 SIDE_REG = [];
 var h = '<div class="sbrand"><span class="slogo slimg"><img src="icon-192.png" alt=""></span><b>員和環安衛系統</b></div>';
 h += sItem("home", "grid", modOn("check") ? "工作台" : "首頁", modOn("check") ? "go('home',{},true)" : "go('menu',{},true)", modOn("check") && window.todoCount ? todoCount() : 0);
 var G = navGroups(), sk = sideKey(S.cur, S.arg);
 if (sk !== S.navK) {
  S.navK = sk;
  S.navX = Object.keys(G).reduce((function(r, g) {
   return G[g].reduce((function(q, x) {
    return x.k === sk && x.grp ? x.grp : q;
   }), r);
  }), "");
 }
 [ [ "chk", "檢點" ], [ "eq", "設備" ], [ "ref", "SDS／訓練" ], [ "more", "施工／環保" ], [ "set", "說明與設定" ] ].forEach((function(g) {
  var L = G[g[0]].filter((function(x) {
   return !x.phone;
  }));
  if (!L.length) return;
  if (g[0] === "set") h += '<div class="sfill"></div>';
  h += '<div class="ssec">' + g[1] + "</div>" + navSplit(L).map((function(x) {
   var one = function(y) {
    return sItem(y.k, y.i, y.t, y.lock ? y.js : y.js + ";S.stack=[];drawTop()", y.n, y.lock);
   };
   if (!x.kids) return one(x);
   var q = NAV_GRP[x.id], op = S.navX === x.id, n = navGrpN(x.kids);
   return '<div class="nvg' + (op ? " open" : "") + '" data-grp="' + x.id + '"><button class="sitem nvh' + (x.kids.some((function(y) {
    return y.k === sk;
   })) ? " cur" : "") + '" aria-expanded="' + op + '" onclick="navToggle(' + jsq(x.id) + ')">' + ic(q.i, 20, 2.3) + "<span>" + esc(q.t) + "</span>" + (n ? '<i class="sb">' + esc(String(n)) + "</i>" : "") + '<em class="nvc">' + ic("right", 16, 2.4) + '</em></button><div class="nvk">' + x.kids.map(one).join("") + "</div></div>";
  })).join("");
 }));
 h += '<button class="sitem smin" onclick="sideToggle()" title="' + (sideMin() ? "展開選單" : "收合選單") + '">' + ic(sideMin() ? "right" : "back", 20, 2.3) + "<span>收合選單</span></button>" + '<div class="sver">' + netTag() + "<span>v" + APP_VERSION + "</span></div>";
 el.innerHTML = h;
 if (sideMin()) [].forEach.call(el.querySelectorAll(".sitem"), (function(b) {
  var sp = b.querySelector("span");
  if (sp && !b.title) b.title = sp.textContent;
 }));
}

function sideMin() {
 return lsGet("chk.sidemin", false) === true;
}

function sideToggle() {
 lsSet("chk.sidemin", !sideMin());
 drawSide();
}

function deskOn() {
 return isDesk() && !!S.me && !!lsGet(LS.TOKEN, "") && [ "login", "url", "sign", "proxy", "psign" ].indexOf(S.cur) < 0;
}

function deskTop() {
 var showBack = S.stack.length && [ "home", "login", "url", "proxy" ].indexOf(S.cur) < 0, n = S.me && S.me.unread || 0;
 var L = window.I18N ? I18N.lang() : "zh", LN = {
  zh: "中文",
  en: "English",
  th: "ไทย"
 };
 return devBanner() + '<div class="dtb">' + (showBack ? '<button class="dtb-back" id="back" aria-label="返回" title="返回（Esc）" onclick="back()">' + ic("back", 20, 2.6) + "</button>" : "") + '<div class="dtb-t"><div class="tb-ttl" id="ttl">' + esc(S.cur === "home" ? "工作台" : S.title) + '</div><div class="dtb-sub">' + esc(whoLine()) + "</div></div>" + '<button class="dtb-search" onclick="palOpen()" aria-label="快速搜尋">' + ic("search", 18, 2.4) + "<span>找功能、表單…</span><kbd data-raw>Ctrl K</kbd></button>" + '<div class="dtb-r">' + netTag() + '<select class="dtb-lang" aria-label="語言" data-raw onchange="I18N.set(this.value)">' + [ "zh", "en", "th" ].map((function(k) {
  return '<option value="' + k + '"' + (k === L ? " selected" : "") + ">" + LN[k] + "</option>";
 })).join("") + "</select>" + '<button class="dtb-ic" aria-label="通知" title="通知" onclick="sideReset();go(\'notice\',{},true)">' + ic("bell", 20, 2.3) + (n ? '<i class="tbadge">' + (n > 99 ? "99+" : n) + "</i>" : "") + "</button>" + '<button class="dtb-me" onclick="sideReset();go(\'settings\',{},true)" title="設定"><span class="av" data-raw>' + esc(String(S.me.person.name || "").slice(-2)) + '</span><span class="nm">' + esc(S.me.person.name) + "<small>" + esc(S.me.person.role || "") + "</small></span></button>" + "</div></div>" + (S.topExtra || "");
}

var PAL = null;

function askItems() {
 var G = navGroups(), by = {}, out = [], ehs = isEhs();
 Object.keys(G).forEach((function(g) {
  G[g].forEach((function(x) {
   if (!x.lock) by[x.k] = {
    x,
    g
   };
  }));
 }));
 var nm = function(g) {
  return g === "set" ? "右上角設定" : g === "home" && isDesk() ? "工作台" : NAV_TABS.filter((function(x) {
   return x[0] === g;
  }))[0][2];
 };
 var add = function(icon, label, kw, k, js, g) {
  var n = by[k];
  if (!n && !js) return;
  out.push({
   ask: true,
   icon,
   label,
   kw: kw + " " + (ASK_KW[label] || ""),
   sub: nm(g || n.g),
   js: js || n.x.js
  });
 };
 if (window.eqRepList && eqRepList().length) {
  add("pen", "記設備保養、維修", "保養 維修 維護 保修 修理 更換 零件 潤滑 履歷 設備 機台 回報", "", "eqRepGo('maint')", "eq");
  add("warn", "設備壞了，要報異常", "異常 壞 故障 漏 異音 報修 通報 回報 機台", "", "eqRepGo('ng')", "eq");
 }
 if (!ehs && modOn("check")) add("x", "填到一半的表，要刪除", "刪除 刪掉 草稿 通知 取消 不填 提醒 暫存 填錯 沒送出 一半", "", "draftFind()", "home");
 if (!ehs && !guideDemo()) add("cal", "忘了填，要補前幾天的", "補填 補登 漏填 忘記 昨天 日期 月曆", "month");
 if (!ehs) add("clip", "看定期檢查什麼時候到期", "每月 每季 半年 每年 年檢 兩年 期限 到期 定期", by.minePick ? "minePick" : by.mine ? "mine" : "grid");
 add("review", "審核同仁的紀錄", "審核 核准 退回 簽核", "review");
 add("chart", "看今天誰還沒做", "誰 沒做 未做 總覽 進度", by.unit ? "unit" : "hub");
 add("swap", "換設備或表單的負責人", "負責人 分工 指派 移轉 換人 停用 新增設備", "team");
 add("plus", "核准表單申請、設備移轉", "申請 移轉 核准 轉課", "claimReview");
 add("pdf", "廠商檢查報告要登錄", "廠商 委外 報告 保養廠商", "vendor");
 add("up", ehs ? "看各課送審到哪" : "月底送審，看送到哪", "送審 送出 進度 月底 檢查並送出 退回", "flow");
 add("chat", "請假，找人代填", "請假 休假 代理 分享 代填 不在", "share");
 add("warn", "看異常改善了沒", "異常 追蹤 結案 改善 缺失", "track");
 add("pdf", "找以前的紀錄、下載 PDF", "pdf 下載 歷史 紀錄 匯出 列印 查詢 檔案", "files");
 add("flask", "查化學品 SDS", "sds 化學品 安全資料表 cas 危害 標示", "chem");
 add("book", "上教育訓練、看教材", "上課 測驗 教材 課程 簽到 宣導 訓練", "edu");
 add("helmet", "廠商要進廠施工", "施工 承攬商 廠商 申請 動火 進廠 工程", "cons");
 add("wind", "抄電表、水表", "抄表 空污 水污 讀數 廢水", "env");
 add("plus", "想多負責一張表或一台設備", "申請 領取 負責 表單", "claim");
 if (!ehs && modOn("check")) add("clock", "改每天提醒我的時間", "提醒 時間 幾點 鬧鐘 通知", "", "go('remind')", "set");
 add("bell", "年檢提前幾天通知、不想收 Email", "通知 提前 年檢 email 信 郵件 天數", "", "go('mailPref')", "set");
 add("sliders", "改簽名、換語言、換人登入", "簽名 語言 泰文 英文 中文 登出 換人 密碼 手機", "settings");
 add("chat", "問環安衛問題", "問題 回報 錯誤 壞掉 聯絡", "support");
 add("info", "看使用教學", "教學 說明 怎麼用 手冊", "guide");
 return out;
}

var ASK_KW = {
 "記設備保養、維修": "บำรุงรักษา ซ่อม ซ่อมแซม เปลี่ยนอะไหล่ เครื่องจักร maintenance repair service fix part machine",
 "設備壞了，要報異常": "เสีย ผิดปกติ ชำรุด รั่ว เสียงดัง แจ้งซ่อม broken problem fault leak noise report",
 "填到一半的表，要刪除": "ลบ ยกเลิก ค้าง แบบร่าง แจ้งเตือน delete remove cancel draft unfinished notification",
 "忘了填，要補前幾天的": "ย้อนหลัง ลืมกรอก เมื่อวาน missed yesterday late calendar",
 看定期檢查什麼時候到期: "ครบกำหนด ประจำปี รายเดือน due yearly monthly",
 "請假，找人代填": "ลา หยุด ให้เพื่อนกรอก leave holiday share coworker",
 "月底送審，看送到哪": "ส่งตรวจ สิ้นเดือน submit progress month",
 "查化學品 SDS": "สารเคมี ความปลอดภัย chemical safety data",
 "上教育訓練、看教材": "อบรม เรียน บทเรียน class training quiz lesson",
 "改簽名、換語言、換人登入": "ลายเซ็น ภาษา ออกจากระบบ signature language thai english logout sign out",
 問環安衛問題: "ถาม ปัญหา ช่วย help question support",
 "找以前的紀錄、下載 PDF": "ดาวน์โหลด บันทึกเก่า download history record"
};

function palItems() {
 var out = askItems(), m = S.me, t = today(), G = navGroups();
 if (deskOn()) out = out.concat(SIDE_REG.map((function(x) {
  return {
   icon: x.icon,
   label: x.label,
   sub: "功能",
   js: x.js
  };
 }))); else NAV_TABS.concat([ [ "set", "", "右上角設定" ] ]).forEach((function(n) {
  (G[n[0]] || []).forEach((function(x) {
   if (!x.lock && !x.desk) out.push({
    icon: x.i,
    label: x.t,
    sub: n[2],
    js: x.js,
    kw: x.s
   });
  }));
 }));
 if (m && !isEhs()) (m.assigns || []).forEach((function(a) {
  var f = window.F && F(a.form);
  if (!f || !(a.daily || a.pick)) return;
  if (window.eqRepKey && eqRepKey(a)) {
   out.push({
    icon: "pen",
    label: eqRepNm(a) + "・記保養／維修",
    kw: "保養 維修 維護 修理 更換",
    sub: "設備",
    js: "eqRepGo('maint'," + jsq(a.key) + ")"
   }, {
    icon: "warn",
    label: eqRepNm(a) + "・報異常",
    kw: "異常 故障 壞",
    sub: "設備",
    js: "eqRepGo('ng'," + jsq(a.key) + ")"
   });
   return;
  }
  out.push({
   icon: a.daily ? "pen" : "clip",
   label: a.daily ? f.name + (a.object ? " " + a.object : "") : window.pickName ? pickName(a) : f.name,
   sub: (a.daily ? "每日檢點" : "定期檢查") + "・" + a.dept,
   js: "openFill(" + jsq(a.key) + ")"
  });
 }));
 if (m && !isEhs()) (m.depts || []).forEach((function(d) {
  out.push({
   icon: "cal",
   label: d.id + " 月曆",
   sub: "月曆",
   js: "go('month',{dept:" + jsq(d.id) + ",period:" + jsq(t.slice(0, 7)) + "})"
  });
 }));
 return out;
}

function palOpen() {
 if (!S.me || S.me.loading || PAL || !(deskOn() || tabsCan())) return;
 PAL = {
  all: palItems(),
  sel: 0,
  hits: [],
  phone: !deskOn()
 };
 var el = document.createElement("div");
 el.id = "pal";
 el.className = "pal" + (PAL.phone ? " palm" : "");
 el.innerHTML = '<div class="palbg" onclick="palClose()"></div><div class="palbox" role="dialog" aria-label="快速搜尋"><div class="palin">' + ic("search", 20, 2.4) + '<input id="palq" placeholder="' + (PAL.phone ? findHint() : "輸入功能或表單名稱，例：堆高機、月曆、審核") + '" autocomplete="off" enterkeyhint="search" oninput="PAL.sel=0;palDraw()">' + (PAL.phone ? '<button class="palx" onclick="palClose()">取消</button>' : "") + '</div><div class="pall" id="pall"></div>' + (PAL.phone ? "" : '<div class="palft"><span><kbd data-raw>↑↓</kbd> 選擇</span><span><kbd data-raw>Enter</kbd> 開啟</span><span><kbd data-raw>Esc</kbd> 關閉</span></div>') + "</div>";
 document.body.appendChild(el);
 palDraw();
 if (!PAL.phone) $("palq").focus();
}

function palClose() {
 var el = $("pal");
 if (el) el.parentNode.removeChild(el);
 PAL = null;
}

function palTxt(x) {
 return x.tx || (x.tx = (x.label + " " + x.sub + " " + (x.kw || "") + " " + (window.I18N ? I18N.tr(x.label) : "")).toLowerCase());
}

function palHits() {
 var q = (($("palq") || {}).value || "").trim().toLowerCase(), words = q.split(/\s+/).filter(String);
 PAL.near = false;
 if (!words.length) return PAL.all.filter((function(x) {
  return x.ask;
 }));
 var seen = {}, uniq = function(x) {
  if (seen[x.js]) return false;
  return seen[x.js] = true;
 };
 var hit = PAL.all.filter((function(x) {
  var s = palTxt(x);
  return words.every((function(w) {
   return s.indexOf(w) >= 0;
  }));
 })).filter(uniq).slice(0, 14);
 if (hit.length) return hit;
 PAL.near = true;
 return palNear(q).filter(uniq).slice(0, 5);
}

var PAL_STOP = /^(怎麼|麼寫|麼做|麼用|如何|何寫|該如|該怎|要怎|要去|去哪|哪裡|在哪|可以|以在|我要|我想|想要|什麼|沒有|的時|時候|the|how|to|do|is|my|where|can|what|for|and)$/;

function palNear(q) {
 var gr = {};
 (q.match(/[a-z0-9][a-z0-9\-]*|[\u3400-\u9fff]+|[\u0e00-\u0e7f]+/g) || []).forEach((function(w) {
  var n = /[\u3400-\u9fff]/.test(w) ? 2 : /[\u0e00-\u0e7f]/.test(w) ? 4 : 0;
  if (!n || w.length <= n) {
   if (w.length > 1 && !PAL_STOP.test(w)) gr[w] = n ? 1 : 3;
   return;
  }
  for (var i = 0; i + n <= w.length; i++) {
   var k = w.slice(i, i + n);
   if (!PAL_STOP.test(k)) gr[k] = 1;
  }
 }));
 var ks = Object.keys(gr), top = 0;
 var L = PAL.all.map((function(x, i) {
  var s = palTxt(x), p = 0;
  ks.forEach((function(k) {
   if (s.indexOf(k) >= 0) p += gr[k];
  }));
  if (p && x.ask) p += .5;
  top = Math.max(top, p);
  return {
   x,
   p,
   i
  };
 }));
 return L.filter((function(o) {
  return o.p >= 1 && o.p >= top * .6;
 })).sort((function(a, b) {
  return b.p - a.p || a.i - b.i;
 })).map((function(o) {
  return o.x;
 }));
}

function palDraw() {
 if (!PAL) return;
 var hits = palHits();
 PAL.sel = Math.min(PAL.sel, Math.max(0, hits.length - 1));
 PAL.hits = hits;
 var q0 = !(($("palq") || {}).value || "").trim();
 var xe = window.xeOk && xeOk() ? '<button class="btn ghost" onclick="palXe()">問小恩</button>' : "";
 $("pall").innerHTML = hits.length ? (q0 ? '<div class="palh">大家常找的</div>' : PAL.near ? '<div class="palh">您是不是要找</div>' : "") + hits.map((function(x, i) {
  return '<button class="palit' + (i === PAL.sel ? " on" : "") + '" onmousemove="if(PAL.sel!==' + i + "){PAL.sel=" + i + ';palMark()}" onclick="palGo(' + i + ')">' + ic(x.icon, 18, 2.3) + '<span class="pn">' + esc(x.label) + "</span><small>" + esc(x.sub) + "</small></button>";
 })).join("") + (PAL.near ? '<div class="palh">都不是的話</div>' + xe : "") : '<div class="palno">找不到符合的功能或表單</div>' + xe;
}

function palXe() {
 var q = (($("palq") || {}).value || "").trim();
 palClose();
 xeOpen(q);
}

function palMark() {
 [].forEach.call(document.querySelectorAll("#pall .palit"), (function(b, i) {
  b.classList.toggle("on", i === PAL.sel);
 }));
}

function palGo(i) {
 var x = PAL && PAL.hits[i];
 palClose();
 if (!x) return;
 var t = document.createElement("textarea");
 t.innerHTML = x.js;
 new Function(t.value)();
}

document.addEventListener("keydown", (function(e) {
 if (PAL) {
  if (e.key === "Escape") {
   e.preventDefault();
   palClose();
   return;
  }
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
   e.preventDefault();
   var n = PAL.hits.length;
   if (!n) return;
   PAL.sel = (PAL.sel + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
   palMark();
   var on = document.querySelector("#pall .palit.on");
   if (on) on.scrollIntoView({
    block: "nearest"
   });
   return;
  }
  if (e.key === "Enter") {
   e.preventDefault();
   palGo(PAL.sel);
  }
  return;
 }
 if (!deskOn()) return;
 var ae = document.activeElement || {}, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName || "") || ae.isContentEditable;
 if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
  e.preventDefault();
  palOpen();
  return;
 }
 if (typing || document.querySelector(".xepanel") || S.cur === "sheetFill" || S.cur === "envGrid") return;
 if (e.key === "Escape" && $("back")) {
  e.preventDefault();
  $("back").click();
  return;
 }
 if (e.altKey && /^[1-9]$/.test(e.key)) {
  var it = [].filter.call(document.querySelectorAll("#side .sitem:not(.lk):not(.smin):not(.nvh)"), (function(b) {
   return b.offsetParent;
  }))[Number(e.key) - 1];
  if (it) {
   e.preventDefault();
   it.click();
  }
 }
}));

var DESK_WAS = null;

window.addEventListener("resize", (function() {
 var d = isDesk();
 if (DESK_WAS === null) {
  DESK_WAS = d;
  return;
 }
 if (d !== DESK_WAS) {
  DESK_WAS = d;
  if (typeof render === "function" && S.me) render();
 }
}));

PLAT_PAGES.classNew = function() {
 setTitle("開實體課");
 if (!isEhs()) return back();
 if (!S.cn) {
  $("app").innerHTML = loading("讀取人員名單…");
  apiR("bcPeople", {}).then((function(r) {
   S.cn = {
    depts: r.depts,
    pick: {},
    topic: "",
    hours: "60",
    teacher: S.me.person.name,
    place: "會議室",
    start: "13:00",
    end: "14:00"
   };
   if (S.page === "classNew") render();
  })).catch((function(e) {
   $("app").innerHTML = errBox("讀不到人員名單", e.message);
  }));
  return;
 }
 var c = S.cn, t = today();
 var h = '<div class="lead">勾選同仁後按「開始上課」，同仁在 App 首頁簽到。下課按「完成上課」。</div>' + '<div class="sec">1. 課程</div><div class="card ev">' + '<label class="nl req" for="cnT">課程名稱</label><input class="field" id="cnT" maxlength="40" placeholder="例：堆高機安全作業" value="' + esc(c.topic) + '" oninput="S.cn.topic=this.value;cnBar()">' + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 10px"><div style="min-width:0"><label class="nl req" for="cnH">上課時間（分鐘）</label><input class="field" id="cnH" inputmode="numeric" value="' + esc(c.hours) + '" oninput="S.cn.hours=this.value.replace(/[^0-9]/g,\'\');cnBar()">' + eduMinsChips("cnH") + "</div>" + '<div style="min-width:0"><label class="nl" for="cnR">講師</label><input class="field" id="cnR" maxlength="20" value="' + esc(c.teacher) + '" oninput="S.cn.teacher=this.value"></div>' + '<div style="min-width:0"><label class="nl" for="cnP">地點</label><input class="field" id="cnP" maxlength="30" value="' + esc(c.place) + '" oninput="S.cn.place=this.value"></div></div>' + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:0 10px"><div style="min-width:0"><label class="nl req" for="cnD">日期</label><input class="field" id="cnD" type="date" max="' + t + '" value="' + t + '"></div>' + '<div style="min-width:0"><label class="nl req" for="cnS">開始</label><input class="field" id="cnS" type="time" value="' + esc(c.start) + '" onchange="S.cn.start=this.value"></div>' + '<div style="min-width:0"><label class="nl req" for="cnE">結束</label><input class="field" id="cnE" type="time" value="' + esc(c.end) + '" onchange="S.cn.end=this.value"></div></div></div>';
 h += '<div class="sec">2. 上課的同仁<small>可以先勾名單，現場再加人</small></div>' + c.depts.map((function(d) {
  var all = d.people.every((function(x) {
   return c.pick[x.name];
  }));
  return '<div class="card"><div class="mr"><b>' + esc(d.id) + '</b><button class="lnk" onclick="cnAll(' + jsq(d.id) + "," + !all + ')">' + (all ? "取消全選" : "全選") + "</button></div>" + d.people.map((function(x) {
   return '<label class="ck"><input type="checkbox"' + (c.pick[x.name] ? " checked" : "") + ' onchange="S.cn.pick[' + jsq(x.name) + ']=this.checked;cnBar()"><span>' + esc(x.name) + "</span></label>";
  })).join("") + "</div>";
 })).join("") + '<div id="cnErr"></div>';
 $("app").innerHTML = h;
 cnBar();
};

function cnAll(dept, on) {
 S.cn.depts.forEach((function(d) {
  if (d.id === dept) d.people.forEach((function(x) {
   S.cn.pick[x.name] = on;
  }));
 }));
 render();
}

function cnNames() {
 return Object.keys(S.cn.pick).filter((function(k) {
  return S.cn.pick[k];
 }));
}

function cnBar() {
 if (S.page !== "classNew" || !S.cn) return;
 var n = cnNames().length, ok = n && S.cn.topic.trim().length >= 2 && Number(S.cn.hours) > 0;
 bar('<button class="btn" id="cnBtn"' + (ok ? "" : " disabled") + ' onclick="cnGo()">' + ic("check", 22, 2.6) + (ok ? "開始上課（" + n + " 人）" : !n ? "先勾上課的同仁" : "填好課程名稱和上課時間") + "</button>");
}

function cnGo() {
 var v = function(id) {
  return ($(id).value || "").trim();
 };
 if (v("cnE") <= v("cnS")) return toast("結束時間要晚於開始時間", "err");
 meetBusy($("cnBtn"), "開課中…");
 api("meetCreate", {
  kind: "class",
  topic: v("cnT"),
  hours: minsToH(v("cnH")),
  teacher: v("cnR"),
  place: v("cnP"),
  date: v("cnD"),
  start: v("cnS"),
  end: v("cnE"),
  names: cnNames()
 }).then((function(r) {
  S.cn = null;
  meetOpened(r, true);
 })).catch((function(e) {
  $("cnErr").innerHTML = errBox("沒有開成", e.message);
  cnBar();
 }));
}

function classLink(id) {
 return location.origin + location.pathname + "#cls=" + id;
}

function classRoomHtml(st, id) {
 var m = st.meet, ex = st.expect || [], signed = ex.filter((function(x) {
  return x.signedAt;
 })).length, extra = st.atts.filter((function(a) {
  return !ex.some((function(x) {
   return x.name === a.name;
  }));
 }));
 var h = '<div class="card"><div class="fh"><b>' + esc(m.topic) + '</b></div><div class="muted">' + esc(md(m.date) + " " + m.start + "～" + m.end + "・" + (m.place || "") + "・" + eduDur(m.hours) + (m.teacher ? "・講師 " + m.teacher : "")) + "</div></div>";
 if (m.status !== "進行中") {
  h += '<div class="box ok"><div class="r">' + ic("check", 22) + '<div class="bt"><b>這堂課' + esc(m.status) + "</b>" + (m.sent ? '<div class="m">簽到表已寄給：' + esc(m.sent) + "；出席的人已登記 " + esc(m.hours) + " 小時</div>" : "") + "</div></div></div>";
 } else {
  var url = classLink(id);
  h += '<div class="sec">①　同仁簽到<small>App 首頁按「我在現場，簽到」，或掃這個 QR</small></div>' + '<div class="card qrcard"><div class="qr">' + meetQrSvg(url, 240) + '</div><div class="muted" style="text-align:center">同仁用自己的手機掃描（要先登入過員和環安衛系統）</div></div>';
 }
 h += '<div class="sec">' + (m.status === "進行中" ? "②　" : "") + "上課名單<small>已簽 " + signed + "／" + ex.length + ' 人（每 5 秒更新）</small></div><div class="list">' + ex.map((function(x) {
  return '<div class="li"><span class="mn"><span class="nm">' + esc(x.name) + '</span><span class="mt">' + esc(x.dept + (x.signedAt ? "・" + x.signedAt + " 簽到" : "")) + "</span></span>" + (x.signedAt ? pill("ok", "check", "已簽到") : pill("warn", "clock", "還沒簽")) + (!x.signedAt && m.status === "進行中" ? '<button class="btn ghost sm" onclick="go(\'meetSign\',{id:' + jsq(id) + ",name:" + jsq(x.name) + '})">' + ic("pen", 16, 2.2) + "當面簽</button>" : "") + "</div>";
 })).join("") + extra.map((function(a) {
  return '<div class="li"><span class="mn"><span class="nm">' + esc(a.name) + '</span><span class="mt">' + esc(a.unit + "・" + a.signedAt + " 簽到（名單外）") + "</span></span>" + pill("ok", "check", "已簽到") + "</div>";
 })).join("") + "</div>";
 if (m.status === "進行中") {
  h += '<div class="muted sm2">沒帶手機的人按「當面簽」，在這支手機上簽。名單外的人來上課：</div>' + '<div class="btns"><button class="btn ghost" onclick="classAddAsk(' + jsq(id) + ')">' + ic("plus", 18, 2.4) + '加人到名單</button><button class="btn ghost" onclick="meetCancel()">取消這堂課</button></div>';
  bar('<button class="btn" onclick="classFinish(' + jsq(id) + "," + signed + "," + ex.length + ')">' + ic("check", 22, 2.8) + "完成上課，產生簽到表（" + (signed + extra.length) + " 人）</button>");
 } else bar('<button class="btn" onclick="S.mh=null;S.stack=[];go(\'edu\',{},true)">回教育訓練</button>');
 return h;
}

function classAddAsk(id) {
 var n = prompt("要加入的同仁姓名（多位用、隔開）", "");
 if (!n) return;
 api("classAdd", {
  id,
  names: n.split(/[、,，\s]+/).filter(String)
 }).then((function(r) {
  toast(r.added.length ? "已加入：" + r.added.join("、") + "，他的 App 會出現簽到" : "他已經在名單裡", "ok", 3500);
  S.ms = null;
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4500);
 }));
}

function classFinish(id, signed, total) {
 if (!askOk("完成上課？" + (signed < total ? "\n還有 " + (total - signed) + " 人沒簽到，他們不會登記時數。" : "") + "\n會產生 P-05-01-A 內訓簽到表、寄給您並存 NAS，出席的人自動登記時數。", classFinish, arguments)) return;
 busyOn("產生簽到表…");
 api("meetFinish", {
  id,
  hostTalk: true
 }).then((function(r) {
  busyOff();
  toast("已完成，簽到表已寄出", "ok", 3500);
  S.ms = null;
  S.mh = null;
  render();
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 5e3);
 }));
}

function classSignAsk(id, topic) {
 dlg("<b>" + esc(topic ? "「" + topic + "」" : "實體課") + "簽到</b><p>確認您現在在上課現場？按下後沿用您在系統裡的簽名，寫進這堂課的簽到表。</p>", [ [ "我在現場，簽到", function() {
  classSignGo(id);
 }, "" ] ]);
}

function classSignGo(id) {
 busyOn("簽到中…");
 api("classSign", {
  id
 }).then((function(r) {
  busyOff();
  toast(r.already ? "您已經簽到過了（" + r.at + "）" : "簽到完成（" + r.at + "），下課後講師按完成就會登記時數", "ok", 4e3);
  if (S.me) S.me.classDue = (S.me.classDue || []).filter((function(x) {
   return x.id !== id;
  }));
  render();
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "err", 5e3);
 }));
}

function eduLeft(x) {
 if (!x || !x.course || x.done || !x.videos || !x.videos.length || !x.needSec) return 0;
 var got = (x.watched || 0) + (x._acc || 0);
 return Math.max(0, Math.ceil(x.needSec - got));
}

function eduLeftTxt(sec) {
 return sec < 60 ? "不到 1 分鐘" : Math.ceil(sec / 60) + " 分鐘";
}

function eduLockTxt(x, left) {
 return "還要上 " + eduLeftTxt(left) + "才能" + (x.quiz.length ? "考試" : "完成");
}

function eduLockBtn(x, left) {
 return '<button class="btn" id="eduLock" disabled>' + ic("lock", 20, 2.6) + '<span id="eduLockT">' + eduLockTxt(x, left) + "</span></button>";
}

function eduPgTxt(x, left) {
 var need = Math.round(x.needSec / 60);
 return left ? "要滿 " + need + " 分鐘・還要 " + eduLeftTxt(left) : "已滿 " + need + " 分鐘" + (x.quiz.length ? "，可以考試了" : "，可以按完成");
}

function eduVideoHtml(x) {
 var need = Math.round((x.needSec || 0) / 60), left = eduLeft(x), got = x.needSec - left;
 return '<div class="sec">影片<small id="ytPg">' + (x.done ? "已完成" : eduPgTxt(x, left)) + "</small></div>" + '<div class="ytbar"><i id="ytBar" style="width:' + (x.done ? 100 : Math.min(100, x.needSec ? Math.round(100 * got / x.needSec) : 0)) + '%"></i></div>' + x.videos.map((function(v, i) {
  return '<div class="ytw"><div class="ytf"><div id="yt_' + i + '"></div></div><div class="mt">' + esc(v.t) + '</div><div class="ngt" id="ytE' + i + '" hidden></div></div>';
 })).join("") + (x.done ? "" : '<div class="muted sm2">上課時間只算 App 開著、停在這堂課的時間，要滿 ' + need + " 分鐘" + (x.quiz.length ? "才能考試" : "才能完成") + "；關掉 App、切到別的 App 或別的畫面就暫停。</div>");
}

function eduVideoInit(x) {
 eduVideoStop();
 if (!x.videos || !x.videos.length) return;
 var Y = S.yt = {
  id: x.id,
  players: []
 };
 var mk = function() {
  if (S.yt !== Y) return;
  x.videos.forEach((function(v, i) {
   if (!$("yt_" + i)) return;
   Y.players[i] = new YT.Player("yt_" + i, {
    videoId: v.v,
    width: "100%",
    height: "100%",
    playerVars: {
     rel: 0,
     playsinline: 1,
     modestbranding: 1
    },
    events: {
     onError: function(e) {
      var el = $("ytE" + i);
      if (el) {
       el.hidden = false;
       el.textContent = e.data === 101 || e.data === 150 ? "這支影片的作者不允許在其他網站播放，請通知環安衛換一支" : "影片播放不了（" + e.data + "），請稍後再試";
      }
     }
    }
   });
  }));
 };
 if (window.YT && YT.Player) mk(); else {
  var prev = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = function() {
   if (prev) try {
    prev();
   } catch (e) {}
   mk();
  };
  if (!document.getElementById("ytApi")) {
   var sc = document.createElement("script");
   sc.id = "ytApi";
   sc.src = "https://www.youtube.com/iframe_api";
   document.head.appendChild(sc);
  }
 }
 if (x.done || eduPreview(x) || !eduLeft(x)) return;
 Y.x = x;
 x._acc = x._acc || 0;
 Y.last = Date.now();
 Y.vis = function() {
  if (document.visibilityState !== "visible") eduBeat(Y, true); else Y.last = Date.now();
 };
 document.addEventListener("visibilitychange", Y.vis);
 Y.tick = setInterval((function() {
  if (S.yt !== Y || S.page !== "eduItem" || S.eduItem !== x) return eduVideoStop();
  var now = Date.now();
  if (document.visibilityState === "visible") x._acc += Math.min(5, Math.max(0, (now - Y.last) / 1e3));
  Y.last = now;
  if (x._acc >= 30) eduBeat(Y);
  var left = eduLeft(x), pg = $("ytPg"), b = $("ytBar"), lk = $("eduLockT");
  if (pg) pg.textContent = eduPgTxt(x, left);
  if (b) b.style.width = Math.min(100, Math.round(100 * (x.needSec - left) / x.needSec)) + "%";
  if (lk && left) lk.textContent = eduLockTxt(x, left);
  if (!left) {
   clearInterval(Y.tick);
   Y.tick = null;
   eduBeat(Y);
   bar(x.quiz.length ? eduGoQuizBtn() : '<button class="btn" id="doneBtn" onclick="eduDone()">' + ic("check", 22, 3) + "我已完成（帶入簽名）</button>");
  }
 }), 1e3);
}

function eduBeat(Y, leaving) {
 var x = Y && Y.x;
 if (!x || !(x._acc >= 1) || Y.busy) return;
 var s = Math.round(x._acc);
 x._acc -= s;
 Y.busy = true;
 api("eduWatch", {
  id: x.id,
  v: "",
  s
 }, {
  quiet: true
 }).then((function(r) {
  Y.busy = false;
  if (r && r.watched != null) x.watched = r.watched;
 })).catch((function() {
  Y.busy = false;
  x._acc += s;
 }));
}

function eduGoQuizBtn() {
 return '<button class="btn" onclick="eduQuizGo()">' + ic("check", 22, 3) + "我已上課完成，去考試</button>";
}

function eduQuizGo() {
 eduVideoStop();
 S.eq = {
  ans: [],
  i: 0
 };
 go("eduQuiz");
}

PLAT_PAGES.eduQuiz = function() {
 var x = S.eduItem;
 if (!x || !x.course || !x.quiz.length) return back();
 var q = S.eq || (S.eq = {
  ans: [],
  i: 0
 }), n = x.quiz.length, need = x.pass || 100, ehs = eduPreview(x);
 setTitle(ehs ? "預覽考題" : "考試");
 if (q.res) {
  var R = q.res, h0 = '<div class="card qres">';
  if (R.pass && !R.dry) h0 += '<div class="ok">' + ic("check", 56, 3) + '</div><div class="big ok">' + (R.score ? esc(String(R.score).replace(/（.*$/, "")) : "及格") + '</div><b>及格，已完成並簽到</b><div class="muted">已用您的簽名寫進教育訓練簽到表，時數已登記。</div>'; else if (R.dry) h0 += '<div class="big ' + (R.pass ? "ok" : "ng") + '">' + R.score + ' 分</div><b>預覽批改（不簽到）</b><div class="muted">答對 ' + R.right + " / " + R.total + " 題，及格 " + R.need + " 分。" + (R.wrong.length ? "答錯：第 " + R.wrong.join("、") + " 題（同仁考試時不會顯示哪題錯）" : "全部答對") + "</div>"; else h0 += '<div class="big ng">' + R.score + ' 分</div><b>還沒及格，請整份重考</b><div class="muted">及格是 ' + R.need + " 分（答對 " + R.right + " / " + R.total + " 題，已考 " + R.tries + " 次）。可以回課程再看一下影片或教材。</div>";
  $("app").innerHTML = h0 + "</div>";
  bar(R.pass && !R.dry ? '<button class="btn" onclick="S.eq=null;back()">' + ic("check", 22, 3) + "回到課程</button>" : '<button class="btn ghost" onclick="S.eq=null;back()">' + ic("back", 20, 2.4) + '回課程複習</button><button class="btn" onclick="S.eq={ans:[],i:0};render()">' + ic("refresh", 20, 2.4) + (R.dry ? "再預覽一次" : "重新作答") + "</button>");
  return;
 }
 var i = Math.min(Math.max(0, q.i || 0), n - 1), y = x.quiz[i], left = 0;
 for (var k = 0; k < n; k++) if (q.ans[k] == null) left++;
 var h = '<div class="qhead"><div class="qt">' + esc(x.title) + '</div><div class="qprog"><span>第 <b>' + (i + 1) + "</b> / " + n + " 題</span><span>" + need + " 分及格</span></div>" + '<div class="ytbar"><i style="width:' + Math.round(100 * (n - left) / n) + '%"></i></div></div>';
 h += '<div class="card qcard"><div class="qq">' + esc(y.q) + "</div>" + y.opts.map((function(o, k) {
  return '<button class="qo' + (q.ans[i] === k ? " on" : "") + '" onclick="eqPick(' + k + ')"><span class="qk">' + "ABCDEFGH".charAt(k) + "</span><span>" + esc(o) + "</span></button>";
 })).join("") + "</div>";
 h += '<div class="qdots">' + x.quiz.map((function(_, k) {
  return '<button class="qd' + (k === i ? " cur" : "") + (q.ans[k] != null ? " ok" : "") + '" aria-label="第 ' + (k + 1) + ' 題" onclick="S.eq.i=' + k + ';render()">' + (k + 1) + "</button>";
 })).join("") + "</div>";
 h += '<div class="muted sm2" style="text-align:center">' + (left ? "還有 " + left + " 題沒作答，可以點上面的題號跳題" : "全部作答完了，可以交卷") + "</div>";
 $("app").innerHTML = h;
 var last = i === n - 1;
 bar('<div class="qnav"><button class="btn ghost"' + (i ? "" : " disabled") + ' onclick="S.eq.i--;render()">' + ic("back", 20, 2.4) + "上一題</button>" + (last ? '<button class="btn"' + (left ? " disabled" : "") + ' onclick="eduDone(' + (ehs ? "true" : "") + ')">' + ic("check", 22, 3) + (left ? "還有 " + left + " 題沒答" : ehs ? "交卷（預覽批改）" : "交卷") + "</button>" : '<button class="btn"' + (q.ans[i] == null ? " disabled" : "") + ' onclick="S.eq.i++;render()">下一題' + ic("right", 20, 2.4) + "</button>") + "</div>");
};

function eqPick(k) {
 var q = S.eq, n = S.eduItem.quiz.length;
 q.ans[q.i] = k;
 render();
 if (q.i < n - 1) setTimeout((function() {
  if (S.page === "eduQuiz" && S.eq === q && q.ans[q.i] === k) {
   q.i++;
   render();
  }
 }), 350);
}

function eduVideoStop() {
 var Y = S.yt;
 if (!Y) return;
 if (Y.tick) clearInterval(Y.tick);
 if (Y.vis) document.removeEventListener("visibilitychange", Y.vis);
 eduBeat(Y, true);
 S.yt = null;
}

PLAT_PAGES.eduHours = function() {
 setTitle("訓練時數");
 var e = S.eh;
 if (!e) {
  $("app").innerHTML = loading("讀取中…");
  api("eduHours", {}).then((function(r) {
   S.eh = r;
   S.eh.open = {};
   S.eh.dept = "";
   if (S.page === "eduHours") render();
  })).catch((function(x) {
   $("app").innerHTML = errBox("讀不到訓練時數", x.message) + '<button class="btn navy" onclick="render()">再試一次</button>';
  }));
  return;
 }
 var ys = e.years, h = '<div class="lead">在職教育訓練每 3 年至少 3 小時。這裡只算近三年（' + ys[0] + "～" + ys[2] + "），每年自動往前滾。App 上完成的課自動累計；以前的實體課、外訓由環安衛登記。</div>";
 var me = e.people.filter((function(p) {
  return p.name === e.me;
 }))[0], others = e.people.filter((function(p) {
  return p.name !== e.me;
 }));
 var card = function(p, open) {
  var head = '<span class="mn"><span class="nm">' + esc(p.name) + '</span><span class="mt">' + esc(p.dept + "・" + p.years.map((function(y) {
   return y.y + "：" + y.total;
  })).join("・")) + "</span></span>" + pill(p.ok ? "ok" : "ng", p.ok ? "check" : "", p.total + " 小時");
  if (!open) return '<button class="li" onclick="S.eh.open[' + jsq(p.name) + ']=1;render()" aria-expanded="false">' + head + '<span class="ehdn">' + ic("chev", 18, 2.6) + "</span></button>";
  var fold = p.name === e.me ? '<div class="mr">' + head + "</div>" : '<button class="li ehfold" onclick="delete S.eh.open[' + jsq(p.name) + '];render()" aria-expanded="true">' + head + '<span class="ehup">收起' + ic("chev", 16, 2.6) + "</span></button>";
  return '<div class="card">' + fold + '<table class="tbl"><tr><th>年度</th><th>App</th><th>App 以外</th><th>合計</th></tr>' + p.years.map((function(y) {
   return "<tr><td>" + y.y + "</td><td>" + y.app + "</td><td>" + y.manual + "</td><td><b>" + y.total + "</b></td></tr>";
  })).join("") + "</table>" + (p.items.length ? '<div class="list">' + p.items.map((function(it) {
   return '<div class="li"><span class="mn"><span class="nm">' + esc(it.course) + '</span><span class="mt">' + esc(it.date.replace(/-/g, "/") + "・" + it.how) + "</span></span><b>" + it.hours + " 小時</b></div>";
  })).join("") + "</div>" : '<div class="muted sm2">近三年沒有 App 上的課程紀錄</div>') + (p.note ? '<div class="muted sm2">備註：' + esc(p.note) + "</div>" : "") + (p.ok ? "" : '<div class="ngt">三年合計還差 ' + Math.round((3 - p.total) * 100) / 100 + " 小時</div>") + "</div>";
 };
 if (me) h += '<div class="sec">我的時數</div>' + card(me, true);
 if (others.length) {
  var depts = [];
  others.forEach((function(p) {
   if (depts.indexOf(p.dept) < 0) depts.push(p.dept);
  }));
  var lack = others.filter((function(p) {
   return !p.ok;
  })).length;
  h += '<div class="sec">' + (e.scope === "all" ? "全廠" : "本課") + "同仁<small>" + others.length + " 人・未達 " + lack + " 人</small></div>";
  if (depts.length > 1) h += '<div class="chips wrap"><button class="chip' + (!e.dept ? " on" : "") + '" onclick="S.eh.dept=\'\';render()">全部</button>' + depts.map((function(d) {
   return '<button class="chip' + (e.dept === d ? " on" : "") + '" onclick="S.eh.dept=' + jsq(d) + ';render()">' + esc(d) + "</button>";
  })).join("") + "</div>";
  h += '<div class="list">' + others.filter((function(p) {
   return !e.dept || p.dept === e.dept;
  })).sort((function(a, b) {
   return a.ok - b.ok || a.total - b.total;
  })).map((function(p) {
   return card(p, !!e.open[p.name]);
  })).join("") + "</div>";
 }
 if (e.scope === "all") h += '<div class="muted sm2">App 以外的時數：後台試算表「教育訓練時數」頁，一人一列、每年一欄（App 上完成的不要再填，會重複）。</div>';
 $("app").innerHTML = h;
};

function epGroups(b) {
 var seen = {}, mgr = [], groups = [];
 b.depts.forEach((function(d) {
  d.people.forEach((function(x) {
   if (x.role === "單位負責人" && !seen[x.name]) {
    seen[x.name] = 1;
    mgr.push({
     name: x.name,
     sub: []
    });
   }
  }));
 }));
 b.depts.forEach((function(d) {
  d.people.forEach((function(x) {
   if (x.role === "單位負責人") mgr.filter((function(m) {
    return m.name === x.name;
   }))[0].sub.push(d.id);
  }));
 }));
 if (mgr.length) groups.push({
  id: "單位負責人",
  people: mgr
 });
 b.depts.forEach((function(d) {
  var ps = d.people.filter((function(x) {
   if (x.role === "單位負責人" || seen[x.name]) return false;
   seen[x.name] = 1;
   return true;
  }));
  if (ps.length) groups.push({
   id: d.id,
   people: ps.map((function(x) {
    return {
     name: x.name
    };
   }))
  });
 }));
 return groups;
}

function epPickHtml(b) {
 var sel = Object.keys(b.names).filter((function(n) {
  return b.names[n];
 })), q = String(b.q || "").trim();
 var h = '<div class="card eppick"><div class="mr"><b>已選 ' + sel.length + " 人</b>" + (sel.length ? '<button class="lnk" onclick="S.ep.names={};render()">全部清除</button>' : "") + "</div>" + (sel.length ? '<div class="chips wrap">' + sel.map((function(n) {
  return '<button class="chip on" onclick="S.ep.names[' + jsq(n) + ']=false;render()" aria-label="移除 ' + esc(n) + '">' + esc(n) + " " + ic("x", 14, 3) + "</button>";
 })).join("") + "</div>" : '<div class="muted sm2">從下面點名字加進來；點已選的名字就移除。</div>') + "</div>";
 h += '<input class="field" id="epQ" placeholder="找人（打名字）" value="' + esc(b.q || "") + '" oninput="S.ep.q=this.value;epPickList()">';
 return h + '<div id="epPL">' + epPickListHtml(b) + "</div>";
}

function epPickListHtml(b) {
 var q = String(b.q || "").trim();
 return epGroups(b).map((function(g) {
  var ps = g.people.filter((function(x) {
   return !q || x.name.indexOf(q) >= 0;
  }));
  if (!ps.length) return "";
  var left = ps.filter((function(x) {
   return !b.names[x.name];
  }));
  return '<div class="sec">' + esc(g.id) + (left.length > 1 ? '<small><button class="lnk" onclick="epPickAll(' + jsq(g.id) + ')">這區全選</button></small>' : "") + '</div><div class="chips wrap">' + ps.map((function(x) {
   var on = !!b.names[x.name];
   return '<button class="chip' + (on ? " on" : "") + '" onclick="S.ep.names[' + jsq(x.name) + "]=" + !on + ';render()">' + (on ? ic("check", 14, 3) : ic("plus", 14, 3)) + esc(x.name) + (x.sub && x.sub.length ? '<small class="muted">' + esc(x.sub.length > 1 ? x.sub.length + " 課" : x.sub[0]) + "</small>" : "") + "</button>";
  })).join("") + "</div>";
 })).join("") || '<div class="empty">找不到這個名字</div>';
}

function epPickList() {
 var el = $("epPL");
 if (el) el.innerHTML = epPickListHtml(S.ep);
}

function epPickAll(gid) {
 epGroups(S.ep).forEach((function(g) {
  if (g.id === gid) g.people.forEach((function(x) {
   S.ep.names[x.name] = true;
  }));
 }));
 render();
}
