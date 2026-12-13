const clock=s=>s.slice(0,2)+':'+s.slice(2)
const address=s=>norm(s).replace(/([一二三四五六七八九])段/g,(_,n)=>wd.indexOf(n)>0?wd.indexOf(n)+'段':('一二三四五六七八九'.indexOf(n)+1)+'段')
const lookup=stops.map(([d,v,r,c,a,b,p])=>address([d,v,r,p].join('|')))
function locations(){
pop('清運地點查詢',`<select id="district" aria-label="行政區"><option value="">全部行政區</option>${[...new Set(stops.map(s=>s[0]))].map(d=>'<option>'+d+'</option>').join('')}</select><div class="search"><input type="search" id="street" aria-label="查詢清運地點" placeholder="輸入路名、巷弄、里別或路線"></div><p id="count" aria-live="polite"></p><div id="stopList"></div><p class="source">一般週三、週日停收。所列時間為預定班表，實際到站依現場為準。<br><a href="https://data.taipei/dataset/detail?id=6bb3304b-4f46-4bb0-8cd1-60c66dcd1cae" target="_blank">臺北市環保局開放資料</a> · 2026/12/03<br><a href="https://www.dep-trash-can.gov.taipei/tcr/" target="_blank">市府清運路線查詢（需連網）</a></p>`)
$('district').onchange=$('street').oninput=()=>filterStops()
filterStops()
}
function filterStops(limit=20){
const district=$('district').value,terms=$('street').value.trim().split(/\s+/).map(address)
const rows=stops.filter(([d],i)=>(!district||d===district)&&terms.every(t=>lookup[i].includes(t)))
$('count').textContent=rows.length?'共 '+rows.length.toLocaleString('en-US')+' 筆班次 · 依預定抵達時間排序':'查無班次，請縮短路名、移除門牌號碼或改選全部行政區。'
let list=$('stopList'),top=limit===20?0:list.scrollTop
list.replaceChildren()
for(const [d,v,r,c,a,b,p] of rows.slice(0,limit)){
const el=document.createElement('article')
for(const [tag,value] of [['b',clock(a)+' – '+clock(b)],['div',p],['small',[d,v,r,c].filter(Boolean).join(' · ')]]){const child=document.createElement(tag);child.textContent=value;el.append(child)}
list.append(el)}
if(rows.length>limit){let more=document.createElement('button');more.id='more';more.textContent='顯示更多班次';more.onclick=()=>filterStops(limit+20);list.append(more)}
list.scrollTop=top
}
