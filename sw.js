// 휴대폰 알림만 담당. 화면이나 파일을 저장하지 않음
// 아이폰, 아이패드, 맥은 기기가 "from 日本語科"를 직접 붙이므로 아래에 과 이름을 넣지 않음
const UA=self.navigator.userAgent,AP=/iPhone|iPad|iPod|Macintosh/.test(UA)&&!/Chrome|Chromium|Firefox|Edg/.test(UA);
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}
e.waitUntil(self.registration.showNotification(String(d.t||'HYFL 일본어과'),{body:[d.b,AP?'':'-日本語科-'].filter(Boolean).join('\n'),icon:'icon-192.png',badge:'icon-192.png',data:/^#[a-z/]{1,30}$/.test(d.u||'')?d.u:''}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data||'';
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async L=>{const c=L.find(x=>x.url.startsWith(self.registration.scope));if(c){c.postMessage({go:u});try{return await c.focus()}catch{}}return self.clients.openWindow(self.registration.scope+u)}))});
