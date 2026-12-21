var CACHE = "chk-v0.58.29";

var FILES = [ "./", "./index.html", "./qrcode.js", "./plat.js", "./sup.js", "./push.js", "./cons.js", "./app.js", "./check.js", "./manifest.json", "./icon-192.png", "./xiaoen.jpg", "./icon-512.png" ];

var OPTIONAL = [ "./i18n.js", "./i18n_en.js", "./i18n_th.js" ].concat([ "explode", "flame", "oxid", "gas", "corrode", "skull", "health", "warn", "env" ].map((function(k) {
 return "./ghs-" + k + ".svg";
}))).concat([ "W021", "W008", "M018", "W016", "W015", "W012", "W014", "M016", "W023" ].map((function(k) {
 return "./iso-" + k + ".svg";
})));

self.addEventListener("install", (function(e) {
 e.waitUntil(caches.open(CACHE).then((function(c) {
  return c.addAll(FILES.map((function(u) {
   return new Request(u, {
    cache: "reload"
   });
  }))).then((function() {
   return Promise.all(OPTIONAL.map((function(u) {
    return c.add(new Request(u, {
     cache: "reload"
    })).catch((function() {}));
   })));
  }));
 })));
 self.skipWaiting();
}));

self.addEventListener("activate", (function(e) {
 e.waitUntil(caches.keys().then((function(ks) {
  return Promise.all(ks.filter((function(k) {
   return k !== CACHE;
  })).map((function(k) {
   return caches.delete(k);
  })));
 })));
 self.clients.claim();
}));

self.addEventListener("fetch", (function(e) {
 if (e.request.method !== "GET") return;
 var u = new URL(e.request.url);
 if (u.origin !== self.location.origin) return;
 var code = e.request.mode === "navigate" || /\.(html|js|json)$/.test(u.pathname) || /\/$/.test(u.pathname);
 if (!code) {
  e.respondWith(caches.match(e.request, {
   ignoreSearch: true
  }).then((function(hit) {
   return hit || fetch(e.request).then((function(r) {
    if (r.ok) {
     var cp = r.clone();
     caches.open(CACHE).then((function(c) {
      c.put(e.request.url, cp);
     }));
    }
    return r;
   }));
  })));
  return;
 }
 e.respondWith(new Promise((function(resolve) {
  var done = false;
  var fromCache = function() {
   return caches.match(e.request, {
    ignoreSearch: true
   }).then((function(hit) {
    return hit || caches.match("./index.html");
   }));
  };
  var timer = setTimeout((function() {
   fromCache().then((function(hit) {
    if (!done && hit) {
     done = true;
     resolve(hit);
    }
   }));
  }), 4e3);
  var req;
  try {
   req = new Request(e.request.url, {
    cache: "no-cache",
    credentials: "same-origin"
   });
  } catch (x) {
   req = e.request;
  }
  fetch(req).then((function(r) {
   clearTimeout(timer);
   if (r.ok) {
    var cp = r.clone();
    caches.open(CACHE).then((function(c) {
     c.put(e.request.url, cp);
    }));
   }
   if (!done) {
    done = true;
    resolve(r);
   }
  })).catch((function() {
   clearTimeout(timer);
   fromCache().then((function(hit) {
    if (!done) {
     done = true;
     resolve(hit || Response.error());
    }
   }));
  }));
 })));
}));

function swCfg() {
 return new Promise((function(ok) {
  try {
   var rq = indexedDB.open("ehs-push", 1);
   rq.onupgradeneeded = function() {
    rq.result.createObjectStore("kv");
   };
   rq.onsuccess = function() {
    try {
     var g = rq.result.transaction("kv").objectStore("kv").get("cfg");
     g.onsuccess = function() {
      ok(g.result || null);
     };
     g.onerror = function() {
      ok(null);
     };
    } catch (e) {
     ok(null);
    }
   };
   rq.onerror = function() {
    ok(null);
   };
  } catch (e) {
   ok(null);
  }
 }));
}

function swDict(lang) {
 if (!lang || lang === "zh") return Promise.resolve(null);
 var one = "./i18n_" + lang + ".js";
 return caches.match(one, {
  ignoreSearch: true
 }).then((function(r) {
  return r || caches.match("./i18n_dict.js", {
   ignoreSearch: true
  });
 })).then((function(r) {
  return r || fetch("./i18n_dict.js");
 })).then((function(r) {
  return r && r.ok !== false ? r.text() : "";
 })).then((function(t) {
  if (!t) return null;
  var d = JSON.parse(t.slice(t.indexOf("{"), t.lastIndexOf("}") + 1));
  return d[lang] || null;
 })).catch((function() {
  return null;
 }));
}

function swTr(dict, s) {
 if (!dict || s == null) return s;
 var raw = String(s), t = raw.trim();
 if (!t || !/[\u3400-\u9fff]/.test(t)) return s;
 if (dict[t] !== undefined) return raw.replace(t, dict[t]);
 if (!dict.__pats) {
  var pats = [];
  Object.keys(dict).forEach((function(k) {
   if (k.indexOf("{0}") < 0 && k.indexOf("{s0}") < 0) return;
   var names = [];
   var re = "^" + k.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\\?\{(s?)(\d)\\?\}/g, (function(m, x, d) {
    names.push(x + d);
    return x ? "(.+?)" : "([0-9０-９][0-9０-９.,:/／\\-]*)";
   })) + "$";
   pats.push({
    re: new RegExp(re),
    names,
    to: dict[k],
    lit: k.replace(/\{s?\d\}/g, "").length
   });
  }));
  pats.sort((function(a, b) {
   return b.lit - a.lit;
  }));
  Object.defineProperty(dict, "__pats", {
   value: pats
  });
 }
 for (var i = 0; i < dict.__pats.length; i++) {
  var p = dict.__pats[i], m = p.re.exec(t);
  if (!m) continue;
  var vals = {};
  p.names.forEach((function(n, j) {
   vals[n] = m[j + 1];
  }));
  return raw.replace(t, p.to.replace(/\{(s?\d)\}/g, (function(x, n) {
   return vals[n] === undefined ? x : n.charAt(0) === "s" ? swTr(dict, vals[n]) : vals[n];
  })));
 }
 return s;
}

self.addEventListener("push", (function(e) {
 var generic = {
  title: "員和環安衛系統",
  body: "您有新通知，點這裡打開 App 看",
  tag: "ehs-new"
 }, dict = null;
 e.waitUntil(swCfg().then((function(c) {
  if (!c || !c.url || !c.token) return [ generic ];
  var dp = swDict(c.lang).then((function(d) {
   dict = d;
  }));
  return Promise.all([ dp, fetch(c.url, {
   method: "POST",
   redirect: "follow",
   body: JSON.stringify({
    action: "pushPeek",
    token: c.token,
    appVer: c.ver,
    rid: "push" + Date.now()
   })
  }).then((function(r) {
   return r.json();
  })).then((function(j) {
   var l = j && j.success && j.data && j.data.list || [];
   if (self.navigator && self.navigator.setAppBadge && j && j.data) try {
    self.navigator.setAppBadge(j.data.unread || 0);
   } catch (x) {}
   return l.length ? l.map((function(x) {
    return {
     title: x.title || "員和環安衛系統",
     body: x.body || "",
     tag: x.id
    };
   })) : [ generic ];
  })).catch((function() {
   return [ generic ];
  })) ]).then((function(a) {
   return a[1];
  }));
 })).then((function(list) {
  return Promise.all(list.slice(0, 3).map((function(n) {
   var tt = n.title, bb = n.body;
   try {
    tt = swTr(dict, tt);
    bb = swTr(dict, bb);
   } catch (x) {}
   return self.registration.showNotification(tt, {
    body: bb,
    tag: n.tag,
    icon: "./icon-192.png",
    badge: "./icon-192.png",
    data: {
     url: "./"
    }
   });
  })));
 })));
}));

self.addEventListener("notificationclick", (function(e) {
 e.notification.close();
 e.waitUntil(self.clients.matchAll({
  type: "window",
  includeUncontrolled: true
 }).then((function(ws) {
  for (var i = 0; i < ws.length; i++) if ("focus" in ws[i]) return ws[i].focus();
  return self.clients.openWindow("./");
 })));
}));

function swIdb(store, mode, fn) {
 return new Promise((function(ok, no) {
  var q = indexedDB.open("chk_db");
  q.onsuccess = function() {
   var d = q.result;
   if (!d.objectStoreNames.contains(store)) {
    d.close();
    return ok(null);
   }
   var t = d.transaction(store, mode), r = fn(t.objectStore(store));
   t.oncomplete = function() {
    d.close();
    ok(r && "result" in r ? r.result : null);
   };
   t.onerror = function() {
    d.close();
    no(t.error);
   };
  };
  q.onerror = function() {
   no(q.error);
  };
 }));
}

function obSendBg() {
 if (/^(localhost|127\.|0\.0\.0\.0$|\[::1\]$)/.test(self.location && self.location.hostname || "")) return Promise.resolve();
 return swIdb("kv", "readonly", (function(s) {
  return s.get("sync");
 })).then((function(c) {
  if (!c || !c.url) return;
  return swIdb("outbox", "readonly", (function(s) {
   return s.getAll();
  })).then((function(jobs) {
   jobs = (jobs || []).filter((function(j) {
    return j.status === "pending" && !j.bgFail && j.token && (!j.action || j.action === "submitCheck");
   })).sort((function(x, y) {
    return x.created - y.created;
   }));
   var busy = false;
   return jobs.reduce((function(p, j) {
    return p.then((function() {
     if (busy) return;
     var body = JSON.stringify(Object.assign({
      action: "submitCheck",
      token: j.token,
      submitId: j.id
     }, j.body, {
      rid: "bg" + Date.now() + Math.random().toString(36).slice(2, 6),
      appVer: c.ver
     }));
     return fetch(c.url, {
      method: "POST",
      redirect: "follow",
      body
     }).then((function(r) {
      return r.json();
     })).then((function(x) {
      if (x && x.success) return swIdb("outbox", "readwrite", (function(s) {
       s.delete(j.id);
      }));
      if (x && x.retry) busy = true;
      if (x && !x.success && !x.retry) return swIdb("outbox", "readwrite", (function(s) {
       var g = s.get(j.id);
       g.onsuccess = function() {
        var cur = g.result;
        if (cur && cur.status === "pending") {
         cur.bgFail = true;
         s.put(cur);
        }
       };
      }));
     })).catch((function() {
      busy = true;
     }));
    }));
   }), Promise.resolve()).then((function() {
    if (busy) throw new Error("retry later");
   }));
  }));
 }));
}

self.addEventListener("sync", (function(e) {
 if (e.tag === "ob") e.waitUntil(obSendBg());
}));
