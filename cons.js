var PLAT_PAGES = window.PLAT_PAGES || {};

var CN_ST_PILL = {
 "暫緩－文件不齊": "warn",
 施工人員簽名中: "info",
 待審核: "warn",
 已核准: "ok",
 補件退回: "bad",
 已駁回: "na",
 已取消: "na",
 已結案: "na"
};

(function() {
 var st = document.createElement("style");
 st.textContent = ".cwrap{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 6px}.cwrap .chip{min-height:40px;font-size:15px}" + ".cnw{display:grid;grid-template-columns:1fr 92px 44px;gap:6px;align-items:center;margin-bottom:6px}.cnw .field{margin:0}" + ".cnwh{margin-bottom:2px}.cnwh span{font-size:13px;font-weight:800;color:var(--sub);padding-left:4px}.cnw .rm{min-height:44px;border:0;background:#F1F4F8;border-radius:10px;font-size:20px}.cnqr{display:flex;justify-content:center;margin:10px 0}.cnqr svg{width:220px;height:220px}" + ".cnno{background:#FFF8EC;border-left:4px solid #E58A00;border-radius:0 10px 10px 0;padding:10px 14px;margin:8px 0}.cnno b{display:block;margin-bottom:4px}.cnno li{margin:3px 0}" + ".cntip{background:#F6F8FB;border-radius:10px;padding:9px 12px;margin:6px 0;font-size:15px;line-height:1.5}.cntip>div{display:flex;gap:8px;margin-top:3px}.cntip i{flex:none;font-style:normal;font-size:13px;font-weight:800;border-radius:6px;padding:1px 7px;height:22px}.cntip i.r{background:#FEE2E2;color:#991B1B}.cntip i.d{background:#DCFCE7;color:#166534}.cnzs{display:grid;gap:6px}.cnzg{background:#fff;border:1px solid #D5DCE6;border-radius:12px}.cnzg.has{border-color:#13233D}.cnzg>button{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:8px 14px;border:0;background:none;font:inherit;text-align:left;cursor:pointer}.cnzg>button b{flex:none}.cnzg>button span{flex:1;font-size:15px;color:#13233D}.cnzg i{font-style:normal}.cnzg em{font-style:normal;color:#64748B}.cnzg .cwrap{padding:0 12px 12px}.cnhzw ol{margin:6px 0 0;padding-left:22px}.cnhzw li{margin:3px 0}.cnmiss .btn{display:block;width:100%;text-align:left;margin-top:6px;white-space:normal}.cntip.cnpv>.nl{margin-top:8px}.cntip.cnpv>.cwrap{display:flex}.cntip.rows>div{margin:0;padding:4px 0}.cntip.rows>div+div{border-top:1px solid #E3E8EF}.cntip.rows b{flex:0 0 6.2em}" + ".cnpriv{background:#F3F5F8;border-left-color:#8A96A8;font-size:13px}.cnpriv summary{cursor:pointer;list-style:revert}.cnpriv summary b{display:inline}.cnpriv ul{margin:6px 0 0;padding-left:18px}.cnprivn{margin:4px 2px 8px}" + ".cnwk{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #EEF1F5}.cnagree{display:flex;gap:10px;align-items:flex-start;margin:12px 0;font-size:15px}" + ".cnagree input{width:24px;height:24px;flex-shrink:0;margin-top:2px}.cnok{border:2px solid #E58A00;border-radius:12px;padding:12px;background:#FFF8EC}.cnok small{display:block;color:#5A6472;font-size:13px;margin-top:2px}.btn.off{background:#DDE2E9;color:#4A5564;box-shadow:none}.shake{animation:cnsh .5s}@keyframes cnsh{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}.cnpm{border:1.5px solid #E58A00;border-radius:12px;padding:10px 12px;margin:10px 0;background:#FFFCF5}" + ".cnpm h4{margin:0 0 6px;font-size:16px;color:#92400E}.cntd{display:flex;gap:10px;align-items:flex-start;padding:7px 0;border-bottom:1px solid #EEF1F5}.cntd i{flex-shrink:0;width:22px;height:22px;border-radius:50%;" + "display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:13px}.cntd .y{background:#DCFCE7;color:#166534}.cntd .n{background:#FEF3C7;color:#92400E}" + ".cntd small{display:block;color:var(--sub)}.cnqrbox{border:1.5px solid #D5DCE6;border-radius:12px;padding:10px 12px;margin:10px 0}.cnqrbox h4{margin:0;font-size:16px}" + '.cnprog{position:relative}.cnprog .ps{display:flex;gap:10px;align-items:flex-start;position:relative;padding:0 0 12px}.cnprog .ps:not(:last-child):before{content:"";position:absolute;left:12px;top:26px;bottom:0;width:2px;background:#D5DCE6}' + ".cnprog .ps.y:not(:last-child):before{background:#86EFAC}.cnprog i{flex-shrink:0;width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:13px;background:#EEF1F5;color:#5A6472;z-index:1}" + ".cnprog .y i{background:#DCFCE7;color:#166534}.cnprog .c i{background:#E58A00;color:#fff;box-shadow:0 0 0 4px #FDE7C2}.cnprog .x i{background:#FEE2E2;color:#991B1B}.cnprog .c b{color:#92400E}.cnprog small{display:block;color:var(--sub);font-size:13px}" + ".cnbk{display:flex;flex-wrap:wrap;gap:4px 12px;margin:4px 0;font-size:14px;color:var(--sub);white-space:normal}.cnbk .y{color:#166534;font-weight:700}.cnbk .x{color:#B42318;font-weight:700}" + ".cnprog .nw{white-space:normal;font-size:15px;font-weight:800;margin:0 0 10px;padding:8px 10px;border-radius:10px;background:#FFF8EC;color:#92400E}.cnprog .nw.ok{background:#DCFCE7;color:#166534}.cnprog .nw.bad{background:#FEE2E2;color:#991B1B}" + ".cnfile{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid #EEF1F5;font-size:15px}" + ".cnwho{font-style:normal;font-size:12px;font-weight:800;color:#33507A;background:#E8EEF7;border-radius:6px;padding:1px 6px;margin-left:4px;white-space:nowrap}" + ".cnhere{font-style:normal;font-size:12px;font-weight:900;color:#fff;background:#E58A00;border-radius:6px;padding:1px 6px;margin-left:4px;white-space:nowrap}" + ".cnflow summary{cursor:pointer;font-weight:800;font-size:15px;list-style:revert;margin-bottom:8px}.cnprep{margin:0;padding-left:20px}.cnprep li{margin:5px 0}" + ".cnfine>div{display:flex;justify-content:space-between;gap:12px;padding:6px 0;border-top:1px solid #E5E9F0}.cnfine>div:first-child{border-top:0}.cnfine span{flex:1}.cnfine b{text-align:right;max-width:46%;margin:0}" + ".cnbad{outline:3px solid #DC2626;outline-offset:3px;border-radius:10px}.cnbadmsg,.cnlate{color:#B91C1C;font-weight:800;font-size:15px;margin:8px 2px 4px;display:flex;gap:6px;align-items:flex-start}";
 document.head.appendChild(st);
})();

function cnRoute() {
 var h = location.hash, m = /[#&]cons=(reg|apply|case|sign|hsign|vlogin)(?=&|$)/.exec(h);
 if (!m) return null;
 if (m[1] === "vlogin") {
  var vs0 = cnVs();
  return vs0 ? {
   kind: "vhome",
   vs: vs0,
   f: {}
  } : {
   kind: "login",
   f: {
    clTax: (/[#&]t=(\d{8})/.exec(h) || [])[1] || ""
   }
  };
 }
 var g = function(k) {
  var x = new RegExp("[#&]" + k + "=([0-9a-fA-F]+)").exec(h);
  return x ? x[1].toLowerCase() : "";
 };
 return {
  kind: m[1],
  i: g("i"),
  c: g("c"),
  w: g("w"),
  h: g("h"),
  f: {},
  step: 0
 };
}

function cnDev() {
 var k = "cons_dev", v = "";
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

function cnPub(action, body) {
 var P = S.cpub, b = Object.assign({
  ak: cnDev()
 }, body || {});
 if (P.demo) {
  if (action === "consPubVHome") return Promise.resolve(P.demo.home);
  if (action === "consPubCase") return Promise.resolve(P.demo.cases[P.cid]);
  var e0 = new Error("示範畫面，未送出");
  e0.biz = true;
  toast("示範畫面，未送出", "", 2500);
  return Promise.reject(e0);
 }
 if (P.i) b.i = P.i;
 if (P.c) b.c = P.c;
 if (P.w) b.w = P.w;
 if (P.h) b.h = P.h;
 if (P.vs && !P.c) {
  b.vs = P.vs;
  if (P.cid) b.cid = P.cid;
 }
 return api(action, b, {
  token: "-"
 }).catch((function(e) {
  if (e.biz && /請重新登入|登入已失效/.test(e.message)) cnVs(null);
  throw e;
 }));
}

function cnVs(v) {
 try {
  if (v === null) localStorage.removeItem("cons_vs"); else if (v) localStorage.setItem("cons_vs", v); else return /^[0-9a-f]{64}$/.test(localStorage.getItem("cons_vs") || "") ? localStorage.getItem("cons_vs") : "";
 } catch (e) {
  return "";
 }
}

function cnB64Save(r) {
 var bin = atob(r.data), a = new Uint8Array(bin.length);
 for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
 var url = URL.createObjectURL(new Blob([ a ], {
  type: r.type || "application/octet-stream"
 })), el = document.createElement("a");
 el.href = url;
 el.download = r.name;
 document.body.appendChild(el);
 el.click();
 setTimeout((function() {
  URL.revokeObjectURL(url);
  el.remove();
 }), 4e3);
}

function cnHero(title, sub) {
 S.hero = '<div class="hero-in"><div class="brand"><span class="logo"><img src="icon-192.png" alt="" style="width:100%;height:100%;border-radius:inherit;display:block"></span>員和工業・承攬商施工申請</div>' + '<div class="hn"><div class="h1">' + esc(title) + "</div>" + (sub ? '<div class="hsub">' + esc(sub) + "</div>" : "") + "</div></div>";
}

function cnFail(e) {
 $("app").innerHTML = errBox(e.biz ? "這個連結不能用" : "連不上系統", e.message) + (e.biz ? "" : '<button class="btn navy" onclick="render()">再試一次</button>');
}

function cnBusy(id, txt) {
 var b = $(id);
 if (b) {
  btnKeep(b);
  b.disabled = true;
  b.className = "btn busy";
  b.innerHTML = '<span class="spin"></span>' + esc(txt);
 }
}

function cnUnbusy(id, txt) {
 var b = $(id);
 if (b) {
  b.disabled = false;
  b.className = "btn";
  b.textContent = txt;
 }
}

function cnField(id, label, val, o) {
 o = o || {};
 return '<label class="nl' + (o.req === false ? "" : " req") + '" for="' + id + '">' + esc(label) + "</label>" + '<input class="field" id="' + id + '" ' + (o.type ? 'type="' + o.type + '" ' : "") + (o.mode ? 'inputmode="' + o.mode + '" ' : "") + 'maxlength="' + (o.max || 60) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : "") + ' value="' + esc(val || "") + '" oninput="S.cpub.f[' + jsq(id) + ']=this.value"' + (o.change ? ' onchange="' + o.change + '"' : "") + ">" + (o.hint ? '<div class="muted sm">' + esc(o.hint) + "</div>" : "");
}

function cnChips(key, list, sel, label) {
 return '<div class="cwrap">' + list.map((function(x, i) {
  var on = (sel || []).indexOf(x) >= 0;
  return '<button type="button" class="chip' + (on ? " on" : "") + '" onclick="cnTog(' + jsq(key) + "," + jsq(x) + ')">' + (on ? ic("check", 14, 3) : "") + esc(label ? label[i] : x) + "</button>";
 })).join("") + "</div>";
}

function cnPath(key, mk) {
 var p = key.split("."), o = S.cpub.f;
 for (var i = 0; i < p.length - 1; i++) {
  if (!o[p[i]]) {
   if (!mk) return null;
   o[p[i]] = {};
  }
  o = o[p[i]];
 }
 return {
  o,
  k: p[p.length - 1]
 };
}

function cnTog(key, x) {
 cnKeep();
 var r = cnPath(key, true), a = r.o[r.k] = r.o[r.k] || [], k = a.indexOf(x);
 if (k >= 0) a.splice(k, 1); else a.push(x);
 if (key === "tool" && k < 0) r.o.tool = x === CN_NONE ? [ x ] : a.filter((function(y) {
  return y !== CN_NONE;
 }));
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

function cnV(id) {
 var el = $(id);
 return el ? el.value.trim() : S.cpub.f[id] || "";
}

function cnKeep() {
 var f = S.cpub && S.cpub.f;
 if (!f) return;
 [].forEach.call(document.querySelectorAll("#app input.field, #app textarea.field"), (function(el) {
  if (el.id && !el.dataset.wk) f[el.id] = el.value;
 }));
}

function cnRedraw() {
 cnKeep();
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

var CN_PRIV = {
 reg: {
  items: "公司名稱、統一編號、負責人與聯絡人姓名、電話、Email、地址",
  use: "用於承攬商建檔、寄送承諾書與施工申請的各項通知。"
 },
 apply: {
  items: "施工負責人姓名、手機、Email、電子簽名；施工人員姓名與身分證（居留證）末 4 碼",
  use: "施工負責人的簽名會套印在「入廠施工許可證」與特殊作業許可證的「施工現場監督人員」欄。施工人員資料用於入廠時確認本人與危害告知簽名。<b>填寫施工人員資料前，請先取得他們本人同意。</b>"
 },
 sign: {
  items: "姓名、身分證（居留證）末 4 碼、電子簽名、簽名時間、手機識別碼（加密保存）",
  use: "您的簽名會套印在「入廠施工許可證」「危害因素告知單」「施工人員守則」與核准的特殊作業許可證（動火、吊掛、局限空間、高架），作為您已接受危害告知的紀錄。末 4 碼只用來確認本人，文件上只顯示「****」加末 4 碼。"
 }
};

function cnPrivacy(k) {
 var x = CN_PRIV[k];
 return '<details class="cnno cnpriv"><summary><b>個人資料告知</b>（點開看）</summary><ul>' + "<li>員和工業股份有限公司依個人資料保護法第 8 條告知：蒐集目的為承攬商入廠管理、職業安全衛生管理（含職業安全衛生法第 26 條危害告知）與事故調查。</li>" + "<li>蒐集項目：" + x.items + "。</li><li>" + x.use + "</li>" + "<li>相關文件寄給貴公司與員和承辦單位並存檔備查；主管機關檢查時依法提供；不做其他用途。</li>" + "<li>保存期間依員和工業 ISO 紀錄管制規定，期滿銷毀。</li>" + "<li>您可以向員和環安衛中心（ehs@ucicpu.com.tw）查詢、閱覽、更正，或請求停止使用（依法須保存的紀錄除外）。不提供資料將無法完成入廠程序。</li></ul></details>";
}

function cnPrivNote(btn) {
 return '<div class="muted sm cnprivn">按「' + btn + "」即表示您已看過上方「個人資料告知」，同意員和工業依告知內容使用您的資料" + (btn === "簽名送出" ? "與簽名" : "") + "。</div>";
}

function cnOk(btn, note) {
 return '<label class="cnagree cnok"><input type="checkbox" id="cnOk" onchange="cnOkTog(' + jsq(btn) + ')"><span><b>我已確認上述資料無誤</b>' + (note ? "<small>" + esc(note) + "</small>" : "") + "</span></label>";
}

function cnOkTog(btn) {
 var b = $(btn), c = $("cnOk");
 if (b && !/busy/.test(b.className)) b.classList.toggle("off", !(c && c.checked));
}

function cnOkChk() {
 var c = $("cnOk");
 if (c && !c.checked) {
  toast("請先看過上面的資料，勾「我已確認上述資料無誤」", "err");
  c.parentNode.scrollIntoView({
   block: "center",
   behavior: "smooth"
  });
  c.parentNode.classList.add("shake");
  setTimeout((function() {
   c.parentNode.classList.remove("shake");
  }), 600);
  return false;
 }
 return true;
}

function cnDraftKey() {
 var P = S.cpub;
 return "cons_draft:" + (P.i || "v") + ":" + (P.vendor ? P.vendor.tax : "");
}

function cnDraftGet() {
 try {
  var o = JSON.parse(localStorage.getItem(cnDraftKey()) || "null");
  return o && Date.now() - o.t < 7 * 864e5 ? o : null;
 } catch (e) {
  return null;
 }
}

function cnDraftPut(manual) {
 var P = S.cpub;
 if (!P || P.kind !== "apply" || !P.vendor || P.done) return;
 if (manual) cnKeep();
 var f = {};
 Object.keys(P.f).forEach((function(k) {
  if ([ "files", "commitFiles", "agree" ].indexOf(k) < 0) f[k] = P.f[k];
 }));
 var has = f.caWork || f.caArea || f.spec && f.spec.length || (f.workers || []).some((function(w) {
  return w.name;
 }));
 if (!has) {
  if (manual) toast("還沒填任何內容", "err");
  return;
 }
 try {
  localStorage.setItem(cnDraftKey(), JSON.stringify({
   t: Date.now(),
   f
  }));
  if (manual) toast("已暫存在這支手機。附件和簽名不會暫存，回來送出前要重新上傳、簽名", "ok", 5e3);
 } catch (e) {
  if (manual) toast("這支手機不能暫存（瀏覽器的無痕模式？）", "err", 4e3);
 }
}

function cnDraftDel() {
 try {
  localStorage.removeItem(cnDraftKey());
 } catch (e) {}
}

function cnDraftClear() {
 if (!askOk("清除暫存、全部重新填？", cnDraftClear, arguments, true)) return;
 cnDraftDel();
 var P = S.cpub;
 P.f = {};
 P.drAt = 0;
 window.scrollTo(0, 0);
 render();
}

var cnDraftT = 0;

function cnDraftAuto() {
 clearTimeout(cnDraftT);
 cnDraftT = setTimeout((function() {
  cnKeep();
  cnDraftPut(false);
 }), 1500);
}

function cnStCard(st, title, msg) {
 return '<div class="box ' + st + '"><div class="r">' + ic(st === "ok" ? "check" : "warn", 22) + '<div class="bt">' + (title ? "<b>" + esc(title) + "</b>" : "") + '<div class="m">' + msg + "</div></div></div></div>";
}

PLAT_PAGES.consPub = function() {
 var P = S.cpub;
 if (P.kind === "login") return cnLogin();
 if (P.kind === "vhome") return cnVHome();
 if (P.kind === "reg") return cnReg();
 if (P.kind === "apply") return cnApply();
 if (P.kind === "case") return cnCase();
 if (P.kind === "hsign") return cnHSign();
 return cnSign();
};

var CN_FLOW = [ {
 t: "廠商建檔",
 who: "廠商",
 m: "第一次合作才要，約 2 分鐘"
}, {
 t: "填施工申請、施工負責人簽名",
 who: "廠商",
 m: "約 10 分鐘，特殊作業許可一起填"
}, {
 t: "施工人員各自簽名",
 who: "施工人員",
 m: "每人用自己的手機掃 ① 簽名"
}, {
 t: "員和承辦人員簽名",
 who: "員和承辦",
 m: "把 ② 傳給負責的員和人員，簽完自動送審"
}, {
 t: "環安衛審核",
 who: "員和環安衛",
 m: "結果寄到 Email"
}, {
 t: "施工當天進場",
 who: "全體施工人員",
 m: "先開工具箱會議，再施工"
} ];

function cnFlow(cur, fold) {
 var body = CN_FLOW.map((function(x, i) {
  var c = i < cur ? "y" : i === cur ? "c" : "";
  return '<div class="ps ' + c + '"><i>' + (i < cur ? "✓" : i + 1) + "</i><span><b>" + esc(x.t) + '<em class="cnwho">' + esc(x.who) + "</em>" + (i === cur ? '<em class="cnhere">' + esc("您在這裡") + "</em>" : "") + "</b><small>" + esc(x.m) + "</small></span></div>";
 })).join("");
 var sum = cur >= 0 ? "整個流程：您在第 " + (cur + 1) + " 步（共 " + CN_FLOW.length + " 步）" : "施工申請整個流程（共 " + CN_FLOW.length + " 步）";
 if (fold) return '<details class="card cnprog cnflow"><summary>' + esc(sum) + "</summary>" + body + "</details>";
 return '<div class="sec">' + esc(sum) + '<small>全部用手機完成</small></div><div class="card cnprog cnflow">' + body + "</div>";
}

function cnPrep(late) {
 return '<div class="sec">開始前請先準備好</div><div class="card"><ul class="cnprep">' + [ "貴公司統一編號（第一次來的，還要負責人、聯絡人、電話、Email、地址）", "工程名稱、施工區域、預計開工日與完工日", "每位施工人員的姓名、身分證末 4 碼（外籍人員填居留證末 4 碼）", "施工負責人（現場監督）的姓名、手機，最後由他本人在手機上簽名", "有動火、高架、局限空間、吊掛作業：作業日期與時間", "施工計畫書、證照等附件（選填，可以直接拍照）" ].map((function(x) {
  return "<li>" + esc(x) + "</li>";
 })).join("") + "</ul>" + '<div class="muted sm" style="margin-top:6px">' + esc("有特殊作業請在開工前 " + (late || 3) + " 天申請。沒填完可以先按「暫存」。") + "</div></div>";
}

var CN_ERR_AT = {
 apply: [ [ /工程名稱/, "#caWork" ], [ /請選施工位置/, ".cnzs" ], [ /^機具選了/, "#caToolO" ], [ /機具、材料/, "L:帶進廠的機具" ], [ /加勾特殊作業|特殊作業，沒有/, "L:特殊作業（可複選）" ], [ /環境的危害/, "L:施工環境的危害" ], [ /其他危害/, "#caNote" ], [ /詳細位置|施工區域|施工位置/, "#caArea" ], [ /開工日|完工日|施工期間/, "#caStart" ], [ /動火方式/, "L:動火方式" ], [ /同時作業|共同作業/, "L:同一區域是否有" ], [ /施工人員|末 4 碼|兩個人|重複填/, "W" ], [ /施工負責人姓名/, "#caSup" ], [ /負責人手機/, "#caSupPhone" ], [ /Email/, "#caEmail" ], [ /承諾書/, "#caCommitDecl" ], [ /已閱讀|安全衛生規定/, "#caAgree" ], [ /簽名|簽大一點/, "#cv" ] ],
 reg: [ [ /統一編號/, "#crTax" ], [ /公司名稱/, "#crName" ], [ /聯絡人/, "#crContact" ], [ /負責人/, "#crOwner" ], [ /電話/, "#crPhone" ], [ /Email/, "#crEmail" ], [ /地址/, "#crAddr" ], [ /承攬類別/, "L:承攬類別" ] ],
 hsign: [ [ /Email/, "#hsMail" ], [ /姓名|全名|施工負責人或施工人員/, "#hsName" ], [ /簽名|簽大一點/, "#cv" ] ]
};

function cnErrEl(k) {
 if (k === "W") return document.querySelector(".cnwh");
 if (k.indexOf("L:") === 0) {
  var lb = [].slice.call(document.querySelectorAll("#app label.nl")).filter((function(x) {
   return x.textContent.indexOf(k.slice(2)) >= 0;
  }))[0];
  return lb ? lb.nextElementSibling : null;
 }
 var e = document.querySelector(k);
 if (e && e.type === "checkbox") e = e.parentNode;
 if (e && e.id === "cv") e = e.closest(".sigwrap") || e.parentNode;
 return e;
}

function cnErrAt(kind, msg) {
 msg = String(msg || "");
 [].slice.call(document.querySelectorAll(".cnbadmsg")).forEach((function(x) {
  x.remove();
 }));
 [].slice.call(document.querySelectorAll(".cnbad")).forEach((function(x) {
  x.classList.remove("cnbad");
 }));
 var hq = /^請(?:回答|填|勾選)：(.+)$/.exec(msg);
 var el = hq ? cnErrEl("L:" + hq[1]) : null, pm = /^(動火作業|吊掛作業|局限空間作業|高架作業)[：:]/.exec(msg);
 var pv = /^請填防護措施：(.+)$/.exec(msg);
 if (pv) el = [].slice.call(document.querySelectorAll(".cnpv")).filter((function(x) {
  return x.dataset.pv === pv[1];
 }))[0] || null;
 if (pm) el = [].slice.call(document.querySelectorAll(".cnpm h4")).filter((function(h) {
  return h.textContent.indexOf(pm[1]) === 0;
 })).map((function(h) {
  return h.parentNode;
 }))[0] || null;
 (CN_ERR_AT[kind] || []).some((function(r) {
  if (!el && r[0].test(msg)) el = cnErrEl(r[1]);
  return !!el;
 }));
 if (!el) return false;
 el.classList.add("cnbad");
 var tip = document.createElement("div");
 tip.className = "cnbadmsg";
 tip.innerHTML = ic("warn", 18, 2.6) + "<span>" + esc(msg) + "</span>";
 el.parentNode.insertBefore(tip, el.nextSibling);
 var off = function() {
  el.classList.remove("cnbad");
  tip.remove();
  el.removeEventListener("input", off);
  el.removeEventListener("click", off);
  el.removeEventListener("change", off);
 };
 el.addEventListener("input", off);
 el.addEventListener("click", off);
 el.addEventListener("change", off);
 try {
  el.scrollIntoView({
   block: "center",
   behavior: "smooth"
  });
 } catch (e) {
  el.scrollIntoView();
 }
 if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName) && el.type !== "date") setTimeout((function() {
  try {
   el.focus({
    preventScroll: true
   });
  } catch (e) {}
 }), 400);
 return true;
}

function cnBad(kind, msg) {
 cnErrAt(kind, msg);
 toast(esc(msg), "err");
}

function cnLogin() {
 var P = S.cpub;
 setTitle("承攬商登入");
 cnHero("承攬商登入", P.demoLogin ? "示範" : "看貴公司全部施工案件與施工前必讀");
 if (P.demoLogin) {
  P.f.clTax = P.f.clTax || P.demoLogin.tax;
  P.f.clCode = P.f.clCode || P.demoLogin.code;
 }
 $("app").innerHTML = cnField("clTax", "帳號（統一編號）", P.f.clTax, {
  mode: "numeric",
  max: 8,
  ph: "8 位數字"
 }) + cnField("clCode", "登入碼（6 位數字）", P.f.clCode, {
  mode: "numeric",
  max: 6,
  ph: "建檔時寄到 Email 的 6 碼",
  hint: "登入一次，這支手機就會記住"
 }) + '<div id="clErr"></div>' + '<div class="sec">忘記登入碼、還沒有登入碼？</div><div class="card"><div class="muted">輸入統一編號後按下面的按鈕，新的登入碼會寄到建檔時登記的信箱。</div>' + '<button class="btn line" id="clFind" onclick="cnFindGo()">' + ic("mail", 18, 2.4) + '寄新的登入碼到建檔信箱</button><div id="clFindMsg"></div></div>' + '<button class="btn ghost" onclick="S.cpub=null;S.page=\'login\';render()">' + ic("back", 18, 2.4) + "回員工登入</button>";
 bar('<button class="btn" id="clBtn" onclick="cnLoginGo()">' + ic("arrow", 22, 2.6) + "登入</button>");
}

function cnLoginGo() {
 var tax = cnV("clTax").replace(/\D/g, ""), code = cnV("clCode").replace(/\D/g, "");
 if (S.cpub.demoLogin) {
  S.cpub = {
   kind: "vhome",
   demo: S.cpub.demoLogin.data,
   d: S.cpub.demoLogin.data.home,
   f: {}
  };
  window.scrollTo(0, 0);
  return render();
 }
 if (!/^\d{8}$/.test(tax)) return toast("統一編號是 8 位數字", "err");
 if (!/^\d{6}$/.test(code)) return toast("登入碼是 6 位數字", "err");
 cnBusy("clBtn", "登入中…");
 api("consPubVLogin", {
  tax,
  code,
  ak: cnDev()
 }, {
  token: "-"
 }).then((function(d) {
  cnVs(d.vs);
  S.cpub = {
   kind: "vhome",
   vs: d.vs,
   f: {}
  };
  window.scrollTo(0, 0);
  render();
 })).catch((function(e) {
  $("clErr").innerHTML = errBox("沒有登入", e.message);
  cnUnbusy("clBtn", "登入");
 }));
}

function cnFindGo() {
 var tax = cnV("clTax").replace(/\D/g, "");
 if (!/^\d{8}$/.test(tax)) return toast("請先在上面輸入 8 位數字的統一編號", "err");
 cnBusy("clFind", "寄送中…");
 api("consPubFind", {
  tax
 }, {
  token: "-"
 }).then((function(d) {
  $("clFindMsg").innerHTML = cnStCard("ok", "", esc(d.msg));
  cnUnbusy("clFind", "寄新的登入碼到建檔信箱");
 })).catch((function(e) {
  $("clFindMsg").innerHTML = errBox("沒有寄出", e.message);
  cnUnbusy("clFind", "寄新的登入碼到建檔信箱");
 }));
}

function cnReg() {
 var P = S.cpub, f = P.f;
 setTitle("廠商建檔");
 if (!P.form) {
  $("app").innerHTML = loading("讀取中…");
  cnPub("consPubForm").then((function(d) {
   P.form = d;
   render();
  })).catch(cnFail);
  return;
 }
 cnHero("承攬商建檔", "員和窗口：" + P.form.handler);
 if (P.done) {
  var dn = P.done;
  if (dn.vs) cnVs(dn.vs);
  $("app").innerHTML = cnStCard("ok", dn.name + " 建檔完成", dn.updated ? "已更新貴公司原本的建檔資料。" : "承諾書已寄到 Email。請負責人簽名、蓋公司大小章後，拍照上傳。") + (dn.code ? '<div class="card"><div class="kv"><span>帳號（統編）</span><b>' + esc(dn.tax) + '</b></div><div class="kv"><span>登入碼</span><b style="font-size:22px;letter-spacing:4px">' + esc(dn.code) + "</b></div>" + '<div class="muted sm">下次在登入頁按「承攬商登入」。登入碼也寄到 Email 了。</div></div>' : "") + (dn.vs ? '<div class="sec">① 上傳用印後的承諾書<small>可以之後再上傳</small></div><div class="card">' + cnFilesBox("crCommit", {
   fileMax: 2
  }) + (S.cpub.f.files && S.cpub.f.files.length ? '<button class="btn" id="crUp" onclick="cnCommitUp(\'crUp\')">' + ic("up", 18, 2.6) + "上傳承諾書</button>" : "") + "</div>" : "") + '<div class="sec">' + (dn.vs ? "② " : "") + "接著填施工申請<small>統一編號已帶入，不用再打</small></div>" + '<button class="btn" onclick="cnBackToApply(' + jsq(dn.tax) + ')">' + ic("arrow", 20, 2.6) + "接著填施工申請（統編已帶入）</button>" + (dn.vs ? '<button class="btn ghost" onclick="S.cpub={kind:\'vhome\',vs:' + jsq(dn.vs) + ',f:{}};render()">' + ic("helmet", 18, 2.4) + "進入承攬商專區</button>" : "") + cnFlow(1, true);
  bar("");
  return;
 }
 $("app").innerHTML = cnFlow(0, true) + (P.fromApply ? cnStCard("info", "貴公司第一次到員和施工，先建檔", "約 2 分鐘。送出後會自動回到施工申請，統一編號不用再打。") : '<div class="muted">資料有變更時，用同一個統編再填一次。</div>') + cnField("crTax", "統一編號", f.crTax, {
  mode: "numeric",
  max: 8,
  ph: "8 位數字"
 }) + cnField("crName", "公司名稱（全名）", f.crName) + cnField("crOwner", "負責人", f.crOwner, {
  max: 20
 }) + cnField("crContact", "主要聯絡人", f.crContact, {
  max: 20
 }) + cnField("crPhone", "聯絡電話", f.crPhone, {
  type: "tel",
  max: 30
 }) + cnField("crEmail", "Email（承諾書、通知寄到這裡，請再確認一次）", f.crEmail, {
  type: "email",
  max: 80
 }) + cnField("crAddr", "公司地址", f.crAddr, {
  max: 100
 }) + '<label class="nl">承攬類別（可複選）</label>' + cnChips("types", P.form.types, f.types) + cnPrivacy("reg") + cnPrivNote("送出建檔") + '<div id="crErr"></div>';
 bar('<button class="btn" id="crBtn" onclick="cnRegGo()">' + ic("check", 22, 3) + "送出建檔</button>");
}

function cnMailFix(id) {
 var el = $(id), v = el ? el.value.trim() : "", m = /^([^@\s]+)@([^@\s]+)$/.exec(v.toLowerCase());
 if (!m) return true;
 var fx = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gamil.com": "gmail.com",
  "gmail.com.tw": "gmail.com",
  "yahoo.com.t": "yahoo.com.tw",
  "yahoo.con.tw": "yahoo.com.tw",
  "yaho.com.tw": "yahoo.com.tw",
  "hotmial.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "msa.hinet.ne": "msa.hinet.net",
  "ms.hinet.net": "msa.hinet.net",
  "outlook.con": "outlook.com"
 }[m[2]];
 if (!fx) return true;
 var g = m[1] + "@" + fx;
 if (navigator.webdriver && !window.__askDlg) {
  if (confirm("Email「" + v + "」好像打錯了，是不是「" + g + "」？\n\n按「確定」改成 " + g + "\n按「取消」維持原本的")) {
   el.value = g;
   S.cpub.f[id] = g;
  }
  return;
 }
 dlg('<div class="dmsg">' + esc("Email「" + v + "」好像打錯了，是不是「" + g + "」？") + "</div>", [ [ "改成 " + g, function() {
  el.value = g;
  S.cpub.f[id] = g;
 } ], [ "維持原本的", null, "ghost" ] ], true);
 return true;
}

function cnRegGo() {
 cnMailFix("crEmail");
 var b = {
  tax: cnV("crTax"),
  name: cnV("crName"),
  owner: cnV("crOwner"),
  contact: cnV("crContact"),
  phone: cnV("crPhone"),
  email: cnV("crEmail"),
  addr: cnV("crAddr"),
  types: S.cpub.f.types || [],
  vs: cnVs()
 };
 cnBusy("crBtn", "送出中…");
 cnPub("consPubReg", b).then((function(d) {
  S.cpub.done = d;
  window.scrollTo(0, 0);
  render();
 })).catch((function(e) {
  $("crErr").innerHTML = errBox("沒有送出", e.message);
  cnUnbusy("crBtn", "再送一次");
  cnErrAt("reg", e.message);
 }));
}

function cnApply() {
 var P = S.cpub, f = P.f;
 setTitle("入廠施工申請");
 if (!P.form) {
  $("app").innerHTML = loading("讀取中…");
  cnPub("consPubForm").then((function(d) {
   P.form = d;
   render();
  })).catch(cnFail);
  return;
 }
 cnHero(P.form.self ? "施工申請（員和同仁自己施工）" : "入廠施工申請", P.form.self ? "" : "員和窗口：" + P.form.handler);
 if (P.done) return cnApplyDone();
 if (P.form.self && !P.vendor) {
  P.vendor = {
   tax: "self",
   name: "員和同仁自己施工",
   commit: true,
   self: true
  };
  try {
   var me0 = JSON.parse(localStorage.getItem("chk.me") || "null");
   if (me0 && me0.person && !f.caSup) {
    f.caSup = me0.person.name || "";
    f.caEmail = f.caEmail || me0.person.email || "";
   }
  } catch (e) {}
 }
 if (!P.vendor) {
  $("app").innerHTML = '<div class="steps"><div class="cur"><i></i><span>1 統一編號</span></div><div><i></i><span>2 施工內容・人員・簽名</span></div></div>' + cnField("caTax", "貴公司統一編號", f.caTax, {
   mode: "numeric",
   max: 8,
   ph: "8 位數字"
  }) + '<div id="caErr"></div>' + cnFlow(1) + cnPrep(P.form.lateDays);
  bar('<button class="btn" id="caBtn" onclick="cnApplyPeek()">' + ic("arrow", 22, 2.6) + "下一步：填施工內容</button>");
  if (P.auto) {
   P.auto = false;
   cnApplyPeek();
  }
  return;
 }
 if (!P.drTried) {
  P.drTried = true;
  var dr = cnDraftGet();
  if (dr && !f.caWork) {
   Object.assign(f, dr.f);
   P.drAt = dr.t;
  }
 } else cnDraftPut(false);
 $("app").innerHTML = '<div class="steps"><div class="done"><i></i><span>' + ic("check", 14, 3.2) + esc(P.vendor.name) + '</span></div><div class="cur"><i></i><span>2 施工內容・人員・簽名</span></div></div>' + (P.drAt ? '<div class="box info"><div class="r">' + ic("info", 20) + '<div class="bt"><b>已帶回上次暫存的內容（' + esc(new Date(P.drAt).toLocaleString("zh-TW", {
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit"
 })) + "）</b>" + '<div class="m">附件和簽名沒有暫存，送出前請重新上傳、簽名。<button class="btn ghost sm" onclick="cnDraftClear()">清除，重新填</button></div></div></div></div>' : "") + (P.vendor.commit ? "" : '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>環安衛還沒確認貴公司的承攬商安全衛生承諾書</b><div class="m">可以先申請，核准前會確認。</div></div></div></div>' + '<label class="cnagree"><input type="checkbox" id="caCommitDecl"' + (f.commitDeclared ? " checked" : "") + ' onchange="S.cpub.f.commitDeclared=this.checked"><span>本公司已上傳用印承諾書</span></label>' + '<div class="muted sm">還沒交的，請上傳簽名並蓋公司大小章的承諾書：</div>' + cnFilesBoxK("commitFiles", "caCommit", 2)) + cnCaseForm(P.form, f) + (P.form.self ? cnSelfMgr(P.form, f) : "") + cnFilesBox("caFiles", P.form) + cnAgree(P.form) + cnSigBox("施工負責人請簽全名") + cnPrivacy("apply") + cnOk("caBtn", "送審後要改，需由環安衛退回") + cnPrivNote("送出申請") + '<div id="caErr"></div>';
 bar('<button class="btn ghost" onclick="cnDraftPut(true)">' + ic("down", 18, 2.4) + '暫存</button><button class="btn off" id="caBtn" onclick="cnApplyGo()">' + ic("check", 22, 3) + "送出申請</button>");
 sigInit();
 if (!$("app").dataset.dr) {
  $("app").dataset.dr = "1";
  $("app").addEventListener("input", (function() {
   if (S.cpub && S.cpub.kind === "apply") cnDraftAuto();
  }));
 }
}

function cnSelfMgr(o, f) {
 return '<div class="sec">單位負責人<small>送出後會寄信請他簽名</small></div>' + ((o.mgrs || []).length ? '<div class="cwrap">' + o.mgrs.map((function(n) {
  return '<button type="button" class="chip' + (f.caMgr === n ? " on" : "") + '" data-raw="1" onclick="cnKeep();S.cpub.f.caMgr=' + jsq(n) + ";S.cpub.f.caMgrMail='';cnRedrawK()\">" + esc(n) + "</button>";
 })).join("") + "</div>" : "") + cnField("caMgr", "單位負責人姓名", f.caMgr, {
  max: 20
 }) + ((o.mgrs || []).indexOf(f.caMgr) >= 0 ? "" : cnField("caMgrMail", "單位負責人 Email", f.caMgrMail, {
  max: 80
 }));
}

function cnRedrawK() {
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

function cnApplyPeek() {
 var tax = cnV("caTax");
 if (!/^\d{8}$/.test(tax)) return toast("統一編號是 8 位數字", "err");
 cnBusy("caBtn", "查詢中…");
 cnPub("consPubApply", {
  peek: true,
  tax
 }).then((function(d) {
  if (d.ok) {
   S.cpub.vendor = {
    tax,
    name: d.name,
    commit: d.commit
   };
   window.scrollTo(0, 0);
   return render();
  }
  cnUnbusy("caBtn", "下一步");
  if (d.why === "taxInvalid") {
   $("caErr").innerHTML = errBox("統一編號不正確", "請再確認一次（8 位數字）");
   return;
  }
  cnToReg(tax);
 })).catch((function(e) {
  cnUnbusy("caBtn", "下一步");
  $("caErr").innerHTML = errBox("查不到", e.message);
 }));
}

function cnHash(kind) {
 try {
  history.replaceState(null, "", "#cons=" + kind + "&i=" + S.cpub.i);
 } catch (e) {}
}

function cnToReg(tax) {
 var P = S.cpub;
 S.cpub = {
  kind: "reg",
  i: P.i,
  form: P.form,
  f: {
   crTax: tax
  },
  fromApply: true,
  step: 0
 };
 cnHash("reg");
 window.scrollTo(0, 0);
 render();
}

function cnBackToApply(tax) {
 var P = S.cpub;
 S.cpub = {
  kind: "apply",
  i: P.i,
  form: P.form,
  f: {
   caTax: tax
  },
  step: 0,
  auto: true
 };
 cnHash("apply");
 window.scrollTo(0, 0);
 render();
}

var CN_BLD_OTHER = "其他位置";

function cnZones(o) {
 return ((o.site || {}).zone || []).reduce((function(a, z) {
  return a.concat(z[1]);
 }), []);
}

function cnAreaInit(o, f) {
 if (f.zones) return;
 var s = String(f.caAreaSel && f.caAreaSel !== "其他（自行填寫）" ? f.caAreaSel : f.caArea || ""), p = s.split("；");
 f.zones = cnZones(o).map((function(x) {
  return x[0];
 })).filter((function(n) {
  return p[0].indexOf(n) >= 0;
 }));
 f.caArea = f.zones.length ? p.slice(1).join("；") : s;
 f.caAreaSel = "";
 f.bld = !f.zones.length ? s ? CN_BLD_OTHER : "" : (o.site.zone.filter((function(z) {
  return z[1].some((function(x) {
   return x[0] === f.zones[0];
  }));
 }))[0] || [])[0];
}

function cnAreaPick(o, f) {
 cnAreaInit(o, f);
 var chip = function(on, txt, js) {
  return '<button type="button" class="chip' + (on ? " on" : "") + '" onclick="' + js + '">' + (on ? ic("check", 14, 3) : "") + esc(txt) + "</button>";
 };
 var row = function(g, mine, body) {
  var op = f.bld === g;
  return '<div class="cnzg' + (mine.length ? " has" : "") + '"><button type="button" aria-expanded="' + op + '" onclick="cnBld(' + jsq(g) + ')"><b>' + esc(g) + "</b><span>" + mine.map((function(x) {
   return "<i>" + esc(x) + "</i>";
  })).join("、") + "</span><em>" + (op ? "▴" : "▾") + "</em></button>" + (op && body ? '<div class="cwrap">' + body + "</div>" : "") + "</div>";
 };
 return '<label class="nl req" id="caZone">施工位置（可複選）</label><div class="cnzs">' + ((o.site || {}).zone || []).map((function(z) {
  return row(z[0], z[1].filter((function(x) {
   return f.zones.indexOf(x[0]) >= 0;
  })).map((function(x) {
   return x[0];
  })), z[1].map((function(x) {
   return chip(f.zones.indexOf(x[0]) >= 0, x[0], "cnZone(" + jsq(x[0]) + ")");
  })).join(""));
 })).join("") + row(CN_BLD_OTHER, [], "") + "</div>" + cnZones(o).filter((function(x) {
  return f.zones.indexOf(x[0]) >= 0;
 })).map((function(x) {
  return cnTip(x[0], x[1], x[2]);
 })).join("") + (f.zones.length || f.bld === CN_BLD_OTHER ? cnField("caArea", "詳細位置", f.caArea, {
  max: 40,
  ph: "例：1 樓入口左側的排風管"
 }) : "");
}

function cnTip(t, r, d) {
 return '<div class="cntip"><b>' + esc(t) + "</b>" + (r ? '<div><i class="r">危險</i><span>' + esc(r) + "</span></div>" : "") + '<div><i class="d">防護</i><span>' + esc(d) + "</span></div></div>";
}

function cnNoSpec() {
 S.cpub.f.spec = [];
 S.cpub.f.noSpec = true;
 cnRedraw();
}

function cnTips(map, sel) {
 var a = (sel || []).filter((function(k) {
  return map && map[k];
 }));
 if (!a.length) return "";
 return Array.isArray(map[a[0]]) ? a.map((function(k) {
  return cnTip(k, map[k][0], map[k][1]);
 })).join("") : cnTipRows(a.map((function(k) {
  return [ k, map[k] ];
 })));
}

function cnTipRows(a) {
 return a.length ? '<div class="cntip rows">' + a.map((function(x) {
  return "<div><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></div>";
 })).join("") + "</div>" : "";
}

function cnBld(b) {
 var f = S.cpub.f;
 f.bld = f.bld === b ? "" : b;
 cnRedraw();
}

function cnZone(n) {
 var a = S.cpub.f.zones.slice(), i = a.indexOf(n);
 if (i >= 0) a.splice(i, 1); else a.push(n);
 cnZoneSet(a);
}

function cnZoneSet(a) {
 var f = S.cpub.f, was = f.envA || [], env = (f.env || []).filter((function(x) {
  return was.indexOf(x) < 0;
 })), add = [];
 f.zones = a;
 cnZones(S.cpub.form).forEach((function(x) {
  if (a.indexOf(x[0]) >= 0) x[3].forEach((function(e) {
   if (env.indexOf(e) < 0 && add.indexOf(e) < 0) add.push(e);
  }));
 }));
 f.env = env.concat(add);
 f.envA = add;
 cnRedraw();
}

function cnAreaVal() {
 var f = S.cpub.f, z = f.zones || [], t = cnV("caArea");
 return z.length ? z.join("、") + (t ? "；" + t : "") : t;
}

var CN_OTH = "其他", CN_NONE = "沒有";

function cnOthQ(key, list, sel, id) {
 return cnChips(key, list, sel) + ((sel || []).indexOf(CN_OTH) >= 0 ? '<input class="field" id="' + id + '" maxlength="60" placeholder="請寫清楚" value="' + esc(S.cpub.f[id] || "") + '" oninput="S.cpub.f[' + jsq(id) + ']=this.value">' : "");
}

function cnOthOut(sel, id) {
 var t = cnV(id);
 return (sel || []).filter((function(x) {
  return x !== CN_OTH;
 })).concat((sel || []).indexOf(CN_OTH) >= 0 && t.length >= 2 ? [ "其他：" + t ] : []);
}

function cnOthIn(list, f, id) {
 return (list || []).map((function(x) {
  if (x.indexOf("其他：") !== 0) return x;
  f[id] = x.slice(3);
  return CN_OTH;
 }));
}

function cnToolQ(o, f) {
 var T = (o.site || {}).tool || [];
 if (!T.length) return "";
 var sel = f.tool = f.tool || [], on = T.filter((function(x) {
  return sel.indexOf(x[0]) >= 0;
 }));
 return '<label class="nl req">帶進廠的機具、材料（可複選）</label>' + cnOthQ("tool", T.map((function(x) {
  return x[0];
 })).concat([ CN_OTH, CN_NONE ]), sel, "caToolO") + cnTipRows(on) + cnToolMiss(o, f).map((function(s) {
  return '<div class="cnno"><b><span>' + esc(s) + '</span></b><div>您選的機具會用到這項作業，還沒勾。</div><button type="button" class="btn line sm" onclick="cnTog(\'spec\',' + jsq(s) + ')">加勾這項</button></div>';
 })).join("");
}

function cnAskList(o, f) {
 var w = $("caWork") ? cnV("caWork") : String(f.caWork || "");
 var lk = (o.site || {}).link || {}, need = (f.situ || []).map((function(x) {
  return lk[x];
 }));
 return ((o.site || {}).ask || []).filter((function(x) {
  return (f.spec || []).indexOf(x[1]) < 0 && (need.indexOf(x[1]) >= 0 || w.length >= 2 && new RegExp(x[0]).test(w));
 }));
}

function cnAskQ(o, f) {
 var L = cnAskList(o, f), A = f.ask = f.ask || {};
 if (!L.length) return "";
 return '<div class="cnno"><b><span>這項工程還要確認</span></b>' + L.map((function(x) {
  return '<label class="nl req">' + esc(x[2]) + '</label><div class="cwrap">' + [ "會", "不會" ].map((function(v) {
   var on = v === "不會" && A[x[1]];
   return '<button type="button" class="chip' + (on ? " on" : "") + '" onclick="cnAskA(' + jsq(x[1]) + "," + (v === "會") + ')">' + (on ? ic("check", 14, 3) : "") + v + "</button>";
  })).join("") + "</div>";
 })).join("") + "</div>";
}

function cnAskA(k, yes) {
 var f = S.cpub.f;
 if (yes) {
  f.ask[k] = false;
  f.noSpec = false;
  return cnTog("spec", k);
 }
 f.ask[k] = true;
 cnRedraw();
}

function cnAskDraw() {
 var e = $("cnAsk");
 if (e) {
  S.cpub.f.caWork = cnV("caWork");
  e.innerHTML = cnAskQ(S.cpub.form || (S.cpub.d || {}).form || {}, S.cpub.f);
 }
}

function cnToolMiss(o, f) {
 return ((o.site || {}).tool || []).filter((function(x) {
  return x[2] && (f.tool || []).indexOf(x[0]) >= 0 && (f.spec || []).indexOf(x[2]) < 0;
 })).map((function(x) {
  return x[2];
 })).filter((function(x, i, a) {
  return a.indexOf(x) === i;
 }));
}

function cnProtQ(o, f) {
 var T = (o.site || {}).spec || {}, pv = f.pv = f.pv || {};
 return (f.spec || []).filter((function(k) {
  return T[k];
 })).map((function(k) {
  var only = k === "其他作業", sel = pv[k] = pv[k] || (only ? [ CN_OTH ] : []), i = o.spec.indexOf(k);
  return '<div class="cntip cnpv" data-pv="' + esc(k) + '"><b>' + esc(k) + "</b>" + (T[k][0] ? '<div><i class="r">危險</i><span>' + esc(T[k][0]) + "</span></div>" : "") + '<label class="nl req">' + (only ? "做什麼、怎麼防護" : "您會做的防護措施（可複選）") + "</label>" + (only ? '<input class="field" id="caPv' + i + '" maxlength="60" value="' + esc(f["caPv" + i] || "") + '" oninput="S.cpub.f.caPv' + i + '=this.value">' : cnOthQ("pv." + k, T[k][1].split("；").concat([ CN_OTH ]), sel, "caPv" + i)) + "</div>";
 })).join("");
}

function cnSiteOut(f) {
 var o = S.cpub.form, prot = {};
 (f.spec || []).forEach((function(k) {
  prot[k] = cnOthOut((f.pv || {})[k], "caPv" + o.spec.indexOf(k));
 }));
 return {
  v: 2,
  tool: cnOthOut(f.tool, "caToolO"),
  need: f.need || [],
  prot,
  ask: cnAskList(o, f).map((function(x) {
   return x[1];
  })).filter((function(k) {
   return (f.ask || {})[k];
  }))
 };
}

function cnFormMiss(o, f, b, fix) {
 var m = [], add = function(x) {
  if (x) m.push(x);
 }, st = !!(o.site || {}).tool;
 add(b.work.length < 2 && "請填工程名稱");
 add(cnAreaBad(b));
 add((!b.start || !b.end) && "請填預計開工日與完工日");
 add(b.start && b.end && b.end < b.start && "完工日不能早於開工日");
 add(cnHzMiss(o, f, b.end));
 add(cnHzLate(o, f, b.start, b.end));
 if (st) {
  add((f.tool || []).indexOf(CN_OTH) >= 0 && cnV("caToolO").length < 2 && "機具選了「其他」，請寫是什麼");
  add(!(f.tool || []).length && "請選帶進廠的機具、材料");
  cnToolMiss(o, f).forEach((function(x) {
   add("您選的機具要加勾特殊作業：" + x);
  }));
  add(!(f.spec || []).length && !f.noSpec && "請選特殊作業，沒有就選「沒有特殊作業」");
  cnAskList(o, f).forEach((function(x) {
   add(!(f.ask || {})[x[1]] && "請回答：" + x[2]);
  }));
  (f.spec || []).forEach((function(k) {
   add((!b.site.prot[k].length || ((f.pv || {})[k] || []).indexOf(CN_OTH) >= 0 && cnV("caPv" + o.spec.indexOf(k)).length < 2) && "請填防護措施：" + k);
  }));
 }
 add((f.spec || []).indexOf("動火作業") >= 0 && !(f.hot || []).length && "請勾選動火方式");
 if (!fix) cnPmIn(o, f, b).forEach(add);
 if (st) add(!(f.env || []).length && "請選施工環境的危害");
 add(st && (f.env || []).indexOf("其他危害") >= 0 && b.note.length < 2 && "選了「其他危害」，請在備註寫清楚");
 add(!b.joint && "請回答：同一區域是否有員和員工或其他廠商同時作業");
 return m;
}

function cnPmIn(o, f, b) {
 b.permits = (f.spec || []).filter((function(t) {
  return (o.permit || []).indexOf(t) >= 0;
 })).map((function(t) {
  var p = (f.pm || {})[t] || {};
  return {
   type: t,
   dates: p.dates || [],
   start: p.start || b.start,
   end: p.end || b.end,
   from: p.from,
   to: p.to,
   area: p.area,
   desc: p.desc,
   lift: p.lift,
   checks: p.chk || [],
   x: p.x || {}
  };
 }));
 return b.permits.map((function(p) {
  if ((o.pmSameDay || []).indexOf(p.type) >= 0 && !p.dates.length) return p.type + "：請勾選作業日期";
  if (!p.from || !p.to) return p.type + "：請填起始與結束時間";
  return cnPmXMiss(o, p.type, p.x) || ((o.pmCheck[p.type] || []).some((function(x, k) {
   return !p.checks[k];
  })) ? p.type + "：注意事項還有沒勾的" : "");
 }));
}

function cnMissShow(m) {
 $("caErr").innerHTML = '<div class="cnno cnmiss"><b>還有 ' + m.length + " 項沒填好</b>" + m.map((function(x) {
  return '<button type="button" class="btn ghost sm" onclick="cnErrAt(\'apply\',' + jsq(x) + ')">' + esc(x) + "</button>";
 })).join("") + "</div>";
 cnBad("apply", m[0]);
}

function cnJointQ(v, fn) {
 return '<label class="nl req">' + (S.cpub && S.cpub.form && S.cpub.form.self ? "施工期間，同一區域是否有廠商同時作業？" : "施工期間，同一區域是否有員和員工或其他廠商同時作業？") + '</label><div class="cwrap">' + [ "是", "否" ].map((function(x) {
  return '<button type="button" class="chip' + (v === x ? " on" : "") + '" onclick="' + fn + "(" + jsq(x) + ')">' + (v === x ? ic("check", 14, 3) : "") + esc(x) + "</button>";
 })).join("") + "</div>" + '<div class="muted sm">有的話，開工前要召開協議組織會議。</div>';
}

function cnJoint(x) {
 cnKeep();
 S.cpub.f.joint = x;
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

function cnCaseForm(o, f, fix) {
 var ws = f.workers = f.workers || (fix ? [] : [ {
  name: "",
  id4: ""
 } ]);
 var spec = f.spec || [], pmT = fix ? [] : spec.filter((function(x) {
  return (o.permit || []).indexOf(x) >= 0;
 }));
 var T0 = o.site || {}, h = '<div class="sec">施工內容</div>' + cnField("caWork", "工程名稱", f.caWork, {
  change: "cnAskDraw()"
 }) + cnAreaPick(o, f) + '<div class="r2">' + cnField("caStart", "預計開工日", f.caStart, {
  type: "date",
  max: 10,
  change: "cnRedraw()"
 }) + cnField("caEnd", "預計完工日", f.caEnd, {
  type: "date",
  max: 10,
  change: "cnRedraw()"
 }) + "</div>" + cnHzForm(o, f) + cnToolQ(o, f) + '<label class="nl req">特殊作業（可複選）</label>' + cnChips("spec", o.spec, spec).replace(/<\/div>$/, "") + '<button type="button" class="chip' + (f.noSpec && !spec.length ? " on" : "") + '" onclick="cnNoSpec()">' + (f.noSpec && !spec.length ? ic("check", 14, 3) : "") + '沒有特殊作業</button></div><div id="cnAsk">' + cnAskQ(o, f) + "</div>" + cnProtQ(o, f) + (spec.indexOf("動火作業") >= 0 ? '<label class="nl req">動火方式</label>' + cnChips("hot", o.hot, f.hot) : "") + (pmT.length ? '<div class="cnno"><b>' + ic("warn", 16, 2.6) + " 您勾了「" + esc(pmT.join("、")) + "」</b>請在下面填作業許可，和申請一起送出。" + "有特殊作業請在開工前 " + (o.lateDays || 3) + " 天提出申請。</div>" + pmT.map((function(t) {
  return cnPmBlock(o, f, t);
 })).join("") : "") + (fix && spec.some((function(x) {
  return (o.permit || [ "動火作業", "吊掛作業", "局限空間作業", "高架作業" ]).indexOf(x) >= 0;
 })) ? '<div class="muted sm">新加勾的特殊作業，送出修改後請在案件頁按「申請特殊作業許可」。</div>' : "") + '<label class="nl req">施工環境的危害（依施工位置帶入，可增減）</label>' + cnChips("env", o.env, f.env) + cnTips(T0.env, f.env) + '<label class="nl">施工會產生的狀況</label>' + cnChips("situ", o.situ, f.situ) + cnTips(T0.situ, f.situ) + ((T0.need || []).length ? '<label class="nl">需要員和先配合的事</label>' + cnChips("need", T0.need, f.need) : "") + cnJointQ(f.joint, "cnJoint") + '<div class="sec">' + (fix ? "新增施工人員" : "施工人員") + "<small>一列一人；沒有身分證的外籍人員填居留證末 4 碼</small></div>" + '<div class="cnw cnwh"><span>姓名</span><span>身分證末 4 碼</span><span></span></div>' + ws.map((function(w, k) {
  return '<div class="cnw"><input class="field" data-wk="1" maxlength="20" placeholder="姓名" value="' + esc(w.name) + '" oninput="S.cpub.f.workers[' + k + '].name=this.value">' + '<input class="field" data-wk="1" inputmode="numeric" maxlength="4" placeholder="末4碼" value="' + esc(w.id4) + '" oninput="S.cpub.f.workers[' + k + "].id4=this.value.replace(/\\D/g,'')\">" + '<button type="button" class="rm" aria-label="刪除這一列" onclick="cnWk(' + k + ')">×</button></div>';
 })).join("") + '<button type="button" class="btn line" onclick="cnWk(-1)">' + ic("plus", 18, 2.6) + "新增一位施工人員</button>" + '<div class="muted sm">現場臨時多來的人：掃施工人員 QR，選「名單上沒有我」自己補上。</div>' + '<div class="sec">施工負責人（現場監督）</div>' + cnField("caSup", "姓名", f.caSup, {
  max: 20
 }) + cnField("caSupPhone", "手機", f.caSupPhone, {
  type: "tel",
  max: 30
 }) + cnField("caEmail", "Email（進度通知、QR 寄到這裡）", f.caEmail, {
  type: "email",
  max: 80,
  req: !!o.self,
  hint: o.self ? "" : "沒填就寄到建檔時的 Email"
 }) + '<label class="nl" for="caNote">備註</label><textarea class="field" id="caNote" maxlength="300" rows="2" oninput="S.cpub.f.caNote=this.value">' + esc(f.caNote || "") + "</textarea>";
 return h;
}

function cnPmBlock(o, f, t) {
 var pm = (f.pm = f.pm || {})[t] = f.pm[t] || {
  from: "08:00",
  to: "17:00",
  chk: []
 }, same = (o.pmSameDay || []).indexOf(t) >= 0, key = "pm." + t;
 var days = cnDays(f.caStart, f.caEnd), h = '<div class="cnpm"><h4>' + esc(t) + "許可</h4>";
 if (same) h += '<label class="nl req">作業日期（許可限當天，有作業的日子都勾，每天各一張）</label>' + (days.length ? cnChips(key + ".dates", days, pm.dates, days.map((function(d) {
  return md(d) + "（" + "日一二三四五六".charAt(new Date(d + "T00:00:00").getDay()) + "）";
 }))) : '<div class="muted sm">先填上面的開工日、完工日。</div>'); else h += '<div class="r2">' + cnPmF(t, "start", "作業開始日", pm.start || f.caStart, {
  type: "date",
  max: 10
 }) + cnPmF(t, "end", "作業結束日", pm.end || f.caEnd, {
  type: "date",
  max: 10
 }) + "</div>";
 h += '<div class="r2">' + cnPmF(t, "from", "起始時間", pm.from, {
  type: "time",
  max: 5
 }) + cnPmF(t, "to", "結束時間", pm.to, {
  type: "time",
  max: 5
 }) + "</div>" + cnPmF(t, "area", "作業區域（跟施工區域一樣可不填）", pm.area, {
  req: false,
  max: 80
 }) + cnPmF(t, "desc", "作業內容（跟工程名稱一樣可不填）", pm.desc, {
  req: false,
  max: 100
 });
 if (t === "局限空間作業") h += '<div class="muted sm">氣體測定（O2、LEL、H2S、CO）要在作業當天、進入前量，量完在案件頁填；合格才放行。</div>' + cnPmF(t, "lift", "關聯吊掛許可編號（需要吊掛才填）", pm.lift, {
  req: false,
  max: 20
 });
 h += cnPmX(o, t, pm.x = pm.x || {}, "S.cpub.f.pm[" + jsq(t) + "].x");
 h += '<label class="nl req">注意事項（逐項確認做得到才勾）</label>' + (o.pmCheck[t] || []).map((function(x, i) {
  return '<label class="cnagree" style="margin:6px 0"><input type="checkbox"' + (pm.chk[i] ? " checked" : "") + ' onchange="S.cpub.f.pm[' + jsq(t) + "].chk[" + i + ']=this.checked"><span>' + (i + 1) + ". <span>" + esc(x) + "</span></span></label>";
 })).join("") + '<button type="button" class="btn ghost sm" onclick="cnPmAll(' + jsq(t) + ')">全部都確認了</button></div>';
 return h;
}

function cnPmX(o, t, v, path) {
 return ((o.pmX || {})[t] || []).map((function(x) {
  return '<label class="nl req">' + esc(x[1]) + '</label><input class="field" data-pmx="' + x[0] + '" maxlength="60" placeholder="' + esc(x[2]) + '" value="' + esc(v[x[0]] || "") + '" oninput="' + path + "[" + jsq(x[0]) + ']=this.value">';
 })).join("");
}

function cnPmXMiss(o, t, v) {
 var m = ((o.pmX || {})[t] || []).filter((function(x) {
  return String((v || {})[x[0]] || "").trim().length < 2;
 }))[0];
 return m ? t + "：請填「" + m[1] + "」" : "";
}

function cnPmF(t, k, label, val, o) {
 o = o || {};
 return '<label class="nl' + (o.req === false ? "" : " req") + '">' + esc(label) + '</label><input class="field" data-wk="1" ' + (o.type ? 'type="' + o.type + '" ' : "") + 'maxlength="' + (o.max || 60) + '" value="' + esc(val || "") + '" ' + 'oninput="S.cpub.f.pm[' + jsq(t) + "][" + jsq(k) + ']=this.value">';
}

function cnPmAll(t) {
 var o = S.cpub.form || S.cpub.d;
 S.cpub.f.pm[t].chk = (o.pmCheck[t] || []).map((function() {
  return true;
 }));
 cnRedraw();
}

function cnDays(a, b) {
 if (!/^\d{4}-\d{2}-\d{2}$/.test(a || "") || !/^\d{4}-\d{2}-\d{2}$/.test(b || "") || b < a) return [];
 var out = [], d = new Date(a + "T00:00:00"), e = new Date(b + "T00:00:00");
 while (d <= e && out.length < 62) {
  out.push(ymd(d));
  d.setDate(d.getDate() + 1);
 }
 return out;
}

function cnWk(k) {
 var ws = S.cpub.f.workers;
 cnKeep();
 if (k === -2) {
  var y0 = window.scrollY;
  render();
  return window.scrollTo(0, y0);
 }
 if (k < 0) ws.push({
  name: "",
  id4: ""
 }); else {
  ws.splice(k, 1);
  if (!ws.length && !S.cpub.fix) ws.push({
   name: "",
   id4: ""
  });
 }
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

function cnFilesBox(id, o) {
 return cnFilesBoxK("files", id, o && o.fileMax || 3);
}

function cnFilesBoxK(key, id, max) {
 var fs = S.cpub.f[key] = S.cpub.f[key] || [];
 var o = {
  fileMax: max
 };
 return (key === "files" ? '<div class="sec">附件<small>施工計畫書、證照等（選填，最多 ' + (o.fileMax || 3) + " 個，每個 8MB 以內）</small></div>" : "") + (fs.length ? '<div class="card">' + fs.map((function(x, i) {
  return '<div class="cnfile"><span>' + esc(x.name) + '</span><button type="button" class="btn ghost sm" onclick="S.cpub.f[' + jsq(key) + "].splice(" + i + ',1);cnRedraw()">移除</button></div>';
 })).join("") + "</div>" : "") + (fs.length < (o.fileMax || 3) ? '<label class="btn line" for="' + id + '">' + ic("plus", 18, 2.6) + '選擇檔案</label><input type="file" id="' + id + '" data-key="' + key + '" data-max="' + (o.fileMax || 3) + '" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx,.xls,.xlsx" style="display:none" onchange="cnFilesAdd(this)">' : "");
}

function cnFilesAdd(el) {
 var fs = S.cpub.f[el.dataset.key || "files"], max = Number(el.dataset.max) || 3, list = [].slice.call(el.files || []);
 var left = list.slice(0, Math.max(0, max - fs.length));
 if (list.length > left.length) toast("附件最多 " + max + " 個", "err");
 var n = left.length;
 if (!n) return;
 left.forEach((function(file) {
  if (file.size > 8 * 1048576) {
   toast(file.name + " 超過 8MB", "err", 4e3);
   if (! --n) cnRedraw();
   return;
  }
  var rd = new FileReader;
  rd.onload = function() {
   fs.push({
    name: file.name,
    type: file.type,
    data: String(rd.result).split(",")[1]
   });
   if (! --n) cnRedraw();
  };
  rd.onerror = function() {
   toast("讀不到 " + file.name, "err");
   if (! --n) cnRedraw();
  };
  rd.readAsDataURL(file);
 }));
}

function cnDuty(d, only) {
 if (!d) return "";
 return d.list.filter((function(s) {
  return !only || only.indexOf(s.k) >= 0;
 })).map((function(s) {
  return '<div class="cnno"><b>' + esc(s.t) + "</b><ul>" + s.x.map((function(x) {
   return "<li>" + esc(x) + "</li>";
  })).join("") + "</ul></div>";
 })).join("") + (d.fine.length ? '<div class="cnno"><b>罰則（從工程款扣）</b><div class="cnfine">' + d.fine.map((function(x) {
  return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>";
 })).join("") + "</div></div>" : "");
}

function cnAgree(o) {
 var vend = !(o || {}).self;
 return '<div class="sec">' + (vend ? "權利義務與罰則" : "施工安全衛生規定") + "<small>請看完再簽名</small></div>" + '<div class="cnno"><b>施工安全衛生規定</b><ul><li>進廠換證登記、配戴識別證；只能在指定吸菸區抽菸</li><li>依作業穿戴安全帽、安全鞋與防護具</li>' + "<li>動火、吊掛、局限空間、高架作業須申請許可，核准後才能作業</li><li>進場當天先參加工具箱會議；發生異常立即停工並通知員和承辦人員</li></ul></div>" + cnDuty((o || {}).duty) + '<label class="cnagree"><input type="checkbox" id="caAgree"' + (S.cpub.f.agree ? " checked" : "") + ' onchange="S.cpub.f.agree=this.checked"><span>' + (vend ? "我已閱讀上面的規定、責任與罰則，會告訴每位施工人員並要求遵守" : "我已閱讀，並會要求施工人員遵守員和工業施工安全衛生規定") + "</span></label>";
}

function cnSigBox(t) {
 return '<div class="h2" style="margin-top:14px">' + esc(t) + "</div>" + sigPad();
}

function cnCaseBody() {
 var f = S.cpub.f;
 return {
  work: cnV("caWork"),
  area: cnAreaVal(),
  joint: f.joint || "",
  hz: cnHzBody(f),
  start: cnV("caStart"),
  end: cnV("caEnd"),
  spec: f.spec || [],
  hot: f.hot || [],
  situ: f.situ || [],
  env: f.env || [],
  site: cnSiteOut(f),
  workers: (f.workers || []).map((function(w) {
   return {
    name: String(w.name || "").trim(),
    id4: String(w.id4 || "").trim()
   };
  })),
  sup: cnV("caSup"),
  supPhone: cnV("caSupPhone"),
  email: cnV("caEmail"),
  note: cnV("caNote"),
  files: f.files || []
 };
}

function cnAreaBad(b) {
 var f = S.cpub.f, z = (f.zones || []).length;
 if (!z && f.bld !== CN_BLD_OTHER) return "請選施工位置";
 if (cnV("caArea").length < 2) return "請寫詳細位置";
 return b.area.length > 80 ? "詳細位置太長，請縮短或少選幾區" : "";
}

function cnApplyGo() {
 cnMailFix("caEmail");
 cnKeep();
 var b = cnCaseBody(), f = S.cpub.f, o = S.cpub.form;
 if (o.self) {
  b.mgr = cnV("caMgr");
  b.mgrMail = $("caMgrMail") ? cnV("caMgrMail") : "";
 }
 b.tax = S.cpub.vendor.tax;
 b.agree = !!($("caAgree") && $("caAgree").checked);
 b.commitDeclared = !!f.commitDeclared;
 b.commitFiles = f.commitFiles || [];
 var bad = function(m) {
  cnBad("apply", m);
 }, m = cnFormMiss(o, f, b), add = function(x) {
  if (x) m.push(x);
 };
 add(!b.workers.some((function(w) {
  return w.name;
 })) && "請至少填一位施工人員");
 var wbad = b.workers.filter((function(w) {
  return (w.name || w.id4) && !/^\d{4}$/.test(w.id4);
 }))[0];
 add(wbad && (wbad.name || "施工人員") + " 的身分證末 4 碼請填 4 位數字");
 add(!b.sup && "請填施工負責人姓名");
 add(String(b.supPhone || "").replace(/\D/g, "").length < 8 && "請填施工負責人手機");
 add(o.self && !/@/.test(b.email) && "請填申請人的 Email");
 add(o.self && !b.mgr && "請填單位負責人姓名");
 add(o.self && $("caMgrMail") && !/@/.test(b.mgrMail) && "請填單位負責人的 Email");
 add(!S.cpub.vendor.commit && !b.commitDeclared && !b.commitFiles.length && "請勾「建檔時已提交承諾書」或上傳承諾書");
 add(!b.agree && "請勾選已閱讀施工安全衛生規定");
 add(!SIG.drawn && "施工負責人請簽名");
 if (m.length) return cnMissShow(m);
 $("caErr").innerHTML = "";
 if (!cnOkChk()) return;
 b.image = sigExport();
 if (!b.image) return bad("簽名太小，請簽大一點");
 b.op = f.op = f.op || newId();
 cnBusy("caBtn", b.files.length ? "上傳中…（有附件會久一點）" : "送出中…");
 cnPub("consPubApply", b).then((function(d) {
  cnDraftDel();
  S.cpub.done = d;
  window.scrollTo(0, 0);
  render();
 })).catch((function(e) {
  $("caErr").innerHTML = errBox("沒有送出", e.message);
  cnUnbusy("caBtn", "再送一次");
  cnErrAt("apply", e.message);
 }));
}

function cnQrPair(d, wUrl, hUrl, showH) {
 return '<div class="cnqrbox"><h4>① 施工人員簽名</h4><div class="muted sm">每人用自己的手機掃，看完危害告知後簽名。</div>' + '<div class="cnqr">' + meetQrSvg(wUrl, 220) + '</div><button class="btn" onclick="shareLink(' + jsq("員和工業施工人員簽名（" + d.id + "）：每個人點連結，看完危害告知後簽名") + "," + jsq(wUrl) + ')">' + ic("share", 18, 2.4) + "傳連結給施工人員</button>" + '<div class="btns"><button class="btn ghost" onclick="cnQrImg(' + jsq(wUrl) + "," + jsq("施工人員簽名QR_" + d.id) + ')">' + ic("share", 18, 2.4) + "分享 QR 圖</button>" + '<button class="btn ghost" onclick="copyText(' + jsq(wUrl) + "," + jsq("已複製") + ')">' + ic("copy", 18, 2.2) + "複製連結</button></div></div>" + (showH ? '<div class="cnqrbox"><h4>' + (d.self ? "② 單位負責人簽名" : "② 員和承辦人員簽名") + '</h4><div class="muted sm">' + (d.self ? "已寄信給單位負責人，簽完自動送審。" : "請負責這件工程的員和人員簽名，簽完自動送審。") + '</div><div class="cnqr">' + meetQrSvg(hUrl, 220) + "</div>" + '<div class="btns r3"><button class="btn ghost" onclick="cnQrImg(' + jsq(hUrl) + "," + jsq("承辦人員簽名QR_" + d.id) + ')">' + ic("share", 18, 2.4) + "分享 QR 圖</button>" + '<button class="btn ghost" onclick="shareLink(' + jsq("員和工業施工申請・承辦人員簽名（" + d.id + "）") + "," + jsq(hUrl) + ')">' + ic("share", 18, 2.4) + "傳連結</button>" + '<button class="btn ghost" onclick="copyText(' + jsq(hUrl) + "," + jsq("已複製") + ')">' + ic("copy", 18, 2.2) + "複製</button></div></div>" : "");
}

function cnQrImg(url, name) {
 if (!window.qrcode) return toast("QR 元件沒有載入", "err");
 var q = qrcode(0, "M");
 q.addData(url);
 q.make();
 var n = q.getModuleCount(), cell = 10, pad = 40, w = n * cell + pad * 2, cv = document.createElement("canvas"), x = cv.getContext("2d");
 cv.width = w;
 cv.height = w + 70;
 x.fillStyle = "#fff";
 x.fillRect(0, 0, cv.width, cv.height);
 x.fillStyle = "#000";
 for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect(pad + c * cell, pad + r * cell, cell, cell);
 x.font = "bold 30px sans-serif";
 x.textAlign = "center";
 x.fillText(name.replace(/_/g, "　"), w / 2, w + 40);
 cv.toBlob((function(blob) {
  var file = new File([ blob ], name + ".png", {
   type: "image/png"
  });
  if (navigator.canShare && navigator.canShare({
   files: [ file ]
  })) navigator.share({
   files: [ file ],
   title: name,
   text: url
  }).catch((function() {})); else {
   var a = document.createElement("a");
   a.href = URL.createObjectURL(blob);
   a.download = name + ".png";
   document.body.appendChild(a);
   a.click();
   setTimeout((function() {
    a.remove();
   }), 3e3);
   toast("QR 圖已存到手機，可以傳到 LINE", "ok");
  }
 }), "image/png");
}

function cnApplyDone() {
 var d = S.cpub.done;
 $("app").innerHTML = cnStCard("ok", "申請已送出（" + d.id + "）", (d.status === "暫緩－文件不齊" ? "承諾書用印檔上傳、環安衛確認後才會進入審核；施工人員可以先簽名。" : "兩組 QR 與案件連結也已寄到您的 Email。") + (d.hzLate ? "<br>注意：須通報的危險作業，開工日距今不到 5 個工作天。" : d.late ? "<br>注意：有特殊作業，開工日距今不到 3 天。" : "")) + '<div class="sec">接下來</div><div class="cnno"><b>請施工人員簽名（下面 ① 的 QR）</b>' + esc("每人用自己的手機掃 ① 簽名。") + "<br>" + esc(d.self ? "單位負責人會收到信，審核結果會寄到 Email。" : "再把 ② 傳給負責的員和人員，審核結果會寄到 Email。") + "</div>" + '<div class="card"><div class="kv"><span>案件編號</span><b>' + esc(d.id) + "</b></div>" + (d.self ? "" : '<div class="muted sm">貴公司全部案件：員和環安衛系統登入頁按「承攬商登入」，帳號＝統一編號 ' + esc(d.tax) + "、登入碼＝建檔時寄到 Email 的 6 碼。</div>") + "</div>" + (d.permits && d.permits.length ? '<div class="sec">特殊作業許可（已一起送出）</div><div class="card">' + d.permits.map((function(x) {
  return '<div class="cnwk"><span>' + esc(x.type + "・" + x.start + (x.end !== x.start ? "～" + x.end.slice(5) : "")) + "</span>" + pill(CN_PM_PILL[x.status] || "na", "", x.status) + "</div>";
 })).join("") + (d.permits.some((function(x) {
  return x.status === "待測定";
 })) ? '<div class="muted sm">局限空間：作業當天進入前，在案件頁填氣體測定值，合格才放行。</div>' : "") + "</div>" : "") + cnQrPair(d, d.workerUrl, d.handlerUrl, true) + '<div class="sec">案件連結<small>看進度、出 QR、提交審核、補件都用這個</small></div>' + '<div class="btns"><button class="btn" onclick="location.hash=' + jsq(d.caseUrl.split("#")[1]) + ';location.reload()">' + ic("arrow", 18, 2.4) + "打開案件頁</button>" + '<button class="btn ghost" onclick="shareLink(' + jsq("員和工業施工申請案件連結（" + d.id + "）") + "," + jsq(d.caseUrl) + ')">' + ic("share", 18, 2.4) + "傳給自己</button></div>" + (d.self ? "" : cnFlow(2));
 bar("");
}

function cnCase() {
 var P = S.cpub;
 setTitle("施工申請進度");
 if (!P.d || P.reload) {
  P.reload = false;
  if (!P.d) $("app").innerHTML = loading("讀取案件…");
  cnPub("consPubCase").then((function(d) {
   P.d = d;
   if (d.caseToken && !P.c) P.c = d.caseToken;
   render();
  })).catch(cnFail);
  return;
 }
 var d = P.d;
 cnHero(d.vendor, d.id + "・" + d.work);
 if (P.fix) return cnFixForm();
 if (P.pm) return cnPmForm();
 var left = d.workers.filter((function(w) {
  return !w.signed;
 }));
 var h = (P.vs || P.demo ? "<button class=\"btn ghost\" onclick=\"S.cpub={kind:'vhome',vs:S.cpub.vs,demo:S.cpub.demo,d:S.cpub.demo?S.cpub.demo.home:null,f:{},tab:'c'};render()\">" + ic("back", 18, 2.4) + "回我的案件</button>" : "") + '<div class="card"><div class="kv"><span>狀態</span><b>' + pill(CN_ST_PILL[d.status] || "na", "", d.status) + "</b></div>" + (d.comment && [ "補件退回", "已駁回", "已取消" ].indexOf(d.status) >= 0 ? '<div class="box bad"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>環安衛意見</b><div class="m">' + esc(d.comment).replace(/\n/g, "<br>") + "</div></div></div></div>" : "") + '<div class="kv"><span>工程</span><b>' + esc(d.work) + '</b></div><div class="kv"><span>區域</span><b>' + esc(d.area) + "</b></div>" + (d.joint ? '<div class="kv"><span>共同作業</span><b>' + esc(d.joint === "是" ? "有（開工前召開協議組織會議）" : "無") + "</b></div>" : "") + '<div class="kv"><span>期間</span><b>' + esc(d.start + " ～ " + d.end) + '</b></div><div class="kv"><span>特殊作業</span><b>' + esc(d.spec) + "</b></div>" + '<div class="kv"><span>員和承辦</span><b>' + esc(d.handler) + (d.handlerSigned ? "（已簽）" : "") + "</b></div></div>" + cnProgress(d);
 if ([ "已核准", "已駁回", "已取消" ].indexOf(d.status) < 0) h += '<div class="sec">還要做的事</div><div class="card">' + d.todo.map((function(t) {
  return '<div class="cntd"><i class="' + (t.done ? "y" : "n") + '">' + (t.done ? "✓" : "!") + "</i><span><b>" + esc(t.label) + "</b>" + (t.note ? "<small>" + esc(t.note) + "</small>" : "") + "</span></div>";
 })).join("") + "</div>";
 if (d.pmMissing && d.pmMissing.length && [ "施工人員簽名中", "補件退回", "暫緩－文件不齊" ].indexOf(d.status) >= 0) h += '<div class="box bad"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>「' + esc(d.pmMissing.join("、")) + '」還沒申請作業許可</b><div class="m">申請了特殊作業就要有許可單，沒有不能提交審核。' + (d.canPermit ? '<button class="btn sm" onclick="cnPmStart()">' + ic("plus", 16, 2.6) + "現在申請</button>" : "") + "</div></div></div></div>";
 h += cnHzVendor(d);
 if (d.canSubmit) h += cnOk("cnSubBtn") + '<button class="btn off" id="cnSubBtn" onclick="cnPubSubmit()">' + ic("up", 20, 2.6) + "提交審核</button>";
 if (d.status === "已核准") h += cnStCard("ok", "", "已核准，施工期間可進場。進場當天請先參加工具箱會議；入廠施工許可證等文件已寄到 Email。");
 h += '<div class="sec">施工人員簽名 ' + d.wSigned + "/" + d.workers.length + '<button class="btn ghost sm" onclick="S.cpub.reload=true;render()">' + ic("refresh", 16, 2.4) + '更新</button></div><div class="card">' + d.workers.map((function(w) {
  return '<div class="cnwk"><span>' + esc(w.name) + (w.extra ? ' <small class="muted">現場補充</small>' : "") + "</span><span>" + (w.signed ? pill("ok", "check", "已簽 " + w.at) : pill("warn", "", "未簽")) + (w.signed && d.canReset ? ' <button class="btn ghost sm" onclick="cnWkReset(' + w.seq + "," + jsq(w.name) + ')" aria-label="刪除簽名重簽">✕</button>' : "") + "</span></div>";
 })).join("") + "</div>";
 if (d.canQr) h += '<div class="sec">掃碼簽名</div>' + cnQrPair(d, d.workerUrl, d.handlerUrl, !d.handlerSigned);
 if (d.canFix) h += '<button class="btn ' + (d.status === "補件退回" ? "" : "line") + '" onclick="cnFixStart()">' + ic("pen", 18, 2.4) + (d.status === "補件退回" ? "補件後重新送出" : "修改申請內容、增減施工人員") + "</button>";
 if (d.pmTypes.length) {
  h += '<div class="sec">特殊作業許可<small>' + esc(d.pmTypes.join("、")) + "：核准才能作業</small></div>" + cnPmList(d.permits, false);
  if (d.canPermit) h += '<button class="btn line" onclick="cnPmStart()">' + ic("plus", 18, 2.6) + "再申請特殊作業許可（加作業日）</button>";
 }
 h += '<div class="sec">附件</div><div class="card">' + (d.files.length ? d.files.map((function(x) {
  return '<div class="cnfile"><span>' + esc(x.name) + '</span><small class="muted">' + esc(String(x.at || "").slice(5)) + "</small></div>";
 })).join("") : '<div class="muted">沒有附件</div>') + (d.canAttach ? cnFilesBox("cnAtt", d.form) + (S.cpub.f.files && S.cpub.f.files.length ? '<button class="btn" id="cnAttBtn" onclick="cnAttachGo()">' + ic("up", 18, 2.6) + "上傳 " + S.cpub.f.files.length + " 個附件</button>" : "") : "") + "</div>";
 if (d.docs && d.docs.length) h += '<div class="sec">核准文件<small>入廠施工許可證等，施工期間請備查</small></div><div class="card">' + d.docs.map((function(x) {
  return '<div class="cnfile"><span>' + esc(x.name) + '</span><button class="btn ghost sm" onclick="cnDocGet(' + jsq(x.id) + ')">' + ic("down", 16, 2.4) + "下載</button></div>";
 })).join("") + "</div>";
 var rk = cnRiskFor(d.spec + "、" + (d.env || ""));
 if (rk.length) h += '<div class="sec">本案相關的高風險作業<small>點開看主要危害與一定要做的防護</small></div>' + cnRiskList(rk);
 h += cnTipBox(d) + '<div class="sec">危害告知<small>施工人員簽名前會看到的內容</small></div>' + d.notice.map((function(s) {
  return '<div class="cnno"><b>' + esc(s.t) + "</b><ul>" + s.x.map((function(x) {
   return "<li>" + esc(x) + "</li>";
  })).join("") + "</ul></div>";
 })).join("");
 $("app").innerHTML = h + '<div id="cnErr"></div>';
 bar("");
 clearTimeout(cnCase.t);
 if (d.canQr) cnCase.t = setTimeout((function() {
  var Q = S.cpub;
  if (Q && Q.kind === "case" && !Q.fix && !Q.pm && !(Q.f.files && Q.f.files.length) && !document.hidden) {
   Q.reload = true;
   var y = window.scrollY;
   render();
   window.scrollTo(0, y);
  }
 }), 3e4);
}

function cnPubSubmit() {
 if (!cnOkChk()) return;
 cnBusy("cnSubBtn", "提交中…");
 cnPub("consPubSubmit").then((function() {
  toast("已提交審核，環安衛審核後會寄 Email 通知", "ok", 4500);
  S.cpub.reload = true;
  render();
 })).catch((function(e) {
  $("cnErr").innerHTML = errBox("沒有提交", e.message);
  cnUnbusy("cnSubBtn", "提交審核");
 }));
}

function cnWkReset(seq, name) {
 if (!askOk("刪除「" + name + "」的簽名？刪除後他要重新掃碼簽名。", cnWkReset, arguments, true)) return;
 cnPub("consPubWorkerReset", {
  seq
 }).then((function() {
  toast("已刪除，請他重新掃碼簽名", "ok");
  S.cpub.reload = true;
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnAttachGo() {
 cnBusy("cnAttBtn", "上傳中…");
 cnPub("consPubAttach", {
  files: S.cpub.f.files
 }).then((function(r) {
  S.cpub.f.files = [];
  toast("已上傳 " + r.files + " 個附件", "ok");
  S.cpub.reload = true;
  render();
 })).catch((function(e) {
  $("cnErr").innerHTML = errBox("沒有上傳", e.message);
  btnBack("cnAttBtn");
 }));
}

function cnFixStart() {
 var d = S.cpub.d;
 S.cpub.f = {
  caWork: d.work,
  caArea: d.area,
  joint: d.joint || "",
  caStart: d.start,
  caEnd: d.end,
  spec: d.specRaw.slice(),
  hot: d.hotRaw.slice(),
  situ: d.situRaw.slice(),
  env: d.envRaw.slice(),
  tool: ((d.site || {}).tool || []).slice(),
  need: ((d.site || {}).need || []).slice(),
  caSup: d.sup,
  caSupPhone: d.supPhone,
  caEmail: d.email,
  caNote: d.note,
  workers: [],
  files: []
 };
 if (d.hz && d.hz.ans) {
  S.cpub.f.hz = JSON.parse(JSON.stringify(d.hz.ans));
  S.cpub.f.hz.have = JSON.parse(JSON.stringify(d.hz.have || {}));
 }
 S.cpub.f.hzForce = d.hz && d.hz.force || [];
 S.cpub.f.hzForce.forEach((function(k) {
  S.cpub.f.hz = S.cpub.f.hz || {};
  S.cpub.f.hz[k] = Object.assign({}, S.cpub.f.hz[k], {
   a: "有"
  });
 }));
 var F = S.cpub.f, pr = (d.site || {}).prot || {};
 F.tool = cnOthIn(F.tool, F, "caToolO");
 F.noSpec = !F.spec.length;
 F.pv = {};
 F.ask = {};
 ((d.site || {}).ask || []).forEach((function(k) {
  F.ask[k] = true;
 }));
 F.spec.forEach((function(k) {
  if (pr[k] && pr[k].length) F.pv[k] = cnOthIn(pr[k], F, "caPv" + d.form.spec.indexOf(k));
 }));
 S.cpub.fix = true;
 S.cpub.form = Object.assign({
  lateDays: 3
 }, d.form);
 S.cpub.keep = d.workers.map((function(w) {
  return w.seq;
 }));
 window.scrollTo(0, 0);
 render();
}

function cnFixForm() {
 var P = S.cpub, f = P.f;
 var kept = P.d.workers.filter((function(w) {
  return P.keep.indexOf(w.seq) >= 0;
 }));
 var back = P.d.status === "補件退回" && P.d.comment;
 $("app").innerHTML = (back ? '<div class="box bad"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>環安衛要您補正</b><div class="m">' + esc(P.d.comment).replace(/\n/g, "<br>") + "</div></div></div></div>" : "") + '<div class="muted">改完按「送出修改」。改了期間、區域或特殊作業，員和承辦人員要重新簽名。</div>' + '<div class="sec">已登記的施工人員<small>按 × 移除；已簽名的保留簽名</small></div><div class="card">' + (kept.length ? kept.map((function(w) {
  return '<div class="cnwk"><span>' + esc(w.name) + (w.signed ? "（已簽）" : "") + '</span><button type="button" class="rm btn ghost sm" onclick="cnKeepRm(' + w.seq + ')">×</button></div>';
 })).join("") : '<div class="muted">（都移除了）</div>') + "</div>" + cnCaseForm(P.form, f, true) + cnFilesBox("caFiles", P.form) + cnSigBox("換了施工負責人才需要簽名（沒換可以不簽）") + cnOk("caBtn") + '<div id="caErr"></div>';
 bar('<button class="btn ghost" onclick="cnFixCancel()">取消</button><button class="btn off" id="caBtn" onclick="cnFixGo()">' + ic("check", 22, 3) + "送出修改</button>");
 sigInit();
}

function cnFixCancel() {
 if (!askOk("放棄這次修改？", cnFixCancel, arguments, true)) return;
 S.cpub.fix = false;
 render();
}

function cnKeepRm(seq) {
 var k = S.cpub.keep.indexOf(seq);
 if (k >= 0) S.cpub.keep.splice(k, 1);
 cnWk(-2);
}

function cnFixGo() {
 cnKeep();
 var b = cnCaseBody();
 b.keep = S.cpub.keep;
 var m = cnFormMiss(S.cpub.form, S.cpub.f, b, true);
 if (m.length) return cnMissShow(m);
 if (SIG.drawn) {
  b.image = sigExport();
  if (!b.image) return toast("簽名太小，請簽大一點", "err");
 }
 if (!cnOkChk()) return;
 cnBusy("caBtn", "送出中…");
 cnPub("consPubFix", b).then((function(r) {
  S.cpub.fix = false;
  S.cpub.f = {};
  S.cpub.reload = true;
  window.scrollTo(0, 0);
  render();
  toast((r.handlerReSign ? "已送出；內容有改，員和承辦人員會重新簽名" : "已送出修改") + (r.needPermit && r.needPermit.length ? "。請申請「" + r.needPermit.join("、") + "」許可" : ""), "ok", 5e3);
 })).catch((function(e) {
  $("caErr").innerHTML = errBox("沒有送出", e.message);
  cnUnbusy("caBtn", "再送一次");
 }));
}

function cnLangBar() {
 return typeof I18N !== "undefined" && I18N.picker ? '<div class="cnlang">' + I18N.picker() + "</div>" : "";
}

function cnWkKey() {
 return "cons_wk:" + S.cpub.w.slice(0, 16);
}

function cnWkGet() {
 try {
  var o = JSON.parse(localStorage.getItem(cnWkKey()) || "null");
  return o && Date.now() - o.t < 7 * 864e5 ? o : null;
 } catch (e) {
  return null;
 }
}

function cnWkPut(o) {
 try {
  if (o) {
   o.t = Date.now();
   localStorage.setItem(cnWkKey(), JSON.stringify(o));
  } else localStorage.removeItem(cnWkKey());
  return true;
 } catch (e) {
  return false;
 }
}

function cnSign() {
 var P = S.cpub;
 setTitle("施工人員簽名");
 if (!P.d || P.reload) {
  P.reload = false;
  $("app").innerHTML = loading("讀取中…");
  cnPub("consPubWorkerOpen").then((function(d) {
   P.d = d;
   render();
  })).catch(cnFail);
  return;
 }
 var d = P.d;
 cnHero(d.vendor, d.work + "・" + d.area);
 if (P.done) {
  $("app").innerHTML = cnStCard("ok", P.done + "，簽名完成", "謝謝您。施工時請遵守安全規定；有任何異常立即停工並通知員和承辦人員。") + '<button class="btn ghost" onclick="S.cpub={kind:\'sign\',w:S.cpub.w,f:{}};render()">換下一位施工人員簽</button>';
  bar("");
  return;
 }
 var pend = cnWkGet();
 if (pend && !P.seq && !P.other) {
  $("app").innerHTML = cnStCard("warn", "這支手機有一份還沒送出的簽名", esc(pend.nm) + "（" + new Date(pend.t).toLocaleString() + "）") + '<button class="btn" id="csBtn" onclick="cnWkResend()">' + ic("up", 20, 2.6) + '送出這份簽名</button><button class="btn ghost" onclick="cnWkPut(null);render()">不是我，清除</button><div id="csErr"></div>';
  bar("");
  return;
 }
 if (!P.seq && !P.other) {
  var left = d.workers.filter((function(w) {
   return !w.signed;
  }));
  $("app").innerHTML = cnLangBar() + '<div class="steps"><div class="cur"><i></i><span>1 選您的名字</span></div><div><i></i><span>2 危害告知・簽名</span></div></div>' + (left.length ? '<div class="list">' + left.map((function(w) {
   return '<button class="li" onclick="S.cpub.seq=' + w.seq + ";S.cpub.nm=" + jsq(w.name) + ";S.cpub.supOk=" + (w.sup ? "true" : "false") + ';S.cpub.f.useSup=null;render()"><span class="mn"><span class="nm">' + esc(w.name) + "</span></span>" + ic("chev", 18, 2.6) + "</button>";
  })).join("") + "</div>" : '<div class="empty">名單上的施工人員都簽好了</div>') + '<button class="btn line" onclick="S.cpub.other=true;S.cpub.nm=\'\';render()">' + ic("plus", 18, 2.6) + "名單上沒有我（現場臨時人員）</button>";
  bar("");
  return;
 }
 var notice = '<div class="cnno"><b>本次施工</b><ul><li>期間：' + esc(d.start + " ～ " + d.end) + "</li><li>特殊作業：" + esc(d.spec) + "</li>" + (d.env ? "<li>環境危害：" + esc(d.env) + "</li>" : "") + (d.situ ? "<li>可能狀況：" + esc(d.situ) + "</li>" : "") + "</ul></div>" + cnTipBox(d) + cnHzBrief(d.hz) + d.notice.map((function(s) {
  return '<div class="cnno"><b>' + esc(s.t) + "</b><ul>" + s.x.map((function(x) {
   return "<li>" + esc(x) + "</li>";
  })).join("") + "</ul></div>";
 })).join("") + cnDuty(d.duty, [ "right" ]);
 $("app").innerHTML = cnLangBar() + '<div class="steps"><div class="done"><i></i><span>' + ic("check", 14, 3.2) + esc(P.other ? "現場補充" : P.nm) + '</span></div><div class="cur"><i></i><span>2 危害告知・簽名</span></div></div>' + (P.other ? cnField("csName", "您的姓名", P.f.csName, {
  max: 20,
  hint: "名單上有您的名字請按「不是我」回上一步從名單選"
 }) : "") + '<div class="sec">危害告知<small>請看完再簽名</small></div>' + notice + '<label class="cnagree"><input type="checkbox" id="csRead"' + (P.f.read ? " checked" : "") + ' onchange="S.cpub.f.read=this.checked"><span>' + (((d.duty || {}).fine || []).length ? "我已了解上面的危害、規定與罰則，會遵守" : "我已了解上述危害與規定，會遵守") + "</span></label>" + cnField("csId4", "身分證（居留證）末 4 碼", P.f.csId4, {
  mode: "numeric",
  max: 4,
  hint: "確認是您本人；不會顯示在任何畫面"
 }) + (P.supOk && !P.other ? cnSupPick(P) : "") + (P.supOk && !P.other && P.f.useSup ? "" : cnSigBox((P.other ? "" : P.nm + "，") + "請用手指簽全名")) + cnPrivacy("sign") + cnPrivNote("簽名送出") + '<div id="csErr"></div>';
 bar('<button class="btn ghost" onclick="S.cpub.seq=0;S.cpub.other=false;S.cpub.supOk=false;S.cpub.f.useSup=null;render()">不是我</button><button class="btn" id="csBtn" onclick="cnSignGo()">' + ic("check", 22, 3) + "簽名送出</button>");
 sigInit();
}

function cnSupPick(P) {
 var on = P.f.useSup;
 return '<div class="sec">簽名</div><div class="box info"><div class="r">' + ic("pen", 22) + '<div class="bt"><b>' + esc(P.nm) + "，您是本案的施工負責人</b>" + '<div class="m">申請時您已經簽過名。要直接帶入那個簽名嗎？</div>' + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button type="button" class="btn sm' + (on === true ? "" : " line") + '" onclick="cnSupSet(true)">' + (on === true ? ic("check", 16, 3) : "") + "帶入申請時的簽名</button>" + '<button type="button" class="btn sm' + (on === false ? "" : " line") + '" onclick="cnSupSet(false)">' + (on === false ? ic("check", 16, 3) : "") + "重新簽一次</button></div></div></div></div>";
}

function cnSupSet(v) {
 var P = S.cpub;
 P.f.csId4 = cnV("csId4");
 P.f.read = !!($("csRead") && $("csRead").checked);
 P.f.useSup = v;
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

function cnSignGo() {
 var P = S.cpub, id4 = cnV("csId4"), name = P.other ? cnV("csName") : "";
 if (P.other && nameWhy(name)) return toast(esc(nameWhy(name)), "err", 4e3);
 if (!($("csRead") && $("csRead").checked)) return toast("請先看完危害告知並勾選", "err");
 if (!/^\d{4}$/.test(id4)) return toast("請填末 4 碼", "err");
 var useSup = !!(P.supOk && !P.other && P.f.useSup), img = "";
 if (P.supOk && !P.other && P.f.useSup == null) return toast("請先選要帶入申請時的簽名，還是重新簽", "err");
 if (!useSup) {
  if (!SIG.drawn) return toast("請先簽名", "err");
  img = sigExport();
  if (!img) return toast("簽名太小，請簽大一點", "err");
 }
 var body = {
  seq: P.other ? 0 : P.seq,
  name,
  id4,
  image: img,
  read: true,
  akey: cnDev(),
  useSup
 };
 cnWkPut({
  body,
  nm: P.other ? name : P.nm
 });
 cnWkSend(body, P.other ? name : P.nm);
}

function cnWkSend(body, nm) {
 cnBusy("csBtn", "送出中…");
 cnPub("consPubWorkerSign", body).then((function(r) {
  cnWkPut(null);
  window.removeEventListener("online", cnWkResend);
  S.cpub.done = r.name || nm;
  window.scrollTo(0, 0);
  render();
 })).catch((function(e) {
  if (e.biz) {
   cnWkPut(null);
   $("csErr").innerHTML = errBox("沒有送出", e.message);
   return cnUnbusy("csBtn", "再送一次");
  }
  var off = navigator.onLine === false;
  $("csErr").innerHTML = cnStCard("warn", off ? "目前沒有網路訊號，簽名還沒送出" : "系統忙碌，簽名還沒送出", "您的簽名已保存在這支手機，" + (off ? "恢復訊號後" : "30 秒後") + "會自動送出，請先不要關閉畫面。關掉了就再掃一次同一個 QR，按「送出這份簽名」。");
  cnUnbusy("csBtn", "立即重新送出");
  $("csBtn").onclick = cnWkResend;
  window.removeEventListener("online", cnWkResend);
  window.addEventListener("online", cnWkResend);
  clearTimeout(cnWkSend.t);
  cnWkSend.t = setTimeout((function() {
   if (cnWkGet() && S.cpub && S.cpub.w && !S.cpub.done) cnWkResend();
  }), 3e4);
 }));
}

function cnWkResend() {
 var p = cnWkGet();
 if (!p) return render();
 cnWkSend(p.body, p.nm);
}

function cnTipBox(d) {
 return (d.tip || []).length ? '<div class="sec">這次施工要注意</div>' + d.tip.filter((function(x) {
  return x.r;
 })).map((function(x) {
  return cnTip(x.t, x.r, x.d);
 })).join("") + cnTipRows(d.tip.filter((function(x) {
  return !x.r;
 })).map((function(x) {
  return [ x.t, x.d ];
 }))) : "";
}

function cnSiteRow(d) {
 var pr = (d.site || {}).prot || {}, pk = Object.keys(pr).filter((function(k) {
  return pr[k].length;
 }));
 return [ [ "機具、材料", "tool" ], [ "需要員和配合", "need" ], [ "廠商回答不會做", "ask" ] ].map((function(k) {
  var a = (d.site || {})[k[1]] || [];
  return a.length ? '<div class="kv"><span>' + k[0] + "</span><b>" + a.map((function(x) {
   return "<span>" + esc(x) + "</span>";
  })).join("、") + "</b></div>" : "";
 })).join("") + (pk.length ? '<div class="kv"><span>廠商的防護措施</span></div><div class="cntip rows">' + pk.map((function(k) {
  return "<div><b>" + esc(k) + "</b><span>" + pr[k].map((function(x) {
   return "<span>" + esc(x) + "</span>";
  })).join("；") + "</span></div>";
 })).join("") + "</div>" : "");
}

function cnHSign() {
 var P = S.cpub;
 setTitle("承辦人員簽名");
 if (!P.d || P.reload) {
  P.reload = false;
  $("app").innerHTML = loading("讀取中…");
  cnPub("consPubHandlerOpen").then((function(d) {
   P.d = d;
   render();
  })).catch(cnFail);
  return;
 }
 var d = P.d;
 cnHero(d.self ? "單位負責人簽名" : "員和承辦人員簽名", d.id + "・" + d.vendor);
 var left = d.workers.filter((function(w) {
  return !w.signed;
 }));
 var h = '<div class="card"><div class="kv"><span>狀態</span><b>' + pill(CN_ST_PILL[d.status] || "na", "", d.status) + '</b></div><div class="kv"><span>工程</span><b>' + esc(d.work) + "</b></div>" + '<div class="kv"><span>區域</span><b>' + esc(d.area) + '</b></div><div class="kv"><span>期間</span><b>' + esc(d.start + " ～ " + d.end) + "</b></div>" + '<div class="kv"><span>特殊作業</span><b>' + esc(d.spec) + '</b></div><div class="kv"><span>施工負責人</span><b>' + esc(d.sup) + (d.supSigned ? "（申請書已簽）" : "") + "</b></div>" + cnSiteRow(d) + "</div>" + cnProgress(d) + '<div class="sec">施工人員簽名 ' + d.wSigned + "/" + d.workers.length + '</div><div class="card">' + d.workers.map((function(w) {
  return '<div class="cnwk"><span>' + esc(w.name) + "</span>" + (w.signed ? pill("ok", "check", "已簽") : pill("warn", "", "未簽")) + "</div>";
 })).join("") + "</div>" + cnHzBrief(d.hz) + (d.permits.length ? '<div class="sec">特殊作業許可</div>' + cnPmList(d.permits, false) : "");
 if (d.handlerSigned) {
  h = cnStCard("ok", "承辦人員已簽名（" + d.handlerSignedBy + "）", d.status === "待審核" ? "已提交，環安衛審核中。這個畫面可以關閉。" : d.canSubmit ? "可以提交審核了。" : "") + cnSiteHtml(d, true) + h;
  if (d.status === "施工人員簽名中" && !d.canSubmit) h += cnStCard(left.length && d.supSigned && !(d.pmMissing && d.pmMissing.length) ? "info" : "warn", "還不能送審", !d.supSigned ? "施工負責人還沒簽名。" : d.pmMissing && d.pmMissing.length ? "廠商還沒申請「" + esc(d.pmMissing.join("、")) + "」作業許可，請施工負責人在案件頁申請。" : left.length ? esc("施工人員還有 " + left.length + " 位沒簽：" + left.map((function(w) {
   return w.name;
  })).join("、") + "。全部簽完系統會自動送環安衛審核，您不用再按。") : "");
  $("app").innerHTML = h + cnHMailBox(d) + (d.canSubmit ? cnOk("hsBtn") : "") + '<div id="hsErr"></div>';
  bar(d.canSubmit ? '<button class="btn off" id="hsBtn" onclick="cnHSubmit()">' + ic("up", 20, 2.6) + "提交審核</button>" : "");
  return;
 }
 if (!d.canSign) {
  $("app").innerHTML = cnStCard("warn", "", d.status === "暫緩－文件不齊" ? "本案因承攬商安全衛生承諾書還沒確認暫緩中，廠商上傳用印檔、環安衛確認後才能簽。" : "本案目前「" + esc(d.status) + "」，不能簽名。") + h;
  bar("");
  return;
 }
 var tok = "";
 try {
  tok = window.LS ? lsGet(LS.TOKEN, "") : "";
 } catch (e) {
  tok = "";
 }
 h += tok ? '<div class="sec">用 App 帳號簽名<small>這支手機已登入員和環安衛系統</small></div><div class="card"><div class="muted">帶入您在 App 存好的簽名，本案承辦人就是您。</div>' + '<button class="btn" id="hsApp" onclick="cnHSignApp()">' + ic("check", 20, 3) + '用 App 裡的簽名簽名並提交</button><div id="hsAppErr"></div></div><div class="muted sm">不是用這支手機的 App？在下面手寫簽名。</div>' : cnStCard("info", "有員和環安衛系統帳號嗎？", "可以到 App 的「施工申請」簽這個案件。沒有帳號的在下面手寫。");
 h += '<div class="sec">手寫簽名</div>' + cnField("hsName", "您的姓名（員和工業負責這件工程的人）", P.f.hsName, {
  max: 30,
  ph: "請輸入全名"
 }) + '<div class="muted sm" style="margin:-4px 2px 8px">' + esc("簽名的人就是本案承辦人。") + ' <button type="button" class="btn ghost sm" onclick="var e=$(\'hsName\');e.value=' + jsq(d.handler) + ';S.cpub.f.hsName=e.value">' + esc("我就是 " + d.handler) + "</button></div>" + cnField("hsMail", "Email（審核結果和核准文件會寄到這裡）", P.f.hsMail, {
  max: 80,
  type: "email",
  mode: "email",
  ph: "例：name@example.com",
  hint: "不限公司信箱，填您收得到的信箱"
 }) + (left.length ? '<div class="muted sm">施工人員還有 ' + left.length + " 位沒簽：您先簽名，等他們全部簽完系統會自動送環安衛審核。</div>" : "") + cnSigBox("請用手指簽全名") + cnOk("hsBtn", "請確認上面的工程、區域、期間、特殊作業都對") + '<div id="hsErr"></div>';
 $("app").innerHTML = h;
 bar('<button class="btn off" id="hsBtn" onclick="cnHSignGo()">' + ic("check", 22, 3) + "簽名並提交審核</button>");
 sigInit();
}

function cnHMailBox(d) {
 if ([ "已駁回", "已取消", "已結案" ].indexOf(d.status) >= 0) return "";
 return '<div class="sec">收審核結果的 Email</div><div class="card"><div class="muted">' + (d.hMail ? esc("目前寄到 " + d.hMail + "；要改再填一次。") : esc("填了之後，審核結果和核准文件（入廠施工許可證等）會寄給您。")) + "</div>" + cnField("hsMail2", "Email", S.cpub.f.hsMail2, {
  max: 80,
  type: "email",
  mode: "email",
  req: false,
  ph: "例：name@example.com"
 }) + '<button class="btn line sm" id="hsMailBtn" onclick="cnHMailSave()">' + ic("check", 18, 2.6) + '儲存 Email</button><div id="hsMailErr"></div></div>';
}

function cnHMailSave() {
 var mail = cnV("hsMail2");
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
  $("hsMailErr").innerHTML = errBox("沒有儲存", mail ? "Email 格式不對，請再確認" : "請先填 Email");
  return;
 }
 cnBusy("hsMailBtn", "儲存中…");
 cnPub("consPubHandlerEmail", {
  email: mail
 }).then((function(r) {
  toast("已儲存，審核結果會寄到 " + r.hMail, "ok", 4500);
  S.cpub.f.hsMail2 = "";
  S.cpub.reload = true;
  render();
 })).catch((function(e) {
  $("hsMailErr").innerHTML = errBox("沒有儲存", e.message);
  cnUnbusy("hsMailBtn", "儲存 Email");
 }));
}

function cnHSignApp() {
 var P = S.cpub;
 cnBusy("hsApp", "簽名中…");
 api("consHandlerSign", {
  id: P.d.id,
  submit: true,
  h: P.h
 }).then((function(r) {
  toast(r.status === "待審核" ? "已用 App 的簽名簽名並提交審核" : r.waitW ? "已簽名。施工人員全部簽完，系統會自動送環安衛審核" : "已簽名。" + (r.held ? "還不能提交：" + r.held : ""), r.held && !r.waitW ? "err" : "ok", r.held ? 7e3 : 4e3);
  P.reload = true;
  render();
 })).catch((function(e) {
  $("hsAppErr").innerHTML = errBox("沒有簽成", e.message + "（可以改在下面手寫簽名）");
  cnUnbusy("hsApp", "用 App 裡的簽名簽名並提交");
 }));
}

function cnHSignGo() {
 var P = S.cpub, name = cnV("hsName").replace(/\s/g, "");
 if (!name) {
  cnErrAt("hsign", "請輸入您的姓名");
  return toast("請輸入您的姓名", "err");
 }
 var mail = cnV("hsMail");
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
  var em = mail ? "Email 格式不對，請再確認" : "請填您的 Email（核准後的許可證等文件會寄到這裡）";
  cnErrAt("hsign", em);
  return toast(em, "err");
 }
 if (name !== String(P.d.handler || "").replace(/\s/g, "") && !askOk("簽名後，本案承辦人會從「" + P.d.handler + "」改成「" + name + "」。確定？", cnHSignGo, arguments)) return;
 if (!SIG.drawn) return toast("請先簽名", "err");
 var img = sigExport();
 if (!img) return toast("簽名太小，請簽大一點", "err");
 if (!cnOkChk()) return;
 cnBusy("hsBtn", "送出中…");
 cnPub("consPubHandlerSign", {
  name,
  email: mail,
  image: img,
  submit: true
 }).then((function(r) {
  toast(r.status === "待審核" ? "已簽名並提交審核" : r.waitW ? "已簽名。施工人員全部簽完，系統會自動送環安衛審核" : "已簽名。" + (r.held ? "還不能提交：" + r.held : ""), r.held && !r.waitW ? "err" : "ok", r.held ? 7e3 : 4e3);
  P.reload = true;
  render();
 })).catch((function(e) {
  $("hsErr").innerHTML = errBox("沒有送出", e.message);
  cnUnbusy("hsBtn", "簽名並提交審核");
  cnErrAt("hsign", e.message);
 }));
}

function cnHSubmit() {
 if (!cnOkChk()) return;
 cnBusy("hsBtn", "提交中…");
 cnPub("consPubHandlerSign", {
  submitOnly: true
 }).then((function() {
  toast("已提交審核", "ok");
  S.cpub.reload = true;
  render();
 })).catch((function(e) {
  $("hsErr").innerHTML = errBox("沒有提交", e.message);
  cnUnbusy("hsBtn", "提交審核");
 }));
}

var cnOldPage = PLAT_PAGES.cons;

PLAT_PAGES.cons = function() {
 if (!(plat() && plat().consNew)) return cnOldPage();
 setTitle("施工申請");
 var h = '<div id="cnTodo">' + (S.cnHome ? cnTodoHtml(S.cnHome) : "") + "</div>" + '<div class="sec">傳給廠商<small>連結 30 天內有效；案件會掛在您名下</small></div>' + '<div class="card fcard"><div class="fh"><b>施工申請連結</b></div><div class="muted">每件工程填一次，沒建檔的會先請他建檔。</div>' + '<div class="btns r3"><button class="btn" onclick="cnInvite(\'apply\',\'share\')">' + ic("share", 18, 2.4) + "傳給廠商</button>" + "<button class=\"btn ghost\" onclick=\"cnInvite('apply','copy')\">" + ic("copy", 18, 2.2) + "複製連結</button><button class=\"btn ghost\" onclick=\"cnInvite('apply','open')\">" + ic("ext", 18, 2.2) + "打開看看</button></div></div>" + '<div class="card fcard"><div class="fh"><b>員和同仁自己施工</b></div><div class="muted">不是請廠商，由同仁自己做的施工。</div>' + '<div class="btns"><button class="btn" onclick="cnInvite(\'self\',\'open\')">' + ic("pen", 18, 2.4) + "填申請</button><button class=\"btn ghost\" onclick=\"cnInvite('self','share')\">" + ic("share", 18, 2.4) + "傳給同仁填</button></div></div>" + '<div class="card fcard"><div class="fh"><b>承攬商登入</b></div><div class="muted">已建檔的廠商看自己的案件和核准文件。</div>' + '<div class="btns r3"><button class="btn ghost" onclick="shareLink(\'【員和工業｜承攬商登入】帳號為統一編號\',cnVLoginUrl())">' + ic("share", 18, 2.4) + "傳給廠商</button>" + '<button class="btn ghost" onclick="copyText(cnVLoginUrl(),\'連結已複製\')">' + ic("copy", 18, 2.2) + '複製連結</button><button class="btn ghost" onclick="openUrl(cnVLoginUrl())">' + ic("ext", 18, 2.2) + "打開看看</button></div></div>";
 if (isEhs() || S.me && (S.me.depts || []).some((function(d) {
  return /^示範/.test(d.id || d);
 }))) h += '<button class="card fcard" onclick="cnDemoStart()"><div class="fh">' + ic("helmet", 22, 2.2) + "<b>承攬商端示範</b></div>" + '<div class="muted">廠商登入後看到的畫面</div></button>';
 if (isEhs()) h += '<div class="seg2 cstab"><button class="' + (S.cnTab !== "v" ? "on" : "") + '" onclick="S.cnTab=\'c\';render()">案件</button><button class="' + (S.cnTab === "v" ? "on" : "") + '" onclick="S.cnTab=\'v\';render()">廠商・承諾書</button></div>';
 h += '<div id="cnList">' + loading("讀取中…") + "</div>";
 $("app").innerHTML = h;
 var vt = S.cnTab === "v" && isEhs();
 if (vt) cnVendors();
 apiR("consHome", {}).then((function(d) {
  S.cnHome = d;
  if (S.page !== "cons") return;
  var t = $("cnTodo");
  if (t) t.innerHTML = cnTodoHtml(d);
  var el = $("cnList");
  if (el && !vt) el.innerHTML = cnListHtml(d);
  cnPrefetch(d);
 })).catch((function(e) {
  var el = $("cnList");
  if (el && !vt) el.innerHTML = errBox("讀不到案件", e.message);
 }));
};

function cnTodoHtml(d) {
 var cs = (d.list || []).filter((function(x) {
  return x.todo && !/^等/.test(x.todo) && !(x.back && x.status === "補件退回");
 })), vs = d.vtodo || [], bk = cnBackHtml(d);
 if (!cs.length && !vs.length) return bk;
 var red = "color:var(--orT);font-weight:700";
 return '<div class="sec">待您處理<small>' + esc(cs.length + vs.length + " 件") + '</small></div><div class="list">' + vs.map((function(v) {
  return '<button class="li cs" onclick="cnVFocus(' + jsq(v.vid) + ')"><span class="mn"><span class="mt">' + esc("廠商・承諾書") + '</span><span class="nm">' + esc(v.name) + "</span>" + '<span class="mt" style="' + red + '">' + esc(v.text) + '</span></span><span class="csr">' + ic("chev", 18, 2.6) + "</span></button>";
 })).join("") + cs.map((function(x) {
  return '<button class="li cs" onclick="go(\'consCase\',{id:' + jsq(x.id) + '})"><span class="mn"><span class="mt">' + esc(x.id) + '</span><span class="nm">' + esc(x.vendor) + "</span>" + '<span class="mt">' + esc(x.work) + '</span><span class="mt" style="' + red + '">' + esc(x.todo) + '</span></span><span class="csr">' + ic("chev", 18, 2.6) + "</span></button>";
 })).join("") + "</div>" + bk;
}

function cnTodoRefresh() {
 apiR("consHome", {}).then((function(d) {
  S.cnHome = d;
  if (S.page !== "cons") return;
  var t = $("cnTodo");
  if (t) t.innerHTML = cnTodoHtml(d);
  if (!(S.cnTab === "v" && isEhs())) {
   var el = $("cnList");
   if (el) el.innerHTML = cnListHtml(d);
  }
 })).catch((function() {}));
}

function cnVFocus(vid) {
 S.cnTab = "v";
 S.cnFocus = vid;
 render();
}

function cnVLoginUrl() {
 return pageUrl("vlogin") + "#cons=vlogin";
}

var CN_MSG = {
 apply: "【員和工業｜入廠施工申請】\n請在施工前 3 天填寫；上鐵皮、塑膠屋頂，或進廢水池、下水道，請在施工前 5 個工作天填寫\n第一次合作會先請您建檔；連結 30 天內有效",
 reg: "【員和工業｜承攬商建檔】",
 self: "【員和工業｜同仁自己施工申請】\n請在施工前 3 天填寫；上鐵皮、塑膠屋頂，或進廢水池、下水道，請在施工前 5 個工作天填寫"
};

function cnInvite(kind, how) {
 var show = function(url) {
  linkDlg(CN_MSG[kind], url, true);
 }, day = today(), hit = (S.cnInv || {})[kind];
 if (hit && hit.day === day && hit.me === S.me.person.name) return show(hit.url);
 busyOn("產生連結中…", "約 3～5 秒");
 api("consInvite", {
  kind
 }).then((function(r) {
  busyOff();
  S.cnInv = S.cnInv || {};
  S.cnInv[kind] = {
   url: r.url,
   day,
   me: S.me.person.name
  };
  show(r.url);
 })).catch((function(e) {
  busyOff();
  infoDlg("沒有產生連結：" + e.message);
 }));
}

function cnListHtml(d) {
 if (!d.list.length) return '<div class="empty">' + (d.ehs ? "目前沒有案件" : "目前沒有您承辦的案件") + "</div>";
 var on = d.list.filter((function(x) {
  return [ "已核准", "已駁回", "已取消", "已結案" ].indexOf(x.status) < 0 || x.status === "已核准" && (x.end >= d.today || !!x.todo);
 }));
 var off = d.list.filter((function(x) {
  return on.indexOf(x) < 0;
 }));
 var tab = S.cnSub === "off" ? off : on;
 var todo = tab.filter((function(x) {
  return x.todo && !/^等/.test(x.todo);
 }));
 tab = todo.concat(tab.filter((function(x) {
  return todo.indexOf(x) < 0;
 })));
 return '<div class="seg2 cstab"><button class="' + (S.cnSub !== "off" ? "on" : "") + "\" onclick=\"S.cnSub='on';$('cnList').innerHTML=cnListHtml(S.cnHome)\">進行中 " + on.length + "</button>" + '<button class="' + (S.cnSub === "off" ? "on" : "") + "\" onclick=\"S.cnSub='off';$('cnList').innerHTML=cnListHtml(S.cnHome)\">已完成 " + off.length + "</button></div>" + (tab.length ? '<div class="list">' + tab.map((function(x) {
  var st = x.status === "已核准" ? x.start > d.today ? "已核准・待進場" : x.end < d.today ? "待結案" : "施工中" : x.status;
  return '<button class="li cs" onclick="go(\'consCase\',{id:' + jsq(x.id) + '})"><span class="mn"><span class="mt">' + esc(x.id + (x.mine ? "" : "・承辦 " + x.handler)) + '</span><span class="nm">' + esc(x.vendor) + "</span>" + '<span class="mt">' + esc(x.work + "・" + x.area) + '</span><span class="mt">' + esc(md(x.start) + (x.end !== x.start ? "～" + md(x.end) : "")) + "</span>" + (x.todo ? '<span class="mt" style="color:' + (/^等/.test(x.todo) ? "var(--sub)" : "var(--orT)") + ';font-weight:700">' + esc(x.todo) + "</span>" : "") + '</span><span class="csr">' + pill(CN_ST_PILL[x.status] || "na", "", st) + ic("chev", 18, 2.6) + "</span></button>";
 })).join("") + "</div>" : '<div class="empty">沒有案件</div>');
}

function cnDetailGet(id, quiet) {
 var gen = RC_GEN;
 return api("consDetail", {
  id
 }, quiet ? {
  quiet: true,
  noRetry: true
 } : {}).then((function(d) {
  rcAll()[rcKey("consDetail", {
   id
  })] = {
   at: gen === RC_GEN ? Date.now() : 0,
   js: JSON.stringify(d)
  };
  rcSave();
  return d;
 }));
}

function cnPrefetch(d) {
 if (S.dev || S.cnPf) return;
 var q = (d.list || []).filter((function(x) {
  var c = rcAll()[rcKey("consDetail", {
   id: x.id
  })];
  return x.todo && !/^等/.test(x.todo) && !(c && c.at && Date.now() - c.at < 6e5);
 })).slice(0, 3);
 if (!q.length) return;
 S.cnPf = true;
 var run = function() {
  var x = q.shift();
  if (!x || S.page !== "cons") {
   S.cnPf = false;
   return;
  }
  cnDetailGet(x.id, true).then(run, run);
 };
 setTimeout(run, 300);
}

PLAT_PAGES.consCase = function() {
 setTitle("施工案件");
 var id = S.arg.id;
 var k = rcKey("consDetail", {
  id
 }), c = rcAll()[k], arg = S.arg, old = null;
 if (c && !S.cnEdit && !S.cnRv) try {
  old = JSON.parse(c.js);
 } catch (e) {
  old = null;
 }
 if (old) {
  Object.keys(old).forEach((function(x) {
   if (/^can[A-Z]/.test(x)) old[x] = false;
  }));
  old.docState = null;
  old.handlerUrl = "";
  try {
   bar("");
   S.cnD = old;
   cnCaseStaff(old);
  } catch (e) {
   old = null;
  }
  if (old) $("app").insertAdjacentHTML("afterbegin", '<div class="muted sm2" id="cnOld"><span class="spin sm"></span>' + esc("更新中，按鈕馬上出來") + "</div>");
 }
 if (!old) $("app").innerHTML = loading("讀取案件…");
 cnDetailGet(id).then((function(d) {
  if (S.page !== "consCase" || S.arg !== arg) return;
  S.cnD = d;
  if (old) keepY((function() {
   cnCaseStaff(d);
  })); else cnCaseStaff(d);
 })).catch((function(e) {
  if (S.page !== "consCase" || S.arg !== arg) return;
  if (old) {
   var o = $("cnOld");
   if (o) o.innerHTML = esc("目前讀不到最新資料，這是上次的內容：" + e.message);
  } else $("app").innerHTML = errBox("讀不到案件", e.message);
 }));
};

function cnDocStateBox(d) {
 var s = d.docState;
 if (!s) return "";
 var box = function(st, icon, t, m) {
  return '<div class="box ' + st + '" id="cnDocSt"><div class="r">' + ic(icon, 22) + '<div class="bt"><b>' + t + '</b><div class="m">' + m + "</div></div></div></div>";
 };
 if (s.state === "making") return box("info", "info", "文件產生中，請稍候", (s.left ? "許可證還有 " + s.left + " 張在產生（共 " + s.total + " 張）。" : "核准文件與許可證產生中。") + "產完會自動寄通知信給廠商、承辦和環安衛，不用重按核准。");
 if (s.state === "sending") return box("info", "info", "文件通知信寄送中（已寄 " + s.sent + "／" + s.n + " 封）", "公司信箱每 2 分鐘寄一次，附件多時一封要 2～3 分鐘。");
 if (s.state === "failed") return box("warn", "warn", "通知信有寄送失敗", "已寄 " + s.sent + "／" + s.n + " 封。請通知系統管理處理。");
 return box("ok", "check", "文件通知信已寄出" + (s.at ? "（" + esc(s.at) + "）" : ""), "廠商、承辦和環安衛都已寄出核准通知與文件。");
}

function cnDocState(d) {
 clearTimeout(S.cnDocT);
 var s = d.docState;
 if (s && (s.state === "making" || s.state === "sending")) S.cnDocT = setTimeout((function() {
  if (S.page !== "consCase" || !S.cnD || S.cnD.id !== d.id) return;
  api("consDetail", {
   id: d.id
  }).then((function(d2) {
   if (S.page !== "consCase" || !S.cnD || S.cnD.id !== d.id) return;
   var el = $("cnDocSt");
   if (el) el.outerHTML = cnDocStateBox(d2) || "";
   S.cnD.docState = d2.docState;
   cnDocState(d2);
  })).catch((function() {}));
 }), 3e4);
 return cnDocStateBox(d);
}

function cnCaseStaff(d) {
 var v = d.vendorInfo, tel = String(v.phone || "").replace(/[^\d+#]/g, ""), stel = String(d.supPhone || "").replace(/[^\d+#]/g, "");
 var row = function(k, x) {
  return x ? '<div class="kv"><span>' + esc(k) + "</span><b>" + esc(x) + "</b></div>" : "";
 };
 var h = '<div class="card">' + row("案件", d.id) + '<div class="kv"><span>狀態</span><b>' + pill(CN_ST_PILL[d.status] || "na", "", d.status) + "</b></div>" + row("廠商", d.vendor) + row("工程", d.work) + row("區域", d.area) + row("共同作業", d.joint === "是" ? "有（開工前召開協議組織會議）" : d.joint === "否" ? "無" : "") + row("期間", d.start + " ～ " + d.end) + row("特殊作業", d.spec + (d.hot ? "（" + d.hot + "）" : "")) + row("可能狀況", d.situ) + row("環境危害", d.env) + cnSiteRow(d) + row("承辦", d.handler) + row("提交", d.submitted ? d.submitted.slice(5) + "　" + d.submittedBy : "") + row("備註", v.commit ? String(d.note || "").replace(/[；;，,]?\s*廠商表示建檔時已提交承諾書（環安衛尚未確認）/, "") : d.note) + (d.late ? cnStCard("warn", "", esc(d.late)) : "") + "</div>";
 if (d.canSign || d.canSubmit) h = '<div class="box info" id="cnMyTurn"><div class="r">' + ic("pen", 22) + '<div class="bt"><b>' + (d.canSign ? "輪到您：承辦人員簽名" : "輪到您：提交審核") + '</b><div class="m">' + "看過下面的資料，在最下面勾「我已確認上述資料無誤」，再按畫面底部的「" + (d.canSign ? "簽名並提交審核" : "提交審核") + "」。" + (d.canSign ? "會直接用您在 App 存好的簽名，不用再手寫。" : "") + (d.workers.length - d.wSigned ? "<br>施工人員還有 " + (d.workers.length - d.wSigned) + " 位沒簽：您先簽好，等他們全部簽完系統會自動送環安衛審核。" : "") + '</div><button class="btn sm" style="margin-top:8px" onclick="cnGoOk()">前往簽名</button></div></div></div>' + h;
 if (d.canEhsEdit && !S.cnEdit && (d.miss || []).length) h += '<div class="box warn" id="cnMiss"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>危害告知單可能漏勾</b><div class="m">' + d.miss.map((function(x) {
  return "<span>" + esc(x.s) + "</span>：<span>" + esc(x.w) + "</span>";
 })).join("<br>") + "</div>" + (S.cnRv ? "" : '<button class="btn sm" style="margin-top:8px" onclick="cnMissAdd()">' + ic("plus", 16, 2.6) + "選要補的項目</button>") + "</div></div></div>";
 var ed = d.canEhsEdit && !S.cnEdit && !S.cnRv ? '<button class="btn line" id="cnAddHz" onclick="cnEhsEditStart()">' + (d.status === "已核准" ? ic("plus", 18, 2.6) + "廠商漏勾，直接補上危害項目" : ic("pen", 18, 2.4) + "修改廠商申請內容（特殊作業勾錯、漏勾）") + "</button>" : "", stp = S.cnEdit || S.cnRv ? "" : cnStopHtml(d);
 if (ed || stp) h += '<div class="sec">修改這件申請</div><div id="cnActs" style="display:grid;gap:10px">' + ed + stp + "</div>";
 h += cnBackBox(d);
 h += cnProgress(d);
 h += cnDocState(d);
 h += cnSiteHtml(d);
 if (d.canReview || d.canPmReview && (d.permits || []).some((function(x) {
  return x.status === "待審核";
 }))) h += cnRvSteps(d);
 if (d.gaps && d.gaps.length && [ "待審核", "施工人員簽名中", "暫緩－文件不齊" ].indexOf(d.status) >= 0) h += '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>' + (d.status === "待審核" ? "審核前請注意" : "還缺") + '</b><div class="m">' + d.gaps.map(esc).join("<br>") + "</div></div></div></div>";
 h += cnHzStaff(d);
 h += '<div class="sec">聯絡</div><div class="card">' + row("施工負責人", d.sup + (d.supSigned ? "（申請書已簽）" : "")) + (stel ? '<a class="btn ghost" href="tel:' + esc(stel) + '">' + ic("chat", 18, 2.4) + "打給施工負責人 " + esc(d.supPhone) + "</a>" : "") + row("廠商聯絡人", v.contact) + (tel ? '<a class="btn ghost" href="tel:' + esc(tel) + '">' + ic("chat", 18, 2.4) + "打給廠商 " + esc(v.phone) + "</a>" : "") + row("承諾書", v.commit ? "已確認（用印電子檔）" : "還沒確認") + (!v.commit && d.canPmReview ? cnCommitBox(d) : "") + "</div>" + '<div class="sec">施工人員簽名 ' + d.wSigned + "/" + d.workers.length + '<small>每人用自己的手機掃 ① 施工人員 QR，看完危害告知後簽名</small></div><div class="card">' + d.workers.map((function(w) {
  return '<div class="cnwk"><span>' + esc(w.name) + (w.extra ? ' <small class="muted">現場補充</small>' : "") + (w.name === d.sup && !w.signed ? '<br><small class="muted">施工負責人：申請書的簽名不算，也要掃 ① 簽名</small>' : "") + "</span>" + (w.signed ? pill("ok", "check", "已簽 " + w.at) : pill("warn", "", "未簽")) + "</div>";
 })).join("") + "</div>";
 if (d.sameDevice && d.sameDevice.length) h += '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>同一支手機簽了好幾位</b><div class="m">' + d.sameDevice.map((function(a) {
  return esc(a.join("、"));
 })).join("<br>") + "<br>請確認是本人親簽（不是別人代簽）。</div></div></div></div>";
 if (d.files && d.files.length) h += '<div class="sec">附件</div><div class="card">' + d.files.map((function(x) {
  return '<div class="cnfile"><span>' + esc(x.name) + '<br><small class="muted">' + esc(String(x.at || "").slice(5) + "　" + (x.by || "")) + '</small></span><button class="btn ghost sm" onclick="cnFileGet(' + jsq(x.id) + ')">' + ic("down", 16, 2.4) + "開啟</button></div>";
 })).join("") + "</div>";
 if (d.handlerUrl && !d.handlerSigned && d.status === "施工人員簽名中") h += '<div class="sec">承辦人員簽名連結<small>承辦人員沒有 App 時轉給他</small></div><div class="btns"><button class="btn ghost" onclick="shareLink(' + jsq("員和工業施工申請・承辦人員簽名（" + d.id + "）") + "," + jsq(d.handlerUrl) + ')">' + ic("share", 18, 2.4) + '傳給承辦人員</button><button class="btn ghost" onclick="copyText(' + jsq(d.handlerUrl) + "," + jsq("已複製") + ')">' + ic("copy", 18, 2.2) + "複製</button></div>";
 if (d.pmTypes && d.pmTypes.length) h += '<div class="sec">特殊作業許可<small>' + esc(d.pmTypes.join("、")) + "</small></div>" + cnPmList(d.permits, d.canPmReview);
 h += '<div class="sec">歷程</div><div class="card">' + d.history.map((function(x) {
  return '<div class="cnwk"><span><b>' + esc(x.act) + "</b>" + (x.note ? "・" + esc(x.note) : "") + '<br><small class="muted">' + esc(x.who) + '</small></span><small class="muted" style="white-space:nowrap;flex-shrink:0">' + esc(x.at.slice(5)) + "</small></div>";
 })).join("") + "</div>";
 if (d.comment) h += '<div class="box info"><div class="r">' + ic("info", 20) + '<div class="bt"><b>審核意見</b><div class="m">' + esc(d.comment).replace(/\n/g, "<br>") + "</div></div></div></div>";
 if (S.cnEdit && S.cnEdit.id === d.id) return cnEhsEditForm(d, h);
 if (S.cnRv && S.cnRv.id === d.id) return cnReviewForm(d, h);
 if (d.pmMissing && d.pmMissing.length && [ "施工人員簽名中", "待審核", "補件退回" ].indexOf(d.status) >= 0) h += cnStCard("warn", "「" + d.pmMissing.join("、") + "」還沒有作業許可", "要請施工負責人在案件連結申請，沒有不能提交審核。");
 var left = d.workers.length - d.wSigned;
 if (d.canSign || d.canSubmit) h += cnOk("cnBtn", left ? "施工人員還有 " + left + " 位沒簽：您先簽名，全部簽完系統會自動送審" : "");
 $("app").innerHTML = cnDoneBox(d) + h + '<div id="cnErr"></div>';
 if (d.canSign) bar('<button class="btn" id="cnBtn" onclick="cnHandlerSign()">' + ic("pen", 20, 2.4) + "簽名並提交審核</button>"); else if (d.canSubmit) bar('<button class="btn" id="cnBtn" onclick="cnSubmit()">' + ic("up", 20, 2.6) + "提交審核</button>"); else if (d.canReview && d.hz && d.hz.gate) bar('<button class="btn ghost" onclick="cnReview(\'return\')">退回補件</button><button class="btn ghost" onclick="cnReview(\'reject\')">駁回</button><button class="btn" id="cnBtn" onclick="cnHzGo()">' + ic("arrow", 20, 2.6) + "危險作業</button>"); else if (d.canReview) bar('<button class="btn ghost" onclick="cnReview(\'return\')">退回補件</button><button class="btn ghost" onclick="cnReview(\'reject\')">駁回</button><button class="btn" id="cnBtn" onclick="cnReview(\'approve\')">' + ic("check", 20, 3) + "核准</button>"); else if (d.canClose) bar('<button class="btn" id="cnBtn" onclick="cnCloseAsk()">' + ic("check", 20, 3) + "施工完成，結案</button>"); else bar("");
}

function cnSiteHtml(d, ro) {
 if ([ "已核准", "已結案" ].indexOf(d.status) < 0) return "";
 var ms = d.meets || [], mt = d.meetToday, h = '<div class="sec">施工紀錄<small>每天開工前的工具箱會議，完成後自動記在這裡</small></div><div class="card">';
 if (d.closed) h += '<div class="box ok"><div class="r">' + ic("check", 20) + '<div class="bt"><b>施工完成，已結案</b><div class="m">' + esc(d.closed.at.slice(5) + "　" + d.closed.who) + "<br>" + esc(d.closed.note || "") + "</div></div></div></div>";
 if (d.canMeet && !ro) {
  if (mt && mt.status === "進行中") h += '<button class="btn" onclick="go(\'meetRoom\',{id:' + jsq(mt.id) + '})">' + ic("helmet", 20, 2.4) + "回到今天的工具箱會議</button>"; else if (mt) h += '<div class="muted" style="margin-bottom:6px">' + ic("check", 16, 2.6) + " 今天的工具箱會議：" + esc(mt.status) + "</div>"; else h += '<button class="btn" onclick="meetStart(' + jsq(d.id) + ',this)">' + ic("helmet", 20, 2.4) + '開始今天的工具箱會議</button><div class="muted sm" style="margin:4px 0 8px">施工當天開工前，在現場開。</div>';
 }
 h += ms.length ? ms.map((function(m) {
  var live = m.status === "進行中", line = function(t, st) {
   return "<br><small" + (st ? ' style="' + st + '"' : ' class="muted"') + ">" + esc(t) + "</small>";
  };
  var meta = live && m.expect ? "主持 " + m.host + "・已簽 " + m.n + "／申請 " + m.expect + " 人" : "主持 " + m.host + (m.n ? "・出席 " + m.n + " 人" : "");
  var who = (m.names && m.names.length ? line("已簽：" + m.names.join("、")) : "") + (m.late && m.late.length ? line("補簽：" + m.late.join("、")) : "") + (m.reading && m.reading.length ? line("看簡報中：" + m.reading.join("、")) : "") + (live && m.missing && m.missing.length ? line("還沒簽：" + m.missing.join("、"), "color:var(--orT);font-weight:700") : "");
  var st = m.stale ? " " + pill("ng", "warn", "沒有完成") : m.pdf ? "" : " " + pill(live ? "warn" : "ok", "", m.status);
  return '<div class="cnwk"><span><b>' + esc(m.date.slice(5).replace("-", "/") + " 工具箱會議") + "</b>" + st + line(meta) + who + "</span>" + (ro ? "" : '<span style="display:flex;gap:6px;flex-shrink:0;align-self:flex-start">' + (m.status === "紙本完成" ? "" : '<button class="btn ghost sm" onclick="go(\'meetRoom\',{id:' + jsq(m.id) + '})">' + ic("review", 16, 2.2) + "明細</button>") + (m.pdf ? '<button class="btn ghost sm" onclick="meetPdfOpen(' + jsq(m.id) + ')">' + ic("pdf", 16, 2.2) + "PDF</button>" : "") + "</span>") + "</div>";
 })).join("") : '<div class="muted">還沒有工具箱會議紀錄</div>';
 return h + "</div>";
}

function cnCloseAsk() {
 var d = S.cnD, ms = (d.meets || []).filter((function(m) {
  return m.status === "已完成" || m.status === "紙本完成";
 })), live = (d.meets || []).some((function(m) {
  return m.status === "進行中";
 }));
 var open = (d.meets || []).filter((function(m) {
  return m.status === "進行中";
 }))[0];
 if (live) return toast(open && open.date < d.today ? md(open.date) + " 的工具箱會議還沒完成，請先完成或取消會議" : "今天的工具箱會議還沒完成，請先完成或取消會議", "err", 4500);
 var early = d.end && d.today < d.end;
 dlg('<b>施工完成，結案？</b><div class="kv"><span>施工期間</span><b>' + esc(d.start + " ～ " + d.end) + '</b></div><div class="kv"><span>工具箱會議</span><b>' + ms.length + " 天</b></div>" + (early ? '<p class="sm">比預定完工日（' + esc(d.end) + "）提早結束，實際完工日記為今天。</p>" : "") + (!ms.length ? '<p class="sm" style="color:var(--orT)">這個案件沒有任何工具箱會議紀錄，請確認是否有施工、是否用紙本簽署。</p>' : "") + '<label class="nl" for="clNote">完工備註（選填）</label><input class="field" id="clNote" maxlength="200" placeholder="例：現場已清理復原，無異常">' + '<p class="sm">結案後，廠商不能再用這個案件進場。</p>', [ [ "確認結案", function() {
  cnCloseGo($("clNote") ? $("clNote").value : "");
 }, "" ], [ "取消", function() {}, "ghost" ] ]);
}

function cnCloseGo(note) {
 cnBusy("cnBtn", "結案中…");
 api("consClose", {
  id: S.cnD.id,
  note
 }).then((function() {
  S.mh = null;
  cnAfter("已結案")();
 })).catch(cnErr);
}

function cnRvSteps(d) {
 var pm = d.permits || [], wait = pm.filter((function(x) {
  return x.status === "待審核";
 })), ok = pm.filter((function(x) {
  return x.status === "已核准";
 }));
 var s1 = !pm.length ? "本案沒有特殊作業許可" : wait.length ? "還有 " + wait.length + " 張待審核，按「核准」時符合條件的一併核准" : "已核准 " + ok.length + " 張";
 var s2 = d.status === "已核准" ? "已核准，廠商可以依期間進場" : d.canReview ? "檢查完按最下面的「核准」" : "等承辦提交審核";
 return '<div class="box info"><div class="r">' + ic("info", 22) + '<div class="bt"><b>環安衛審核步驟</b><div class="m">' + (d.vendorInfo && !d.vendorInfo.commit ? "① 承諾書：還沒確認（核准前要先在「聯絡」那一欄按「確認已收到承諾書」）<br>" : "") + (d.vendorInfo && !d.vendorInfo.commit ? "② " : "① ") + "特殊作業許可：" + esc(s1) + "<br>" + (d.vendorInfo && !d.vendorInfo.commit ? "③ " : "② ") + "施工案件：" + esc(s2) + "</div></div></div></div>";
}

function cnGoOk() {
 var c = $("cnOk");
 if (c) c.parentNode.scrollIntoView({
  block: "center",
  behavior: "smooth"
 });
}

function cnProgress(d) {
 var st = d.status, ws = d.workers || [], wn = ws.length, wOk = d.wSigned || 0, pm = d.permits || [];
 var commit = d.vendorInfo ? !!d.vendorInfo.commit : st !== "暫緩－文件不齊";
 var sent = [ "待審核", "已核准", "已結案" ].indexOf(st) >= 0, okd = st === "已核准" || st === "已結案";
 var steps = [ {
  t: "提出申請",
  who: "施工負責人" + (d.sup ? " " + d.sup : "") + "填申請書並簽名",
  done: !!d.supSigned
 }, {
  t: "承諾書",
  who: "廠商上傳用印檔、環安衛確認",
  done: commit
 }, {
  t: "施工人員簽名 " + wOk + "/" + wn,
  who: "每人用自己的手機掃 ① QR、看完危害告知後簽名（全部簽完才會送審）",
  done: wn > 0 && wOk >= wn
 }, {
  t: d.self ? "單位負責人簽名" : "員和承辦簽名",
  who: d.handlerSigned ? "承辦 " + (d.handlerSignedBy || d.handler || "") + " 已簽名" : "負責這件工程的員和人員掃 ② QR 或點連結簽名（不用 App 帳號；目前登記 " + (d.handler || "") + "，別人簽就改成他）",
  done: !!d.handlerSigned
 }, {
  t: "提交審核",
  who: "承辦簽名時一併提交，或施工負責人在案件連結提交",
  done: sent
 } ];
 if (d.hz && d.hz.need && d.hz.need.length) steps.push({
  t: "危險作業評估、通報",
  who: "環安衛評估、施工負責人確認，再到職安署平台通報",
  done: !!(d.hz.cur && d.hz.cur.nd)
 });
 if (pm.length) steps.push({
  t: "特殊作業許可 " + pm.filter((function(x) {
   return x.status === "已核准";
  })).length + "/" + pm.length,
  who: "環安衛核准（案件核准時會一併核准）",
  done: pm.every((function(x) {
   return x.status === "已核准";
  }))
 });
 steps.push({
  t: "環安衛核准",
  who: "核准後廠商收到通知與許可證，才可以依期間進場",
  done: okd
 });
 var cur = -1;
 steps.some((function(x, i) {
  if (!x.done) {
   cur = i;
   return true;
  }
  return false;
 }));
 var nw = st === "已取消" ? '<div class="nw bad">已取消施工</div>' : st === "已駁回" ? '<div class="nw bad">已駁回：這件申請結束，要重新申請</div>' : st === "補件退回" ? '<div class="nw bad">退回補件：施工負責人用案件連結修改後重新送出，回到簽名階段</div>' : st === "已結案" ? '<div class="nw ok">施工完成，已結案</div>' : okd ? '<div class="nw ok">全部完成：已核准，可以依期間進場</div>' : '<div class="nw">共 ' + steps.length + " 關，完成 " + steps.filter((function(x) {
  return x.done;
 })).length + " 關・現在輪到：" + esc(steps[cur].t) + "</div>";
 if (st === "已取消") return '<div class="sec">申請進度</div><div class="card cnprog">' + nw + "</div>";
 return '<div class="sec">申請進度</div><div class="card cnprog">' + nw + steps.map((function(x, i) {
  var c = x.done ? "y" : i === cur && st !== "已駁回" && st !== "已取消" && st !== "補件退回" ? "c" : "";
  return '<div class="ps ' + c + '"><i>' + (x.done ? "✓" : i + 1) + "</i><span><b>" + esc(x.t) + "</b><small>" + esc(x.who) + "</small></span></div>";
 })).join("") + "</div>";
}

function cnFileGet(fid) {
 toast("下載中…", "", 1500);
 api("consFile", {
  id: S.cnD.id,
  fid
 }).then(cnB64Save).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnAfter(msg) {
 return function() {
  S.cnDone = {
   id: S.cnD && S.cnD.id,
   m: msg,
   t: Date.now()
  };
  toast("完成", "ok", 2e3);
  rcClear();
  render();
  window.scrollTo(0, 0);
 };
}

function cnDoneBox(d) {
 var x = S.cnDone;
 if (!x) return "";
 if (x.id !== d.id || Date.now() - x.t > 3e5) {
  S.cnDone = null;
  return "";
 }
 return '<div class="box ok" id="cnDone"><div class="r">' + ic("check", 24, 3) + '<div class="bt"><b>完成</b><div class="m">' + String(x.m).split("；").map((function(t) {
  return "<span>" + esc(t) + "</span>";
 })).join("<br>") + '</div><button class="btn ghost sm" style="margin-top:8px" onclick="S.cnDone=null;$(\'cnDone\').remove()">知道了</button></div></div></div>';
}

function cnErr(e) {
 var el = $("cnErr");
 if (el) {
  el.innerHTML = errBox("沒有完成", e.message);
  el.scrollIntoView({
   block: "center"
  });
 }
 btnBack("cnBtn");
}

function cnHandlerSign() {
 if (!cnOkChk()) return;
 cnBusy("cnBtn", "簽名中…");
 api("consHandlerSign", {
  id: S.cnD.id,
  submit: true
 }).then((function(r) {
  cnAfter(r.status === "待審核" ? "已簽名並提交審核" : r.waitW ? "已簽名。施工人員全部簽完，系統會自動送環安衛審核" : "已簽名。" + (r.held ? "還不能提交：" + r.held : ""))();
 })).catch(cnErr);
}

function cnSubmit() {
 if (!cnOkChk()) return;
 cnBusy("cnBtn", "提交中…");
 api("consSubmit", {
  id: S.cnD.id
 }).then(cnAfter("已提交審核")).catch(cnErr);
}

function cnEhsEditStart() {
 var d = S.cnD;
 S.cnEdit = {
  id: d.id,
  spec: (d.specRaw || []).slice(),
  hot: (d.hotRaw || []).slice(),
  situ: (d.situRaw || []).slice(),
  env: (d.envRaw || []).slice(),
  area: d.area,
  joint: d.joint || "",
  why: ""
 };
 cnCaseStaff(d);
 window.scrollTo(0, 0);
}

function cnMissAdd() {
 var pm = [ "動火作業", "吊掛作業", "局限空間作業", "高架作業" ], m = S.cnD.miss || [];
 cnEhsEditStart();
 m.forEach((function(x) {
  if (pm.indexOf(x.s) < 0 && S.cnEdit.spec.indexOf(x.s) < 0) cnEeTog("spec", x.s);
 }));
 S.cnEdit.why = "廠商漏勾";
 cnCaseStaff(S.cnD);
 window.scrollTo(0, 0);
}

function cnBackSteps(b) {
 return [ [ "退回 " + b.at, 1 ], [ b.mail === "已寄" ? "通知信已寄出" : b.mail ? "通知信" + b.mail : "通知信已送出", !/失敗|沒有|寄送中/.test(b.mail) ], [ b.seen ? "廠商已打開 " + b.seen : "廠商還沒打開", !!b.seen ], [ b.fixed ? "已補件重送 " + b.fixed : "還沒補件", !!b.fixed ] ];
}

function cnBackLine(b) {
 return '<span class="cnbk">' + cnBackSteps(b).map((function(x) {
  return '<span class="' + (x[1] ? "y" : /失敗|沒有/.test(x[0]) ? "x" : "") + '">' + (x[1] ? "✓ " : "") + "<span>" + esc(x[0]) + "</span></span>";
 })).join("") + "</span>";
}

function cnBackBox(d) {
 var b = d.back;
 if (!b) return "";
 return '<div class="sec">退回追蹤<small>' + (b.fixed ? "廠商已補件" : "第 " + (b.days + 1) + " 天") + '</small></div><div class="card" id="cnBack">' + (b.why && !b.fixed ? '<div class="kv"><span>退回原因</span><b>' + esc(b.why).replace(/\n/g, "<br>") + "</b></div>" : "") + cnBackLine(b) + (d.caseUrl ? '<div class="muted">廠商按信裡的連結就能修改，不用帳號。沒收到信時，把連結轉給他。</div><div class="btns" style="margin-top:8px"><button class="btn sm" onclick="shareLink(' + jsq("員和工業施工申請補件（" + d.id + "）") + "," + jsq(d.caseUrl) + ')">' + ic("share", 16, 2.4) + '傳給廠商</button><button class="btn ghost sm" onclick="copyText(' + jsq(d.caseUrl) + "," + jsq("已複製") + ')">' + ic("copy", 16, 2.2) + "複製</button></div>" : "") + "</div>";
}

function cnBackHtml(d) {
 var L = (d.list || []).filter((function(x) {
  return x.back && x.status === "補件退回";
 }));
 if (!L.length) return "";
 return '<div class="sec">退回追蹤<small>' + L.length + ' 件</small></div><div class="list" id="cnBacks">' + L.map((function(x) {
  return '<button class="li cs" onclick="go(\'consCase\',{id:' + jsq(x.id) + '})"><span class="mn"><span class="mt">' + esc(x.id + "・" + x.vendor) + '</span><span class="nm">' + esc(x.work) + "</span>" + cnBackLine(x.back) + '<span class="mt" style="color:' + (/^等/.test(x.todo) ? "var(--sub)" : "var(--orT)") + ';font-weight:700">' + esc(x.todo) + '</span></span><span class="csr">' + ic("chev", 18, 2.6) + "</span></button>";
 })).join("") + "</div>";
}

function cnEeKeep() {
 var E = S.cnEdit;
 if (!E) return;
 if ($("eeArea")) E.area = $("eeArea").value;
 if ($("eeWhy")) E.why = $("eeWhy").value;
}

function cnEeJoint(x) {
 cnEeKeep();
 S.cnEdit.joint = x;
 var y = window.scrollY;
 cnCaseStaff(S.cnD);
 window.scrollTo(0, y);
}

function cnEeArea() {
 var E = S.cnEdit;
 return '<label class="nl req" for="eeArea">施工位置</label>' + '<input class="field" id="eeArea" maxlength="80" list="eeAreaL" value="' + esc(E.area || "") + '"><datalist id="eeAreaL">' + ((S.cnD.form || {}).area || []).map((function(x) {
  return '<option value="' + esc(x) + '">';
 })).join("") + "</datalist>";
}

function cnEeAreaVal() {
 return String(S.cnEdit.area || "").trim();
}

function cnEeTog(k, x) {
 cnEeKeep();
 var a = S.cnEdit[k], i = a.indexOf(x), ok = S.cnD.status === "已核准";
 if (i >= 0 && ok && (S.cnD[k + "Raw"] || []).indexOf(x) >= 0) return toast("核准後只能補勾，不能拿掉", "err");
 if (i >= 0) a.splice(i, 1); else {
  a.push(x);
  if (k === "spec" && x === "堆高機作業" && S.cnEdit.env.indexOf("堆高機往來") < 0) S.cnEdit.env.push("堆高機往來");
 }
 var y = window.scrollY;
 cnCaseStaff(S.cnD);
 window.scrollTo(0, y);
}

function cnEeChips(k, list) {
 var sel = S.cnEdit[k];
 return '<div class="cwrap">' + list.map((function(x) {
  var on = sel.indexOf(x) >= 0;
  return '<button type="button" class="chip' + (on ? " on" : "") + '" onclick="cnEeTog(' + jsq(k) + "," + jsq(x) + ')">' + (on ? ic("check", 14, 3) : "") + esc(x) + "</button>";
 })).join("") + "</div>";
}

function cnEeWhy(x) {
 cnEeKeep();
 S.cnEdit.why = x;
 var y = window.scrollY;
 cnCaseStaff(S.cnD);
 window.scrollTo(0, y);
}

function cnEhsEditForm(d, h) {
 var okd = d.status === "已核准", E = S.cnEdit, o = d.form || {}, was = d.specRaw || [], pmList = [ "動火作業", "吊掛作業", "局限空間作業", "高架作業" ];
 var add = E.spec.filter((function(x) {
  return was.indexOf(x) < 0;
 })), rm = was.filter((function(x) {
  return E.spec.indexOf(x) < 0;
 }));
 var addPm = add.filter((function(x) {
  return pmList.indexOf(x) >= 0;
 }));
 var f = '<div class="sec" id="eeTop">修改廠商申請內容<small>改完會記進歷程、Email 通知廠商</small></div><div class="card">' + '<label class="nl">特殊作業</label>' + cnEeChips("spec", (o.spec || []).filter((function(x) {
  return !okd || was.indexOf(x) >= 0 || pmList.indexOf(x) < 0;
 }))) + (okd ? '<div class="muted">動火、吊掛、局限空間、高架要另外申請許可，請用本頁的「改期或改內容」。</div>' : "") + (!okd && E.spec.indexOf("動火作業") >= 0 ? '<label class="nl req">動火方式</label>' + cnEeChips("hot", o.hot || []) : "") + '<label class="nl">施工期間可能產生的狀況</label>' + cnEeChips("situ", o.situ || []) + '<label class="nl">施工環境可能的危害</label>' + cnEeChips("env", o.env || []) + (okd ? "" : cnEeArea() + cnJointQ(E.joint, "cnEeJoint")) + '<label class="nl req" for="eeWhy">修改原因（廠商會看到）</label><div class="cwrap">' + [ "現場會用到堆高機", "施工會產生粉塵", "廠商漏勾" ].map((function(x) {
  return '<button type="button" class="chip' + (E.why === x ? " on" : "") + '" onclick="cnEeWhy(' + jsq(x) + ')">' + esc(x) + "</button>";
 })).join("") + '</div><textarea class="field" id="eeWhy" rows="2" maxlength="200" placeholder="例：只是更換燈具，不是高架作業">' + esc(E.why || "") + "</textarea></div>" + (add.length || rm.length ? '<div class="box ' + (addPm.length ? "warn" : "info") + '"><div class="r">' + ic(addPm.length ? "warn" : "info", 20) + '<div class="bt"><b>這次的變動</b><div class="m">' + (add.length ? "加上：" + esc(add.join("、")) + "<br>" : "") + (rm.length ? "拿掉：" + esc(rm.join("、")) + "（還沒核准的許可會一併取消）<br>" : "") + (addPm.length ? "<b>「" + esc(addPm.join("、")) + "」要作業許可：存檔後案件會退回補件，請廠商申請許可後重新送出。</b>" : "") + "</div></div></div></div>" : "");
 if (okd) f += '<div class="muted">儲存後重出入廠施工許可證與危害告知單，寄給廠商和承辦人員；案件維持已核准。</div>';
 $("app").innerHTML = f + h + '<div id="cnErr"></div>';
 bar('<button class="btn ghost" onclick="S.cnEdit=null;cnCaseStaff(S.cnD)">取消</button><button class="btn" id="cnBtn" onclick="cnEhsEditGo()">' + ic("check", 20, 3) + "儲存修改</button>");
}

function cnEhsEditGo() {
 cnEeKeep();
 var E = S.cnEdit;
 if (String(E.why || "").trim().length < 2) {
  toast("請寫修改原因（廠商會看到）", "err");
  if ($("eeWhy")) $("eeWhy").focus();
  return;
 }
 if (E.spec.indexOf("動火作業") >= 0 && !E.hot.length) return toast("有動火作業，請勾動火方式", "err");
 if (!cnEeAreaVal()) return toast("施工區域不能空白", "err");
 var D0 = S.cnD, same = function(a, b) {
  return (a || []).slice().sort().join() === (b || []).slice().sort().join();
 };
 if (same(E.spec, D0.specRaw) && same(E.hot, D0.hotRaw) && same(E.situ, D0.situRaw) && same(E.env, D0.envRaw) && cnEeAreaVal() === String(D0.area || "").trim() && (E.joint || "") === (D0.joint || "")) return toast("還沒有改任何項目", "err");
 cnBusy("cnBtn", D0.status === "已核准" ? "儲存、重出文件中…（約 40 秒）" : "儲存中…");
 api("consEhsEdit", {
  id: E.id,
  spec: E.spec,
  hot: E.spec.indexOf("動火作業") >= 0 ? E.hot : [],
  situ: E.situ,
  env: E.env,
  area: cnEeAreaVal(),
  joint: E.joint,
  comment: String(E.why).trim()
 }).then((function(r) {
  S.cnEdit = null;
  if (r.docErrors && r.docErrors.length) {
   rcClear();
   render();
   return toast("已補勾，但文件沒有產生：" + esc(r.docErrors.join("；")), "err", 8e3);
  }
  cnAfter((r.docs ? "已補勾；許可證與危害告知單已重出；已通知廠商" : "已修改並通知廠商") + (r.needPermit && r.needPermit.length ? "；已退回補件，請廠商申請「" + r.needPermit.join("、") + "」許可" : "") + (r.cancelled && r.cancelled.length ? "；取消 " + r.cancelled.length + " 張許可" : ""))();
 })).catch(cnErr);
}

var CN_RV_WHY = [ "施工人員還沒全部簽名", "請補施工計畫書", "請補特殊作業許可", "承諾書要負責人簽名並蓋公司大小章", "施工期間或區域不正確", "施工人員資料不完整" ];

function cnReview(dec) {
 var d = S.cnD;
 if (dec === "approve" && d.vendorInfo && !d.vendorInfo.commit) {
  toast("承諾書還沒確認：請先在「聯絡」那一欄按「確認已收到承諾書」", "err", 5e3);
  var cb = document.querySelector(".box.warn .btn.sm");
  if (cb) cb.scrollIntoView({
   block: "center"
  });
  return;
 }
 var uns = dec === "approve" ? d.workers.filter((function(w) {
  return !w.signed;
 })).map((function(w) {
  return w.name;
 })) : [];
 if (dec === "approve" && !uns.length && d.gaps && d.gaps.length && !askOk("還有：\n" + d.gaps.join("\n") + "\n\n仍要核准？（會記進歷程）", cnReview, arguments)) return;
 S.cnRv = {
  id: d.id,
  dec,
  txt: "",
  uns,
  uWhy: ""
 };
 cnCaseStaff(d);
 window.scrollTo(0, 0);
}

function cnRvAdd(x) {
 var el = $("rvTxt"), v = el.value.trim();
 if (v.split("\n").indexOf(x) < 0) el.value = (v ? v + "\n" : "") + x;
 S.cnRv.txt = el.value;
 el.focus();
}

function cnReviewForm(d, h) {
 var R = S.cnRv, name = {
  approve: "核准",
  return: "退回補件",
  reject: "駁回"
 }[R.dec], must = R.dec !== "approve";
 var f = '<div class="sec">' + name + "<small>" + (must ? "原因廠商會看到；一行一項會逐條列出" : "備註選填，廠商會看到") + '</small></div><div class="card">' + (must ? '<label class="nl">常用原因（點一下帶入）</label><div class="cwrap">' + CN_RV_WHY.concat(d.gaps || []).filter((function(x, i, a) {
  return a.indexOf(x) === i;
 })).map((function(x) {
  return '<button type="button" class="chip" onclick="cnRvAdd(' + jsq(x) + ')">' + esc(x) + "</button>";
 })).join("") + "</div>" : "") + '<label class="nl' + (must ? " req" : "") + '" for="rvTxt">' + (must ? name + "原因" : "備註") + '</label><textarea class="field" id="rvTxt" rows="4" maxlength="500" oninput="S.cnRv.txt=this.value">' + esc(R.txt || "") + "</textarea>" + (R.uns && R.uns.length ? '<div class="box bad"><div class="r">' + ic("warn", 20) + '<div class="bt"><b>施工人員還有 ' + R.uns.length + ' 位沒簽危害告知</b><div class="m">' + esc(R.uns.join("、")) + "<br>請他們先簽名；要先核准，請寫原因。</div></div></div></div>" + '<label class="nl req" for="rvUns">未簽仍核准的原因（只記進歷程，廠商看不到）</label><input class="field" id="rvUns" maxlength="200" placeholder="例：李志豪今天沒進場，進場前補簽" value="' + esc(R.uWhy || "") + '" oninput="S.cnRv.uWhy=this.value">' : "") + (R.dec === "reject" ? '<div class="box bad"><div class="r">' + ic("warn", 20) + '<div class="bt"><b>駁回＝這件申請結束</b><div class="m">廠商不能再補件，要重新申請。只是缺東西請用「退回補件」。</div></div></div></div>' : "") + "</div>";
 $("app").innerHTML = f + h + '<div id="cnErr"></div>';
 bar('<button class="btn ghost" onclick="S.cnRv=null;cnCaseStaff(S.cnD)">取消</button><button class="btn' + (R.dec === "reject" ? " red" : "") + '" id="cnBtn" onclick="cnReviewGo()">' + ic("check", 20, 3) + "確認" + name + "</button>");
}

function cnReviewGo() {
 var R = S.cnRv, d = S.cnD, name = {
  approve: "核准",
  return: "退回補件",
  reject: "駁回"
 }[R.dec], c = ($("rvTxt") ? $("rvTxt").value : R.txt || "").trim();
 if (R.dec !== "approve" && c.length < 2) {
  toast("請寫" + name + "原因（廠商會看到）", "err");
  if ($("rvTxt")) $("rvTxt").focus();
  return;
 }
 var u = ($("rvUns") ? $("rvUns").value : R.uWhy || "").trim();
 if (R.uns && R.uns.length && u.length < 2) {
  toast("施工人員還沒簽完：請寫未簽仍核准的原因", "err");
  if ($("rvUns")) $("rvUns").focus();
  return;
 }
 cnBusy("cnBtn", "送出中…");
 api("consReview", {
  id: d.id,
  decision: R.dec,
  comment: c.replace(/[；;]\s*/g, "\n"),
  unsignedWhy: u
 }).then((function(r) {
  S.cnRv = null;
  cnAfter("已" + name + (r.held && r.held.length ? "；" + r.held.length + " 張許可還沒放行" : ""))();
 })).catch(cnErr);
}

function cnVendors() {
 api("consVendors", {}).then((function(d) {
  var el = $("cnList");
  if (!el) return;
  var rk = function(v) {
   return v.commit ? 2 : v.ups && v.ups.length ? 0 : 1;
  };
  var L = d.list.map((function(v, i) {
   return [ v, i ];
  })).sort((function(a, b) {
   return rk(a[0]) - rk(b[0]) || a[1] - b[1];
  })).map((function(x) {
   return x[0];
  }));
  el.innerHTML = L.length ? '<div class="list">' + L.map((function(v) {
   return '<div class="li cs" id="cv_' + esc(v.id) + '"><span class="mn"><span class="mt">' + esc(v.id + "・統編 " + v.tax) + '</span><span class="nm">' + esc(v.name) + '</span><span class="mt">' + esc((v.contact || "") + " " + (v.phone || "")) + "・案件 " + v.cases + (v.hold ? "（暫緩 " + v.hold + "）" : "") + "</span>" + (v.ups && v.ups.length ? '<span class="mt">廠商上傳的承諾書：' + v.ups.map((function(f) {
    return '<button class="btn ghost sm" onclick="cnCommitView(' + jsq(v.id) + "," + jsq(f.id) + ')">' + ic("down", 14, 2.4) + esc(f.at.slice(5, 10) + " " + f.name) + "</button>";
   })).join(" ") + "</span>" : "") + (v.commit ? '<span class="mt">' + pill("ok", "check", "承諾書已確認 " + (v.commitAt || "")) + ' <button class="btn ghost sm" onclick="cnCommit(' + jsq(v.id) + ',false)">實際未收到？</button></span>' : '<button class="btn sm" onclick="cnCommit(' + jsq(v.id) + ',true)">' + ic("check", 16, 3) + (v.ups && v.ups.length ? "看過上傳檔，確認承諾書" : "確認承諾書") + "</button>") + '<span class="mt">登入碼' + (v.codeAt ? " " + esc(v.codeAt) + " 發出" : "還沒發") + ' <button class="btn ghost sm" onclick="cnVCode(' + jsq(v.id) + ')">寄新的登入碼</button>' + ' <button class="btn ghost sm" onclick="cnVCodeShow(' + jsq(v.id) + ')">產生登入碼給我</button></span>' + '<span class="mt"><button class="btn sm" onclick="shareLink(' + jsq("員和工業承攬商專區（" + v.name + "）：帳號是貴公司統一編號 " + v.tax + "，登入碼請看 Email 或洽員和環安衛") + "," + jsq(v.loginUrl) + ')">' + ic("share", 16, 2.4) + "分享登入連結</button></span>" + (v.caseIds && v.caseIds.length ? '<span class="mt">' + v.caseIds.map((function(id) {
    return '<button class="btn ghost sm" onclick="go(\'consCase\',{id:' + jsq(id) + '})">' + esc(id) + "</button>";
   })).join(" ") + "</span>" : "") + "</span></div>";
  })).join("") + "</div>" : '<div class="empty">還沒有廠商建檔</div>';
  if (S.cnFocus) {
   var fx = document.getElementById("cv_" + S.cnFocus);
   S.cnFocus = null;
   if (fx) {
    fx.style.boxShadow = "0 0 0 3px var(--orange)";
    fx.scrollIntoView({
     block: "center"
    });
   }
  }
 })).catch((function(e) {
  var el = $("cnList");
  if (el) el.innerHTML = errBox("讀不到廠商", e.message);
 }));
}

function cnCommitView(vid, fid) {
 toast("下載中…", "", 1500);
 api("consCommitFile", {
  vid,
  fid
 }).then(cnB64Save).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnVCodeShow(vid) {
 if (!askOk("產生一組新的登入碼（舊的作廢），只顯示在這裡、不寄信，由您自己交給廠商？", cnVCodeShow, arguments)) return;
 api("consVendorCode", {
  vid,
  show: true
 }).then((function(r) {
  var msg = [ "員和工業承攬商專區（" + r.name + "）", "帳號（統一編號）：" + r.tax, "登入碼：" + r.code, "登入：" + r.url ].join(String.fromCharCode(10));
  $("cnList").insertAdjacentHTML("afterbegin", '<div class="box ok"><div class="r">' + ic("check", 22) + '<div class="bt"><b>' + esc(r.name) + ' 的登入資料</b><div class="m">帳號（統編）：' + esc(r.tax) + '<br>登入碼：<b style="font-size:20px;letter-spacing:3px">' + esc(r.code) + '</b><br><button class="btn sm" style="margin-top:6px" onclick="shareLink(' + jsq("員和工業承攬商專區登入") + "," + jsq(msg) + ')">' + ic("share", 16, 2.4) + "傳給廠商</button></div></div></div></div>");
  window.scrollTo(0, 0);
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnVCode(vid) {
 if (!askOk("寄一組新的登入碼到這家廠商建檔的 Email？舊的會作廢。", cnVCode, arguments)) return;
 api("consVendorCode", {
  vid
 }).then((function(r) {
  toast("已寄到 " + r.to, "ok", 4e3);
  cnVendors();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnCommitBox(d) {
 var v = d.vendorInfo, ups = v.ups || [];
 return '<div class="box warn" style="margin-top:8px"><div class="r">' + ic("warn", 20) + '<div class="bt"><b>承諾書還沒確認</b><div class="m">' + (ups.length ? "廠商有上傳，先打開看負責人簽名、公司大小章：" + ups.map((function(f) {
  return '<button class="btn ghost sm" onclick="cnCommitView(' + jsq(v.id) + "," + jsq(f.id) + ')">' + ic("down", 14, 2.4) + esc(f.name) + "</button>";
 })).join(" ") : "廠商還沒上傳檔案；廠商用其他方式給了用印檔才確認，否則按「沒收到，請廠商補」。") + '<div class="btns" style="margin-top:6px"><button class="btn sm" onclick="cnCommit(' + jsq(v.id) + ',true,true)">' + ic("check", 16, 3) + "確認承諾書</button>" + '<button class="btn ghost sm" onclick="cnCommit(' + jsq(v.id) + ',false,true)">沒收到，請廠商補</button></div></div></div></div></div>';
}

function cnCommit(vid, ok, fromCase) {
 var why = "";
 if (!ok) {
  why = prompt("為什麼實際沒收到？（例：只有簽名沒有蓋章。該廠商進行中的案件會改為暫緩，並寄信請廠商補）", "");
  if (why === null) return;
  if (why.trim().length < 2) return toast("請寫原因", "err");
 } else if (!askOk("確認承諾書有負責人簽名、公司大小章？\n確認後檔案寄給承辦和環安衛留存，該廠商暫緩中的案件會自動恢復並通知廠商。", cnCommit, arguments)) return;
 api("consCommit", {
  vid,
  ok,
  comment: why.trim()
 }).then((function(r) {
  toast(ok ? "已確認，檔案已寄承辦和環安衛留存" + (r.moved.length ? "，恢復 " + r.moved.join("、") : "") : "已改為未收到" + (r.moved.length ? "，暫緩 " + r.moved.join("、") : ""), "ok", 4e3);
  if (fromCase) {
   rcClear();
   render();
  } else cnVendors();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

var CN_PM_PILL = {
 待審核: "warn",
 已核准: "ok",
 安全警報: "bad",
 不核准: "bad",
 已取消: "na",
 待測定: "warn",
 已逾期: "na"
};

function cnPmList(list, staff) {
 if (!list.length) return '<div class="muted">還沒有申請</div>';
 return '<div class="card">' + list.map((function(x) {
  var t = x.start + (x.end !== x.start ? "～" + x.end.slice(5) : "") + " " + x.from + "～" + x.to;
  var act = staff && (x.status === "待審核" || x.status === "安全警報") ? '<div class="btns"><button class="btn ghost sm" onclick="cnPmReview(' + jsq(x.id) + ",'reject')\">不核准</button>" + (x.status === "待審核" ? '<button class="btn sm" onclick="cnPmReview(' + jsq(x.id) + ",'approve')\">" + ic("check", 16, 3) + "核准</button>" : "") + "</div>" : "";
  var gas = !staff && x.gasToday ? '<button class="btn sm" onclick="cnGasStart(' + jsq(x.id) + ')">' + ic("pen", 16, 2.4) + "填氣體測定值（進入前）</button>" : !staff && x.status === "待測定" ? '<div class="muted sm">作業當天進入前在這裡填氣體測定值</div>' : "";
  return '<div class="cnwk" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center"><b>' + esc(x.type + "・" + x.id) + "</b>" + pill(CN_PM_PILL[x.status] || "na", "", x.status) + "</div>" + '<div class="muted sm">' + esc(t + "・" + x.area + "・" + x.desc + (x.hot ? "（" + x.hot + "）" : "")) + "</div>" + (x.x || []).map((function(y) {
   return '<div class="muted sm">' + esc(y[0]) + '：<span data-raw="1">' + esc(y[1]) + "</span></div>";
  })).join("") + (x.gas ? '<div class="muted sm">測定 O2 ' + esc(x.gas.o2) + "%、LEL " + esc(x.gas.lel) + "%、H2S " + esc(x.gas.h2s) + "ppm、CO " + esc(x.gas.co) + "ppm（" + esc(x.gas.who) + "）</div>" : "") + (x.alert ? '<div class="box bad"><div class="r">' + ic("warn", 18) + '<div class="bt"><div class="m">超標：' + esc(x.alert) + "。不得進入，通風後重新測定再填一次。</div></div></div></div>" : "") + (!staff && x.status === "安全警報" ? '<button class="btn sm line" onclick="cnGasStart(' + jsq(x.id) + ')">重新測定後再填</button>' : "") + (x.rvBy && x.status !== "待審核" ? '<div class="muted sm">' + esc((x.status === "已核准" ? "核准：" : "審核：") + x.rvBy + (x.rvAt ? "　" + x.rvAt : "")) + "</div>" : "") + (x.status === "已核准" && !x.pdf ? '<div class="muted sm">許可證等施工案件核准、簽名都齊了才產出，會隨核准信寄出</div>' : "") + (x.comment ? '<div class="muted sm">意見：' + esc(x.comment) + "</div>" : "") + gas + act + "</div>";
 })).join("") + "</div>";
}

function cnGasStart(pid) {
 var d = S.cpub.d, s = d.pmSafe;
 var o2 = prompt("O2（%），標準 ≥ " + s.O2_MIN, "");
 if (o2 === null) return;
 var lel = prompt("LEL（%），標準 ≤ " + s.LEL_MAX, "");
 if (lel === null) return;
 var h2s = prompt("H2S（ppm），標準 ≤ " + s.H2S_MAX, "");
 if (h2s === null) return;
 var co = prompt("CO（ppm），標準 ≤ " + s.CO_MAX, "");
 if (co === null) return;
 var who = prompt("測定人員姓名", d.sup || "");
 if (who === null) return;
 cnPub("consPubPermitGas", {
  pid,
  o2,
  lel,
  h2s,
  co,
  gasWho: who
 }).then((function(r) {
  toast(r.alerts.length ? "超標：不得進入，通風後重新測定" : r.status === "已核准" ? "合格，已放行" : "合格，等環安衛核准", r.alerts.length ? "err" : "ok", 5e3);
  S.cpub.reload = true;
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
 }));
}

function cnPmStart() {
 var d = S.cpub.d;
 S.cpub.pm = true;
 S.cpub.f = {
  types: d.pmMissing && d.pmMissing.length ? d.pmMissing.slice() : d.pmTypes.length === 1 ? d.pmTypes.slice() : [],
  pmSup: d.sup,
  pmArea: d.area,
  chk: {}
 };
 window.scrollTo(0, 0);
 render();
}

function cnPmTogChk(t, i) {
 var c = S.cpub.f.chk[t] = S.cpub.f.chk[t] || [];
 c[i] = !c[i];
 cnPmKeep();
 var y = window.scrollY;
 render();
 window.scrollTo(0, y);
}

function cnPmKeep() {
 [ "pmStart", "pmEnd", "pmFrom", "pmTo", "pmArea", "pmDesc", "pmO2", "pmLel", "pmH2s", "pmCo", "pmWho", "pmLift", "pmSup" ].forEach((function(id) {
  var el = $(id);
  if (el) S.cpub.f[id] = el.value;
 }));
}

function cnPmForm() {
 var P = S.cpub, d = P.d, f = P.f, types = f.types || [];
 var same = types.some((function(t) {
  return d.pmSameDay.indexOf(t) >= 0;
 }));
 var h = '<div class="muted">施工期間 ' + esc(d.start + "～" + d.end) + "。動火、吊掛許可限當天，隔天要重新申請。</div>" + '<label class="nl req">作業類別</label>' + cnChips("types", d.pmTypes, types) + '<div class="r2">' + cnField("pmStart", "作業日期", f.pmStart, {
  type: "date",
  max: 10,
  change: "cnRedraw()"
 }) + (same ? "" : cnField("pmEnd", "結束日期（多日才填）", f.pmEnd, {
  type: "date",
  max: 10,
  req: false
 })) + "</div>" + '<div class="r2">' + cnField("pmFrom", "起始時間", f.pmFrom || "08:00", {
  type: "time",
  max: 5
 }) + cnField("pmTo", "結束時間", f.pmTo || "17:00", {
  type: "time",
  max: 5
 }) + "</div>" + cnField("pmArea", "作業區域", f.pmArea) + cnField("pmDesc", "工程內容概述", f.pmDesc, {
  max: 100
 }) + (types.indexOf("動火作業") >= 0 ? '<label class="nl req">動火方式</label>' + cnChips("hot", d.hotList, f.hot) : "");
 if (types.indexOf("局限空間作業") >= 0) {
  var gToday = (f.pmStart || "") === d.today;
  h += '<div class="sec">作業環境測定<small>O2 ≥ ' + d.pmSafe.O2_MIN + "%、LEL ≤ " + d.pmSafe.LEL_MAX + "%、H2S ≤ " + d.pmSafe.H2S_MAX + "ppm、CO ≤ " + d.pmSafe.CO_MAX + "ppm</small></div>" + (gToday ? '<div class="muted sm">還沒測就先空著，進入前再到案件頁填。</div>' + '<div class="r2">' + cnField("pmO2", "O2（%）", f.pmO2, {
   mode: "decimal",
   max: 6,
   req: false
  }) + cnField("pmLel", "LEL（%）", f.pmLel, {
   mode: "decimal",
   max: 6,
   req: false
  }) + "</div>" + '<div class="r2">' + cnField("pmH2s", "H2S（ppm）", f.pmH2s, {
   mode: "decimal",
   max: 6,
   req: false
  }) + cnField("pmCo", "CO（ppm）", f.pmCo, {
   mode: "decimal",
   max: 6,
   req: false
  }) + "</div>" + cnField("pmWho", "測定人員", f.pmWho, {
   max: 20,
   req: false
  }) : '<div class="cnno">作業當天進入前測定，在案件頁填測定值，合格才能進入。</div>') + cnField("pmLift", "關聯吊掛許可編號（需要吊掛才填）", f.pmLift, {
   max: 20,
   req: false
  });
 }
 types.forEach((function(t) {
  var c = f.chk[t] || [], fx = f.x = f.x || {};
  fx[t] = fx[t] || {};
  h += cnPmX(d, t, fx[t], "S.cpub.f.x[" + jsq(t) + "]");
  h += '<div class="sec">' + esc(t) + '注意事項<small>逐項確認</small></div><div class="card">' + d.pmCheck[t].map((function(x, i) {
   return '<label class="cnagree" style="margin:6px 0"><input type="checkbox"' + (c[i] ? " checked" : "") + ' onchange="cnPmTogChk(' + jsq(t) + "," + i + ')"><span>' + (i + 1) + ". <span>" + esc(x) + "</span></span></label>";
  })).join("") + "</div>";
 }));
 h += cnField("pmSup", "申請人（施工現場監督人員）", f.pmSup, {
  max: 20
 }) + cnSigBox("申請人請簽全名") + cnOk("pmBtn") + '<div id="pmErr"></div>';
 $("app").innerHTML = h;
 bar('<button class="btn ghost" onclick="S.cpub.pm=false;S.cpub.f={};render()">取消</button><button class="btn off" id="pmBtn" onclick="cnPmGo()">' + ic("check", 22, 3) + "送出申請</button>");
 sigInit();
}

function cnPmGo() {
 cnPmKeep();
 var f = S.cpub.f, b = {
  types: f.types || [],
  start: f.pmStart,
  end: f.pmEnd || f.pmStart,
  from: f.pmFrom,
  to: f.pmTo,
  area: f.pmArea,
  desc: f.pmDesc,
  hot: f.hot || [],
  o2: f.pmO2,
  lel: f.pmLel,
  h2s: f.pmH2s,
  co: f.pmCo,
  gasWho: f.pmWho,
  lift: f.pmLift,
  sup: f.pmSup,
  checks: f.chk,
  x: f.x || {}
 };
 if (!b.types.length) return toast("請勾選作業類別", "err");
 for (var i = 0; i < b.types.length; i++) {
  var xm = cnPmXMiss(S.cpub.d, b.types[i], b.x[b.types[i]]);
  if (xm) return toast(esc(xm), "err", 4e3);
 }
 if (!SIG.drawn) return toast("請簽名", "err");
 b.image = sigExport();
 if (!b.image) return toast("簽名太小，請簽大一點", "err");
 if (!cnOkChk()) return;
 cnBusy("pmBtn", "送出中…");
 cnPub("consPubPermit", b).then((function(r) {
  S.cpub.pm = false;
  S.cpub.f = {};
  S.cpub.reload = true;
  window.scrollTo(0, 0);
  render();
  toast(r.alerts.length ? "已送出：氣體測定超標，不得進入，請通風後重新測定" : r.permits.every((function(x) {
   return x.status === "已核准";
  })) ? "已核准，可以依許可期間作業" : "已送出，等環安衛核准", r.alerts.length ? "err" : "ok", 5e3);
 })).catch((function(e) {
  $("pmErr").innerHTML = errBox("沒有送出", e.message);
  cnUnbusy("pmBtn", "再送一次");
 }));
}

function cnPmReview(id, dec) {
 var c = "";
 if (dec !== "approve") {
  c = prompt("不核准的原因（廠商會看到）", "");
  if (c === null) return;
  if (c.trim().length < 2) return toast("請寫原因", "err");
 } else if (!askOk("核准這張許可單？", cnPmReview, arguments)) return;
 api("consPermitReview", {
  id,
  decision: dec,
  comment: c.trim()
 }).then((function() {
  toast(dec === "approve" ? "已核准" : "已不核准", "ok");
  rcClear();
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
 }));
}

function cnVHome() {
 var P = S.cpub;
 setTitle("承攬商專區");
 if (!P.d || P.reload) {
  P.reload = false;
  if (!P.d) $("app").innerHTML = loading("讀取中…");
  cnPub("consPubVHome").then((function(d) {
   P.d = d;
   render();
  })).catch((function(e) {
   if (/重新登入|已失效/.test(e.message)) {
    S.cpub = {
     kind: "login",
     f: {}
    };
    return render();
   }
   cnFail(e);
  }));
  return;
 }
 var d = P.d, tab = P.tab || "c";
 cnHero(d.vendor.name, "承攬商專區・統編 " + d.vendor.tax);
 var h = (P.demo ? '<div style="display:flex;justify-content:space-between;align-items:center;margin:0 2px 8px"><span class="muted">示範</span><button class="btn ghost sm" onclick="S.cpub=null;go(\'cons\',{},true)">結束示範</button></div>' : "") + '<div class="seg2 cstab" style="grid-template-columns:repeat(3,minmax(0,1fr))">' + [ [ "c", "施工案件" ], [ "r", "施工前必讀" ], [ "v", "公司・承諾書" ] ].map((function(x) {
  return '<button class="' + (tab === x[0] ? "on" : "") + '" onclick="S.cpub.tab=' + jsq(x[0]) + ';render()">' + esc(x[1]) + "</button>";
 })).join("") + "</div>";
 if (d.commit.st !== "ok" && tab !== "v") h += '<div class="box warn"><div class="r">' + ic("warn", 22) + '<div class="bt"><b>承攬商安全衛生承諾書</b><div class="m">' + esc(d.commit.text) + '</div><button class="btn sm" style="margin-top:8px" onclick="S.cpub.tab=\'v\';render()">去處理</button></div></div></div>';
 if (tab === "c") {
  var on = d.cases.filter((function(x) {
   return [ "已駁回", "已取消", "已結案" ].indexOf(x.status) < 0 && x.end >= d.today;
  })), off = d.cases.filter((function(x) {
   return on.indexOf(x) < 0;
  }));
  on.sort((function(a, b) {
   return (b.todo ? 1 : 0) - (a.todo ? 1 : 0);
  }));
  var row = function(x) {
   var st = x.status === "已核准" ? x.start > d.today ? "已核准・待進場" : x.end < d.today ? "已完工" : "施工中" : x.status;
   return '<button class="li cs" onclick="S.cpub={kind:\'case\',vs:S.cpub.vs,demo:S.cpub.demo,cid:' + jsq(x.id) + ',f:{}};render()"><span class="mn"><span class="mt">' + esc(x.id + "・承辦 " + (x.handler || "—")) + '</span><span class="nm">' + esc(x.work) + "</span>" + '<span class="mt">' + esc(x.area + "・" + x.start + (x.end !== x.start ? "～" + x.end.slice(5) : "")) + "</span>" + (x.todo && on.indexOf(x) >= 0 ? '<span class="mt" style="color:#B45309;font-weight:800">▶ ' + esc(x.todo) + "</span>" : "") + '<span class="mt">' + esc("施工人員 " + x.wSigned + "/" + x.workers + " 已簽" + (x.permits ? "・許可 " + x.permits + " 張" : "") + (x.docs ? "・文件 " + x.docs + " 份" : "")) + "</span></span>" + '<span class="csr">' + pill(CN_ST_PILL[x.status] || "na", "", st) + ic("chev", 18, 2.6) + "</span></button>";
  };
  h += '<div class="sec">進行中 ' + on.length + "</div>" + (on.length ? '<div class="list">' + on.map(row).join("") + "</div>" : '<div class="empty">目前沒有進行中的案件</div>') + '<div class="card" style="margin-top:10px"><div class="fh"><b>要申請新的施工？</b></div><div class="muted">請向員和承辦人員索取申請連結，30 天內拿到的也可以再用。</div>' + '<button class="btn line" onclick="cnAskLink()">' + ic("share", 18, 2.4) + "傳訊息給員和承辦人員索取連結</button></div>" + cnFlow(-1, true) + '<div class="sec">歷史紀錄 ' + off.length + "</div>" + (off.length ? '<div class="list">' + off.map(row).join("") + "</div>" : '<div class="empty">沒有歷史紀錄</div>');
 } else if (tab === "r") {
  h += '<div class="muted sm" style="margin:6px 2px 4px">進廠施工前，請負責人和每位施工人員都看過。</div>' + '<div class="sec">員和施工安全衛生規定</div><div class="card"><ol style="margin:0 0 0 20px">' + d.rules.map((function(x) {
   return '<li style="margin:4px 0">' + esc(x) + "</li>";
  })).join("") + "</ol></div>" + '<div class="sec">員和廠區危害告知</div>' + d.notice.map((function(s0) {
   return '<div class="cnno"><b>' + esc(s0.t) + "</b><ul>" + s0.x.map((function(x) {
    return "<li>" + esc(x) + "</li>";
   })).join("") + "</ul></div>";
  })).join("") + '<div class="sec">權利義務與罰則</div>' + cnDuty(d.duty) + '<div class="sec">高風險作業<small>點開看主要危害與一定要做的防護</small></div>' + cnRiskList(RISK.map((function(r, i) {
   return i;
  }))) + '<div class="sec">特殊作業許可的注意事項<small>申請時要逐項確認做到</small></div>' + Object.keys(d.pmCheck).map((function(t) {
   return '<details class="card" style="margin:8px 0"><summary style="font-weight:800;font-size:16px">' + esc(t) + '</summary><ol style="margin:8px 0 0 20px">' + d.pmCheck[t].map((function(x) {
    return '<li style="margin:3px 0">' + esc(x) + "</li>";
   })).join("") + "</ol>" + (t === "局限空間作業" ? '<div class="muted sm">進入前測定標準：O2 ≥ ' + d.pmSafe.O2_MIN + "%、LEL ≤ " + d.pmSafe.LEL_MAX + "%、H2S ≤ " + d.pmSafe.H2S_MAX + "ppm、CO ≤ " + d.pmSafe.CO_MAX + "ppm</div>" : "") + "</details>";
  })).join("");
 } else {
  var v = d.vendor, row2 = function(k, x) {
   return x ? '<div class="kv"><span>' + esc(k) + "</span><b>" + esc(x) + "</b></div>" : "";
  };
  h += '<div class="sec">公司資料</div><div class="card">' + row2("公司", v.name) + row2("統一編號", v.tax) + row2("聯絡人", v.contact) + row2("電話", v.phone) + row2("Email", v.email) + row2("承攬類別", v.types) + '<div class="muted sm">資料有變更：請向員和承辦人員索取建檔連結，用這支手機（已登入）重新填一次。</div></div>' + '<div class="sec">承攬商安全衛生承諾書</div><div class="card"><div class="kv"><span>狀態</span><b>' + pill(d.commit.st === "ok" ? "ok" : "warn", d.commit.st === "ok" ? "check" : "", d.commit.text) + "</b></div>" + (d.commitFiles.length ? d.commitFiles.map((function(x) {
   return '<div class="cnfile"><span>' + esc(x.name) + '</span><small class="muted">已上傳 ' + esc(x.at.slice(5)) + "</small></div>";
  })).join("") : "") + '<button class="btn line" id="vcBlank" onclick="cnCommitBlank()">' + ic("down", 18, 2.4) + "下載承諾書（已帶入公司資料）</button>" + (d.commit.st !== "ok" ? '<div class="muted sm" style="margin-top:8px">負責人簽名、蓋公司大章與負責人小章後，拍照或掃描上傳：</div>' + cnFilesBoxK("files", "vcUp", 2) + (P.f.files && P.f.files.length ? '<button class="btn" id="vcUpBtn" onclick="cnCommitUp(\'vcUpBtn\')">' + ic("up", 18, 2.6) + "上傳承諾書</button>" : "") : "") + "</div>" + (P.demo ? "" : '<button class="btn ghost" onclick="cnVLogout()">' + ic("logout", 18, 2.4) + "登出這支手機</button>");
 }
 $("app").innerHTML = h + '<div id="vErr"></div>';
 bar("");
}

function cnCommitUp(btn) {
 cnBusy(btn, "上傳中…");
 var P = S.cpub, vs = P.vs || cnVs();
 api("consPubVCommit", {
  vs,
  files: P.f.files || []
 }, {
  token: "-"
 }).then((function() {
  P.f.files = [];
  toast("已上傳，環安衛確認後會通知", "ok", 4e3);
  if (P.kind === "vhome") {
   P.reload = true;
  }
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 5e3);
  btnBack(btn);
 }));
}

function cnCommitBlank() {
 cnBusy("vcBlank", "產生中…（約 10 秒）");
 cnPub("consPubVCommitBlank").then((function(r) {
  cnB64Save(r);
  cnUnbusy("vcBlank", "下載承諾書（已帶入公司資料）");
 })).catch((function(e) {
  toast(esc(e.message), "err");
  cnUnbusy("vcBlank", "下載承諾書（已帶入公司資料）");
 }));
}

function cnDocGet(fid) {
 toast("下載中…", "", 1500);
 cnPub("consPubVDoc", {
  fid,
  cid: S.cpub.cid || S.cpub.d.id
 }).then(cnB64Save).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnAskLink() {
 var v = S.cpub.d && S.cpub.d.vendor || {};
 var t = "您好，我是" + (v.name || "") + "（統編 " + (v.tax || "") + "），要申請新的入廠施工：" + String.fromCharCode(10) + "工程：" + String.fromCharCode(10) + "預計日期：" + String.fromCharCode(10) + "麻煩傳「施工申請連結」給我，謝謝。";
 if (navigator.share) navigator.share({
  text: t
 }).catch((function(e) {
  if (!e || e.name !== "AbortError") linkDlg("", t);
 })); else copyText(t, "已複製，可以貼到 LINE 傳給承辦人員");
}

function cnVLogout() {
 if (!askOk("登出這支手機？下次要重新輸入統編與登入碼。", cnVLogout, arguments, true)) return;
 cnPub("consPubVLogout").catch((function() {}));
 cnVs(null);
 S.cpub = {
  kind: "login",
  f: {}
 };
 render();
}

function cnRiskFor(txt) {
 var map = [ [ "動火", 0 ], [ "高架", 1 ], [ "局限", 2 ], [ "吊掛", 3 ], [ "電氣", 4 ], [ "堆高機", 5 ], [ "有機溶劑", 6 ], [ "粉塵", 7 ], [ "化學品", 8 ] ], out = [];
 map.forEach((function(m) {
  if (String(txt).indexOf(m[0]) >= 0 && out.indexOf(m[1]) < 0) out.push(m[1]);
 }));
 return out;
}

function cnRiskList(idx) {
 if (typeof RISK === "undefined") return "";
 var open = S.cpub.rk;
 return '<div class="list">' + idx.map((function(i) {
  var r = RISK[i], d = r.zh, on = open === i;
  return '<div class="li rk' + (on ? " on" : "") + '" role="button" tabindex="0" onclick="S.cpub.rk=' + (on ? "null" : i) + ';cnRedraw()" style="display:block">' + '<div style="display:flex;align-items:center;gap:10px">' + r.icons.map((function(n) {
   return '<img src="' + n + '.svg" alt="" style="width:40px;height:40px;flex-shrink:0">';
  })).join("") + '<b style="font-size:17px;flex:1">' + esc(d[0]) + "</b>" + ic("chev", 18, 2.6) + "</div>" + (on ? '<div style="margin-top:10px"><div class="sec" style="margin:6px 0 2px">主要危害</div><ul style="margin:0 0 6px 18px">' + d[1].map((function(x) {
   return "<li>" + esc(x) + "</li>";
  })).join("") + "</ul>" + '<div class="sec" style="margin:6px 0 2px">一定要做</div><ol style="margin:0 0 6px 18px">' + d[2].map((function(x) {
   return "<li><b>" + esc(x) + "</b></li>";
  })).join("") + "</ol>" + '<div class="muted sm">法規依據：' + esc(d[3]) + "</div></div>" : "") + "</div>";
 })).join("") + "</div>";
}

function cnDemoStart() {
 toast("準備示範資料…", "", 1500);
 api("consDemo", {}).then((function(d) {
  S.cpub = {
   kind: "login",
   demoLogin: {
    tax: d.tax,
    code: d.code,
    data: d
   },
   f: {}
  };
  window.scrollTo(0, 0);
  render();
 })).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

(function() {
 var st = document.createElement("style");
 st.textContent = ".hzr{border:1.5px solid #D5DCE6;border-radius:12px;padding:10px 12px;margin:10px 0}.hzr h4{margin:0 0 2px;font-size:16px}.hzr .bd{color:#92400E;font-size:14px;margin-bottom:6px}" + ".hzs{display:grid;grid-template-columns:62px 1fr 1fr 58px;gap:6px;align-items:center;margin:8px 0}.hzs span{font-size:14px;font-weight:800;color:var(--sub)}.hzs select{min-height:44px;border:1.5px solid #C9D2DE;border-radius:10px;font-size:16px;background:#fff;padding:0 6px;width:100%}" + ".hzl{text-align:center;border-radius:10px;padding:9px 2px;font-weight:900;font-size:15px;background:#EEF1F5}.hzl.l5,.hzl.l4{background:#FEE2E2;color:#991B1B}.hzl.l3{background:#FEF3C7;color:#92400E}.hzl.l2,.hzl.l1{background:#DCFCE7;color:#166534}" + ".hzt{font-size:15px;margin:4px 0;line-height:1.5}.hzt b{color:var(--sub);font-size:13px;margin-right:6px}.hzr textarea{width:100%}.hzx{font-size:14px;line-height:1.7}";
 document.head.appendChild(st);
})();

var HZ_MXC = {
 5: [ 2, 3, 4, 4, 5 ],
 4: [ 2, 3, 3, 4, 4 ],
 3: [ 1, 2, 3, 3, 4 ],
 2: [ 1, 2, 2, 3, 3 ],
 1: [ 1, 1, 1, 2, 2 ]
};

function cnHzLv(a) {
 return (HZ_MXC[a[0]] || [])[a[1] - 1] || 0;
}

function cnHzQs(o) {
 var c = !!(o.civil || (S.cpub.vendor || {}).civil);
 return (o.hz ? o.hz.q : []).filter((function(q) {
  return q.k !== "big" || c || ((S.cpub.f.hz || {}).big || {}).a;
 }));
}

function cnHzNeed(o, f) {
 var h = f.hz || {}, fc = f.hzForce || [];
 return cnHzQs(o).filter((function(q) {
  var x = h[q.k] || {};
  if (fc.indexOf(q.k) >= 0) return true;
  if (x.a !== "有") return false;
  return q.k !== "roof" || (x.mat || []).some((function(m) {
   return o.hz.thin.indexOf(m) >= 0;
  }));
 })).map((function(q) {
  return q.k;
 }));
}

var CN_HZTIP = {
 roof: [ "屋頂板、採光罩看起來結實，人踩上去就可能破", "踏板、安全網、安全帶三樣備齊才能上去", "下雨、強風、天色暗就停工" ],
 conf: [ "缺氧、有毒氣體看不到，進去幾秒就會昏倒", "沒通風、沒測定，頭也不能伸進去", "有人倒下，不可直接進去救，先通知員和並撥 119" ],
 rope: [ "主繩之外，另外掛一條救命繩", "繩索綁在結構上，轉角要加護套", "下方圍起來，不可有人" ],
 big: [ "由專業人員設計、組配、指揮", "每天作業前檢查，有異常就停工" ]
};

function cnHzLate(o, f, start, end) {
 if (!o.hz || !o.hz.minDays || !start || String(end || start) < o.hz.from) return "";
 var need = cnHzNeed(o, f), d = new Date, was = S.cpub.fix ? S.cpub.d : null, old = was && was.hz && was.hz.need || [];
 d.setDate(d.getDate() + o.hz.minDays);
 var min = d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
 if (!need.length || start >= min || was && start >= was.start && need.every((function(k) {
  return old.indexOf(k) >= 0;
 }))) return "";
 return "開工日太近：危險作業要在開工 " + o.hz.minDays + " 天前申請，最早可選 " + min;
}

function cnWkDay(n) {
 var d = new Date;
 while (n > 0) {
  d.setDate(d.getDate() + 1);
  if (d.getDay() % 6) n--;
 }
 return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
}

function cnHzForm(o, f) {
 if (!o.hz) return "";
 var h = f.hz = f.hz || {}, fc = f.hzForce || [], need = cnHzNeed(o, f), hot = (f.spec || []).indexOf("動火作業") >= 0;
 h.have = h.have || {};
 var s = '<div class="sec">危險作業</div>' + cnHzQs(o).map((function(q) {
  var x = h[q.k] || {}, on = need.indexOf(q.k) >= 0;
  return '<label class="nl req">' + esc(q.q) + '</label><div class="cwrap">' + (fc.indexOf(q.k) >= 0 ? [ "有" ] : o.hz.ans).map((function(a) {
   return '<button type="button" class="chip' + (x.a === a ? " on" : "") + '" onclick="cnHzA(' + jsq(q.k) + "," + jsq(a) + ')">' + (x.a === a ? ic("check", 14, 3) : "") + esc(a) + "</button>";
  })).join("") + "</div>" + (x.a !== "有" ? "" : q.f.map((function(F) {
   if (F[2]) return '<label class="nl req">' + esc(F[1]) + '</label><div class="cwrap">' + F[2].map((function(m) {
    var y = (x[F[0]] || []).indexOf(m) >= 0;
    return '<button type="button" class="chip' + (y ? " on" : "") + '" onclick="cnHzM(' + jsq(q.k) + "," + jsq(F[0]) + "," + jsq(m) + ')">' + (y ? ic("check", 14, 3) : "") + esc(m) + "</button>";
   })).join("") + "</div>";
   return on ? '<label class="nl req">' + esc(F[1]) + '</label><input class="field" data-wk="1" maxlength="40" value="' + esc(x[F[0]] || "") + '" oninput="S.cpub.f.hz[' + jsq(q.k) + "][" + jsq(F[0]) + ']=this.value">' : "";
  })).join(""));
 })).join("");
 if (!need.length) return s;
 s += '<div class="cnno cnhzw"><b>' + ic("warn", 16, 2.6) + "<span>這是危險作業，通報完成前不能開工</span></b><ol>" + [ "開工前 " + o.hz.lateDays + " 個工作天送出這份申請，不到 " + (o.hz.minDays || 3) + " 天不受理", "員和環安衛評估風險，施工負責人上網確認評估表", "作業前 3 天到勞動部平台通報，最遲 12 小時前完成", "開工當天確認防護都到位，才開始作業", "地點、日期、內容有變，要重新通報" ].map((function(x) {
  return "<li>" + esc(x) + "</li>";
 })).join("") + "</ol>" + (cnHzLate(o, f, f.caStart, f.caEnd) ? '<div class="cnlate"><span>' + esc(cnHzLate(o, f, f.caStart, f.caEnd)) + "</span></div>" : f.caStart && f.caStart < cnWkDay(o.hz.lateDays) ? '<div class="cnlate"><span>開工日很近，評估和通報可能來不及，建議改期</span></div>' : "") + "</div>" + need.filter((function(k) {
  return CN_HZTIP[k];
 })).map((function(k) {
  return '<div class="cntip"><b>安全提醒</b>' + CN_HZTIP[k].map((function(x) {
   return "<div>• <span>" + esc(x) + "</span></div>";
  })).join("") + "</div>";
 })).join("") + '<div class="sec">現場已經有的防護<small>有的才勾；沒勾的，施工前要備妥</small></div>' + need.map((function(k) {
  return (o.hz.rows[k] || []).filter((function(R) {
   return !R.hot || hot;
  })).map((function(R) {
   var a = h.have[R.k] = h.have[R.k] || [];
   return '<div class="hzr"><h4>' + esc(R.a) + '</h4><div class="bd">' + esc(R.h) + "</div>" + R.n.map((function(n, i) {
    return '<label class="cnagree" style="margin:6px 0"><input type="checkbox"' + (a[i] ? " checked" : "") + ' onchange="S.cpub.f.hz.have[' + jsq(R.k) + "][" + i + ']=this.checked"><span>' + esc(n) + "</span></label>";
   })).join("") + "</div>";
  })).join("");
 })).join("");
 return s;
}

function cnHzSpec() {
 var o = S.cpub.form, f = S.cpub.f;
 f.spec = f.spec || [];
 cnHzNeed(o, f).forEach((function(k) {
  var s = o.hz.spec[k];
  if (s && f.spec.indexOf(s) < 0) f.spec.push(s);
 }));
 cnRedraw();
}

function cnHzA(k, a) {
 var h = S.cpub.f.hz;
 h[k] = Object.assign({}, h[k], {
  a
 });
 cnHzSpec();
}

function cnHzM(k, key, m) {
 var x = S.cpub.f.hz[k], a = x[key] = x[key] || [], i = a.indexOf(m);
 if (i >= 0) a.splice(i, 1); else a.push(m);
 cnHzSpec();
}

function cnHzBody(f) {
 return f.hz ? JSON.parse(JSON.stringify(f.hz)) : null;
}

function cnHzMiss(o, f) {
 if (!o || !o.hz) return "";
 var h = f.hz || {}, need = cnHzNeed(o, f), out = "";
 cnHzQs(o).some((function(q) {
  var x = h[q.k] || {};
  if (!x.a) {
   out = "請回答：" + q.q;
   return true;
  }
  if (x.a !== "有") return false;
  return q.f.some((function(F) {
   if (F[2] ? !(x[F[0]] || []).length : need.indexOf(q.k) >= 0 && !String(x[F[0]] || "").trim()) {
    out = "請" + (F[2] ? "勾選" : "填") + "：" + F[1];
    return true;
   }
   return false;
  }));
 }));
 return out;
}

function cnHzBrief(list) {
 return list && list.length && list.map ? '<div class="cnno"><b>危險作業：一定要做到的措施</b><ul>' + list.map((function(x) {
  return '<li><b style="display:inline">' + esc(x.a) + "</b>　<span>" + esc(x.h) + "</span><br><span>" + esc(x.m) + "</span></li>";
 })).join("") + "</ul></div>" : "";
}

function cnHzNow(v) {
 return String(v || "").split("；").map((function(x) {
  return "<span>" + esc(x) + "</span>";
 })).join("；");
}

function cnHzTable(cur, note) {
 return cur.rows.map((function(x, i) {
  return '<div class="hzr"><h4>' + (i + 1) + ". " + esc(x.a) + '</h4><div class="bd">' + esc(x.h) + '</div><div class="hzt"><b>現有防護</b>' + cnHzNow(x.now) + '</div><div class="hzt"><b>處理措施</b>' + esc(x.m) + "</div>" + (note ? "" : '<div class="hzt"><b>風險等級</b>' + cnHzLv(x.b) + " → " + cnHzLv(x.r) + "</div>") + "</div>";
 })).join("");
}

function cnHzPdfBtn(d, pub) {
 return d.hz.cur.pdf ? '<button class="btn ghost" onclick="cnHzFile(' + jsq(d.hz.cur.pdf) + "," + (pub ? 1 : 0) + ')">' + ic("down", 18, 2.4) + "下載評估表</button>" : "";
}

function cnHzFile(fid, pub) {
 toast("下載中…", "", 1500);
 (pub ? cnPub("consPubHzFile", {
  fid
 }) : api("consHzFile", {
  id: S.cnD.id,
  fid
 })).then(cnB64Save).catch((function(e) {
  toast(esc(e.message), "err", 4e3);
 }));
}

function cnHzNotifyForm(d, F, pub) {
 F.files = F.files || [];
 return '<label class="nl req">通報日期</label><input class="field" id="hzDay" type="date" value="' + esc(F.day || "") + '" onchange="' + (pub ? "S.cpub.f.hzN" : "S.cnHzN") + '.day=this.value">' + '<label class="nl req">平台案件編號</label><input class="field" id="hzNo" maxlength="40" value="' + esc(F.no === undefined ? F.no = d.hz.prevNo || "" : F.no) + '" oninput="' + (pub ? "S.cpub.f.hzN" : "S.cnHzN") + '.no=this.value">' + '<label class="nl req">平台下載的通報完成檔案，或完成畫面</label>' + cnHzFiles(F, pub) + '<button class="btn" id="hzNBtn" onclick="cnHzNGo(' + (pub ? 1 : 0) + ')">' + ic("check", 20, 3) + '登錄通報</button><div id="hzErr"></div>';
}

var CN_ADDR = "桃園市平鎮區新安里洪圳路366號";

function cnHzPlat(d, pub) {
 var own = pub ? 0 : 1, n = (d.workers || []).length, tax = (d.vendorInfo || {}).tax || (S.cpub && S.cpub.d === d ? d.tax : "") || "";
 var days = Math.round((new Date(d.end + "T00:00:00") - new Date(d.start + "T00:00:00")) / 864e5) + 1;
 var rows = [ [ "實際作業單位", d.vendor ], [ "統一編號", tax ], [ "工作場所負責人", d.sup ], [ "電話", d.supPhone ], [ "現場作業人數", n ? String(n) : "" ], [ "作業名稱", d.work ], [ "作業地點", CN_ADDR + (d.area ? "（" + d.area + "）" : "") ], [ "預期期間", d.start + "～" + d.end ], [ "危險作業項目", d.hz.kind ] ].filter((function(x) {
  return x[1];
 }));
 return '<details class="cnpriv cnno"' + (own ? " open" : "") + "><summary><b>平台要填的資料</b></summary>" + rows.map((function(x) {
  return '<div class="kv"><span>' + esc(x[0]) + '</span><b data-raw="1" onclick="copyText(' + jsq(x[1]) + ')">' + esc(x[1]) + "</b></div>";
 })).join("") + '<div class="muted sm">點一下複製。最遲作業前 12 小時完成。</div>' + (days > 14 ? '<div class="muted sm">施工期間超過兩週，請分次通報。</div>' : "") + "</details>";
}

function cnHzFiles(F, pub) {
 F.files = F.files || [];
 return F.files.map((function(x, i) {
  return '<div class="cnfile"><span data-raw="1">' + esc(x.name) + '</span><button type="button" class="btn ghost sm" onclick="cnHzN(' + (pub ? 1 : 0) + ").files.splice(" + i + ',1);render()">移除</button></div>';
 })).join("") + (F.files.length < 3 ? '<label class="btn line" for="hzFile">' + ic("plus", 18, 2.6) + '選擇檔案</label><input type="file" id="hzFile" multiple accept=".pdf,.jpg,.jpeg,.png" style="display:none" onchange="cnHzPick(this,' + (pub ? 1 : 0) + ')">' : "");
}

function cnHzCxl(d, pub) {
 var z = d.hz, c = z && z.cur;
 if (!c || !c.nd) return "";
 var h = '<div class="sec" id="hzSec">危險作業通報</div>';
 if (c.cd) return h + cnStCard("ok", "平台已取消（" + c.cd + "）", "");
 if (!z.cxl) return "";
 if (pub && z.who === "員和") return h + cnStCard("info", "", "由員和到平台取消通報。");
 if (!pub && !d.isEhs) return h + cnStCard("warn", "還沒登錄平台取消", "");
 var F = cnHzN(pub), k = pub ? "S.cpub.f.hzN" : "S.cnHzN";
 return h + '<div class="card"><b>到平台取消通報</b><div class="muted sm">要在原定作業前取消。</div>' + (c.nno ? '<div class="kv"><span>平台案件編號</span><b>' + esc(c.nno) + "</b></div>" : "") + '<a class="btn line" href="https://hwri.osha.gov.tw/reportWaring/login.html" target="_blank" rel="noopener">' + ic("arrow", 18, 2.4) + "開啟通報平台</a>" + '<label class="nl req">取消日期</label><input class="field" id="hzDay" type="date" value="' + esc(F.day || "") + '" onchange="' + k + '.day=this.value"><label class="nl req">取消完成的畫面或文件</label>' + cnHzFiles(F, pub) + '<button class="btn" id="hzNBtn" onclick="cnHzCxlGo(' + (pub ? 1 : 0) + ')">' + ic("check", 20, 3) + '登錄平台取消</button><div id="hzErr"></div></div>';
}

function cnHzCxlGo(pub) {
 var F = cnHzN(pub), d = pub ? S.cpub.d : S.cnD;
 if (!F.day) return toast("請填取消日期", "err");
 if (!(F.files || []).length) return toast("請上傳平台取消完成的畫面或文件", "err", 4e3);
 cnHzRun("hzNBtn", "上傳中…", "登錄平台取消", pub, pub ? "consPubHzNotify" : "consHzNotify", {
  cancel: true,
  day: F.day,
  files: F.files
 }, "已登錄平台取消");
}

function cnStopHtml(d) {
 if (!d.canStop) return "";
 var m = S.cnStop && S.cnStop.id === d.id ? S.cnStop.m : "";
 if (!m) return '<div class="btns"><button class="btn line" onclick="S.cnStop={id:S.cnD.id,m:\'change\'};render()">改期或改內容</button><button class="btn line" onclick="S.cnStop={id:S.cnD.id,m:\'cancel\'};render()">取消施工</button></div>';
 return '<div class="card"><b>' + (m === "cancel" ? "取消施工" : "改期或改內容") + '</b><div class="muted sm">' + (m === "cancel" ? "會通知施工負責人不要進場，許可證一併取消。" : "會通知停工，退回給施工負責人修改。重新核准前不能施工，許可證要重新申請。") + "</div>" + '<label class="nl req">原因</label><input class="field" id="stWhy" maxlength="200"><div class="btns"><button class="btn ghost" onclick="S.cnStop=null;render()">返回</button><button class="btn" id="stBtn" onclick="cnStopGo()">' + (m === "cancel" ? "確認取消施工" : "通知停工並退回修改") + '</button></div><div id="stErr"></div></div>';
}

function cnStopGo() {
 var m = S.cnStop.m, w = $("stWhy").value.trim(), lb = $("stBtn").textContent;
 if (w.length < 2) return toast("請寫原因", "err");
 cnBusy("stBtn", "送出中…");
 api("consStop", {
  id: S.cnD.id,
  mode: m,
  why: w
 }).then((function(r) {
  S.cnStop = null;
  S.cnHzN = null;
  cnAfter(r.cancelReport ? "已取消施工，請再到平台取消通報" : m === "cancel" ? "已取消施工" : "已通知停工並退回修改")();
 })).catch((function(e) {
  $("stErr").innerHTML = errBox("沒有完成", e.message);
  cnUnbusy("stBtn", lb);
 }));
}

function cnHzN(pub) {
 return pub ? S.cpub.f.hzN = S.cpub.f.hzN || {} : S.cnHzN = S.cnHzN || {};
}

function cnHzPick(el, pub) {
 var F = cnHzN(pub), list = [].slice.call(el.files || []).slice(0, 3 - F.files.length), n = list.length;
 list.forEach((function(file) {
  if (file.size > 8 * 1048576) {
   toast(esc(file.name) + " 超過 8MB", "err", 4e3);
   if (! --n) render();
   return;
  }
  var rd = new FileReader;
  rd.onload = function() {
   F.files.push({
    name: file.name,
    data: String(rd.result).split(",")[1]
   });
   if (! --n) render();
  };
  rd.onerror = function() {
   toast("讀不到 " + esc(file.name), "err");
   if (! --n) render();
  };
  rd.readAsDataURL(file);
 }));
}

function cnHzRun(btn, busy, label, pub, act, body, msg) {
 cnBusy(btn, busy);
 (pub ? cnPub(act, body) : api(act, Object.assign({
  id: S.cnD.id
 }, body))).then((function(r) {
  toast(msg, "ok", 4e3);
  S.cnHz = null;
  S.cnHzN = null;
  S.cnHzA = null;
  if (pub) {
   S.cpub.f.hzN = null;
   S.cpub.f.hzCk = null;
   S.cpub.reload = true;
  } else rcClear();
  render();
  return r;
 })).catch((function(e) {
  var el = $("hzErr");
  if (el) el.innerHTML = errBox("沒有完成", e.message);
  cnUnbusy(btn, label);
 }));
}

function cnHzNGo(pub) {
 var F = cnHzN(pub), d = pub ? S.cpub.d : S.cnD;
 if (!F.day) return toast("請填通報日期", "err");
 if (!String(F.no || "").trim()) return toast("請填平台案件編號", "err");
 if (!F.files.length) return toast("請上傳通報完成的畫面或文件", "err");
 cnHzRun("hzNBtn", "上傳中…", "登錄通報", pub, pub ? "consPubHzNotify" : "consHzNotify", {
  hid: d.hz.cur.id,
  day: F.day,
  no: F.no || "",
  files: F.files
 }, "已登錄通報");
}

function cnHzVendor(d) {
 var z = d.hz;
 if (!z || !z.need || !z.need.length || !z.cur) return "";
 if ([ "已駁回", "已取消" ].indexOf(d.status) >= 0) return cnHzCxl(d, 1);
 var c = z.cur, f = S.cpub.f, h = '<div class="sec" id="hzSec">危險作業評估、通報<small>' + esc(z.kind) + "</small></div>";
 if (c.st === "待評估") return h + '<div class="card"><div class="muted">' + (d.status === "待審核" ? "環安衛評估中，完成後會寄 Email 給您。" : "全部簽完名後，環安衛會進行評估。") + "</div></div>";
 if (c.st === "待施工負責人確認") return h + cnStCard("warn", "請施工負責人確認評估表", "") + cnHzTable(c) + '<label class="cnagree cnok"><input type="checkbox" id="hzAg"><span>我是施工負責人 ' + esc(d.sup) + '，已看過評估表，會照措施施工</span></label><button class="btn" id="hzOkBtn" onclick="cnHzOkGo()">' + ic("check", 20, 3) + '確認評估表</button><div id="hzErr"></div>';
 if (!c.pdf) h += cnStCard("warn", "評估表還沒產生", "") + '<button class="btn" id="hzOkBtn" onclick="cnHzOkGo(1)">' + ic("refresh", 18, 2.4) + '重新產生評估表</button><div id="hzErr"></div>';
 h += cnHzPdfBtn(d, 1);
 if (!c.nd) return h + (z.who === "員和" ? cnStCard("info", "", "本案由員和到平台通報。") : '<div class="card"><b>' + (z.prevNo ? "到職安署平台更新通報" : "到職安署平台通報") + '</b><div class="muted sm">上傳評估表，通報完成後回來登錄。沒有登錄不能核准。</div>' + '<a class="btn line" href="https://hwri.osha.gov.tw/reportWaring/login.html" target="_blank" rel="noopener">' + ic("arrow", 18, 2.4) + "開啟通報平台</a>" + cnHzPlat(d, 1) + cnHzNotifyForm(d, cnHzN(1), 1) + "</div>");
 h += '<div class="card"><div class="kv"><span>通報日期</span><b>' + esc(c.nd) + "</b></div>" + (c.nno ? '<div class="kv"><span>平台案件編號</span><b>' + esc(c.nno) + "</b></div>" : "") + "</div>";
 if (!z.canDay) return h;
 if (z.today) return h + cnStCard("ok", "今天開工前已確認（" + z.today.t + " " + z.today.by + "）", "");
 var ck = f.hzCk = f.hzCk || [];
 return h + '<div class="sec">今天開工前確認<small>每天開工前逐項看過現場再勾</small></div>' + c.rows.map((function(x, i) {
  return '<label class="cnagree hzr" style="margin:8px 0"><input type="checkbox"' + (ck[i] ? " checked" : "") + ' onchange="S.cpub.f.hzCk[' + i + ']=this.checked"><span><b>' + esc(x.a) + "</b><br>" + esc(x.m) + "</span></label>";
 })).join("") + '<div class="muted sm">有一項做不到就先不要開工，打給員和承辦人員。</div><label class="nl req">確認人</label><input class="field" id="hzWho" maxlength="20" value="' + esc(f.hzWho || d.sup) + '" oninput="S.cpub.f.hzWho=this.value">' + '<button class="btn" id="hzDBtn" onclick="cnHzDayGo()">' + ic("check", 20, 3) + '都到位了，可以開工</button><div id="hzErr"></div>';
}

function cnHzOkGo(again) {
 if (!again && !$("hzAg").checked) return toast("請先看過評估表並勾選", "err");
 cnHzRun("hzOkBtn", "產生評估表中…（約 20 秒）", again ? "重新產生評估表" : "確認評估表", true, "consPubHzOk", {
  hid: S.cpub.d.hz.cur.id,
  agree: true
 }, "已確認，評估表已寄到 Email");
}

function cnHzDayGo() {
 var d = S.cpub.d, ck = S.cpub.f.hzCk || [];
 if (d.hz.cur.rows.some((function(x, i) {
  return !ck[i];
 }))) return toast("還有措施沒確認，做到之前不能開工", "err", 4e3);
 cnHzRun("hzDBtn", "送出中…", "都到位了，可以開工", true, "consPubHzDay", {
  name: $("hzWho").value,
  checks: ck
 }, "已確認，今天可以開工");
}

function cnHzStaff(d) {
 var z = d.hz;
 if (!z) return "";
 if ([ "已駁回", "已取消" ].indexOf(d.status) >= 0 && z.cur) return cnHzCxl(d, 0);
 var ehs = d.isEhs, pre = [ "施工人員簽名中", "暫緩－文件不齊", "待審核", "補件退回" ].indexOf(d.status) >= 0, h = '<div class="sec" id="hzSec">危險作業評估、通報' + (z.kind ? "<small>" + esc(z.kind) + "</small>" : "") + "</div>";
 var q = {
  roof: "屋頂、採光罩",
  conf: "廢水池、人孔",
  rope: "吊人作業",
  big: "大型營造"
 };
 if (z.none) return ehs && pre ? h + cnStCard("info", "", "這件申請沒有危險作業題目的答案。") + cnHzAskForm(d, true) : "";
 var ans = '<div class="card">' + Object.keys(z.ans || {}).map((function(k) {
  var x = z.ans[k];
  return '<div class="kv"><span>' + esc(q[k]) + "</span><b>" + esc(x.a) + (x.mat ? "（" + x.mat.map(esc).join("、") + "）" : "") + "</b></div>";
 })).join("") + (z.cond ? '<div class="kv"><span>現場條件</span><b data-raw="1">' + esc(z.cond) + "</b></div>" : "") + "</div>";
 if (z.ask.length) return h + ans + cnStCard("warn", "請判定要不要評估", esc(z.ask.map((function(k) {
  return q[k];
 })).join("、")) + "：申請人不確定，或工程名稱看起來有這項作業。") + (ehs && pre ? cnHzAskForm(d) : "");
 if (!z.need.length || !z.cur) return h + ans + (z.dec ? cnStCard("ok", "不用評估", esc(z.dec.by + "：" + z.dec.why)) : "") + (ehs && pre ? cnHzAskForm(d, true) : "");
 var c = z.cur;
 h += ans;
 if (c.st === "待評估" || S.cnHz && S.cnHz.id === c.id) {
  if (!ehs || d.status !== "待審核") return h + cnStCard("info", "", d.status === "待審核" ? "等環安衛評估。" : "全部簽完名、送審後開始評估。") + cnHzTable(c);
  return h + cnHzEval(d);
 }
 h += '<div class="card"><div class="kv"><span>評估</span><b>第 ' + c.no + " 次・" + esc(c.by + " " + c.at.slice(5)) + '</b></div><div class="kv"><span>施工負責人確認</span><b>' + (c.okAt ? esc(c.okBy + " " + c.okAt.slice(5)) : "還沒確認") + "</b></div>" + '<div class="kv"><span>通報</span><b>' + esc(z.who) + "・" + (c.nd ? esc(c.nd) : "還沒登錄") + "</b></div>" + (c.nno ? '<div class="kv"><span>平台案件編號</span><b>' + esc(c.nno) + "</b></div>" : "") + cnHzPdfBtn(d) + c.files.map((function(x) {
  return '<div class="cnfile"><span data-raw="1">' + esc(x.name) + '</span><button class="btn ghost sm" onclick="cnHzFile(' + jsq(x.id) + ')">' + ic("down", 16, 2.4) + "開啟</button></div>";
 })).join("") + "</div>";
 h += '<details class="cnpriv cnno"><summary><b>評估內容</b></summary>' + cnHzTable(c) + "</details>";
 if (c.st === "待施工負責人確認" && ehs && d.status === "待審核") h += '<button class="btn line" onclick="cnHzEdit()">' + ic("pen", 18, 2.4) + "修改評估</button>";
 if (c.st === "已確認" && !c.nd && ehs) h += '<div class="card"><b>' + (z.who === "員和" ? z.prevNo ? "由員和到平台更新通報" : "由員和到平台通報" : "施工單位通報後會自己登錄") + "</b>" + (z.who === "員和" ? '<a class="btn line" href="https://hwri.osha.gov.tw/reportWaring/login.html" target="_blank" rel="noopener">' + ic("arrow", 18, 2.4) + "開啟通報平台</a>" + cnHzPlat(d, 0) : "") + (z.who === "員和" || S.cnHzNOpen ? cnHzNotifyForm(d, cnHzN(0), 0) : '<button class="btn ghost" onclick="S.cnHzNOpen=true;render()">由我登錄</button>') + "</div>";
 if (d.status === "已核准") h += '<div class="card"><b>開工前確認</b>' + (c.days.length ? c.days.slice().reverse().slice(0, 10).map((function(x) {
  return '<div class="cnwk"><span>' + esc(x.d.slice(5).replace("-", "/") + " " + x.t) + "</span><b>" + esc(x.by) + "</b></div>";
 })).join("") : '<div class="muted">還沒有紀錄</div>') + (z.canDay && !z.today ? cnStCard("warn", "今天還沒確認", "") : "") + "</div>";
 if (c.st === "已確認" && (ehs || d.mine) && [ "已核准", "待審核" ].indexOf(d.status) >= 0) h += S.cnHzRe === d.id ? '<div class="card"><label class="nl req">哪裡變更</label><input class="field" id="hzWhy" maxlength="60"><div class="muted sm">送出後案件回到待審核，重新核准前不能施工。</div>' + '<button class="btn" id="hzRBtn" onclick="cnHzReGo()">通知停工並重新評估</button><div id="hzErr"></div></div>' : '<button class="btn line" onclick="S.cnHzRe=S.cnD.id;render()">' + ic("refresh", 18, 2.4) + "內容有變更，重新評估</button>";
 return h;
}

function cnHzReGo() {
 var w = $("hzWhy").value.trim();
 if (w.length < 2) return toast("請寫哪裡變更", "err");
 S.cnHzRe = "";
 cnHzRun("hzRBtn", "送出中…", "通知停工並重新評估", false, "consHzRedo", {
  why: w
 }, "已通知停工");
}

function cnHzGo() {
 var e = $("hzSec");
 if (e) e.scrollIntoView({
  block: "start",
  behavior: "smooth"
 });
}

function cnHzAskForm(d, fold) {
 var A = S.cnHzA && S.cnHzA.id === d.id ? S.cnHzA : null;
 if (fold && !A) return '<button class="btn line" onclick="S.cnHzA={id:S.cnD.id,t:[]};render()">' + ic("pen", 18, 2.4) + "要求補填危險作業</button>";
 if (!A) A = S.cnHzA = {
  id: d.id,
  t: ((d.hz || {}).ask || []).slice()
 };
 return '<div class="card"><label class="nl">有哪些作業</label><div class="cwrap">' + Object.keys(d.hz.types).map((function(k) {
  var y = A.t.indexOf(k) >= 0;
  return '<button type="button" class="chip' + (y ? " on" : "") + '" onclick="cnHzAT(' + jsq(k) + ')">' + (y ? ic("check", 14, 3) : "") + esc(d.hz.types[k]) + "</button>";
 })).join("") + "</div>" + '<label class="nl req">原因</label><input class="field" id="hzAW" maxlength="200" value="' + esc(A.why || "") + '" oninput="S.cnHzA.why=this.value">' + '<div class="btns"><button class="btn ghost" id="hzA0" onclick="cnHzAGo(\'no\')">不用評估</button><button class="btn" id="hzA1" onclick="cnHzAGo(\'need\')">要評估，退回補填</button></div><div id="hzErr"></div></div>';
}

function cnHzAT(k) {
 var a = S.cnHzA.t, i = a.indexOf(k);
 if (i >= 0) a.splice(i, 1); else a.push(k);
 render();
}

function cnHzAGo(act) {
 var A = S.cnHzA;
 if (act === "need" && !A.t.length) return toast("請勾選作業種類", "err");
 if (String(A.why || "").trim().length < 2) return toast("請寫原因", "err");
 cnHzRun(act === "no" ? "hzA0" : "hzA1", "送出中…", act === "no" ? "不用評估" : "要評估，退回補填", false, "consHzDecide", {
  act,
  types: A.t,
  why: A.why
 }, act === "no" ? "已記錄" : "已退回，請廠商補填");
}

function cnHzEdit() {
 var c = S.cnD.hz.cur;
 S.cnHz = {
  id: c.id,
  open: {},
  rows: JSON.parse(JSON.stringify(c.rows))
 };
 render();
}

function cnHzEval(d) {
 var c = d.hz.cur, E = S.cnHz;
 if (!E || E.id !== c.id) E = S.cnHz = {
  id: c.id,
  open: {},
  rows: JSON.parse(JSON.stringify(c.rows))
 };
 var first = {};
 c.first.forEach((function(x) {
  first[x.k] = x;
 }));
 var sel = function(i, w, j) {
  var v = E.rows[i][w][j], p = j ? "P" : "S", t = j ? "可能性" : "嚴重度";
  return '<select aria-label="' + t + '" onchange="cnHzSet(' + i + ",'" + w + "'," + j + ',this.value)"><option value="0">' + t + "</option>" + [ 5, 4, 3, 2, 1 ].map((function(n) {
   return '<option value="' + n + '"' + (v === n ? " selected" : "") + ">" + p + n + "</option>";
  })).join("") + "</select>";
 };
 var lv = function(a) {
  var n = cnHzLv(a);
  return '<div class="hzl l' + n + '">' + (n ? n + " 級" : "－") + "</div>";
 };
 return '<details class="cnpriv cnno"><summary><b>分級說明</b></summary><div class="hzx">' + [ "嚴重度：S5 死亡或三人以上受傷、S4 永久失能、S3 送醫且損失工時、S2 急救或送醫未損失工時、S1 無明顯危害", "可能性：P5 沒有必要防護、P4 只有部分必要防護、P3 有必要防護但未定期維護或查核、P2 有必要防護且定期維護或查核、P1 另增設工程防護", "處理後 4 級以上不得作業" ].map((function(t) {
  return "<div>" + esc(t) + "</div>";
 })).join("") + "</div></details>" + E.rows.map((function(x, i) {
  var op = E.open[i], f = first[x.k], low = f && x.b.concat(x.r).some((function(v, j) {
   return v < f.b.concat(f.r)[j];
  }));
  var ta = function(k, t) {
   return '<label class="nl req">' + t + '</label><textarea class="field" rows="2" maxlength="200" oninput="S.cnHz.rows[' + i + "]." + k + '=this.value">' + esc(x[k] || "") + "</textarea>";
  };
  return '<div class="hzr" id="hzR' + i + '">' + (op ? ta("a", "作業") + ta("h", "危害及後果") + ta("now", "現有防護") + ta("m", "處理措施") : "<h4>" + (i + 1) + ". " + esc(x.a) + '</h4><div class="bd">' + esc(x.h) + '</div><div class="hzt"><b>現有防護</b>' + esc(x.now) + "</div>") + '<div class="hzs"><span>處理前</span>' + sel(i, "b", 0) + sel(i, "b", 1) + lv(x.b) + "</div>" + (op ? "" : '<div class="hzt"><b>處理措施</b>' + esc(x.m) + "</div>") + '<div class="hzs"><span>處理後</span>' + sel(i, "r", 0) + sel(i, "r", 1) + lv(x.r) + "</div>" + (low ? '<label class="nl req">分數調低的原因</label><input class="field" maxlength="100" value="' + esc(x.why || "") + '" oninput="S.cnHz.rows[' + i + '].why=this.value">' : "") + '<div class="btns"><button class="btn ghost sm" onclick="cnHzOpen(' + i + ')">' + (op ? "收起" : "修改文字") + '</button><button class="btn ghost sm" onclick="cnHzDel(' + i + ')">現場沒有，刪除</button></div></div>';
 })).join("") + '<button class="btn line" onclick="cnHzAdd()">' + ic("plus", 18, 2.6) + '新增一項作業</button><button class="btn" id="hzEBtn" onclick="cnHzEvalGo()">' + ic("check", 20, 3) + '確認評估，請施工負責人確認</button><div id="hzErr"></div>';
}

function cnHzKeepY() {
 var y = window.scrollY;
 cnCaseStaff(S.cnD);
 window.scrollTo(0, y);
}

function cnHzSet(i, w, j, v) {
 S.cnHz.rows[i][w][j] = Number(v);
 cnHzKeepY();
}

function cnHzOpen(i) {
 S.cnHz.open[i] = !S.cnHz.open[i];
 cnHzKeepY();
}

function cnHzDel(i) {
 if (!askOk("刪除「" + S.cnHz.rows[i].a + "」？", cnHzDel, arguments, true)) return;
 S.cnHz.rows.splice(i, 1);
 S.cnHz.open = {};
 cnHzKeepY();
}

function cnHzAdd() {
 var E = S.cnHz;
 E.rows.push({
  k: "",
  a: "",
  h: "",
  now: "",
  m: "",
  b: [ 0, 0 ],
  r: [ 0, 0 ]
 });
 E.open[E.rows.length - 1] = true;
 cnHzKeepY();
}

function cnHzEvalGo() {
 var R = S.cnHz.rows, bad = -1, msg = "";
 if (!R.length) return toast("請至少填一項作業", "err");
 R.some((function(x, i) {
  msg = !x.a || !x.h || !x.now || !x.m ? "作業、危害、現有防護、處理措施都要填" : !x.b[0] || !x.b[1] || !x.r[0] || !x.r[1] ? "分數還沒評完" : cnHzLv(x.r) >= 4 ? "處理後 4 級以上，請加強措施" : "";
  if (msg) bad = i;
  return !!msg;
 }));
 if (msg) {
  toast("第 " + (bad + 1) + " 項：" + msg, "err", 4500);
  var e = $("hzR" + bad);
  if (e) e.scrollIntoView({
   block: "center"
  });
  return;
 }
 cnHzRun("hzEBtn", "送出中…", "確認評估，請施工負責人確認", false, "consHzEval", {
  hid: S.cnHz.id,
  rows: R
 }, "已送施工負責人確認");
}
