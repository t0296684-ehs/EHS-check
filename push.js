var PUSH_DB = "ehs-push", PUSH_LS_NO = "chk.pushNo", PUSH_LS_SYNC = "chk.pushSync";

function pushDb(fn) {
 try {
  var rq = indexedDB.open(PUSH_DB, 1);
  rq.onupgradeneeded = function() {
   rq.result.createObjectStore("kv");
  };
  rq.onsuccess = function() {
   try {
    fn(rq.result);
   } catch (e) {}
  };
 } catch (e) {}
}

function pushCfgSave() {
 var tok = lsGet(LS.TOKEN, "");
 if (!tok) return;
 pushDb((function(db) {
  var tx = db.transaction("kv", "readwrite");
  tx.objectStore("kv").put({
   url: gasUrl(),
   token: tok,
   ver: APP_VERSION,
   lang: window.I18N && I18N.lang ? I18N.lang() : "zh"
  }, "cfg");
 }));
}

function pushDesk() {
 return !!(window.isDesk && isDesk());
}

function pushIos() {
 return /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
}

function pushStandalone() {
 return navigator.standalone === true || window.matchMedia && matchMedia("(display-mode: standalone)").matches;
}

function pushState() {
 var ok = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
 if (!ok) return Promise.resolve(pushIos() && !pushStandalone() ? "ios" : "no");
 if (Notification.permission === "denied") return Promise.resolve("denied");
 return navigator.serviceWorker.ready.then((function(reg) {
  return reg.pushManager.getSubscription();
 })).then((function(s) {
  return s && Notification.permission === "granted" ? "on" : "off";
 })).catch((function() {
  return "off";
 }));
}

function pushB64(s) {
 s = String(s).replace(/-/g, "+").replace(/_/g, "/");
 while (s.length % 4) s += "=";
 var raw = atob(s), out = new Uint8Array(raw.length);
 for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
 return out;
}

function pushCard() {
 if (S.dev || S.share || !S.me) return "";
 pushCfgSave();
 setTimeout(pushFill, 50);
 return '<div id="pushBox"></div>';
}

function pushFill() {
 var box = $("pushBox");
 if (!box) return;
 pushState().then((function(st) {
  if (st === "on") {
   pushSync();
   box.innerHTML = "";
   return;
  }
  if (lsGet(PUSH_LS_NO, "") === today() || st === "no") {
   box.innerHTML = "";
   return;
  }
  var no = '<button class="lnk" onclick="pushLater()">' + "今天先不要" + "</button>";
  if (st === "ios") box.innerHTML = '<div class="box info"><div class="r">' + ic("bell", 22) + '<div class="bt"><div class="m"><b>' + "想讓手機跳出通知？" + "</b><br>" + "iPhone 要先把 App 加到主畫面：按 Safari 下方的「分享」→「加入主畫面」，之後從主畫面的圖示打開 App，再按這裡開啟。" + "</div>" + no + "</div></div></div>"; else if (st === "denied") box.innerHTML = '<div class="box warn"><div class="r">' + ic("bell", 22) + '<div class="bt"><div class="m">' + "這支手機擋掉了 App 的通知。要收通知請到手機「設定」→ 通知，找到這個 App（或瀏覽器）打開。" + "</div>" + no + "</div></div></div>"; else box.innerHTML = '<div class="mcards"><button class="mcard" style="--c:#2F6FD6" onclick="pushEnable()"><span class="mi">' + ic("bell", 30, 2.1) + "</span>" + '<span class="mx"><b>' + (pushDesk() ? "開啟電腦通知" : "開啟手機通知") + "</b><small>" + (pushDesk() ? "有工作要您處理時，這台電腦右下角會馬上跳出來" : "有工作要您處理時，手機會馬上跳出來，不用等信") + "</small></span>" + ic("chev", 20, 2.6) + "</button>" + no + "</div>";
 }));
}

function pushLater() {
 lsSet(PUSH_LS_NO, today());
 var b = $("pushBox");
 if (b) b.innerHTML = "";
 toast("之後隨時可以在右上角「通知」打開", "ok", 3500);
}

function pushSub(test) {
 return api("pushKey", {}).then((function(k) {
  if (!k.on || !k.key) {
   var e = new Error("手機通知還沒開放");
   e.biz = true;
   throw e;
  }
  return navigator.serviceWorker.ready.then((function(reg) {
   return reg.pushManager.getSubscription().then((function(s) {
    return s || reg.pushManager.subscribe({
     userVisibleOnly: true,
     applicationServerKey: pushB64(k.key)
    });
   }));
  }));
 })).then((function(s) {
  var j = s.toJSON ? s.toJSON() : {
   endpoint: s.endpoint
  };
  return api("pushSub", {
   sub: {
    endpoint: j.endpoint
   },
   ua: navigator.userAgent.slice(0, 120),
   test: !!test
  });
 }));
}

function pushEnable() {
 if (!("Notification" in window)) return toast("這支手機不支援通知", "warn");
 Notification.requestPermission().then((function(p) {
  if (p !== "granted") {
   toast("沒有允許通知，之後可以到手機設定打開", "warn");
   return pushFill();
  }
  busyOn("開啟手機通知…");
  pushCfgSave();
  return pushSub(true).then((function() {
   busyOff();
   lsSet(PUSH_LS_SYNC, today());
   toast("開好了！等一下會收到一則測試通知", "ok");
   pushFill();
   pushFillRow();
  })).catch((function(e) {
   busyOff();
   toast(esc(e.message), "warn");
  }));
 }));
}

function pushSync() {
 if (lsGet(PUSH_LS_SYNC, "") === today()) return;
 lsSet(PUSH_LS_SYNC, today());
 pushSub(false).catch((function() {
  lsSet(PUSH_LS_SYNC, "");
 }));
}

function pushRow() {
 if (S.dev || S.share || !S.me) return "";
 setTimeout(pushFillRow, 50);
 return '<div id="pushRow"></div>';
}

function pushFillRow() {
 var box = $("pushRow");
 if (!box) return;
 pushState().then((function(st) {
  var h;
  if (st === "on") h = '<div class="box ok"><div class="r">' + ic("bell", 22) + '<div class="bt"><div class="m"><b>手機通知已開啟</b>：新通知會在這支手機跳出來。</div>' + '<button class="lnk" onclick="pushTest()">傳一則測試通知</button></div></div></div>'; else if (st === "ios") h = '<div class="box info"><div class="r">' + ic("bell", 22) + '<div class="bt"><div class="m"><b>想讓手機跳出通知？</b><br>' + "iPhone 要先把 App 加到主畫面：按 Safari 下方的「分享」→「加入主畫面」，之後從主畫面的圖示打開 App，再按這裡開啟。</div></div></div></div>"; else if (st === "denied") h = '<div class="box warn"><div class="r">' + ic("bell", 22) + '<div class="bt"><div class="m">' + "這支手機擋掉了 App 的通知。要收通知請到手機「設定」→ 通知，找到這個 App（或瀏覽器）打開。</div></div></div></div>"; else if (st === "no") h = '<div class="muted upnote">這支手機不支援跳出通知，通知請在這頁看。</div>'; else h = '<button class="btn" style="width:100%;margin-bottom:10px" onclick="pushEnable()">' + ic("bell", 22, 2.4) + "開啟手機通知</button>";
  box.innerHTML = h;
 }));
}

function pushTest() {
 busyOn("傳送測試通知…");
 pushSub(true).then((function() {
  busyOff();
  toast("已送出，幾秒內會跳出來", "ok");
 })).catch((function(e) {
  busyOff();
  toast(esc(e.message), "warn");
 }));
}
