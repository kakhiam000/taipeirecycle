const $=id=>document.getElementById(id),names=['平面類','立體類','其他類與廚餘','預約回收','不可資源回收'],days=['15','246','12456','',''],wd='日一二三四五六',colors=['#def3e6','#e0effe','#fff1d2','#eee9fc'],dots=['#53d392','#69aff5','#ffbd4e'],when=i=>i<3?'每週'+[...days[i]].map(d=>wd[d]).join('、'):i===3?'聯絡清潔隊':'請勿混入回收物'
const items=`0廢紙類|紙箱 紙盒 紙袋 雜誌 報紙 飲料杯套 麵包盒 蛋糕盒 再生紙|請攤平後回收。紙杯與紙便當盒屬立體類。
0舊書|書本 課本|與廢紙分開綁好。200 本以上可預約清潔隊收運。
0乾淨舊衣物|上衣 褲子 外套 女性內衣 胸罩|洗淨晾乾。女性內衣須乾淨且彈性完整。
0乾淨塑膠袋|購物袋|不可有油漬、湯汁或血水，零食複合包裝袋除外。
1各類瓶罐|寶特瓶 塑膠瓶 玻璃瓶 鋁罐 鐵罐 玻璃罐|倒空、清洗後回收。
1紙容器|紙便當盒 紙餐盒 紙杯 牛奶盒 飲料紙盒 牛奶紙盒 鋁箔包 咖啡杯|清除殘渣並洗淨，與一般廢紙分開。
1廢塑膠與廢金屬|壓克力 塑膠軟管 ABS塑鋼 馬桶蓋 塑膠盒 鐵鍋 廢輪胎|清理乾淨。輪胎內胎不回收。
1乾淨保麗龍|保麗龍餐具 緩衝材 水果網套|去除髒污與膠帶，海綿和填充泡棉不回收。
1小家電|手機 吹風機 檯燈 電話 傳真機 錄放影機 吸塵器 收錄音機 捕蚊燈 電蚊拍 電子遊樂器 塑膠外殼燈具|可拆卸的電池請另交回收人員。
13C 產品|電腦主機 螢幕 滑鼠 鍵盤 印表機 掃描機 平板電腦 外接硬碟 隨身碟 手機|先備份並清除個人資料。
1錄音帶、錄影帶|卡帶|請抽除磁帶。
2燈管與燈泡|冷陰極燈 螢光燈 含汞燈 HID燈 水銀體溫計|確實包裝、防止破裂，分開交給回收人員。
2電池與行動電源|乾電池 鋰電池 充電寶|分開包裝，交給回收人員。
2廢油與特殊容器|潤滑油 食用油 環境衛生用藥廢容器|分開密封包裝後交給回收人員。
2光碟片|CD DVD|請分開包裝。
2生活用品|行李箱（最多2只） 安全帽 雨傘 獎盃 長柄掃具|行李箱達 3 只請另行預約。
2廚餘|剩菜 剩飯 果皮 骨頭 食材外殼 果核 花材 樹葉 茶渣 咖啡渣 肉類 內臟 蔬菜 水果 冷凍食品 過期食品|去除包裝並瀝乾。2026 年起，堆肥廚餘和養豬廚餘統一回收。
2特殊果殼|椰子殼 榴槤殼 榴槤皮|另行收集交回收車，請勿混入廚餘。
3大型家具|彈簧床墊 床組 沙發 桌椅 櫥櫃|先與清潔隊約定時間和地點。
3家電暨四機類|電視機 電冰箱 洗衣機 冷氣機 抽油煙機 電風扇 瓦斯爐 大型飲水機|請先與清潔隊確認收運方式。
3其他預約物品|200本以上舊書 行李箱（3只以上） 手推車 腳踏車 自行車|告知數量與尺寸，預約後再搬出。
4布料與個人用品|地毯 浴巾 毛巾 棉被 枕頭 床單 床罩 內衣褲 碎布 鞋類 襪子 窗簾 桌布 圍裙 髒污舊衣|乾淨且彈性完整的女性內衣除外。
4加工紙與衛生用品|上膜紙 複寫紙 護貝 離心紙 貼紙底襯 衛生紙 衛生棉 紙尿褲 照片紙|請依一般垃圾處理。
4髒污或複合塑膠袋|餅乾袋 零食包裝袋 油漬塑膠袋|請依一般垃圾處理。
4其他不可回收物|布偶 絨毛玩具 腳踏墊 泡棉 海綿 打包帶 白板 球類 花盆 木片餐盒 輪胎內胎 機車座墊|大型物品請先詢問清潔隊。`.split('\n').map(s=>[+s[0],...s.slice(1).split('|')])
const today=()=>new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Taipei'})),add=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),fmt=d=>(d.getMonth()+1)+' 月 '+d.getDate()+' 日',type=d=>days.findIndex(s=>s.includes(d.getDay()))
function show(n=0){let t=today(),d=add(t,n),i=type(d),f=add(d,1);while(type(f)<0)f=add(f,1)
$('date').innerHTML='<span>'+(n?'週'+wd[d.getDay()]:'今天')+'</span>'+fmt(d)+'　星期'+wd[d.getDay()]
$('title').textContent=(n?'當日':'今天')+(i<0?'暫停收運':'回收'+names[i])
$('next').textContent=i<0?'下次收運　'+fmt(f)+'（'+wd[f.getDay()]+'）'+names[type(f)]+'、其他類與廚餘':'同時回收其他類與廚餘'
$('week').innerHTML=rep(7,k=>{let diff=(k+7-(t.getDay()+6)%7)%7,b=type(add(t,diff));return `<button onclick="show(${diff})" aria-pressed="${diff===n}" class="${diff===n?'on':''}">${diff?'週'+wd[(k+1)%7]:'今天'}<span class="dots">${b<0?'–':[b,2].map(j=>'<i style="background:'+dots[j]+'"></i>').join('')}</span><small>${names[b]||'停收'}</small></button>`})}
show();document.addEventListener('visibilitychange',()=>{if(!document.hidden)show()})
const box=$('box'),pop=(title,body)=>{box.innerHTML='<button class="close" aria-label="關閉" onclick="box.close()">×</button><h2>'+title+'</h2>'+body;if(!box.open)box.showModal();box.scrollTop=0}
if(!('closedBy' in box)){
  const outside=e=>{
    const r=box.getBoundingClientRect()
    return e.target===box && (e.clientX<r.left || e.clientX>=r.right || e.clientY<r.top || e.clientY>=r.bottom)
  }
  let startedOutside=false
  box.onpointerdown=e=>{startedOutside=outside(e)}
  box.onclick=e=>{if(startedOutside && outside(e))box.close();startedOutside=false}
}
function phones(){return '<details><summary>各區清潔隊電話</summary>'+['松山25147712','信義27234982','大安27371303','中山25033447','中正23320726','大同25949904','萬華23022988','文山29363050','南港27834725','內湖27917730','士林28830962','北投28229849'].map(s=>'<a class="row" href="tel:02'+s.slice(2)+'">'+s.slice(0,2)+'區　02-'+s.slice(2,6)+'-'+s.slice(6)+'</a>').join('')+'</details>'}
function category(i){pop(names[i],'<b>'+when(i)+'</b>'+ (i===3?phones():'')+items.map(([j,a,b,c])=>i===j?'<details style="border-bottom:1px solid #dde6e0"><summary>'+a+'</summary>'+b+'<p>'+c+'</p></details>':'').join('')+(i<3?'<button class="action" onclick="remind('+i+')">設定這類提醒</button>':''))}
function detail(k){let [i,a,b,c]=items[k];pop(a,'<b>'+names[i]+' · '+when(i)+'</b><p>'+b+'</p><p>'+c+'</p>'+(i===3?phones():i<3?'<button class="action" onclick="remind('+i+')">設定提醒</button>':''))}
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'').replaceAll('台','臺').replaceAll('塑料','塑膠').replaceAll('台燈','檯燈').replaceAll('臺燈','檯燈')
function search(){let v=norm($('q').value);$('clear').hidden=!v;$('results').innerHTML=v?items.map(([i,a,b,c],k)=>norm(a+b+names[i]+(a==='廚餘'?c:'')).includes(v)?`<button class="row" onclick="detail(${k})"><span><b>${a}</b><br><small>${b}</small></span><small style="flex:none">${when(i)}</small></button>`:'').join('')||'<p>查無品項，請改用材質或較短的關鍵字，或洽臺北市 1999。</p>':'<div class="grid">'+rep(4,i=>`<button class="tile" style="background:${colors[i]}" onclick="category(${i})">${art[i]}<b>${names[i]}</b><span>${when(i)}</span></button>`)+'</div><button onclick="category(4)" style="margin-bottom:16px;text-decoration:underline">查看不可回收物品</button>'}
$('q').oninput=search;$('clear').onclick=()=>{$('q').value='';search();$('q').focus()};search()
function remind(i=0){pop('設定回收提醒',`<label>回收類別<select id="kind" onchange="sync()">${rep(3,j=>'<option '+(i===j?'selected':'')+' value="'+j+'">'+names[j]+' · '+when(j)+'</option>')}</select></label><label>當日提醒時間（台北時間）<input type="time" id="time" value="18:00" oninput="sync()"></label><b>iPhone 捷徑自動化</b><ol><li>複製下方通知文字，開啟「捷徑」並選擇「自動化」。</li><li>新增「特定時間」，設為 <strong id="schedule"></strong>，選「立即執行」。</li><li>新增空白自動化，加入「顯示通知」，貼上文字並儲存。</li></ol><div id="msg" style="background:#e0f5ec;padding:12px;border-radius:12px;user-select:all"></div><button class="action" id="copy" onclick="copyText()">複製通知文字</button><a class="action" href="shortcuts://">開啟 iOS 捷徑</a><details><summary>或使用行事曆提醒</summary>下載後用行事曆匯入，確認已開啟事件通知。每週固定重複，假日不自動調整。<button class="action" onclick="calendar()">下載提醒檔 (.ics)</button></details>`);sync()}
function sync(){let i=+$('kind').value;$('schedule').textContent=when(i)+' '+$('time').value;$('msg').textContent='今天回收'+names[i]+'，記得帶下樓！'+['紙類、舊衣、乾淨塑膠袋','瓶罐、紙容器、塑膠、小家電','電池、燈泡、廢油及廚餘請分開帶出'][i];$('copy').textContent='複製通知文字'}
async function copyText(){try{await navigator.clipboard.writeText($('msg').textContent);$('copy').textContent='已複製'}catch{$('copy').textContent='請長按上方文字手動複製'}}
function calendar(){let i=+$('kind').value,t=$('time').value;if(!t)return $('time').focus()
let d=today(),n=0;while(!days[i].includes(add(d,n).getDay())||(!n&&t<=d.toTimeString().slice(0,5)))n++
let start=add(d,n),stamp=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
let file=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Taipei Cycle//TW','BEGIN:VEVENT','UID:'+Date.now()+'@taipei-cycle','DTSTAMP:'+stamp(new Date()),'DTSTART;TZID=Asia/Taipei:'+stamp(new Date(Date.UTC(start.getFullYear(),start.getMonth(),start.getDate()))).slice(0,8)+'T'+t.replace(':','')+'00','DURATION:PT10M','RRULE:FREQ=WEEKLY;BYDAY='+[...days[i]].map(x=>['SU','MO','TU','WE','TH','FR','SA'][x]).join(','),'SUMMARY:台北回收日 · '+names[i],'BEGIN:VALARM','TRIGGER:PT0S','ACTION:DISPLAY','DESCRIPTION:記得帶回收物下樓','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n')
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'text/calendar;charset=utf-8'}));a.download=names[i]+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function help(){pop('離線使用','<p>先在 Safari 連網開啟本站，從分享選單選「加入主畫面」。從主畫面連網開啟一次，等頁尾顯示「離線資料已就緒」。</p><p>離線可查星期、分類與清潔隊電話。站內清運地點與預定時間也可離線查詢。市府即時資訊和最新公告需要網路。若清除瀏覽資料，請重新連網載入。</p><p>資料依據為臺北市資源回收分類與回收時間一覽表，廚餘依<a href="https://www.dep.gov.taipei/News_Content.aspx?n=D2AB82D610F8791F&s=7639C0E0E67DAFFE&sms=222A982296F669B7">市府新制</a>更新。</p>')}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{if(!await caches.match('./stops.js')){$('offline').textContent='正在更新離線資料';await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}))}}).then(()=>$('offline').textContent='✓ 離線資料已就緒').catch(()=>$('offline').textContent='離線功能未啟用')
