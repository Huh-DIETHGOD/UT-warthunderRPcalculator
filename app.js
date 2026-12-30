const symbols = {
 calc:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h.1m4 0h.1m4 0h.1M8 15h.1m4 0h.1m4 0v4M8 19h.1m4 0h.1"/>',
 folder:'<path d="M3 5h7l2 2h9v13H3zM3 10h18"/>',
 book:'<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.01"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 checkAll:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/>',
 check:'<path stroke-width="3" d="m5 12 5 5L20 6"/>',
 list:'<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1" stroke-width="2.4"/>',
 trash:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
 save:'<path d="M5 3h14v18l-7-5-7 5z"/>',
 x:'<path d="m6 6 12 12M18 6 6 18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7h.01"/>',
 rp:'<path fill="currentColor" stroke="none" d="M9 2h6v2h-1v6l7 10q.5 2-2 2H5q-2.5 0-2-2l7-10V4H9zm2.5 8-3 5h7l-3-5V4h-1z" fill-rule="evenodd"/>',
 Aviation:'M2 14 14 11 21 4 25 3 22 10 36 8Q42 8 39 11L25 16 21 24H17L18 17 8 18 4 22H1L3 17 0 15Z',
 Ground:'M1 14H5L7 10H11L13 6H23L27 9H41V11H27L25 14H33L38 17 33 22H6L1 18ZM6 17 8 20H32L34 17Z',
 Helicopters:'M2 4H34V5H19V8L26 9Q31 10 34 16L30 19H25V21H32V23H13V21H17V18L12 15 3 13 0 7H3L6 11H13L16 8H17V5H2ZM19 19V21H23V19ZM25 11V15H31L27 11Z',
 Bluewater:'M0 16H5V13H8V10H10V13H13V8H16V3H17V8H20V14H23V10H26V14H30V12H37V14H32V15L42 13 36 21H5Z',
 Coastal:'M1 14H10V10H14V6H16V10H22L25 14 41 11 36 19H6ZM4 22 10 21 16 22 22 21 28 22 34 21V23H4Z'
};
function icon(name) {
 const p=symbols[name];
 return p.startsWith('<')?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+p+'</svg>':'<svg viewBox="0 0 42 26" fill="currentColor" fill-rule="evenodd" aria-hidden="true"><path d="'+p+'"/></svg>';
}
function flag(code) {
 const rect=(color,y=0,h=24,x=0,w=36)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'"/>';
 const star=(x,y,r)=>'<path transform="translate('+x+' '+y+') scale('+r/10+')" fill="#ffda35" d="M0-10 2-3H10L4 1 6 8 0 4-6 8-4 1-10-3H-2Z"/>';
 const flags={
 usa:rect('#fff')+Array.from({length:7},(_,i)=>rect('#bf243a',i*48/13,24/13)).join('')+rect('#274578',0,13,0,16)+Array.from({length:20},(_,i)=>'<circle fill="white" r=".68" cx="'+(1.9+i%5*3)+'" cy="'+(2+3*Math.floor(i/5))+'"/>').join(''),
 germany:rect('#111')+rect('#dd1d26',8,8)+rect('#ffca32',16,8),
 ussr:rect('#d12026')+star(8,4,2)+'<path fill="#ffda35" d="M9 6Q15 15 6 12L4 14 5 15 7 13Q18 16 9 6ZM4 9 7 6 10 6 8 8 12 12 11 13 7 9 6 10Z"/>',
 britain:rect('#19386e')+'<path d="m0 0 36 24M36 0 0 24" stroke="white" stroke-width="5"/><path d="m0 0 36 24M36 0 0 24" stroke="#cc2041" stroke-width="2"/>'+rect('#fff',8,8)+rect('#fff',0,24,14,8)+rect('#ce1c39',10,4)+rect('#ce1c39',0,24,16,4),
 japan:rect('#fff')+'<circle fill="#be1434" cx="18" cy="12" r="7"/>',
 china:rect('#e52621')+star(7,7,4)+star(13,3,1.3)+star(15,6,1.3)+star(15,9,1.3)+star(13,12,1.3),
 italy:rect('#fff')+rect('#169361',0,24,0,12)+rect('#d92639',0,24,24,12),
 france:rect('#fff')+rect('#1b4188',0,24,0,12)+rect('#e22d3f',0,24,24,12),
 sweden:rect('#08609a')+rect('#ffca1a',10,4)+rect('#ffca1a',0,24,11,4),
 israel:rect('#fff')+rect('#234fad',2,3)+rect('#234fad',19,3)+'<path stroke="#2455b7" fill="none" d="M18 7 13.5 14.5H22.5ZM18 17 13.5 9.5H22.5Z"/>'
 };
 return '<svg class="flag" viewBox="0 0 36 24" aria-hidden="true">'+flags[code]+'</svg>';
}

'use strict';
const $=id=>document.getElementById(id);
const nations=['美国','德国','苏联','英国','日本','中国','意大利','法国','瑞典','以色列'];
const codes=['usa','germany','ussr','britain','japan','china','italy','france','sweden','israel'];
const types=['空军','陆军','直升机','远洋舰队','近岸舰队'];
const glyphs=['Aviation','Ground','Helicopters','Bluewater','Coastal'];
const ranks=['全部等级','I','II','III','IV','V','VI','VII','VIII','IX','X'];
const fmt=n=>n.toLocaleString('en-US');
const escapeHTML=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const normalize=t=>t.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
const int=t=>Math.min(999999999,Number(String(t).replace(/\D/g,''))||0);
const units=VEHICLES.map(([id,name,n,t,r,br,rp,prev,status,ge,ab])=>({id,name,n,t,r,br,rp,prev,status,ge,ab,search:normalize(name)+' '+normalize(id)}));
const byID=new Map(units.map(v=>[v.id,v]));
const read=(k,fallback)=>{try{return JSON.parse(localStorage.getItem('wtrp.'+k))??fallback}catch{return fallback}};
function write(k,v){try{localStorage.setItem('wtrp.'+k,JSON.stringify(v));return true}catch{return false}}
const initial={nation:1,type:1,ids:[],avg:5000,daily:10,invested:0,sample:false};
let nation,type,selected,sample,shown=[],plans=read('plans',[]),timer;
function toast(t){if($('notice').showPopover)$('notice').showPopover();$('notice').textContent=t;$('notice').classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>{ $('notice').classList.remove('visible');$('notice').hidePopover?.() },2600)}
let owned=new Set(),progress=new Map(), migrated=false, warned=false;
const historyStack=[];
const credited=id=>owned.has(id)?byID.get(id).rp:(progress.get(id)||0);
const selectedTotal=()=>[...selected].reduce((sum,id)=>sum+credited(id),0);
function snapshot(){
 return {nation,type,goals:[...activeGoals].filter(id=>selected.has(id)),ids:[...selected],avg:int($('avg').value),daily:int($('daily').value),
  owned:[...owned],invested:selectedTotal(),progress:Object.fromEntries(progress),migrated};
}
function hasTree(n,t){return units.some(x=>x.n===n&&x.t===t)}
function decode(p){
 if(!p||!Array.isArray(p.ids))throw Error('Invalid plan');
 const ids=[...new Set(p.ids.filter(id=>byID.has(id)&&normal(byID.get(id))))];
 const n=Number.isInteger(p.nation)&&nations[p.nation]?p.nation:1,t=hasTree(n,Number(p.type))?Number(p.type):0;
 let remainder=int(p.invested);
 const amounts={};
 for(const id of ids){
  const paid=Math.min(byID.get(id).rp,p.progress?int(p.progress[id]):remainder);
  if(paid)amounts[id]=paid;
  remainder=Math.max(0,remainder-paid);
 }
 for(const [id,value] of Object.entries(p.progress||{})){
  const v=byID.get(id);
  if(v&&normal(v)&&(int(value)||!v.rp))amounts[id]=Math.min(int(value),v.rp);
 }
 return {nation:n,type:t,ids,goals:Array.isArray(p.goals)?p.goals.filter(id=>ids.includes(id)):[],owned:[...new Set(Array.isArray(p.owned)?p.owned.filter(id=>byID.has(id)):[])],avg:int(p.avg??5000),daily:int(p.daily??10),progress:amounts,
  migrated:!!(p.migrated||(!p.progress&&int(p.invested)&&ids.length>1))};
}
function restore(p,keepView=false){
 const state=decode(p);
 activeGoals=new Set(state.goals);owned=new Set(state.owned);selected=new Set(state.ids);progress=new Map(Object.entries(state.progress));migrated=state.migrated;sample=false;
 for(const id of ['avg','daily'])$(id).value=fmt(state[id]);
 if(keepView&&nation===state.nation&&type===state.type){if(document.querySelector('.viewport'))updateSelect();else render();renderCart();return}
 nation=state.nation;type=state.type;changeTab();
}
function warnStorage(){
 if(warned)return;warned=true;
 toast('浏览器存储不可用，请导出方案备份');
}
function checkpoint(){
 historyStack.push(snapshot());if(historyStack.length>30)historyStack.shift();
 $('undo').disabled=$('undoCart').disabled=false;
}
function undo(){
 if(!historyStack.length)return;
 restore(historyStack.pop(),true);
 $('undo').disabled=$('undoCart').disabled=!historyStack.length;
 toast('已撤销上一步');
}
function commitSelection(){
 for(const id of activeGoals)if(!selected.has(id))activeGoals.delete(id);
 // Research records survive removal from the target list.
 if(!selected.size)migrated=false;
 if(only)render();else updateSelect();
 renderCart();
}

function thumb(v){
 const cached=LOCAL_IMAGES.has(v.id);
 const url=globalThis.embeddedImages?.[v.id]||(cached?'img/':'https://static.encyclopedia.warthunder.com/images/')+v.id+'.png';
 return picture(v,url);
}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.classList.add('unavailable')},true);
function rp(val){return '<span class="rp">'+icon('rp')+fmt(val)+' RP</span>'}
function changeTab(){
 only=false;
 $('nations').innerHTML=nations.map((s,i)=>'<button data-n="'+i+'" aria-pressed="'+(i===nation)+'">'+flag(codes[i])+s+'</button>').join('');
 $('types').innerHTML=types.map((s,i)=>'<button '+(hasTree(nation,i)?'':'disabled title="该系暂无此研发线"')+' data-t="'+i+'" aria-pressed="'+(i===type)+'">'+icon(glyphs[i])+s+'</button>').join('');
 const available=new Set(units.filter(v=>v.n===nation&&v.t===type).map(v=>v.r));
 $('rank').innerHTML=[0,...[...available].sort((a,b)=>a-b)].map(r=>'<option value="'+r+'">'+(r?'等级 '+ranks[r]:ranks[0])+'</option>').join('');
 $('levels').scrollLeft=0;
 const bar=$('nations'),active=bar.children[nation];
 bar.scrollLeft+=active.getBoundingClientRect().left-bar.getBoundingClientRect().left+(active.clientWidth-bar.clientWidth)/2;
 $('query').value='';render();renderCart();
}
const treeCells=CELLS.map(([n,t,r,right,col,row,label,ids],index)=>({
 n,t,r,right,col,row,label,ids,index,members:ids.map(id=>byID.get(id))
}));
const normal=v=>v.status==='research'&&Number.isFinite(v.rp);
const historyData={"events":{"cn_t_80ud_478be":"2024 年冬季活动 · Winter Tales","kfir_c10_colombia":"2024 年冬季活动 · Winter Tales","jp_battlecruiser_kirishima":"2024 年冬季活动 · Winter Tales","mb_151c1":"2024 年冬季活动 · Winter Tales","mirage_2000c_s4":"2023 年冬季活动 · Winter Extreme","germ_vilkas":"2023 年冬季活动 · Winter Extreme","us_battleship_mississippi":"2023 年冬季活动 · Winter Extreme","j9_early":"2023 年冬季活动 · Winter Extreme","tornado_ids_de_mfg":"2022 年冬季活动 · Winter Quest","ussr_t_80um2":"2022 年冬季活动 · Winter Quest","us_cruiser_des_moines_class_newport_news":"2022 年冬季活动 · Winter Quest","late_298d":"2022 年冬季活动 · Winter Quest","mig_23mf_germany":"2021 年冬季活动 · W.I.N.T.E.R.","mc-202_d":"2021 年冬季活动 · W.I.N.T.E.R.","us_ags_teledyne":"2021 年冬季活动 · W.I.N.T.E.R.","uk_ac1_sentinel":"2021 年冬季活动 · W.I.N.T.E.R.","jp_destroyer_hayanami":"2021 年冬季活动 · W.I.N.T.E.R.","ussr_mpk_201k":"2021 年冬季活动 · W.I.N.T.E.R.","mig-21_pfm":"2020 年冬季活动 · W.I.N.T.E.R.","ro_57_quadriarma":"2020 年冬季活动 · W.I.N.T.E.R.","germ_th_800_bismark":"2020 年冬季活动 · W.I.N.T.E.R.","fr_panhard_ebr_1954":"2020 年冬季活动 · W.I.N.T.E.R.","us_cruiser_baltimore_class":"2020 年冬季活动 · W.I.N.T.E.R.","jp_kusen_tei_13_1942":"2020 年冬季活动 · W.I.N.T.E.R.","tis_ma":"2019 年冬季活动 · F.R.O.S.T.","j6k1":"2019 年冬季活动 · F.R.O.S.T.","us_merkava_mk_2b_late":"2019 年冬季活动 · F.R.O.S.T.","uk_ram_90mm_aa":"2019 年冬季活动 · F.R.O.S.T.","germ_destroyer_class1924_jaguar1941":"2019 年冬季活动 · F.R.O.S.T.","us_pt811":"2019 年冬季活动 · F.R.O.S.T.","mig_25pd":"2025 年冬季活动 · Winter Concert","h-75m_china":"2025 年冬季活动 · Winter Concert","jp_battleship_tosa":"2025 年冬季活动 · Winter Concert","uk_boxer_crv_block2":"2025 年冬季活动 · Winter Concert","ussr_object_292":"2024 年活动 · Call of the Dragon","jaguar_is":"2024 年活动 · Sword of Justice","germ_battleship_baden":"2024 年活动 · Imperial Flagship","cn_plz_83_130":"2024 年活动 · Inferno Cannon","yak-3_eremin":"2024 年活动 · Legend of Victory","uk_churchill_avre":"2024 年活动 · Operation Overlord","it_albatros_class_f544":"2024 年活动 · Flight of the Albatross","f_14a_iriaf":"2024 年活动 · Persian Tomcat","uk_battleship_q_elizabet_class_barham":"2024 年活动 · Steel Baron","germ_boxer_3105":"2024 年活动 · Mobile Sniper","ussr_kv_7_u13":"2024 年活动 · Dreams Come True","iar_93b":"2024 年活动 · Flight of the Vulture","uk_shir_2":"2025 年活动 · Enter the Serpent","f-5ag_norway":"2025 年活动 · Freedom Fighter","fr_battleship_strasbourg":"2025 年活动 · Raider Hunter","it_fiat_6614_firos":"2025 年活动 · Rocket Storm","meteor_frmk9_iaf":"2025 年活动 · Eye in the Sky","ussr_t_34_85_zis_53_v80":"2025 年活动 · Legend of Victory","marut_mk1":"2025 年活动 · Spirit of the Tempest","us_t86":"2025 年活动 · Normandy ’44","jp_escort_hiburi_class_shisaka":"2025 年活动 · Naples of the East","f_106a_1972":"2025 年活动 · Sky Guard","germ_battlecruiser_mackensen_class":"2025 年活动 · Black Hussar","us_efv_p1":"2025 年活动 · Semper Fidelis","xf5u_1":"2025 年活动 · Dreams Come True","germ_th_400":"2025 年活动 · Fast and Dangerous","ussr_pr_205pe_k225":"2025 年活动 · Sea Defender","ussr_t_72b3_arena":"2026 年活动 · Paintball Arena","f_16a_block_5_netherlands":"2026 年活动 · Workhorse","us_battleship_oklahoma":"2026 年活动 · Pacific Pearl","b_52h":"2026 年活动 · Nuclear Thunder","tu_95m":"2026 年活动 · Nuclear Thunder","f_6c_pakistan":"2026 年活动 · Lion of Peshawar","ussr_kv_8":"2026 年活动 · Legend of Victory","fr_trident_class_glaive_p671":"2026 年活动 · Marine Gendarme","spitfire_mk5b_float":"2026 年活动 · Wings Over Water","su_22m4_iriaf":"2026 年冬季活动 · New Year’s Action Movie","r_38_belgium":"2026 年冬季活动 · New Year’s Action Movie","uk_battleship_king_georg_v":"2026 年冬季活动 · New Year’s Action Movie","us_himag":"2026 年冬季活动 · New Year’s Action Movie"},"box":["cn_t_80ud_478be","kfir_c10_colombia","jp_battlecruiser_kirishima","mb_151c1","mirage_2000c_s4","germ_vilkas","us_battleship_mississippi","j9_early","tornado_ids_de_mfg","ussr_t_80um2","us_cruiser_des_moines_class_newport_news","late_298d","mig_23mf_germany","mc-202_d","us_ags_teledyne","uk_ac1_sentinel","jp_destroyer_hayanami","ussr_mpk_201k","mig-21_pfm","ro_57_quadriarma","germ_th_800_bismark","fr_panhard_ebr_1954","us_cruiser_baltimore_class","jp_kusen_tei_13_1942","tis_ma","j6k1","us_merkava_mk_2b_late","uk_ram_90mm_aa","germ_destroyer_class1924_jaguar1941","us_pt811","fw-190c","mb_152c1","us_t30","ussr_su_85a","pbm_3","ussr_destroyer_leningrad","p-40c","fw-190a-8_france","germ_pzkpfw_v_ersatz_m10","uk_armored_car_aec_mk_2","me-262a-2a","ki_21_1hei","us_lvt_4_zis_2","ussr_type_62","p-63c-5_ussr","germ_pzkpfw_vi_tiger_p","us_m8a1","lagg-i-301"],"snow":["cn_t_80ud_478be","kfir_c10_colombia","jp_battlecruiser_kirishima","mb_151c1","mirage_2000c_s4","germ_vilkas","us_battleship_mississippi","j9_early","tornado_ids_de_mfg","ussr_t_80um2","us_cruiser_des_moines_class_newport_news","late_298d","mig_23mf_germany","mc-202_d","us_ags_teledyne","uk_ac1_sentinel","jp_destroyer_hayanami","ussr_mpk_201k","mig-21_pfm","ro_57_quadriarma","germ_th_800_bismark","fr_panhard_ebr_1954","us_cruiser_baltimore_class","jp_kusen_tei_13_1942","tis_ma","j6k1","us_merkava_mk_2b_late","uk_ram_90mm_aa","germ_destroyer_class1924_jaguar1941","us_pt811","fw-190c","mb_152c1","us_t30","ussr_su_85a","pbm_3","ussr_destroyer_leningrad","p-40c","fw-190a-8_france","germ_pzkpfw_v_ersatz_m10","uk_armored_car_aec_mk_2","me-262a-2a","ki_21_1hei","us_lvt_4_zis_2","ussr_type_62","p-63c-5_ussr","germ_pzkpfw_vi_tiger_p","us_m8a1","lagg-i-301","mig_25pd","h-75m_china","jp_battleship_tosa","uk_boxer_crv_block2","fr_lvt_bofors","us_higgins_78ft_pt658","beaufighter_mk1_40mm","ussr_pt_76_57","us_lcm_zippo","uk_a_22f_mk_7_churchill_crocodile","douglas_a_1h","uk_gay_class_archer","it_breda_52_autocannone","strikemaster_mk88","ussr_cruiser_omaha_class_murmansk","he-177a-3","it_cruiser_cadorna_class_cadorna","re_2005_vdm"],"urls":["https://forum.warthunder.com/t/war-thunders-past-and-current-events/202100","https://warthunder.com/en/news/9855-event-christmas-and-new-years-gifts-await-you-in-the-winter-concert-event-en","https://warthunder.com/en/news/10395-event-vehicles-decals-and-decorations-await-you-in-the-new-years-action-movie-event-en","https://warthunder.com/en/news/9863-special-the-festive-cupcake-for-silver-lions-en","https://warthunder.com/en/news/10397-special-the-snowman-for-silver-lions-en"]};
const sourceTag=v=>REWARD_IDS.has(v.id)||historyData.events[v.id]?'活动':MARKET_IDS.has(v.id)?'交易所':'';
const sourceClass=v=>sourceTag(v)?' reward':'';
const portrait=v=>'<div class="portrait '+v.status+sourceClass(v)+'">'+thumb(v)+'</div>';
const kind=v=>({premium:'高级载具',special:'特殊载具',squad:'联队载具',research:'可研发载具'})[v.status];
const rating=v=>$('mode').value==='ab'?v.ab:v.br;
const titleFor=c=>c.label||c.members[0].name;
function isDone(v){return owned.has(v.id)||progress.get(v.id)===v.rp}
function meters(vs){
 return '<div class="meters">'+vs.filter(normal).map(v=>'<button class="meter" data-meter="'+v.id+'"></button>').join('')+'</div>';
}
function paintMeters(){
 for(const el of document.querySelectorAll('[data-meter]')){
  const v=byID.get(el.dataset.meter),done=isDone(v),paid=credited(v.id),target=selected.has(v.id);
  const pct=done?100:v.rp?Math.floor(100*paid/v.rp):0;
  const state=owned.has(v.id)?'已购':done?'已完成':target?'目标':paid?'研发中':v.rp?'设置':'免费';
  el.dataset.state=done?'done':target?'target':paid?'partial':'idle';
  el.style.setProperty('--pct',pct+'%');
  el.title=v.name+' · '+state+' · '+fmt(paid)+' / '+fmt(v.rp)+' RP';
  el.setAttribute('aria-label','编辑研发进度 '+el.title);
  el.innerHTML='<i></i><span>'+state+'</span><b>'+pct+'%</b>';
  const parent=el.closest('.resultrow,.cell');
  if(parent)parent.classList.toggle('researched',[...parent.querySelectorAll('[data-meter]')].every(b=>isDone(byID.get(b.dataset.meter))));
 }
}
function editResearch(v){
 const id=v.id,max=v.rp,was=progress.get(id)||0,have=owned.has(id);
 const folder=$('dialog').open?$('content').dataset.folder:undefined;
 modal(v.name,'<form id="researchForm"><div class="researchInfo">'+thumb(v)+'<span>'+nations[v.n]+' · '+types[v.t]+' · '+ranks[v.r]+' 级<br>研发费用 '+fmt(max)+' RP</span></div>'+
 '<label class="entryRP">已投入 RP<input id="newRP" type="number" min="0" max="'+max+'" required inputmode="numeric" value="'+credited(id)+'"></label><progress id="rpPreview" max="100"></progress><div id="rpLeft"></div>'+
 '<label class="checkRP"><input type="checkbox" id="finishedRP">已研发完成</label><label class="checkRP"><input type="checkbox" id="goalRP">加入目标清单</label><p>'+(have?'该载具已购。如需修改，请先在左侧进度条中取消已购。':'研发完成后剩余费用为零。购买后请在左侧等级进度条登记。')+'</p><button class="primary">保存进度</button></form>');
 const amount=$('newRP'),done=$('finishedRP'),goal=$('goalRP');
 amount.disabled=have||!max;done.disabled=have;done.checked=isDone(v);goal.checked=selected.has(id);
 let partial=was<max?was:0;
 function preview(){
  const n=Math.max(0,Math.min(max,Number(amount.value)||0));
  $('rpPreview').value=done.checked?100:max?100*n/max:0;
  $('rpLeft').textContent='剩余 '+fmt(max-n)+' RP';
  $('researchForm').classList.toggle('finished',done.checked);
 }
 amount.oninput=()=>{done.checked=Number(amount.value)===max;if(!done.checked)partial=amount.value;preview()};
 done.onchange=()=>{amount.value=done.checked?max:partial;preview()};
 $('researchForm').onsubmit=e=>{
  e.preventDefault();checkpoint();
  if(!have){
   if(done.checked||Number(amount.value))progress.set(id,done.checked?max:Number(amount.value));else progress.delete(id);
  }
  goal.checked?selected.add(id):selected.delete(id);
  commitSelection();
  if(folder!==undefined)openCell(treeCells[+folder]);else $('dialog').close();
  toast('已保存 '+v.name+' 的研发进度');
 };
 preview();if(!amount.disabled){amount.focus();amount.select()}
}

function ownershipButton(v){
 const on=owned.has(v.id);
 return '<button type="button" class="ownSwitch" data-own="'+v.id+'" aria-label="已拥有 '+escapeHTML(v.name)+'" aria-pressed="'+on+'">已拥有</button>';
}
function toggleExtra(id){
 const v=byID.get(id);
 if(!v||normal(v))return;
 checkpoint();
 const on=!owned.has(id);
 if(on)owned.add(id);else owned.delete(id);
 commitSelection();
 const g=rankStatus(v.n,v.t,v.r);
 toast(v.name+(on?' 已计入':' 已取消')+' · '+nations[v.n]+types[v.t]+' '+ranks[v.r]+' 级 '+g.bought+(g.top?'':' / '+g.need));
}
function drawCell(c){
 const v=c.members[0],group=c.members.length>1,selectable=normal(v)&&!group;
 const title=escapeHTML(titleFor(c)),info=group?'查看组内载具':normal(v)?'查看研发顺序':kind(v);
 const click=selectable?'data-id="'+v.id+'"':'data-open="'+c.index+'"';
 const fee=normal(v)?(v.rp?fmt(v.rp)+' RP':'免费'):kind(v);
 const source=c.members.map(sourceTag).find(Boolean);
 const description=group?c.members.map(x=>x.name+' · '+(normal(x)?fmt(x.rp)+' RP':kind(x))).join(' / '):titleFor(c)+' · '+(source?source+' · ':'')+fee;
 const art=c.members.slice(0,2).map(thumb).join('');
 const metric=$('mode').value,showCost=metric==='rp'||metric==='sl';
 const label='<strong>'+badgeValue(v,metric)+'</strong>'+(group?'<span class="fold">'+icon('down')+c.members.length+'</span>':'');
 return '<article class="cell '+v.status+(source?' reward':'')+(group?' folder':'')+(c.dim?' dim':'')+'" data-index="'+c.index+'" style="--cx:'+c.x+';top:'+c.y+'px">'+
 '<button class="vehicle" '+click+' title="'+escapeHTML(description+(showCost?' · '+c.members.map(x=>x.name+' '+badgeValue(x,metric)).join(' / '):''))+'" aria-label="'+title+' · '+(source?source+' · ':'')+(group?info:fee)+'">'+
 '<span class="art">'+art+'</span><b class="vname">'+title+'</b><span class="badge'+(showCost?' cost '+metric:'')+'">'+(source||v.status==='special'?'<span class="eventTag">'+(source||'特殊')+'</span>':'')+label+'</span><span class="marked">'+icon('check')+'</span></button>'+
 (selectable?'<button class="inspect" data-unit="'+v.id+'" title="查看前置和资料" aria-label="查看 '+title+' 的资料及前置载具">'+icon('info')+'</button>':'')+(normal(v)?meters(c.members):group?'<button class="ownFolder" data-open="'+c.index+'">逐辆勾选</button>':ownershipButton(v))+'</article>';
}
function drawLines(visible,w,h){
 const positions=new Map(visible.flatMap(c=>c.ids.map(id=>[id,c])));
 let svg='<svg class="wires" aria-hidden="true" viewBox="0 0 '+w*100+' '+h+'" preserveAspectRatio="none">';
 for(const c of visible){
   const p=positions.get(c.members[0].prev);
   if(!p||p===c||c.right||p.right)continue;
   const x0=100*p.x+50,x=100*c.x+50,top=p.y+108,bottom=c.y-5;
   if(c.y===p.y){
    const from=Math.min(x,x0)+46,to=Math.max(x,x0)-46,y=c.y+38;
    svg+='<path d="M'+from+' '+y+'H'+to+'"/><polygon points="'+(to-3)+','+(y-6)+' '+to+','+y+' '+(to-3)+','+(y+6)+'"/>';
   }else if(bottom>top){
    const turn=bottom-14;
    svg+='<path d="M'+x0+' '+top+' V'+turn+' H'+x+' V'+(bottom-8)+'"/><polygon points="'+(x-5)+','+(bottom-10)+' '+x+','+bottom+' '+(x+5)+','+(bottom-10)+'"/>';
   }
 }
 return svg+'</svg>';
}
function render(){
 const tokens=$('query').value.trim().split(/\s+/).map(normalize).filter(Boolean),q=tokens.join(''),rank=+$('rank').value;
 const tree=treeCells.filter(c=>c.n===nation&&c.t===type&&(premium||!c.right));
 renderTools(tree);
 const effectiveList=listView||only||!!q;
 $('view').innerHTML=icon(effectiveList?'checkAll':'list')+(effectiveList?'科技树':'列表');
 $('view').setAttribute('aria-label',effectiveList?'切换到科技树':'切换到列表');
 const match=(c,v)=>(!only||selected.has(v.id)||(!normal(v)&&owned.has(v.id)))&&tokens.every(t=>v.search.includes(t)||normalize(c.label).includes(t)||v.zh.includes(t));
 const hit=c=>c.members.some(v=>match(c,v));
 const levels=[...new Set(tree.filter(c=>(!rank||c.r===rank)&&hit(c)).map(c=>c.r))];
 const mainCols=Math.max(1,...tree.filter(c=>!c.right).map(c=>c.col+1));
 const sideCols=Math.max(premium?1:0,...tree.filter(c=>c.right).map(c=>c.col+1));
 const w=mainCols+sideCols,split=100*mainCols/w;
 const active=[],matches=[];
 let y=0,labels='',gates='';
 for(const r of levels){
   const part=tree.filter(c=>c.r===r);
   const start=y;
   labels+='<div class="level" data-rank="'+r+'" style="top:'+y+'px"><h3>Rank '+ranks[r]+'</h3><span class="gateHint" id="hint-'+r+'"></span><button data-group="'+r+'"></button></div>';
   y+=39;
   for(const cell of part){
     const c={...cell,x:cell.col+(cell.right?mainCols:0),y:y+cell.row*138,dim:!hit(cell)};
     active.push(c);
     if(!c.dim)matches.push(...c.members.filter(v=>match(c,v)&&normal(v)));
   }
   y+=Math.max(...part.map(c=>c.row))*138+124;
   gates+=gateColumn(r,y-start);
 }
 matchedUnits=matches;
 const root=$('results');
 if(active.length&&effectiveList){
  renderList(active.filter(c=>!c.dim),match);
 }else if(!active.length){
   root.innerHTML='<div class="empty">'+icon(glyphs[type])+'<h3>'+(tree.length?(only?'当前筛选范围内没有已选载具':'没有匹配的载具'):'暂未收录'+nations[nation]+types[type]+'研发线')+'</h3><button id="reset">'+(tree.length?'清除筛选':'查看本系空军')+'</button></div>';
   $('reset').onclick=()=>{if(!tree.length)type=0;changeTab()};
 }else{
   root.innerHTML='<div class="treeShell"><div class="gateRail"><div class="gateHeader">解锁进度</div>'+gates+'</div><div class="viewport" tabindex="0" aria-label="载具科技树"><div class="board '+(premium?'':'regular')+'" style="--cols:'+w+';--split:'+split+'%;min-width:'+w*162+'px;max-width:'+w*245+'px">'+
    '<div class="boardhead"><b>可研发载具</b><b>高级载具 <span>Premium</span></b></div>'+
    '<div class="grid" style="height:'+y+'px">'+labels+drawLines(active,w,y)+active.map(drawCell).join('')+'</div></div></div></div>';
   if(q) {
    const pane=root.querySelector('.viewport'),first=root.querySelector('.cell:not(.dim)');
    if(first)pane.scrollLeft=first.offsetLeft-pane.clientWidth/2+first.offsetWidth/2;
   }
 }
 updateSelect();refreshPan();
}
function refreshPan(){
 const pane=document.querySelector('.viewport');
 $('pan').hidden=!pane||pane.scrollWidth<=pane.clientWidth;
}
$('panLeft').onclick=()=>document.querySelector('.viewport').scrollTo({left:0,behavior:'smooth'});
$('panRight').onclick=()=>{const p=document.querySelector('.viewport');p.scrollTo({left:p.scrollWidth,behavior:'smooth'})};
window.addEventListener('resize',refreshPan);
let matchedUnits=[];
function updateSelect(){syncSelection();
 shown=matchedUnits.filter(v=>!owned.has(v.id)||selected.has(v.id));
 $('all').disabled=!shown.length;
 $('all').lastElementChild.textContent=shown.length&&shown.every(v=>selected.has(v.id))?'取消全选':'全选研发';
 document.querySelectorAll('[data-group]').forEach(b=>{
   const target=shown.filter(v=>v.r===+b.dataset.group);
   b.hidden=!target.length;
   b.textContent=target.every(v=>selected.has(v.id))?'取消本级':'全选本级';
 });
 document.querySelectorAll('article.cell').forEach(el=>{
  const ids=treeCells[+el.dataset.index].ids,chosen=ids.filter(id=>selected.has(id));
  el.classList.toggle('chosen',!!chosen.length);
  const card=el.querySelector('.vehicle');
  const partOwned=ids.filter(id=>owned.has(id)).length;
  el.classList.toggle('ownMark',partOwned>0);
  el.dataset.ownership=ids.length>1?'已购 '+partOwned+'/'+ids.length:'已购';
  if(card?.dataset.id)card.setAttribute('aria-pressed',!!chosen.length);
  if(el.querySelector('.fold'))el.querySelector('.fold').innerHTML=icon('down')+(chosen.length?chosen.length+'/':'')+ids.length;
 });
}
const roleNames={'Fighter':'战斗机','Bomber':'轰炸机','Strike aircraft':'攻击机','Light tank':'轻型坦克','Medium tank':'中型坦克','Heavy tank':'重型坦克','Tank destroyer':'坦克歼击车','SPAA':'自行防空炮','Attack helicopter':'攻击直升机','Utility helicopter':'通用直升机','Destroyer':'驱逐舰','Boat':'快艇','Light cruiser':'轻巡洋舰','Heavy cruiser':'重巡洋舰','Battleship':'战列舰','Battlecruiser':'战列巡洋舰','Frigate':'护卫舰','Submarine':'潜艇'};
function facts(v){
 const [role,sb,sl,squad]=SUPPLEMENT[v.id]||[];
 const info=[roleNames[role]||role,'AB '+v.ab,'RB '+v.br,sb&&'SB '+sb,sl&&fmt(sl)+' 银狮',squad&&fmt(squad)+' 联队 RP'];
 return '<div class="facts">'+info.filter(Boolean).map(t=>'<span>'+escapeHTML(t)+'</span>').join('')+'</div>';
}
function removeAction(v){
 return selected.has(v.id)?'<button class="detach" data-detach="'+v.id+'" aria-label="移除 '+escapeHTML(v.name)+'">移除</button>':'';
}
function openCell(c){
 if(c.members.length===1)return details(c.members[0]);
 modal(titleFor(c),(c.right?'<p>逐辆勾选已拥有的载具，每辆计入本级一次。</p>':'<p>点击载具查看资料与前置。移除只影响当前载具。</p>')+c.members.map(v=>
 '<div class="memberLine'+sourceClass(v)+'"><button class="member" data-unit="'+v.id+'">'+thumb(v)+'<span>'+escapeHTML(v.name)+'<small>BR '+rating(v)+' · '+badgeValue(v,'sl')+'</small></span>'+(normal(v)?rp(v.rp):kind(v))+'</button>'+(normal(v)?removeAction(v):ownershipButton(v))+'</div>'+(normal(v)?meters([v]):'')).join(''));
 paintMeters();
 $('content').dataset.folder=c.index;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-detach]');
 if(!b)return;
 const v=byID.get(b.dataset.detach),folder=$('content').dataset.folder;
 if(selected.has(v.id))mutate([v]);
 if(folder!==undefined)openCell(treeCells[+folder]);
 else $('dialog').close();
});
const extraStyles=document.createElement('style');
extraStyles.textContent='.memberLine{display:flex;align-items:center;gap:9px;border-bottom:1px solid var(--edge)}.memberLine .member{min-width:0;border:0;flex:1;overflow-wrap:anywhere}.detach{border:1px solid #ad5b53;color:#ffb1a6;border-radius:5px;padding:5px 9px;flex-shrink:0}.detach:hover{background:#8a3530}.facts{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0}.facts span{font-size:14px;background:#28394a;color:#dee9f4;padding:4px 8px;border-radius:4px}.facts+.detach{margin:0 0 12px}.thumb img:not(.ready)+svg{display:block;opacity:.45}.thumb img.ready+svg{display:none}.vehicle .art img{z-index:1}.memberLine .member .rp{white-space:normal}.memberLine .member span{min-width:0}@media(max-width:520px){.memberLine .member{gap:5px;flex-wrap:wrap}.memberLine .member .thumb{flex-basis:46px}.memberLine .rp{font-size:13px}}';
document.head.append(extraStyles);
const pictureHost='https://static.encyclopedia.warthunder.com/images/';
const photoCache=new Map();
document.addEventListener('load',e=>{
 const img=e.target;
 if(img.tagName==='IMG'){img.classList.add('ready');img.classList.remove('unavailable')}
},true);
document.addEventListener('error',e=>{
 const img=e.target;
 if(img.tagName!=='IMG'||!img.dataset.pic||img.dataset.retried)return;
 img.dataset.retried='1';
 setTimeout(()=>{if(img.isConnected)img.src=pictureHost+img.dataset.pic+'.png?retry=1'},800);
},true);
function cachedPhotos(){
 return new Promise((resolve,reject)=>{
  const r=indexedDB.open('wtrp-pictures',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('photos');
  r.onerror=()=>reject(r.error);r.onsuccess=()=>resolve(r.result);
 });
}
const photoDb=cachedPhotos().catch(()=>null);
async function loadPhoto(id){
 const db=await photoDb;
 if(!db)return;
 const req=db.transaction('photos').objectStore('photos').get(id);
 req.onsuccess=()=>{if(req.result)usePhoto(id,req.result)};
}
function usePhoto(id,blob){
 if(!photoCache.has(id))photoCache.set(id,URL.createObjectURL(blob));
 document.querySelectorAll('img[data-pic]').forEach(img=>{if(img.dataset.pic===id&&img.src!==photoCache.get(id))img.src=photoCache.get(id)});
}
const checkedPhotos=new Set();
function picture(v,url){
 if(!LOCAL_IMAGES.has(v.id)&&!checkedPhotos.has(v.id)){
  checkedPhotos.add(v.id);loadPhoto(v.id).catch(()=>{});
 }
 return '<span class="thumb"><img loading="lazy" data-pic="'+v.id+'" alt="" src="'+(photoCache.get(v.id)||url)+'">'+icon(glyphs[v.t])+'</span>';
}
const cacheBtn=document.createElement('button');
cacheBtn.textContent='缓存缩略图';cacheBtn.style.color='var(--cyan)';
document.querySelector('footer').prepend(cacheBtn,document.createTextNode(' · '));
let fetching=false,cancelPhotos=false;
cacheBtn.onclick=async()=>{
 if(fetching){cancelPhotos=true;return}
 const db=await photoDb;
 if(!db){cacheBtn.textContent='此浏览器未开放本地缓存';return}
 fetching=true;cancelPhotos=false;
 const queue=units.filter(v=>!LOCAL_IMAGES.has(v.id)).sort((a,b)=>Number(b.n===nation&&b.t===type)-Number(a.n===nation&&a.t===type));
 const existing=await new Promise(resolve=>{const r=db.transaction('photos').objectStore('photos').getAllKeys();r.onsuccess=()=>resolve(new Set(r.result));r.onerror=()=>resolve(new Set())});
 let success=0,failed=0;
 async function worker(){
  while(queue.length&&!cancelPhotos){
   const v=queue.shift();
   if(existing.has(v.id)){success++;continue}
   try{
    const res=await fetch(pictureHost+v.id+'.png',{signal:AbortSignal.timeout(12000)});
    if(!res.ok)throw Error();
    const blob=await res.blob();if(!blob.type.startsWith('image/'))throw Error();
    await new Promise((ok,no)=>{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').put(blob,v.id);tx.oncomplete=ok;tx.onabort=no});
    if(checkedPhotos.has(v.id))usePhoto(v.id,blob);success++;
   }catch{failed++;if(failed>=10&&!success)cancelPhotos=true}
   cacheBtn.textContent='停止缓存 · '+(success+failed)+' / '+(units.length-LOCAL_IMAGES.size);
  }
 }
 await Promise.all([worker(),worker(),worker()]);fetching=false;
 cacheBtn.textContent='已缓存 '+(success+LOCAL_IMAGES.size)+' 张 · '+(failed?'部分失败，重试':cancelPhotos?'继续缓存':'检查更新');
};
function acquisition(v){
 const rows=[],event=historyData.events[v.id];
 if(event)rows.push([event+' · 达成活动任务获得',event.startsWith('2025 年冬')?1:event.startsWith('2026 年冬')?2:0]);
 if(historyData.snow.includes(v.id))rows.push(['2026 年圣诞银狮箱 · 雪人',4]);
 if(historyData.box.includes(v.id))rows.push(['2025 年圣诞银狮箱 · 节日纸杯蛋糕',3]);
 if(v.status==='squad')rows.push(['参加联队活动，积累联队研发点解锁']);
 if(v.ge)rows.push(['金鹰购买 · Wiki 标价 '+fmt(v.ge)+' 金鹰']);
 if(MARKET_IDS.has(v.id))rows.push(['交易所 · 可查找载具兑换券，供应取决于玩家挂单']);
 return rows;
}
for(const v of units)v.search+=' '+normalize(acquisition(v).map(r=>r[0]).join(' ').replaceAll('年冬季活动','年冬季活动载具').replaceAll('圣诞银狮箱','圣诞银狮箱 圣诞节银狮箱子载具'));
function sources(v){
 const rows=acquisition(v);
 const wiki='https://wiki.warthunder.com/unit/'+encodeURIComponent(v.id);
 const link=(url,title)=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+title+' ↗</a>';
 return '<section class="obtain"><h3>获取方式</h3>'+rows.map(([label,i])=>'<div>'+escapeHTML(label)+(i>=3?'<small>限时随机掉落 · 每箱 60,000 银狮 · '+(i===4?'2026.12.17 – 2027.01.13':'2025.12.17 – 2026.01.13')+'</small>':'')+(i!=null?link(historyData.urls[i],i?'官方公告':'活动索引'):'')+'</div>').join('')+link(wiki,rows.length?'载具 Wiki':'前往官方 Wiki 查询获取记录')+'</section>';
}
function extraDetails(v){
 modal(v.name,'<div class="meta">'+flag(codes[v.n])+nations[v.n]+' · '+types[v.t]+' · 等级 '+ranks[v.r]+' · BR '+rating(v)+'</div>'+portrait(v)+'<h3>'+(sourceTag(v)?sourceTag(v)+' · ':'')+kind(v)+'</h3>'+ownershipButton(v)+'<small class="ownHelp">计入本级已购数量</small>'+sources(v));
}
function mutate(list,onlyAdd=false){
 if(!list.length)return;
 checkpoint();
 const remove=!onlyAdd&&list.every(v=>selected.has(v.id));
 for(const v of list)if(remove)selected.delete(v.id);else if(!owned.has(v.id))selected.add(v.id);
 sample=false;commitSelection();
}
function renderCart(){
 for(const id of activeGoals)if(!selected.has(id))activeGoals.delete(id);
 const items=[...selected].map(id=>byID.get(id));
 $('count').textContent=items.length;
 $('clear').disabled=!items.length;$('save').disabled=!items.length&&!owned.size&&!progress.size;
 const scroll=$('cart').scrollTop;
 const hint=migrated?'<p class="migration">旧方案只有总进度，已按清单顺序分配。请核对每项。<button id="reviewed">已核对</button></p>':'';
 $('cart').innerHTML=hint+(items.length?'<div class="cartlegend">载具及研发费用<span>已投入 RP</span></div>'+items.map(v=>{
   const value=progress.get(v.id)||0,name=escapeHTML(v.name);
   return '<div class="item" data-cart="'+v.id+'"><button data-unit="'+v.id+'">'+thumb(v)+'<span>'+name+'<small>'+nations[v.n]+' · '+types[v.t]+' · '+fmt(v.rp)+' RP</small></span></button>'+
   (owned.has(v.id)?'<small class="ownedLabel">已购</small>':v.rp?'<input class="paid" aria-label="'+name+' 已投入 RP" inputmode="numeric" data-paid="'+v.id+'" value="'+fmt(value)+'"><button class="done" data-done="'+v.id+'" aria-pressed="'+(value===v.rp)+'" title="标记完成或重置" aria-label="'+name+' 研发完成">'+icon('check')+'</button>':'<small>免费</small>')+
   '<button data-remove="'+v.id+'" aria-label="移除 '+name+'" title="移除">'+icon('x')+'</button></div>'
 }).join(''):'<div class="blank">'+icon('list')+'<h3>还没有选择载具</h3><p>点击科技树中的载具加入清单，或搜索目标查看完整前置链。</p><button id="startSearch">搜索载具</button></div>');
 $('cart').scrollTop=scroll;
 if($('reviewed'))$('reviewed').onclick=()=>{migrated=false;renderCart()};
 if($('startSearch'))$('startSearch').onclick=()=>{$('calc').close();openFinder()};
 calculate(true);
}
function updatePaid(el,format){
 const v=byID.get(el.dataset.paid),paid=Math.min(int(el.value),v.rp);
 if(format)el.value=fmt(paid);
 if(paid)progress.set(v.id,paid);else progress.delete(v.id);
 paintMeters();
 el.nextElementSibling.setAttribute('aria-pressed',paid===v.rp);
 calculate();
}
function showETA(days,p){
 let msg='选择目标后即可估算完成日期';
 if(p.ids.length){
   if(days===null)msg='请填写大于 0 的每局收益和每日场次';
   else if(!days)msg='清单内已无剩余研发点';
   else if(days>36500)msg='请检查每局收益和每日场次';
   else{
    const date=new Date();date.setDate(date.getDate()+days-1);
    msg='从今天开始，预计 '+date.toLocaleDateString('zh-CN',{year:'numeric',month:'short',day:'numeric'})+' 完成';
   }
 }
 $('eta').textContent=msg;
}

function estimate(total,invested,avg,daily){
 const left=Math.max(0,total-invested);
 const battles=left===0?0:avg?Math.ceil(left/avg):null;
 return {left,battles,days:battles===0?0:daily&&battles!==null?Math.ceil(battles/daily):null};
}
function calculate(format=false){
 const p=snapshot(),sum=p.ids.reduce((s,id)=>s+byID.get(id).rp,0);
 $('invested').textContent=fmt(p.invested)+' RP';
 if(format)for(const id of ['avg','daily'])$(id).value=fmt(p[id]);
 const {left,battles,days}=estimate(sum,p.invested,p.avg,p.daily);
 $('total').textContent=fmt(sum)+' RP';
 $('remain').innerHTML=fmt(left)+' <small>RP</small>';
 $('track').style.width=(sum?p.invested/sum*100:0)+'%';
 $('battles').innerHTML=(battles===null?'—':fmt(battles))+' <small>场</small>';
 $('days').innerHTML=(days===null?'—':fmt(days))+' <small>天</small>';
 $('picked').textContent=p.ids.length;
 $('wipe').disabled=!p.ids.length;
 $('dockRP').textContent=fmt(left)+' RP';
 $('dockGames').textContent=$('battles').textContent;
 $('dockDays').textContent=$('days').textContent;
 showETA(days,p);
 if(!write('current',p))warnStorage();
}
function modal(title,content){
 $('backResults')?.remove();
 document.querySelector('.modalhead .detach')?.remove();
 delete $('content').dataset.folder;
 $('heading').textContent=title;$('content').innerHTML=content;
 if(!$('dialog').open)$('dialog').showModal();
 $('content').scrollTop=0;
}
function details(v){
 if(!normal(v)){extraDetails(v);$('content').querySelector('.meta').insertAdjacentHTML('afterend',facts(v));return}
 const path=[],seen=new Set();
 for(let x=v;x&&!seen.has(x.id);x=byID.get(x.prev)){seen.add(x.id);path.unshift(x)}
 modal(v.name,'<div class="meta">'+flag(codes[v.n])+nations[v.n]+' · '+types[v.t]+' · 等级 '+ranks[v.r]+' · BR '+rating(v)+'</div><h3>研发顺序</h3><p>勾选还需要研发的载具。已在清单中的载具不会重复计费。下方为直接前置，自动规划会同时补足各级购买数量。</p><div id="route">'+path.map(x=>'<label><input type="checkbox" value="'+x.id+'" checked '+(selected.has(x.id)?'disabled':'')+'><span>'+escapeHTML(x.name)+(selected.has(x.id)?'（已选）':'')+'</span>'+rp(x.rp)+'</label>').join('')+'</div><button class="primary" id="addPath"></button><a class="source" href="https://wiki.warthunder.com/unit/'+v.id+'" target="_blank" rel="noopener">在官方 Wiki 查看 '+escapeHTML(v.name)+'</a>');
 const already=selected.has(v.id);
 addPresets(v,path);
 $('route').insertAdjacentHTML('beforebegin','<button id="autoGoal">加入目标 · 计算联合路线</button>');
 $('autoGoal').onclick=()=>previewGoals(new Set([...activeGoals,v.id]));
 if(already)$('close').insertAdjacentHTML('beforebegin',removeAction(v));
 const boxes=Array.from($('route').querySelectorAll('input'));
 for(const box of boxes){
  box.disabled=false;
  box.checked=selected.has(box.value)||(!already&&!isDone(byID.get(box.value)));
  box.nextElementSibling.textContent=byID.get(box.value).name+(owned.has(box.value)?'（已购）':isDone(byID.get(box.value))?'（已完成）':'');
 }
 const action=$('addPath');
 let edited=false;
 const changes=()=>boxes.filter(b=>b.checked!==selected.has(b.value));
 function label(){
  const diff=changes();
  const amount=diff.reduce((s,b)=>s+(b.checked?1:-1)*(byID.get(b.value).rp-credited(b.value)),0);
  action.classList.toggle('removePath',!diff.length&&already||diff.length>0&&diff.every(b=>!b.checked));
  action.disabled=false;
  if(!diff.length){
   action.disabled=!already||edited;
   action.textContent=already?(edited?'清单没有变化':'仅移除 '+v.name):'请勾选载具';
  }else{
   const verb=diff.every(b=>!b.checked)?'确认移除':diff.every(b=>b.checked)?'加入清单':'更新清单';
   action.textContent=verb+' · '+(amount>0?'+':amount<0?'−':'')+fmt(Math.abs(amount))+' RP';
  }
 }
 $('route').onchange=e=>{
  edited=true;
  if(e.target.matches('input')&&$('startFrom')){
   if(!$('customPath'))$('startFrom').insertAdjacentHTML('afterbegin','<option disabled id="customPath">自定义选择</option>');
   $('customPath').selected=true;
  }
  label()
 };
 action.onclick=()=>{
  checkpoint();
  const diff=changes();
  if(!diff.length&&already)selected.delete(v.id);
  else for(const b of diff)b.checked?selected.add(b.value):selected.delete(b.value);
  sample=false;commitSelection();$('dialog').close();
 };
 label();
 $('content').querySelector('p').textContent=already?'右上角可单独移除此车。勾选或取消勾选后，可一次更新多辆车。':'按顺序勾选要研发的载具。只计算所选前置，不含等级解锁要求。';
 $('content').querySelector('.meta').insertAdjacentHTML('afterend',portrait(v)+facts(v)+meters([v]));paintMeters();
}
function planSummary(p){
 const state=decode(p);
 const have=new Set(state.owned);
 const left=state.ids.reduce((sum,id)=>sum+(have.has(id)?0:byID.get(id).rp-(state.progress[id]||0)),0);
 return state.ids.length+' 项 · 已购 '+state.owned.length+' · 剩余 '+fmt(left)+' RP';
}
function openPlans(){
 modal('我的方案',plans.length?plans.map((p,i)=>'<div class="plan"><button data-plan="'+i+'"><b>'+escapeHTML(p.name)+'</b><small>'+planSummary(p)+'</small></button><button data-del="'+i+'" aria-label="删除方案">'+icon('trash')+'</button></div>').join('')+'<p>载入方案会替换当前清单和已购记录，可撤销。</p>':'<p>还没有保存方案。选好载具后，点击「保存方案」即可在本浏览器中保留多份清单。</p>');
 planTools();
}
$('save').onclick=()=>{
 modal('保存方案','<form id="form"><label>方案名称<input maxlength="48" id="planName" required></label><p>清单、已购记录和收益设置将保存在本浏览器中。</p><button class="primary">保存</button></form>');
 $('planName').value=selected.size?byID.get([...selected].at(-1)).name+' 研发计划':nations[nation]+types[type]+' 进度记录';$('planName').select();
 $('planName').oninput=()=>{const btn=$('form').querySelector('button');btn.textContent='保存';delete btn.dataset.accept};
 $('form').onsubmit=e=>{e.preventDefault();const name=$('planName').value.trim();if(!name)return toast('请输入名称');
 const exists=plans.some(p=>p.name===name);
 const submit=$('form').querySelector('button');
 if(exists&&submit.dataset.accept!==name){submit.dataset.accept=name;submit.textContent='确认更新同名方案';return}
 const next=[{...snapshot(),name,sample:false},...plans];
 if(exists)next.splice(1+plans.findIndex(p=>p.name===name),1);
 if(!write('plans',next))return toast('无法写入浏览器存储');
 plans=next;$('dialog').close();toast('已保存到「我的方案」')};
};
$('plans').onclick=openPlans;

document.title='UT-WTC';
$('help').onclick=()=>modal('使用说明','<h3>选择研发目标</h3><p>按 / 可搜索所有国家和兵种。按 Ctrl+Z 或 ⌘Z 可撤销选择。手机默认使用列表，可切换回科技树。按等级从上往下阅读科技树，箭头表示匹配到的前置关系。在历史 RB 下拉菜单中选择「研发 RP」，可显示单车或组内首辆的研发费用。点击蓝色单车卡片可加入或移出清单，点击 ⓘ 可查看并勾选前置载具。文件夹右下角标有组内数量，点击后可分别选择。</p><p>右侧「高级载具」栏包含高级、特殊活动和联队载具。紫色底表示活动奖励或交易所载具，两者重叠时优先标记活动来源。是否可交易以游戏内为准。关闭「高级载具」会一起隐藏这三类载具。勾选右栏卡片下的「已拥有」即可计入对应等级，重复点击可取消。右栏载具不计入普通 RP，清空研发目标会保留已拥有记录。</p><h3>等级解锁</h3><p>点击左侧竖条勾选已拥有的载具。绿色代表已购，蓝色代表清单中计划购买的载具，每格对应一个载具。数量按整个国家、兵种和等级统计，不受筛选影响。达到数量要求后仍须满足目标载具的前置条件。清空清单保留已购记录，载入方案则恢复该方案的记录。</p><p>门槛取自 <a href="https://github.com/gszabi99/War-Thunder-Datamine/blob/master/char.vromfs.bin_u/config/rank.blkx" target="_blank" rel="noopener">游戏配置快照</a>，请以游戏内为准。</p><h3>单车进度</h3><p>点击卡片下方进度条录入 RP 或勾选已研发完成。蓝色代表目标，绿色代表完成。移除目标或清空清单会保留研发进度。</p><h3>估算进度</h3><p>点击底部「研发清单」分别填写每辆载具已投入的 RP、实际每局收益和每日场次，可将多份方案保存在此浏览器。请在「我的方案」导出备份，再到另一台设备导入。全选只作用于匹配的普通载具，包含折叠组中的成员。合计不自动补齐等级购买要求。</p><p>数据取自 2026-12-28 整理的 <a href="https://wiki.warthunder.com/" target="_blank" rel="noopener">War Thunder Wiki</a> 快照。历史或特殊载具是否可获取以游戏内为准。窄屏可横向滚动查看完整科技树。</p>');
$('close').onclick=()=>$('dialog').close();
$('home').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
$('jump').onclick=()=>$('calc').showModal();
$('dismiss').onclick=()=>$('calc').close();
$('calc').addEventListener('click',e=>{if(e.target===$('calc'))$('calc').close()});
$('wipe').onclick=()=>$('clear').click();
$('mode').onchange=()=>{const m=$('mode').value;write('mode',m);if(['rb','ab'].includes(m))write('battleMode',m);$('metric').value=['rp','sl'].includes(m)?m:'br';render()};
$('all').onclick=()=>mutate(shown);
$('clear').onclick=()=>{if(!selected.size)return;checkpoint();selected.clear();commitSelection();toast('已清空，可点击撤销恢复')};
$('query').oninput=render;$('rank').onchange=render;
for(const id of ['avg','daily']){
 const el=$(id);el.onfocus=()=>{el.value=String(int(el.value));el.select()};
 el.oninput=()=>{el.value=el.value.replace(/\D/g,'').slice(0,9);calculate()};
 el.onblur=()=>calculate(true);
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(sample&&((d.n!==undefined&&+d.n!==nation)||(d.t!==undefined&&+d.t!==type))){
  selected.clear();sample=false;toast('已清除示例载具');
 }
 if(d.n!==undefined){nation=+d.n;if(!hasTree(nation,type))type=0;changeTab()}
 if(d.t!==undefined){type=+d.t;changeTab()}
 if(d.group)mutate(shown.filter(v=>v.r===+d.group));
 if(d.id&&owned.has(d.id)&&!selected.has(d.id))editGate(byID.get(d.id).r);
 else if(d.id||d.remove)mutate([byID.get(d.id||d.remove)]);
 if(d.open!==undefined)openCell(treeCells[+d.open]);
 if(d.unit){
  const q=b.closest('#hits')?$('lookup').value:null;
  const folder=b.closest('.memberLine')?$('content').dataset.folder:undefined;
  const y=$('content').scrollTop;
  const pages=$('hits')?.querySelectorAll('.resultrow').length||0;
  details(byID.get(d.unit));
  if(q!==null||folder!==undefined){
   $('heading').insertAdjacentHTML('beforebegin','<button id="backResults" aria-label="'+(q!==null?'返回搜索结果':'返回载具组')+'">←</button>');
   $('backResults').onclick=()=>{
    if(q!==null){
     openFinder();$('lookup').value=q;$('lookup').dispatchEvent(new Event('input'));
     while($('more')&&$('hits').querySelectorAll('.resultrow').length<pages)$('more').click();
    }else openCell(treeCells[+folder]);
    $('content').scrollTop=y;
    $('content').querySelector('[data-unit="'+d.unit+'"]')?.focus({preventScroll:true});
   };
   $('backResults').focus({preventScroll:true});
  }
 }
 if(d.plan!==undefined){checkpoint();restore(plans[+d.plan]);$('dialog').close();window.scrollTo(0,0);toast('方案已载入')}
 if(d.del!==undefined){
  if(!b.hasAttribute('data-confirm')){b.textContent='确认删除';b.dataset.confirm='1';return}
  const next=plans.filter((_,i)=>i!==+d.del);
  if(write('plans',next)){plans=next;openPlans()}else toast('无法删除方案');
 }
});
document.querySelectorAll('[data-icon]').forEach(e=>e.outerHTML=icon(e.dataset.icon));
let only=false,premium=read('premium',true),listView=read('listView',window.innerWidth<850);
const savedMode=read('mode','rb');
if(['rp','sl','rb','ab'].includes(savedMode))$('mode').value=savedMode;
const cellById=new Map(treeCells.flatMap(c=>c.ids.map(id=>[id,c])));
for(const v of units){
 const role=SUPPLEMENT[v.id]?.[0]||'';
 v.zh=normalize([nations[v.n],types[v.t],roleNames[role]||role,kind(v),v.name,sourceTag(v)==='活动'?'活动载具 特殊活动载具':sourceTag(v),v.status==='special'?'高级载具':''].join(' '));
 v.key=normalize(v.name);
}
// Requirements count vehicles bought in the immediately preceding rank of this tree.
// Ignore unused config entries above the last playable rank in the catalog.
const rankRoster=new Map();
for(const v of units){
 const key=[v.n,v.t,v.r].join('/');
 if(!rankRoster.has(key))rankRoster.set(key,[]);
 rankRoster.get(key).push(v);
}
function rankStatus(n,t,r,have=owned,plan=selected){
 const members=rankRoster.get([n,t,r].join('/'))||[];
 const top=!rankRoster.has([n,t,r+1].join('/'));
 const need=top?0:RANK_GATES[codes[n]][t][r];
 const bought=members.filter(v=>have.has(v.id)).length;
 const planned=members.filter(v=>plan.has(v.id)&&!have.has(v.id)).length;
 return {members,top,need,bought,planned,missing:Math.max(0,need-bought)};
}
const lockIcon=done=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0'+(done?'':'v3')+'M12 15v2"/></svg>';
function gateColumn(r,height){
 return '<div class="gateColumn" '+(height?'style="height:'+height+'px"':'')+'><button type="button" class="gate" data-gate="'+r+'"></button></div>';
}
function vehicleCounter(){return ['架','辆','架','艘','艘'][type]}
function syncGates(){
 document.querySelectorAll('[data-gate]').forEach(el=>{
  const r=+el.dataset.gate,{need,bought,planned,missing,top}=rankStatus(nation,type,r);
  const dest=top?'最高级':'解锁 '+ranks[r+1];
  const desc=top?'最高级，无需继续解锁':dest+' 级需要 '+need+' '+vehicleCounter()+(missing?'，尚差 '+missing+' '+vehicleCounter():'，已达标');
  el.setAttribute('aria-label',ranks[r]+' 级已购 '+bought+' '+vehicleCounter()+'，计划 '+planned+' '+vehicleCounter()+'，'+desc+'。点击编辑已购载具');
  el.title=el.getAttribute('aria-label');
  el.classList.toggle('met',!top&&!missing);
  el.classList.toggle('lastGate',top);
  const track=Array.from({length:need},(_,i)=>'<i class="'+(i<bought?'bought':i<bought+planned?'planned':'')+'"></i>').join('');
  el.innerHTML='<span class="gateDest">'+dest+'</span>'+
   (top?'<span class="gateCrown">◆</span>':'<strong>'+bought+'<small> / '+need+'</small></strong>')+
   '<span class="gateTrack" aria-hidden="true">'+track+'</span>'+
   (top?'':lockIcon(!missing))+
   '<span class="gateFoot">'+(top?'已购 '+bought:missing?'还差 '+missing:'已达标')+'</span>';
  const hint=$('hint-'+r);
  if(hint)hint.innerHTML='<span class="haveDot">已购 '+bought+(top?'':' / '+need)+'</span><span class="planDot">计划 +'+planned+'</span>';
 });
}
function editGate(r){
 const {members,need,top}=rankStatus(nation,type,r);
 const draft=new Set(owned);
 const ordered=[...members].sort((a,b)=>priority(a)-priority(b));
 function priority(v){return owned.has(v.id)?0:selected.has(v.id)?1:normal(v)?2:3}
 const title=ranks[r]+' 级'+(top?' · 最高级':' → '+ranks[r+1]+' 级')+' · 已购载具';
 modal(title,'<div class="gateIntro"><div>'+flag(codes[nation])+nations[nation]+' · '+types[type]+'</div><b id="gateStat"></b></div>'+
 '<p class="gateCopy">'+(top?'这是本线最高级。':'解锁 '+ranks[r+1]+' 级需拥有本级 '+need+' '+vehicleCounter()+'载具。')+'请勾选已拥有的载具，包括预备载具和高级载具。只完成研发不计入已购。已购项不再消耗剩余 RP。</p>'+
 '<div class="gateActions"><button id="ownPlan">勾选本级清单</button><button id="ownNone">清除本级勾选</button></div>'+
 '<div id="ownList">'+ordered.map(v=>'<label class="'+sourceClass(v)+'"><input type="checkbox" value="'+v.id+'" '+(draft.has(v.id)?'checked':'')+'>'+thumb(v)+'<span>'+escapeHTML(v.name)+'<small>'+kind(v)+' · RB '+v.br+'</small></span>'+(selected.has(v.id)?'<em>清单中</em>':'')+'</label>').join('')+'</div>'+
 '<button class="primary" id="ownSave">保存已购记录</button>');
 const boxes=[...$('ownList').querySelectorAll('input')];
 function report(){
  const {bought,missing,planned}=rankStatus(nation,type,r,draft);
  $('gateStat').textContent='已购 '+bought+(top?'':(' / '+need+' · '+(missing?'还差 '+missing:'已达标')));
  $('ownPlan').disabled=!planned;
  $('ownNone').disabled=!bought;
  $('ownSave').textContent='保存已购记录 · '+bought+' '+vehicleCounter();
 }
 function refresh(){
  boxes.forEach(box=>box.checked?draft.add(box.value):draft.delete(box.value));report();
 }
 $('ownList').onchange=refresh;
 $('ownPlan').onclick=()=>{boxes.forEach(box=>{if(selected.has(box.value))box.checked=true});refresh()};
 $('ownNone').onclick=()=>{boxes.forEach(box=>box.checked=false);refresh()};
 $('ownSave').onclick=()=>{
  if(members.some(v=>draft.has(v.id)!==owned.has(v.id))){
   checkpoint();owned=draft;
   const pane=document.querySelector('.viewport');
   if(pane)updateSelect();else render();
   renderCart();
   toast('已保存本级购买记录，可撤销');
  }
  $('dialog').close();
 };
 report();
}

function renderTools(tree){

 $('only').setAttribute('aria-pressed',only);
 $('prem').setAttribute('aria-pressed',premium);
 const levels=[...new Set(tree.map(c=>c.r))];
 const previous=$('levels').scrollLeft;
 $('levels').innerHTML=[0,...levels].map(i=>'<button data-level="'+i+'" aria-pressed="'+(i===+$('rank').value)+'">'+(ranks[i]||i)+'</button>').join('');
 $('levels').scrollLeft=previous;
 const chosen=$('levels').querySelector('[aria-pressed=true]');
 if(chosen){const rect=chosen.getBoundingClientRect(),clip=$('levels').getBoundingClientRect();if(rect.left<clip.left||rect.right>clip.right)$('levels').scrollLeft+=rect.left-clip.left+(rect.width-clip.width)/2}
}
function syncSelection(){
 for(const b of document.querySelectorAll('[data-own]')){
  b.setAttribute('aria-pressed',owned.has(b.dataset.own));
 }
 paintMeters();
 syncGates();
 $('only').textContent='仅看已选 '+[...selected,...(premium?[...owned].filter(id=>!normal(byID.get(id))):[])].filter(id=>{const v=byID.get(id);return v.n===nation&&v.t===type}).length;
 for(const b of document.querySelectorAll('[data-quick]')){
  const on=selected.has(b.dataset.quick);
  b.closest('.resultrow').classList.toggle('ownMark',owned.has(b.dataset.quick));
  b.setAttribute('aria-pressed',on);b.textContent=on?'移除':owned.has(b.dataset.quick)?'已购':'加入';b.disabled=!on&&owned.has(b.dataset.quick);
 }
}
function resultRow(v,finder=false){
 const title=escapeHTML(v.name)+(owned.has(v.id)&&(normal(v)||finder)?' <small class="ownTag">已购</small>':''),flagIcon=flag(codes[v.n]);
 const desc=nations[v.n]+' · '+types[v.t]+' · '+ranks[v.r]+' 级 · '+($('mode').value==='ab'?'AB ':'RB ')+rating(v);
 return '<div class="resultrow'+sourceClass(v)+'" data-row="'+v.id+'"><button class="resultname" data-unit="'+v.id+'">'+thumb(v)+'<span><b>'+title+'</b><small>'+flagIcon+desc+'</small></span></button>'+
 '<span class="resultfee">'+($('mode').value==='sl'?badgeValue(v,'sl'):normal(v)?rp(v.rp):sourceTag(v)||kind(v))+'</span>'+
 (!finder&&normal(v)?meters([v]):'')+
 (finder?'<button class="locate" data-locate="'+v.id+'">定位</button>':normal(v)?'<button class="quick" data-quick="'+v.id+'"></button>':ownershipButton(v))+'</div>';
}
function renderList(cells,match){
 const levels=[...new Set(cells.map(c=>c.r))];
 $('results').innerHTML=levels.map(r=>{
  const section=cells.filter(c=>c.r===r);
  const pane=right=>section.filter(c=>!!c.right===right).flatMap(c=>c.members.filter(v=>match(c,v))).map(v=>resultRow(v)).join('');
  const main=pane(false),extras=pane(true);
  const rows=main+(extras?'<h4 class="extrasHeader">高级载具 <span>Premium</span></h4>'+extras:'');
  return '<section class="rows">'+gateColumn(r)+'<div class="rankBody"><div class="level"><h3>等级 '+ranks[r]+'</h3><span class="gateHint" id="hint-'+r+'"></span><button data-group="'+r+'"></button></div>'+rows+'</div></section>';
 }).join('');
}
$('view').onclick=()=>{listView=!($('query').value.trim()||only||listView);write('listView',listView);only=false;$('query').value='';render()};
function toResults(){
 const y=document.querySelector('.controls').getBoundingClientRect().bottom;
 if(y<0)window.scrollBy(0,y);
}
function railActions(){
 const hidden=document.querySelector('.controls').getBoundingClientRect().bottom>1;
 $('topSearch').hidden=$('topReturn').hidden=hidden;
}
$('topSearch').onclick=openFinder;
$('topReturn').onclick=() => window.scrollTo(0,0);
window.addEventListener('scroll',railActions,{passive:true});
window.addEventListener('resize',railActions);
$('only').onclick=()=>{only=!only;if(only){$('query').value='';$('rank').value='0'}render();toResults()};
$('prem').onclick=()=>{premium=!premium;write('premium',premium);render()};
$('undo').onclick=$('undoCart').onclick=undo;
$('cart').addEventListener('focusin',e=>{if(e.target.dataset.paid){e.target.value=String(int(e.target.value));e.target.select()}});
$('cart').addEventListener('input',e=>{
 const el=e.target;if(!el.dataset.paid)return;
 if(!el.dataset.edited){checkpoint();el.dataset.edited='1'}
 el.value=el.value.replace(/\D/g,'').slice(0,9);updatePaid(el,false);
});
$('cart').addEventListener('focusout',e=>{
 const el=e.target;if(!el.dataset.paid)return;
 delete el.dataset.edited;
 if(int(el.value)>byID.get(el.dataset.paid).rp)toast('已按该载具研发费用封顶');
 updatePaid(el,true);
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.meter)editResearch(byID.get(d.meter));
 if(d.own)toggleExtra(d.own);
 if(d.gate!==undefined)editGate(+d.gate);
 if(d.level!==undefined){$('rank').value=d.level;render();toResults();$('levels').querySelector('[aria-pressed=true]')?.focus({preventScroll:true})}
 if(d.quick)mutate([byID.get(d.quick)]);
 if(d.done){
  checkpoint();
  const max=byID.get(d.done).rp;
  if(progress.get(d.done)===max)progress.delete(d.done);else progress.set(d.done,max);paintMeters();
  renderCart();
 }
 if(d.locate)locate(byID.get(d.locate));
});
function locate(v){
 $('dialog').close();
 nation=v.n;type=v.t;
 if(cellById.get(v.id).right){premium=true;write('premium',true)}
 changeTab();
 const el=listView?document.querySelector('[data-row="'+v.id+'"]'):document.querySelector('[data-index="'+cellById.get(v.id).index+'"]');
 if(!el)return;
 el.scrollIntoView({block:'center',inline:'center'});
 el.classList.add('target');
 el.querySelector('button')?.focus({preventScroll:true});
 setTimeout(()=>el.classList.remove('target'),3500);
}
function openFinder(){
 modal('全系搜索','<label class="search finder">'+icon('search')+'<input id="lookup" type="search" aria-label="搜索所有载具" placeholder="输入型号、国家或类型，例如 F15、德国 防空"></label><p id="found"></p><div id="hits"></div>');
 const el=$('lookup');
 function find(){
  const tokens=el.value.trim().split(/\s+/).map(normalize).filter(Boolean);
  const q=tokens.join('');
  const score=v=>(q&&v.key===q?100:0)+(q&&v.key.startsWith(q)?20:0)+(v.n===nation?4:0)+(v.t===type?2:0)+(normal(v)?1:0);
  const list=units.filter(v=>tokens.every(t=>v.search.includes(t)||v.zh.includes(t))).sort((a,b)=>score(b)-score(a));
  let offset=0;
  $('found').textContent=list.length?fmt(list.length)+' 个结果 · 点击名称查看前置，定位可跳到对应线路':'未找到匹配项，试试更短的型号';
  $('hits').innerHTML='';
  function more(){
   $('more')?.remove();
   $('hits').insertAdjacentHTML('beforeend',list.slice(offset,offset+20).map(v=>resultRow(v,true)).join(''));
   offset+=20;
   if(offset<list.length){$('hits').insertAdjacentHTML('beforeend','<button id="more">显示更多</button>');$('more').onclick=more}
  }
  more();$('content').scrollTop=0;
 }
 el.oninput=find;el.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('hits').querySelector('.resultname')?.click()};
 find();el.focus();
}
$('find').onclick=openFinder;
document.addEventListener('keydown',e=>{
 if(e.isComposing||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if(e.key==='/'&&!document.querySelector('dialog[open]')){e.preventDefault();openFinder()}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!$('dialog').open){e.preventDefault();undo()}
});
function addPresets(v,path){
 if(path.length<2)return;
 $('route').insertAdjacentHTML('beforebegin','<div class="presets"><button id="targetOnly">只加目标</button><button id="whole">补齐前置</button><label>已研发至<select id="startFrom"><option value="">尚未开始</option>'+path.slice(0,-1).map(x=>'<option value="'+x.id+'">'+escapeHTML(x.name)+'</option>').join('')+'</select></label></div>');
 if(selected.has(v.id))$('startFrom').insertAdjacentHTML('afterbegin','<option selected disabled>按当前清单</option>');
 const setAfter=id=>{
  const index=path.findIndex(x=>x.id===id);
  $('route').querySelectorAll('input').forEach((b,i)=>b.checked=selected.has(b.value)||(i>index&&!isDone(byID.get(b.value))));
  $('route').dispatchEvent(new Event('change'));
 };
 $('targetOnly').onclick=()=>{$('startFrom').value=path.at(-2).id;setAfter(path.at(-2).id)};
 $('whole').onclick=()=>{$('startFrom').value='';setAfter('')};
 $('startFrom').onchange=e=>setAfter(e.target.value);
}
function planTools(){
 $('content').insertAdjacentHTML('afterbegin','<div class="transfer"><button id="exportPlans">导出备份</button><button id="importPlans">导入备份</button><input type="file" id="planFile" accept=".json" hidden></div><small id="importStatus">备份包含当前清单及已存方案。导入时保留本机方案。</small>');
 $('exportPlans').onclick=()=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([JSON.stringify({format:'UT-WTC/1',current:snapshot(),plans})],{type:'application/json'}));
  a.download='UT-WTC-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
 };
 $('importPlans').onclick=()=>$('planFile').click();
 $('planFile').onchange=async e=>{
  try{
   const f=e.target.files[0];if(!f)return;if(f.size>5000000)throw Error();
   const data=JSON.parse(await f.text());
   if(data.format!=='UT-WTC/1'||!Array.isArray(data.plans))throw Error();
   const copy=[{...data.current,name:'导入的当前清单'},...data.plans].map(p=>{
    if(!Array.isArray(p.ids)||p.ids.some(id=>!byID.has(id)))throw Error();
    return {...decode(p),name:String(p.name||'导入方案').slice(0,48)};
   }).filter(p=>p.ids.length||p.owned.length||Object.keys(p.progress).length);
   const key=p=>JSON.stringify([p.name,decode(p)]);
   const known=new Set(plans.map(key)),add=[];
   for(const p of copy)if(!known.has(key(p))){add.push(p);known.add(key(p))}
   const next=add.concat(plans);
   if(!write('plans',next))throw Error();
   plans=next;openPlans();$('importStatus').textContent='新增 '+add.length+' 个方案，重复项已跳过。';
  }catch{$('importStatus').textContent='导入失败，请检查备份格式或浏览器存储空间。'}finally{e.target.value=''}
 };
}

function priceSL(v){return SUPPLEMENT[v.id]?.[2]??(normal(v)&&v.rp===0?0:null)}
function badgeValue(v,mode){
 if(mode==='sl'){const sl=priceSL(v);return sl==null?'—':fmt(sl)+' SL'}
 if(mode==='rp'){const cost=normal(v)?v.rp:SUPPLEMENT[v.id]?.[3];return cost==null?'—':fmt(cost)+(normal(v)?' RP':' 联队 RP')}
 return rating(v);
}
// Process a topological order within each rank. Only parents with unprocessed
// children and the capped purchase count can affect any future decision.
function cheapestRoute(target,have=owned,paid=progress){
 const targets=Array.isArray(target)?target:[target];
 const chain=new Set(),steps=[];
 target=null;
 for(const goal of targets){
  if(!normal(goal))throw Error('请选择普通研发载具');
  if(have.has(goal.id))continue;
  if(!target||target.r<goal.r)target=goal;
  const seen=new Set();
  for(let x=goal;x&&!have.has(x.id);x=byID.get(x.prev)){
   if(seen.has(x.id))throw Error('前置关系存在循环');
   if(chain.has(x.id))break;
   seen.add(x.id);chain.add(x.id);
  }
 }
 if(!chain.size)return {rp:0,sl:0,path:[],steps,chain};
 const all=units.filter(x=>x.n===target.n&&x.t===target.t&&x.r<=target.r);
 const seq=[],index=new Map(),last=new Map();
 function visit(v){
  if(!v||have.has(v.id)||index.has(v.id))return;
  if(v.prev)visit(byID.get(v.prev));
  index.set(v.id,seq.length);seq.push(v);
 }
 for(const r of [...new Set(all.map(x=>x.r))].sort((a,b)=>a-b)){
  const info=rankStatus(target.n,target.t,r,have,new Set());
  const need=r===target.r?0:info.need;
  if(!Number.isInteger(need))throw Error('缺少 '+ranks[r]+' 级解锁门槛');
  const start=seq.length;
  for(const v of info.members)if(normal(v)&&(r<target.r||chain.has(v.id)))visit(v);
  steps.push({r,start,end:seq.length,need,bought:info.bought,extra:info.members.filter(x=>!normal(x)&&have.has(x.id)).length});
 }
 seq.forEach((v,i)=>{if(v.prev)last.set(v.prev,i)});
 let states=[{rp:0,sl:0,bits:0n,count:0,node:null}];
 const bit=id=>index.has(id)?1n<<BigInt(index.get(id)):0n;
 for(const step of steps){
  const quota=Math.max(0,step.need-step.bought);
  for(let i=step.start;i<step.end;i++){
   const v=seq[i],next=new Map(),p=bit(v.prev),flag=last.has(v.id)?bit(v.id):0n;
   const keep=last.get(v.prev)===i?~p:-1n,fee=Math.max(0,v.rp-(paid.get(v.id)||0));
   function save(s,take){
    const count=Math.min(quota,s.count+Number(take));
    if(count+step.end-i-1<quota)return;
    const bits=(s.bits&keep)|(take?flag:0n),key=(bits<<8n)+BigInt(count);
    const rp=s.rp+(take?fee:0),sl=s.sl+(take?priceSL(v):0),old=next.get(key);
    if(old&&(old.rp<rp||old.rp===rp&&old.sl<=sl))return;
    next.set(key,{bits,count,rp,sl,node:take?{v,prev:s.node}:s.node});
   }
   for(const s of states){
    if(!chain.has(v.id))save(s,false);
    if(!p||(s.bits&p))save(s,true);
   }
   states=[...next.values()];
  }
  states=states.filter(s=>s.count===quota);
  if(!states.length)throw Error(ranks[step.r]+' 级无法凑齐 '+step.need+' 辆，请核对已购记录及高级载具。');
  for(const s of states)s.count=0;
 }
 const best=states.sort((a,b)=>a.rp-b.rp||a.sl-b.sl)[0],path=[];
 for(let x=best.node;x;x=x.prev)path.push(x.v);
 return {rp:best.rp,sl:best.sl,path:path.reverse(),steps,chain};
}
const lineKey=v=>v.n+'/'+v.t;
function jointPlan(goals,have=owned,paid=progress){
 const lines=new Map();
 for(const v of new Set(goals)){
  const key=lineKey(v);
  if(!lines.has(key))lines.set(key,[]);
  lines.get(key).push(v);
 }
 const groups=[],path=[];let rp=0,sl=0;
 for(const [key,targets] of lines){
  const route=cheapestRoute(targets,have,paid);
  groups.push({...route,targets,key});path.push(...route.path);
  rp+=route.rp;sl+=route.sl;
 }
 return {groups,path,rp,sl};
}

let activeGoals=new Set();
const unitLabel=v=>nations[v.n]+' · '+types[v.t];
function chooseGoal(draft=new Set(activeGoals)){
 const roster=units.filter(normal).sort((a,b)=>b.r-a.r||a.rp-b.rp);
 modal('选择多个目标','<div class="goalBox"><div class="goalFilters"><select id="goalLine" aria-label="研发线"></select><input id="goalQuery" type="search" placeholder="搜索载具" aria-label="搜索目标载具"></div><div id="goalBasket"></div><div id="goalItems"></div><div class="goalActions"><button id="resetGoals">清空目标</button><button class="primary" id="solveGoals"></button></div></div>');
 const line=$('goalLine');
 line.add(new Option('全部国家与军种',''));
 const seen=new Set();
 for(const x of units.filter(normal))if(!seen.has(lineKey(x))){seen.add(lineKey(x));line.add(new Option(unitLabel(x),lineKey(x)))}
 line.value=nation+'/'+type;
 function totals(){
  const chosen=[...draft].map(id=>byID.get(id));
  $('goalBasket').innerHTML=chosen.length?chosen.map(v=>'<button data-drop="'+v.id+'" title="'+unitLabel(v)+' · 移除">'+escapeHTML(v.name)+' ×</button>').join(''):'可切换研发线继续勾选。已拥有的高级载具计入等级门槛。';
  $('resetGoals').disabled=!chosen.length;
  $('solveGoals').disabled=!chosen.length;
  $('solveGoals').textContent='计算路线 · '+chosen.length+' 个目标';
 }
 function refresh(){
  const q=normalize($('goalQuery').value);
  const found=roster.filter(v=>(!line.value||lineKey(v)===line.value)&&(!q||v.search.includes(q)||v.zh?.includes(q)));
  $('goalItems').innerHTML=found.map(v=>'<button data-goal="'+v.id+'" aria-pressed="'+draft.has(v.id)+'">'+thumb(v)+'<span>'+escapeHTML(v.name)+'<small>'+unitLabel(v)+' · '+ranks[v.r]+' 级</small></span><small>'+(owned.has(v.id)?'已购':fmt(v.rp-credited(v.id))+' RP')+'</small></button>').join('')||'<p>未找到载具，试试切换到全部国家与军种。</p>';
  totals();
 }
 line.onchange=refresh;$('goalQuery').oninput=refresh;refresh();
 $('goalItems').onclick=e=>{
  const button=e.target.closest('[data-goal]');if(!button)return;
  const id=button.dataset.goal;draft.has(id)?draft.delete(id):draft.add(id);
  button.setAttribute('aria-pressed',draft.has(id));totals();
 };
 $('goalBasket').onclick=e=>{const id=e.target.closest('[data-drop]')?.dataset.drop;if(id){draft.delete(id);refresh()}};
 $('resetGoals').onclick=()=>{draft.clear();refresh()};
 $('solveGoals').onclick=()=>previewGoals(draft);
}
function previewGoals(draft){
 const list=[...draft].map(id=>byID.get(id));
 let plan;
 try{plan=jointPlan(list)}catch(e){modal('无法规划',escapeHTML(e.message)+'<button id="reselect">调整目标</button>');$('reselect').onclick=()=>chooseGoal(draft);return}
 const {path,groups,rp:cost,sl}=plan;
 const rows=groups.map(({targets,steps,chain,path:part,rp,sl})=>
 '<h3>'+unitLabel(targets[0])+'</h3><div class="goalNames">'+targets.map(v=>escapeHTML(v.name)+(owned.has(v.id)?'（已购）':'')).join('、')+'</div><small>'+fmt(rp)+' RP · '+fmt(sl)+' SL</small>'+
 steps.map(step=>{
  const items=part.filter(x=>x.r===step.r);
  return '<section><h4>'+ranks[step.r]+' 级 · '+(step.need?'已购 '+step.bought+'（含特殊及高级 '+step.extra+'）＋ 新增 '+items.length+' / 需 '+step.need:'目标等级')+'</h4>'+items.map(x=>'<div class="goalRow"><span>'+escapeHTML(x.name)+'<small>'+(draft.has(x.id)?'目标':chain.has(x.id)?'前置':'补足等级')+'</small></span><b>'+fmt(x.rp-credited(x.id))+' RP</b><small>'+fmt(priceSL(x))+' SL</small></div>').join('')+'</section>';
 }).join('')).join('');
 const affected=new Set(path.map(lineKey)),ids=new Set(path.map(v=>v.id));
 const replace=[...selected].filter(id=>affected.has(lineKey(byID.get(id)))&&!ids.has(id));
 modal('最少 RP 路线','<div class="goalBox"><button id="reselect">‹ 调整目标</button><h3>'+list.length+' 个目标 · '+groups.length+' 条研发线</h3><div class="goalSum"><b>'+fmt(cost)+' RP</b><strong>'+fmt(sl)+' SL</strong><span>待购 '+path.length+' 辆</span></div><p>共享前置和补级载具只计一次，已扣除单车进度。已购高级载具计入本级，银狮按原价计算，不含乘员费用。'+(path.length?'仅统计本次目标路线。':'全部目标均已拥有。')+'</p>'+rows+(path.length?'<div class="goalActions"><button class="primary" id="applyGoal">应用路线'+(replace.length?' · 替换相关线 '+replace.length+' 项':'')+'</button>'+(replace.length?'<button id="mergeGoal">保留原清单并追加</button>':'')+'</div>':'')+'</div>');
 $('reselect').onclick=()=>chooseGoal(draft);
 function apply(merge){
  checkpoint();
  if(!merge)for(const id of replace)selected.delete(id);
  for(const x of path)selected.add(x.id);
  activeGoals=new Set();
  for(const v of list)if(!owned.has(v.id))activeGoals.add(v.id);
  sample=false;$('dialog').close();commitSelection();
  locate(list.find(v=>!owned.has(v.id)));toast('已应用联合路线 · 可撤销');
 }
 if(path.length)$('applyGoal').onclick=()=>apply(false);
 if($('mergeGoal'))$('mergeGoal').onclick=()=>apply(true);
}
$('goal').onclick=()=>chooseGoal();
$('metric').value=['sl','rp'].includes($('mode').value)?$('mode').value:'br';
$('metric').onchange=()=>{
 const value=$('metric').value;
 $('mode').value=value==='br'?read('battleMode','rb'):value;
 $('mode').dispatchEvent(new Event('change'));
};

const last=read('current',initial);
if(!Array.isArray(plans))plans=[];else plans=plans.filter(p=>p&&Array.isArray(p.ids));
restore(last.sample||!Array.isArray(last.ids)?initial:last);
