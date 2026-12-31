// 휴대폰 알림만 담당. 화면이나 파일을 저장하지 않음
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
e.waitUntil(self.registration.showNotification(String(d.t||'HYFL 일본어과'),{body:(d.b?d.b+'\n':'')+'-日本語科-',icon:'icon-192.png',badge:'icon-192.png',data:/^#[a-z/]{1,30}$/.test(d.u||'')?d.u:''}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data||'';
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async L=>{const c=L.find(x=>x.url.startsWith(self.registration.scope));if(c){c.postMessage({go:u});try{return await c.focus()}catch{}}return self.clients.openWindow(self.registration.scope+u)}))});
