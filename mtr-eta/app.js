'use strict';
/* MTR ETA v1.0. Only operator API timestamps and official CSV snapshots are displayed. */
const $=id=>document.getElementById(id);
const txt=(id,v)=>{const e=$(id);if(e)e.textContent=v};
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LINES={
 ISL:{en:'Island Line',tc:'港島綫',color:'#0878c3',stations:[['KET','Kennedy Town','堅尼地城'],['HKU','HKU','香港大學'],['SYP','Sai Ying Pun','西營盤'],['SHW','Sheung Wan','上環'],['CEN','Central','中環'],['ADM','Admiralty','金鐘'],['WAC','Wan Chai','灣仔'],['CAB','Causeway Bay','銅鑼灣'],['TIH','Tin Hau','天后'],['FOH','Fortress Hill','炮台山'],['NOP','North Point','北角'],['QUB','Quarry Bay','鰂魚涌'],['TAK','Tai Koo','太古'],['SWH','Sai Wan Ho','西灣河'],['SKW','Shau Kei Wan','筲箕灣'],['HFC','Heng Fa Chuen','杏花邨'],['CHW','Chai Wan','柴灣']]},
 TWL:{en:'Tsuen Wan Line',tc:'荃灣綫',color:'#e64d4d',stations:[['CEN','Central','中環'],['ADM','Admiralty','金鐘'],['TST','Tsim Sha Tsui','尖沙咀'],['JOR','Jordan','佐敦'],['YMT','Yau Ma Tei','油麻地'],['MOK','Mong Kok','旺角'],['PRE','Prince Edward','太子'],['SSP','Sham Shui Po','深水埗'],['CSW','Cheung Sha Wan','長沙灣'],['LCK','Lai Chi Kok','荔枝角'],['MEF','Mei Foo','美孚'],['LAK','Lai King','荔景'],['KWF','Kwai Fong','葵芳'],['KWH','Kwai Hing','葵興'],['TWH','Tai Wo Hau','大窩口'],['TSW','Tsuen Wan','荃灣']]},
 KTL:{en:'Kwun Tong Line',tc:'觀塘綫',color:'#16ae73',stations:[['WHA','Whampoa','黃埔'],['HOM','Ho Man Tin','何文田'],['YMT','Yau Ma Tei','油麻地'],['MOK','Mong Kok','旺角'],['PRE','Prince Edward','太子'],['SKM','Shek Kip Mei','石硤尾'],['KOT','Kowloon Tong','九龍塘'],['LOF','Lok Fu','樂富'],['WTS','Wong Tai Sin','黃大仙'],['DIH','Diamond Hill','鑽石山'],['CHH','Choi Hung','彩虹'],['KOB','Kowloon Bay','九龍灣'],['NTK','Ngau Tau Kok','牛頭角'],['KWT','Kwun Tong','觀塘'],['LAT','Lam Tin','藍田'],['YAT','Yau Tong','油塘'],['TIK','Tiu Keng Leng','調景嶺']]},
 TKL:{en:'Tseung Kwan O Line',tc:'將軍澳綫',color:'#9a76da',stations:[['NOP','North Point','北角'],['QUB','Quarry Bay','鰂魚涌'],['YAT','Yau Tong','油塘'],['TIK','Tiu Keng Leng','調景嶺'],['TKO','Tseung Kwan O','將軍澳'],['HAH','Hang Hau','坑口'],['POA','Po Lam','寶琳']]},
 TML:{en:'Tuen Ma Line',tc:'屯馬綫',color:'#b58b65',stations:[['WKS','Wu Kai Sha','烏溪沙'],['MOS','Ma On Shan','馬鞍山'],['HEO','Heng On','恆安'],['TSH','Tai Shui Hang','大水坑'],['SHM','Shek Mun','石門'],['CIO','City One','第一城'],['STW','Sha Tin Wai','沙田圍'],['CKT','Che Kung Temple','車公廟'],['TAW','Tai Wai','大圍'],['HIK','Hin Keng','顯徑'],['DIH','Diamond Hill','鑽石山'],['KAT','Kai Tak','啟德'],['SUW','Sung Wong Toi','宋皇臺'],['TKW','To Kwa Wan','土瓜灣'],['HOM','Ho Man Tin','何文田'],['HUH','Hung Hom','紅磡'],['ETS','East Tsim Sha Tsui','尖東'],['AUS','Austin','柯士甸'],['NAC','Nam Cheong','南昌'],['MEF','Mei Foo','美孚'],['TWW','Tsuen Wan West','荃灣西'],['KSR','Kam Sheung Road','錦上路'],['YUL','Yuen Long','元朗'],['LOP','Long Ping','朗屏'],['TIS','Tin Shui Wai','天水圍'],['SIH','Siu Hong','兆康'],['TUM','Tuen Mun','屯門']]},
 EAL:{en:'East Rail Line',tc:'東鐵綫',color:'#6bc3e5',stations:[['ADM','Admiralty','金鐘'],['EXC','Exhibition Centre','會展'],['HUH','Hung Hom','紅磡'],['MKK','Mong Kok East','旺角東'],['KOT','Kowloon Tong','九龍塘'],['TAW','Tai Wai','大圍'],['SHT','Sha Tin','沙田'],['FOT','Fo Tan','火炭'],['UNI','University','大學'],['TAP','Tai Po Market','大埔墟'],['TWO','Tai Wo','太和'],['FAN','Fanling','粉嶺'],['SHS','Sheung Shui','上水'],['LOW','Lo Wu','羅湖']]},
 TCL:{en:'Tung Chung Line',tc:'東涌綫',color:'#f5aa3a',stations:[['HOK','Hong Kong','香港'],['KOW','Kowloon','九龍'],['OLY','Olympic','奧運'],['NAC','Nam Cheong','南昌'],['LAK','Lai King','荔景'],['TSY','Tsing Yi','青衣'],['SUN','Sunny Bay','欣澳'],['TUC','Tung Chung','東涌']]},
 AEL:{en:'Airport Express',tc:'機場快綫',color:'#16bcb4',stations:[['HOK','Hong Kong','香港'],['KOW','Kowloon','九龍'],['TSY','Tsing Yi','青衣'],['AIR','Airport','機場'],['AWE','AsiaWorld-Expo','博覽館']]},
 SIL:{en:'South Island Line',tc:'南港島綫',color:'#b1c748',stations:[['ADM','Admiralty','金鐘'],['OCP','Ocean Park','海洋公園'],['WCH','Wong Chuk Hang','黃竹坑'],['LET','Lei Tung','利東'],['SOH','South Horizons','海怡半島']]},
 DRL:{en:'Disneyland Resort Line',tc:'迪士尼綫',color:'#ed85b8',stations:[['SUN','Sunny Bay','欣澳'],['DIS','Disneyland Resort','迪士尼']]}
};

const OPTIONS={en:{heading:'MTR',eyebrow:'HONG KONG · SMART DASHBOARD',home:'Dashboard',subtitle:'Your next train, at a glance.',live:'● LIVE MTR DATA',loading:'Contacting MTR…',ok:'Official MTR · Live',old:'Predictions are delayed',error:'Unable to reach MTR',choose:'Find your station',line:'MTR line',station:'Station',next:'Next trains',towards:'TOWARDS',refresh:'Refresh',nextDeparture:'NEXT TRAIN',minute:'min',to:'To',platform:'Platform',unavailable:'No upcoming trains',then:'Next',foot:'Times from MTR, updated about every 20 seconds. Check the platform signs before you board.',save:'☆ Save station',saved:'★ Saved',stationInfo:'Station information →',favTitle:'Favourite stations',favHelp:'Tap for next trains · swipe left to remove',noFav:'No favourites yet. Save a station from Next trains.',savedCount:'saved',faresHeader:'OFFICIAL FARE DATA',faresTitle:'Plan your journey',fareDesc:'Choose the origin and destination to view published adult fares.',fareFrom:'From',fareTo:'To',fareService:'Service',fareHeavy:'MTR network',fareAirport:'Airport Express',octopus:'Adult Octopus',single:'Single journey',notLoaded:'Fare unavailable',fareDisclaimer:'Fares come from MTR’s published fare list, updated monthly. They can change, so check MTR for the latest.',fareSource:'Open the official MTR fare dataset ↗',access:'Accessibility',exits:'Station exits',exitsDesc:'MTR’s open data doesn’t list every exit. Only exits with accessibility details are shown above.',transfer:'Other lines at this station',settings:'Settings',interface:'Interface language',startPage:'Start page',aboutTitle:'About this dashboard',aboutDesc:'Train times come live from MTR. Fares and accessibility details come from MTR open data, updated monthly. Anything missing is left blank, never guessed.',coverage:'What’s covered',coverageDesc:'10 MTR lines, with up to 4 trains each way. Light Rail and the High Speed Rail aren’t included.',locate:'Locate me',locating:'Finding you…',nearest:'Nearest station',locateDenied:'Location is off. Allow location for this site in your browser settings.',locateFail:'Couldn’t find your location. Tap Locate me to try again.',locateNoData:'Station positions are not loaded yet.',about:'about',minShort:'min',change:'change',changes:'changes',direct:'No change',stops:'stops',stop:'stop',towardsLeg:'towards',changeAt:'Change at {s}',suggested:'Suggested route',ride:'Ride {n} stops',rideOne:'Ride 1 stop',changeHere:'Change',otherRoutes:'Other routes',arrive:'Arrive',start:'Start',walkTo:'Walk to {s}',routeDetails:'Journey details',close:'Close',tapDetails:'Tap for details',sameStation:'Choose two different stations.',noRoute:'Airport Express only links its own stations. Choose another line for the other station.',estimate:'Times are estimates, with about 4 min for each change. Fares are from MTR open data and may change.',swap:'Swap',infoTitle:'Station info',octopusShort:'Octopus',singleShort:'Single ticket',walk:'Walk',navETA:'Trains',navFav:'Favourites',navFares:'Journey',navStation:'Station',navSettings:'Settings',favAdded:'Station saved',favRemoved:'Station removed',dataTitle:'Official data',noFile:'Fares and station details didn’t load. Check your connection and reopen the app.',noFare:'MTR hasn’t published a fare for this trip.',noAccess:'Verified accessibility information not available for this station.',noOther:'No interchange lines listed',delay:'MTR says these times may be out of date. Listen for station announcements.',special:'Special MTR service arrangement',refreshing:'Refreshing live times…',ago:'Updated',minutesAgo:'min ago',zero:'Due',unknown:'Destination unavailable',na:'—',errorRate:'Too many requests to MTR. Wait a minute, then tap Refresh.',errorNet:'Can’t get train times. Check your connection and tap Refresh.',from:'From',minutes:'minutes'},
 tc:{heading:'港鐵',eyebrow:'香港 · 智能交通資訊',home:'主頁',subtitle:'即時列車到站資訊，一目了然。',live:'● 港鐵即時資料',loading:'正在連接港鐵…',ok:'港鐵官方 · 即時',old:'列車資訊延遲',error:'未能連接港鐵',choose:'選擇港鐵車站',line:'港鐵路綫',station:'車站',next:'下一班列車',towards:'前往',refresh:'更新',nextDeparture:'下一班列車',minute:'分鐘',to:'往',platform:'月台',unavailable:'暫無即將抵達列車',then:'其後',foot:'時間來自港鐵，約每 20 秒更新。上車前請以月台顯示為準。',save:'☆ 收藏車站',saved:'★ 已收藏',stationInfo:'車站資料 →',favTitle:'我的收藏車站',favHelp:'按一下查看列車 · 向左掃可移除',noFav:'尚未收藏任何車站。請在「列車」頁面收藏。',savedCount:'個收藏',faresHeader:'港鐵官方車費',faresTitle:'行程規劃',fareDesc:'選擇起點及終點，查看已公布的成人車費。',fareFrom:'起點',fareTo:'終點',fareService:'車費類型',fareHeavy:'港鐵網絡',fareAirport:'機場快綫',octopus:'成人八達通',single:'成人單程票',notLoaded:'車費資料暫缺',fareDisclaimer:'車費以已匯入的港鐵 CSV 資料版本為準，可能會調整，請核對港鐵最新資料。',fareSource:'查看港鐵官方車費資料 ↗',access:'無障礙設施',exits:'車站出口',exitsDesc:'港鐵開放資料未有列出所有出口，上方只顯示有無障礙設施資料的出口。',transfer:'本站轉車路綫',settings:'設定',interface:'介面語言',startPage:'啟動畫面',aboutTitle:'關於此資訊板',aboutDesc:'列車時間即時來自港鐵；車費及無障礙資料來自港鐵開放數據，每月更新。欠缺的資料會留空，不會推算。',coverage:'涵蓋範圍',coverageDesc:'10 條港鐵路綫，每個方向最多顯示四班列車。不包括輕鐵及高速鐵路。',locate:'定位',locating:'正在定位…',nearest:'最近車站',locateDenied:'未開啟定位。請在瀏覽器設定中允許此網站讀取位置。',locateFail:'未能取得你的位置，請按「定位」再試。',locateNoData:'車站位置尚未載入。',about:'約',minShort:'分鐘',change:'次轉綫',changes:'次轉綫',direct:'毋須轉綫',stops:'個站',stop:'個站',towardsLeg:'往',changeAt:'於{s}轉綫',suggested:'建議路線',ride:'乘坐 {n} 個站',rideOne:'乘坐 1 個站',changeHere:'轉綫',otherRoutes:'其他路線',arrive:'到達',start:'出發',walkTo:'步行至{s}',routeDetails:'行程詳情',close:'關閉',tapDetails:'按此查看詳情',sameStation:'請選擇兩個不同車站。',noRoute:'機場快綫只連接本綫車站，請為另一個車站選擇其他路綫。',estimate:'時間為估算，每次轉綫預留約 4 分鐘。車費取自港鐵開放數據，或會調整。',swap:'對調',infoTitle:'車站資料',octopusShort:'八達通',singleShort:'單程票',walk:'步行',navETA:'列車',navFav:'收藏',navFares:'行程',navStation:'車站',navSettings:'設定',favAdded:'已收藏車站',favRemoved:'已取消收藏',dataTitle:'官方資料',noFile:'未能載入車費及車站資料，請檢查網絡後重新開啟。',noFare:'港鐵未有公布此行程的車費。',noAccess:'這個車站沒有可核實的無障礙資料。',noOther:'未列有其他轉車路綫',delay:'港鐵表示以上時間可能未有更新，請留意車站廣播。',special:'港鐵特別行車安排',refreshing:'正在更新列車資訊…',ago:'更新於',minutesAgo:'分鐘前',zero:'即將到站',unknown:'目的地資料暫缺',na:'—',errorRate:'向港鐵查詢過於頻繁，請等一分鐘後按「更新」。',errorNet:'未能取得列車時間，請檢查網絡後按「更新」。',from:'由',minutes:'分鐘'}};
const D=S=>LINES[S]?.stations||[];
const stationByCode=new Map(Object.values(LINES).flatMap(line=>line.stations).map(row=>[row[0],row]));
// Supplement branches omitted from UI prototype; these are in the official API station list.
function addStations(){
 function add(line,s,pos){if(!D(line).some(x=>x[0]===s[0]))D(line).splice(pos,0,s)}
 add('EAL',['RAC','Racecourse','馬場'],9);add('EAL',['LMC','Lok Ma Chau','落馬洲'],D('EAL').length);
 add('TKL',['LHP','LOHAS Park','康城'],5);
 // Make sure shared map indexes supplement stations too.
 for(const item of Object.values(LINES).flatMap(l=>l.stations))stationByCode.set(item[0],item);
}
addStations();
const prefKey='mtr_eta_v1_prefs';
function load(){try{const p=JSON.parse(localStorage.getItem(prefKey)||'{}');return p&&typeof p==='object'?p:{}}catch{return {}}}
const prev=load();
// The language chosen in any of the dashboard apps or the menu is shared.
const sharedLang=(()=>{try{return JSON.parse(localStorage.getItem('dashboard_lang'))}catch{return null}})();
const state={lang:['en','tc'].includes(sharedLang)?sharedLang:['en','tc'].includes(prev.lang)?prev.lang:'en',start:['eta','favourites'].includes(prev.start)?prev.start:'eta',favourites:Array.isArray(prev.favourites)?prev.favourites:[],line:LINES[prev.line]?prev.line:'ISL',station:prev.station||'ADM',dir:prev.dir==='DOWN'?'DOWN':'UP',view:['eta','favourites'].includes(prev.start)?prev.start:'eta',api:null,apiKey:'',error:null,loading:false,request:0,receivedAt:0,stamp:0,official:null,dataError:null};
if(!D(state.line).some(s=>s[0]===state.station))state.station=D(state.line)[0][0];
const T=()=>OPTIONS[state.lang];const loc=s=>s?.[state.lang==='tc'?2:1]||s?.[1]||String(s?.[0]||'');
const name=code=>loc(stationByCode.get(code))||T().unknown;
function persist(){try{localStorage.setItem(prefKey,JSON.stringify({lang:state.lang,start:state.start,favourites:state.favourites,line:state.line,station:state.station,dir:state.dir}))}catch{}}
const fmtDollar=value=>typeof value==='number'&&Number.isFinite(value)?'HK$'+value.toFixed(2):T().notLoaded;
function parseHongKong(iso){if(typeof iso!=='string')return NaN;if(!/^\d{4}-\d\d-\d\d[ T]\d\d:\d\d:\d\d$/.test(iso))return NaN;return Date.parse(iso.replace(' ','T')+'+08:00')}
function minutesUntil(train){const diff=(train.timestamp-Date.now())/60000;return Math.max(0,Math.ceil(diff));}
function decodeTrain(raw){if(!raw||raw.valid==='N'||!raw.dest||!raw.time)return null;const at=parseHongKong(raw.time);if(!Number.isFinite(at))return null;const mins=minutesUntil({timestamp:at});if(mins>180||at<Date.now()-90000)return null;return {timestamp:at,dest:String(raw.dest),plat:raw.plat&&raw.plat!=='-'?String(raw.plat):null,ttnt:raw.ttnt,seq:Number(raw.seq)||0};}
async function getJSON(url,timeoutMs=12000){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),timeoutMs);try{const res=await fetch(url,{cache:'no-store',signal:controller.signal});if(res.status===429)throw new Error('rate');if(!res.ok)throw new Error('HTTP '+res.status);return await res.json()}finally{clearTimeout(timer)}}
async function refresh(force=false){const key=state.line+'-'+state.station; if(state.loading&&key===state.apiKey&&!force)return;if(!force&&key===state.apiKey&&Date.now()-state.receivedAt<15500)return;
 state.loading=true;state.error=null;state.api=null;state.apiKey=key;const token=++state.request;renderETA();
 try{const url=`https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=${encodeURIComponent(state.line)}&sta=${encodeURIComponent(state.station)}&lang=${state.lang==='tc'?'TC':'EN'}`;
  const j=await getJSON(url);if(token!==state.request)return;
  if(j.status===0){state.error={special:j.message||T().special,url:/^https:\/\//.test(j.url||'')?j.url:''};state.api=null}
  else if(j.status!==1){state.error={message:j.message||'Unexpected API response'};state.api=null}
  else{const d=j.data?.[key]||{};const up=(Array.isArray(d.UP)?d.UP:[]).map(decodeTrain).filter(Boolean).sort((a,b)=>a.timestamp-b.timestamp);const down=(Array.isArray(d.DOWN)?d.DOWN:[]).map(decodeTrain).filter(Boolean).sort((a,b)=>a.timestamp-b.timestamp);
   state.api={UP:up,DOWN:down,delay:j.isdelay==='Y',sourceTime:parseHongKong(j.curr_time||j.sys_time||'')};state.receivedAt=Date.now();state.error=null;
   if(!state.api[state.dir].length&&state.api[state.dir==='UP'?'DOWN':'UP'].length)state.dir=state.dir==='UP'?'DOWN':'UP';
  }
 }catch(e){if(token===state.request)state.error={message:e.message==='rate'?T().errorRate:T().errorNet}}finally{if(token===state.request){state.loading=false;renderETA();}}
}
function lineName(l){return l?(state.lang==='tc'?l.tc:l.en):''}
function endStation(dir){const rows=D(state.line);return dir==='UP'?rows[rows.length-1]:rows[0]}
function trains(dir){return state.api?.[dir]||[]}
function directionHeading(dir){const v=trains(dir);return v.length?name(v[0].dest):loc(endStation(dir));}
function populateSelects(){const p=$('lineSelect').value||state.line;
 $('lineSelect').innerHTML=Object.entries(LINES).map(([code,l])=>`<option value="${safe(code)}">${safe(lineName(l))}</option>`).join('');$('lineSelect').value=state.line;
 $('stationSelect').innerHTML=D(state.line).map(s=>`<option value="${safe(s[0])}">${safe(loc(s))}</option>`).join('');$('stationSelect').value=state.station;syncLineDots();
}
function renderETA(){const T_=T(),line=LINES[state.line];document.documentElement.style.setProperty('--accent',line.color);txt('routeDesc',lineName(line)+' · '+name(state.station));
 for(const dir of ['UP','DOWN']){const n=dir==='UP'?0:1;txt('directionSmall'+n,T_.towards);txt('directionName'+n,directionHeading(dir));$('dir'+n).classList.toggle('selected',state.dir===dir);}
 const all=trains(state.dir),first=all[0];$('etaMain').classList.toggle('empty',!first);
 txt('primaryLabel',T_.nextDeparture);txt('etaFoot',T_.foot);
 txt('etaNumber',state.loading?'···':first?(minutesUntil(first)===0?T_.zero:String(minutesUntil(first))):'—');txt('etaUnit',first?T_.minute:'');
 txt('platformChip',first?.plat?T_.platform+' '+first.plat:T_.platform+' —');
 $('etaDest').childNodes[0].textContent=first?T_.to+' '+name(first.dest):T_.unavailable;
 txt('etaSub',name(state.station)+' · '+lineName(line));
 let rest=all.slice(1,4);$('nextList').innerHTML=rest.length?rest.map((v,i)=>`<div class="nextbox"><strong>${minutesUntil(v)===0?safe(T_.zero):minutesUntil(v)+' <span class="minor">'+safe(T_.minute)+'</span>'}</strong><small>${safe(name(v.dest))}</small><small>${v.plat?safe(T_.platform+' '+v.plat):''}</small></div>`).join(''):'<div class="data-status" style="width:100%">'+safe(state.loading?T_.refreshing:state.error?.special||state.error?.message||T_.unavailable)+'</div>';
 const badge=$('demoBadge');badge.classList.toggle('warning',!!(state.loading||state.api?.delay));badge.classList.toggle('danger',!!state.error);txt('demoBadge',state.loading?T_.loading:state.error?T_.error:state.api?.delay?T_.old:T_.live);
 const age=state.receivedAt?Math.max(0,Math.floor((Date.now()-state.receivedAt)/60000)):null;txt('demoNote',state.error?.special||state.error?.message||(age===null?T_.loading:`${T_.ok} · ${age} ${T_.minutesAgo}`));
 const key=state.line+'|'+state.station;txt('favouriteToggle',state.favourites.includes(key)?T_.saved:T_.save);
}
// Journey pickers: choose a line, then a station on it.
function fillStations(side,keep){const line=$('fare'+side+'Line').value,sel=$('fare'+side);sel.innerHTML=D(line).map(s=>`<option value="${safe(s[0])}">${safe(loc(s))}</option>`).join('');sel.value=D(line).some(s=>s[0]===keep)?keep:D(line)[0][0];}
function fareStations(){for(const [side,dl,ds] of [['From','ISL','ADM'],['To','ISL','CHW']]){const ls=$('fare'+side+'Line'),keep=$('fare'+side).value||ds,line=ls.value||dl;
 ls.innerHTML=Object.entries(LINES).map(([code,l])=>`<option value="${safe(code)}">${safe(lineName(l))}</option>`).join('');ls.value=LINES[line]?line:dl;fillStations(side,keep);}}
function renderFare(){$('fareService').value=[$('fareFromLine').value,$('fareToLine').value].includes('AEL')?'airport':'heavy';const d=state.official;const airport=$('fareService').value==='airport';
 // Airport Express fares use their own station IDs (HOK is 44 there, 39 on the MTR network).
 const id=code=>airport?Object.entries(d?.stations||{}).find(([k,v])=>v.code===code&&Object.keys(d.airport_fares||{}).some(p=>p.split('|').includes(k)))?.[0]:d?.codes?.[code];
 const a=id($('fareFrom').value),b=id($('fareTo').value);const prices=airport?d?.airport_fares:d?.fares;const fare=prices?.[a+'|'+b];txt('octopusValue',fmtDollar(fare?.octopus));txt('singleValue',fmtDollar(fare?.single));txt('fareDisclaimer',d?T().estimate+(fare?'':` ${T().noFare}`):T().noFile);syncLineDots();renderJourney();renderStation();}
// Line pickers open a popup with each line's colour (a plain <select> menu can't show colours).
const LINE_PICKERS=['lineSelect','fareFromLine','fareToLine'];
function syncLineDots(){for(const id of LINE_PICKERS){const el=$(id);if(el?.parentElement)el.parentElement.style.setProperty('--lc',LINES[el.value]?.color||'transparent');}}
function closeLineMenu(){document.querySelector('.line-menu')?.remove();document.querySelector('.line-shade')?.remove();}
function openLineMenu(sel){closeLineMenu();const r=sel.getBoundingClientRect(),shade=document.createElement('div'),menu=document.createElement('div');
 shade.className='line-shade';menu.className='line-menu';menu.setAttribute('role','listbox');
 menu.innerHTML=Object.entries(LINES).map(([code,l])=>`<button type="button" role="option" data-line="${safe(code)}" class="${code===sel.value?'on':''}" style="--lc:${safe(l.color)}"><span class="lm-bar"></span><span class="lm-name">${safe(lineName(l))}</span>${code===sel.value?'<span class="lm-tick">✓</span>':''}</button>`).join('');
 document.body.append(shade,menu);
 const w=Math.max(r.width,240),left=Math.min(Math.max(8,r.left),innerWidth-w-8),below=innerHeight-r.bottom-12,h=menu.offsetHeight;
 Object.assign(menu.style,{width:w+'px',left:left+'px',top:(h<=below||r.top<below?r.bottom+6:Math.max(8,r.top-6-h))+'px',maxHeight:Math.max(below,r.top-14,200)+'px'});
 shade.onclick=closeLineMenu;
 menu.onclick=e=>{const b=e.target.closest('[data-line]');if(!b)return;closeLineMenu();if(sel.value!==b.dataset.line){sel.value=b.dataset.line;sel.dispatchEvent(new Event('change'));}syncLineDots();};}
function installLinePickers(){for(const id of LINE_PICKERS){const sel=$(id),wrap=sel.parentElement;wrap.classList.add('line-pick');
  const hit=document.createElement('button');hit.type='button';hit.className='line-hit';hit.setAttribute('aria-haspopup','listbox');hit.onclick=()=>openLineMenu(sel);
  hit.dataset.side=id==='fareToLine'?'to':id==='fareFromLine'?'from':'';wrap.append(hit);}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeLineMenu();closeJourneyDetails();}});addEventListener('resize',closeLineMenu);syncLineDots();}
// Journey planner. Stations join along each line in LINES order; branches and
// supplement stations are joined explicitly. Ride time comes from the distance
// between station positions (station-coords.json) at each line's average speed.
const SUPPLEMENT={RAC:['FOT','UNI'],LMC:['SHS'],LHP:['TKO']};
const LINE_KMH={AEL:80,EAL:50,TCL:68,TML:40,DRL:35};
const CHANGE_MIN=4;
// Paid-area walkways between stations on different lines.
const WALKS=[['CEN','HOK',6],['TST','ETS',5]];
let coords=null;
function km(a,b){const p=coords?.[a],q=coords?.[b];if(!p||!q)return null;const r=Math.PI/180,x=(q[1]-p[1])*r*Math.cos((p[0]+q[0])*r/2),y=(q[0]-p[0])*r;return Math.hypot(x,y)*6371;}
function rideMinutes(line,a,b){const d=km(a,b);return d===null?2.2:Math.max(1.2,d*1.1/(LINE_KMH[line]||33)*60);}
function lineOrder(line){return D(line).map(s=>s[0]).filter(c=>!SUPPLEMENT[c]||!SUPPLEMENT[c].every(n=>D(line).some(s=>s[0]===n)));}
function graph(airport){const g=new Map(),add=(l,a,b)=>{for(const [x,y] of [[a,b],[b,a]]){if(!g.has(x))g.set(x,[]);g.get(x).push({to:y,line:l,min:rideMinutes(l,a,b)});}};
 for(const line of Object.keys(LINES)){if((line==='AEL')!==airport)continue;const o=lineOrder(line);for(let i=1;i<o.length;i++)add(line,o[i-1],o[i]);
  for(const [c,near] of Object.entries(SUPPLEMENT))if(o.length&&D(line).some(s=>s[0]===c)&&!o.includes(c))for(const n of near)add(line,n,c);}
 if(!airport)for(const [a,b,min] of WALKS){add('WALK',a,b);for(const x of [a,b])g.get(x).at(-1).min=min;}
 return g;}
function planJourney(from,to,airport,avoid={}){const g=graph(airport);if(!g.has(from)||!g.has(to))return null;
 // Dijkstra over (station, line) so each change of line costs CHANGE_MIN.
 const best=new Map(),queue=[{at:from,line:null,cost:0,path:[]}];
 while(queue.length){queue.sort((a,b)=>a.cost-b.cost);const cur=queue.shift(),key=cur.at+'|'+cur.line;if(best.has(key))continue;best.set(key,cur);if(cur.at===to)return legs(cur.path);
  for(const e of g.get(cur.at)||[]){if(avoid.lines?.has(e.line)||(cur.line&&cur.line!==e.line&&avoid.changes?.has(cur.at)))continue;const cost=cur.cost+e.min+(cur.line&&cur.line!==e.line&&e.line!=='WALK'?CHANGE_MIN:0);if(!best.has(e.to+'|'+e.line))queue.push({at:e.to,line:e.line,cost,path:[...cur.path,{from:cur.at,...e}]});}}
 return null;}
function legs(path){const out=[];for(const e of path){const last=out[out.length-1];if(last&&last.line===e.line&&(e.line==='WALK'||(position(e.line,last.to)>position(e.line,last.from))===(position(e.line,e.to)>position(e.line,e.from)))){last.to=e.to;last.stops++;last.min+=e.min;last.via.push(e.to);}else out.push({line:e.line,from:e.from,to:e.to,stops:1,min:e.min,via:[e.from,e.to]});}
 for(const leg of out)leg.towards=leg.line==='WALK'?[]:legTerminus(leg);let min=0;out.forEach((l,i)=>{min+=l.min+(i&&l.line!=='WALK'?CHANGE_MIN:0);});return {legs:out,min:Math.round(min),changes:out.filter(l=>l.line!=='WALK').length-1};}
// Other sensible routes: re-plan without each line, then without each change
// station, of the best route; keep ones through different stations that take
// at most about 1.6 times as long.
function planRoutes(from,to,airport){const best=planJourney(from,to,airport);if(!best)return [];
 const key=p=>p.legs.map(l=>l.from+'>'+l.to).join('|'),seen=new Set([key(best)]),out=[best];
 const rides=best.legs.filter(l=>l.line!=='WALK'),tries=[...new Set(rides.map(l=>l.line))].map(l=>({lines:new Set([l])})).concat(rides.slice(1).map(l=>({changes:new Set([l.from])})));
 for(const avoid of tries){const p=planJourney(from,to,airport,avoid);if(p&&!seen.has(key(p))&&p.min<=best.min*1.6+4){seen.add(key(p));out.push(p);}}
 return out.sort((a,b)=>a.min-b.min||a.changes-b.changes).slice(0,3);}
function position(line,c){const o=lineOrder(line),i=o.indexOf(c);return i>=0?i:o.indexOf(SUPPLEMENT[c]?.[0])+.5;}
function legTerminus(leg){const o=lineOrder(leg.line),up=position(leg.line,leg.to)>position(leg.line,leg.from);
 if(SUPPLEMENT[leg.to]&&leg.to!=='RAC')return [leg.to];
 const end=up?o[o.length-1]:o[0];
 // Trains to a branch (Lok Ma Chau, LOHAS Park) also serve a leg ending at or before the branch point.
 const branch=up&&Object.keys(SUPPLEMENT).find(c=>c!=='RAC'&&D(leg.line).some(s=>s[0]===c)&&position(leg.line,leg.to)<=position(leg.line,SUPPLEMENT[c][0]));
 return branch?[end,branch]:[end];}
function renderJourney(){const t=T(),box=$('journeyResult'),from=$('fareFrom').value,to=$('fareTo').value;if(!box)return;
 if(from===to){box.innerHTML=`<p class="journey-note">${safe(t.sameStation)}</p>`;return;}
 const plans=planRoutes(from,to,$('fareService').value==='airport');state.plans=plans;
 if(!plans.length){box.innerHTML=`<p class="journey-note">${safe(t.noRoute)}</p>`;return;}
 const fares=`<div class="journey-fare"><span>${safe(t.octopusShort)} <b>${safe($('octopusValue').textContent)}</b></span><span>${safe(t.singleShort)} <b>${safe($('singleValue').textContent)}</b></span></div>`;
 // Route cards: a coloured bar with one segment per leg, sized by its ride time.
 const card=(plan,n)=>{const changes=plan.changes,changeText=changes?changes+' '+(state.lang==='tc'?t.change:changes>1?t.changes:t.change):t.direct;
  const bar=plan.legs.map(l=>`<span class="rc-seg${l.line==='WALK'?' walk':''}" style="--leg:${safe(l.line==='WALK'?'#7d8aa0':LINES[l.line].color)};flex:${Math.max(l.min,3).toFixed(1)}"></span>`).join('<span class="rc-dot"></span>');
  return `<button type="button" class="route-card${n?' alt':''}" data-plan="${n}" aria-label="${safe(t.tapDetails)}">${n?'':`<span class="rc-label">${safe(t.suggested)}</span>`}
  <span class="rc-top"><span class="rc-chip">⇄ ${safe(changeText)}</span><span class="rc-time">${state.lang==='tc'?safe(t.about):'~'}<b>${plan.min}</b> ${safe(t.minShort)}<i>›</i></span></span>
  ${n?'':`<span class="rc-ends"><span>${safe(name(from))}</span><span>${safe(name(to))}</span></span>`}
  <span class="rc-bar"><span class="rc-dot"></span>${bar}<span class="rc-dot"></span></span></button>`;};
 box.innerHTML=card(plans[0],0)+fares+(plans.length>1?`<div class="rc-more">${safe(t.otherRoutes)}</div>`+plans.slice(1).map((p,n)=>card(p,n+1)).join(''):'');
 box.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>openJourneyDetails(state.plans[+b.dataset.plan]));}
// Full journey, step by step, in a popup.
function openJourneyDetails(plan){const t=T();if(!plan)return;closeJourneyDetails();
 let at=0;const rows=[];
 plan.legs.forEach((l,i)=>{const colour=l.line==='WALK'?'#7d8aa0':LINES[l.line].color;
  if(l.line==='WALK'){rows.push(`<div class="jd-step" style="--leg:${colour}"><span class="jd-time">${Math.round(at)} ${safe(t.minShort)}</span><span class="jd-node"></span><div class="jd-card"><strong>${safe(name(l.from))}</strong><span class="jd-sub">🚶 ${safe(t.walkTo.replace('{s}',name(l.to)))} · ${safe(t.about)} ${Math.round(l.min)} ${safe(t.minShort)}</span></div></div>`);at+=l.min;return;}
  if(i&&plan.legs[i-1].line!=='WALK')at+=CHANGE_MIN;
  rows.push(`<div class="jd-step" style="--leg:${colour}"><span class="jd-time">${Math.round(at)} ${safe(t.minShort)}</span><span class="jd-node"></span><div class="jd-card"><small>${safe(i===0?t.start:t.changeHere)}</small><strong>${safe(name(l.from))}</strong><span class="jd-line"><i></i>${safe(lineName(LINES[l.line]))}</span><span class="jd-sub" style="color:${safe(colour)}">${safe(t.towardsLeg)} ${safe(l.towards.map(name).join(' / '))}</span></div></div>`);
  const mid=l.via.slice(1,-1);
  rows.push(`<details class="jd-ride" style="--leg:${colour}"><summary><span class="jd-time"></span><span class="jd-line-seg"></span><span>${safe(l.stops===1?t.rideOne:t.ride.replace('{n}',l.stops))} · ${safe(t.about)} ${Math.round(l.min)} ${safe(t.minShort)}${mid.length?' <em>⌄</em>':''}</span></summary>${mid.length?`<ol>${mid.map(c=>`<li>${safe(name(c))}</li>`).join('')}</ol>`:''}</details>`);
  at+=l.min;});
 const last=plan.legs.at(-1),endColour=last.line==='WALK'?'#7d8aa0':LINES[last.line].color;
 rows.push(`<div class="jd-step end" style="--leg:${endColour}"><span class="jd-time">${plan.min} ${safe(t.minShort)}</span><span class="jd-node"></span><div class="jd-card"><small>${safe(t.arrive)}</small><strong>${safe(name(last.to))}</strong></div></div>`);
 const shade=document.createElement('div'),panel=document.createElement('div');shade.className='jd-shade';panel.className='jd-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label',t.routeDetails);
 panel.innerHTML=`<div class="jd-head"><div><strong>${safe(name(plan.legs[0].from))} → ${safe(name(last.to))}</strong><span>${safe(t.about)} ${plan.min} ${safe(t.minShort)} · ${safe($('octopusValue').textContent)}</span></div><button type="button" class="jd-close" aria-label="${safe(t.close)}">✕</button></div><div class="jd-body">${rows.join('')}<p class="journey-note">${safe(t.estimate)}</p></div>`;
 document.body.append(shade,panel);shade.onclick=closeJourneyDetails;panel.querySelector('.jd-close').onclick=closeJourneyDetails;}
function closeJourneyDetails(){document.querySelector('.jd-panel')?.remove();document.querySelector('.jd-shade')?.remove();}
async function loadCoords(){try{const j=await getJSON('./station-coords.json?v=1',12000);if(j?.stations&&Object.keys(j.stations).length>50)coords=j.stations;}catch{}renderJourney();if(coords)void autoLocate();}
// Locate on every app open, unless location is blocked (then Locate me still explains why).
async function autoLocate(){try{if((await navigator.permissions?.query({name:'geolocation'}))?.state==='denied')return;}catch{}locate(true);}
function locate(auto=false){const t=T(),note=$('locateNote');
 if(!coords){note.textContent=t.locateNoData;return;}if(!navigator.geolocation){note.textContent=t.locateFail;return;}
 note.textContent=t.locating;navigator.geolocation.getCurrentPosition(pos=>{const here=[pos.coords.latitude,pos.coords.longitude];coords.__here=here;
  let nearest=null;for(const code of stationByCode.keys()){if(code==='RAC')continue;const d=km('__here',code);if(d!==null&&(!nearest||d<nearest.d))nearest={code,d};}delete coords.__here;
  if(!nearest){note.textContent=t.locateFail;return;}
  const lines=Object.keys(LINES).filter(l=>D(l).some(s=>s[0]===nearest.code));if(!lines.includes(state.line))state.line=lines.find(l=>l!=='AEL')||lines[0];
  state.station=nearest.code;state.dir='UP';state.receivedAt=0;state.apiKey='';populateSelects();persist();refresh(true);
  // Journeys start from the nearest station too.
  if(!state.keepFrom){$('fareFromLine').value=state.line;fillStations('From',nearest.code);renderFare();}
  note.textContent=`${t.nearest}: ${name(nearest.code)} · ${nearest.d<1?Math.max(10,Math.round(nearest.d*100)*10)+' m':nearest.d.toFixed(1)+' km'}`;},
  err=>{note.textContent=auto?'':err.code===1?t.locateDenied:t.locateFail;},{enableHighAccuracy:true,timeout:12000,maximumAge:60000});}
function renderStation(){const code=$(state.infoSide==='from'?'fareFrom':'fareTo')?.value;if(!code)return;
 txt('infoFromBtn',name($('fareFrom').value));txt('infoToBtn',name($('fareTo').value));
 document.querySelectorAll('[data-info]').forEach(b=>b.classList.toggle('sel',b.dataset.info===(state.infoSide||'to')));
 txt('infoStationName',name(code));
 $('infoLine').innerHTML=Object.values(LINES).filter(l=>l.stations.some(v=>v[0]===code)).map(l=>`<span class="info-line"><span class="line-marker" style="background:${safe(l.color)}"></span>${safe(lineName(l))}</span>`).join('');
 const official=state.official,sid=official?.codes?.[code];const list=(official?.accessibility?.[sid]||[]);
 $('accessDesc').innerHTML=list.length?`<div class="access-list">${list.map(v=>`<div class="access-item">${safe(state.lang==='tc'?v.tc:v.en)}<small>${safe(state.lang==='tc'?v.note_tc:v.note_en)}</small></div>`).join('')}</div>`:`<p class="journey-note">${safe(T().noAccess)}</p>`;
}
function renderFav(){txt('favCount',state.favourites.length+' '+T().savedCount);
 // Same card as Bus and Ferry favourites (shared/favourites.css): line badge, station, next train.
 $('favouriteList').innerHTML=state.favourites.length?state.favourites.map(key=>{const [c,id]=key.split('|');const l=LINES[c],s=l?.stations.find(row=>row[0]===id);if(!l||!s)return '';
  return `<button class="fv" data-key="${safe(key)}" type="button"><span class="fv-badge" style="--c:${safe(l.color)}">${safe(c)}</span><span class="fv-main"><strong>${safe(loc(s))}</strong><small>${safe(lineName(l))}</small></span><span class="fv-when wait" data-when="${safe(key)}">…</span><span class="fv-go">›</span></button>`}).join(''):`<div class="fv-empty">${safe(T().noFav)}</div>`;
 for(const btn of $('favouriteList').querySelectorAll('[data-key]'))btn.onclick=()=>{const [l,st]=btn.dataset.key.split('|');state.line=l;state.station=st;state.dir='UP';populateSelects();persist();navigate('eta')};
 // Swipe a saved station left (or tap the Remove button it shows) to remove it, with Undo.
 window.SwipeRemove?.attach($('favouriteList'),'.fv[data-key]',row=>{const key=row.dataset.key,i=state.favourites.indexOf(key);if(i<0)return renderFav();
  const before=[...state.favourites];state.favourites.splice(i,1);persist();renderFav();renderETA();
  window.SwipeRemove.undo(row.querySelector('strong')?.textContent||'',()=>{state.favourites=before;persist();renderFav();renderETA();});});
 favTimes();
}
// Next train (either direction) for each saved station.
async function favTimes(){const t=T();
 await Promise.all(state.favourites.map(async key=>{const [c,id]=key.split('|');let html='',none=false;
  try{const j=await getJSON(`https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=${encodeURIComponent(c)}&sta=${encodeURIComponent(id)}&lang=${state.lang==='tc'?'TC':'EN'}`);
   const d=j?.data?.[`${c}-${id}`]||{},mins=[...(d.UP||[]),...(d.DOWN||[])].map(x=>+x.ttnt).filter(Number.isFinite).sort((a,b)=>a-b);
   if(mins.length)html=mins[0]<=0?`<b>${safe(t.zero)}</b>`:`<b>${mins[0]}</b><small>${safe(t.minShort)}</small>`;else{html=safe(t.unavailable);none=true;}
  }catch{html=safe(t.na);none=true;}
  const el=document.querySelector(`#favouriteList [data-when="${CSS.escape(key)}"]`);if(el){el.className='fv-when'+(none?' none':'');el.innerHTML=html;}}));
}
// Same date line as Bus ETA: "HONG KONG · 20 OCTOBER 2026 · 21:57".
function dateLine(){const now=new Date(),date=new Intl.DateTimeFormat(state.lang==='tc'?'zh-HK':'en-GB',{timeZone:'Asia/Hong_Kong',year:'numeric',month:'long',day:'numeric'}).format(now),time=new Intl.DateTimeFormat('en-HK',{timeZone:'Asia/Hong_Kong',hour:'2-digit',minute:'2-digit',hour12:false}).format(now);
 txt('eyebrow',(state.lang==='tc'?'香港':'HONG KONG')+' · '+date.toUpperCase()+' · '+time);}
setInterval(dateLine,30000);
function translate(){document.documentElement.lang=state.lang==='tc'?'zh-Hant':'en';const t=T();
 const ids={heading:'heading',homeLabel:'home',eyebrow:'eyebrow',subtitle:'subtitle',selectTitle:'choose',lineLabel:'line',stationLabel:'station',arrivalTitle:'next',refreshLabel:'refresh',favTitle:'favTitle',favHelp:'favHelp',faresHeader:'faresHeader',faresTitle:'faresTitle',fareDesc:'fareDesc',fareFromLabel:'fareFrom',fareToLabel:'fareTo',fareServiceLabel:'fareService',octopusLabel:'octopus',singleLabel:'single',fareSource:'fareSource',accessTitle:'access',exitTitle:'exits',transferTitle:'transfer',settingsTitle:'settings',languageLabel:'interface',startLabel:'startPage',settingsInfoTitle:'aboutTitle',settingsInfoDesc:'aboutDesc',coverageTitle:'coverage',coverageDesc:'coverageDesc',startETA:'navETA',startFav:'navFav',stationDetailsBtn:'stationInfo',stationInfoTitle:'infoTitle',locateLabel:'locate',dataTitle:'dataTitle'};
 for(const [id,key] of Object.entries(ids))txt(id,t[key]);
 document.querySelectorAll('.line-hit').forEach(b=>b.setAttribute('aria-label',b.dataset.side?(state.lang==='tc'?(b.dataset.side==='to'?'終點路綫':'起點路綫'):(b.dataset.side==='to'?'To: line':'From: line')):t.line));
 $('fareSwap')?.setAttribute('aria-label',state.lang==='tc'?'對調起點及終點':'Swap From and To');
 dateLine();
 $('fareService').options[0].text=t.fareHeavy;$('fareService').options[1].text=t.fareAirport;
 for(const [id,key] of Object.entries({eta:'navETA',favourites:'navFav',fares:'navFares',station:'navStation',settings:'navSettings'})){const n=document.querySelector('[data-nav="'+id+'"]');if(n)n.textContent=t[key]}
 document.querySelectorAll('[data-lang]').forEach(b=>b.classList.toggle('sel',b.dataset.lang===state.lang));document.querySelectorAll('[data-start]').forEach(b=>b.classList.toggle('sel',b.dataset.start===state.start));
 populateSelects();fareStations();renderETA();renderFare();renderStation();renderFav();renderDataStatus();
}
function renderDataStatus(){const o=state.official;txt('dataStatus',o?`${state.lang==='tc'?'資料日期':'Generated'}: ${o.generated_utc.slice(0,10)} · ${Object.keys(o.fares||{}).length.toLocaleString()} ${state.lang==='tc'?'筆官方車費':'official fare pairs'} · ${Object.keys(o.accessibility||{}).length} ${state.lang==='tc'?'個車站有無障礙設施資料':'stations with accessibility records'}`:T().noFile)}
function navigate(view){state.view=view;document.querySelectorAll('.app > section').forEach(el=>el.classList.toggle('hidden',el.id!=='view-'+view));document.querySelectorAll('.navitem').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.setAttribute('aria-current',b.dataset.view===view?'page':'false')});if(view==='favourites')renderFav();if(view==='fares')renderFare();if(view==='station')renderStation();if(view==='eta')void refresh(false);scrollTo({top:0,behavior:'instant'})}
async function loadCSVData(){try{const j=await getJSON('./station-data.json?v=1.0.0',12000);if(j.schema!==1||!j.codes||!j.fares||!j.accessibility||Object.keys(j.fares).length<1000)throw Error('Invalid snapshot');state.official=j;}catch(e){state.official=null;state.dataError=e.message;}renderDataStatus();renderFare();renderStation()}
function install(){installLinePickers();translate();navigate(state.view);
 $('lineSelect').addEventListener('change',e=>{state.line=e.target.value;state.station=D(state.line)[Math.min(Math.floor(D(state.line).length/2),D(state.line).length-1)][0];state.dir='UP';state.receivedAt=0;state.apiKey='';populateSelects();persist();refresh(true)});
 $('stationSelect').addEventListener('change',e=>{state.station=e.target.value;state.dir='UP';state.receivedAt=0;state.apiKey='';persist();refresh(true)});
 ['UP','DOWN'].forEach((dir,index)=>$('dir'+index).onclick=()=>{state.dir=dir;persist();renderETA()});
 $('refreshTrains').onclick=()=>refresh(true);
 $('favouriteToggle').onclick=()=>{const key=state.line+'|'+state.station;const i=state.favourites.indexOf(key);if(i>=0)state.favourites.splice(i,1);else state.favourites.push(key);persist();renderETA();renderFav()};
 $('stationDetailsBtn').onclick=()=>{$('fareFromLine').value=state.line;fillStations('From',state.station);state.infoSide='from';$('stationInfo').open=true;renderFare();navigate('fares');};
 document.querySelectorAll('.navitem').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
 document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{state.lang=b.dataset.lang;try{localStorage.setItem('dashboard_lang',JSON.stringify(state.lang))}catch{}persist();translate();refresh(true)});
 document.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{state.start=b.dataset.start;persist();translate()});
 for(const id of ['fareFrom','fareTo','fareService'])$(id).addEventListener('change',renderFare);
 for(const side of ['From','To'])$('fare'+side+'Line').addEventListener('change',()=>{fillStations(side,$('fare'+side).value);renderFare();});
 $('fareSwap').onclick=()=>{const fl=$('fareFromLine').value,fs=$('fareFrom').value;$('fareFromLine').value=$('fareToLine').value;fillStations('From',$('fareTo').value);$('fareToLine').value=fl;fillStations('To',fs);renderFare();};
 document.querySelectorAll('[data-info]').forEach(b=>b.onclick=e=>{e.preventDefault();state.infoSide=b.dataset.info;$('stationInfo').open=true;renderStation();});
 $('locateBtn').onclick=()=>locate();
 setInterval(()=>{if(document.visibilityState==='visible'&&state.view==='eta'){if(!state.loading&&Date.now()-state.receivedAt>20000)refresh(true);else renderETA();}},12000);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&state.view==='eta')refresh(true)});
 void loadCSVData();void loadCoords();
}
install();
// The dashboard menu opens a favourite station in the Journey planner as the
// destination (#to=LINE|STATION); Locate me still fills in From.
// The menu's trip card also sets the start (&from=LINE|STATION); then Locate me leaves From alone.
{const h=decodeURIComponent(location.hash),to=h.match(/^#to=([A-Z]{3})\|([A-Z]{3})/),from=h.match(/&from=([A-Z]{3})\|([A-Z]{3})$/);
 const ok=m=>m&&LINES[m[1]]&&D(m[1]).some(s=>s[0]===m[2]);
 if(ok(from)){state.keepFrom=true;$('fareFromLine').value=from[1];fillStations('From',from[2]);}
 if(ok(to)){$('fareToLine').value=to[1];fillStations('To',to[2]);renderFare();navigate('fares');}}

// Keep the favourites' next trains fresh while that tab is open.
setInterval(()=>{if(state.view==='favourites'&&document.visibilityState==='visible')favTimes();},30000);
