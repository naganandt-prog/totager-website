{
const P='assets/projects/';
const PROJECTS=[
 {id:'villa-110',t:'110 Villa',s:['homes'],st:'Built',aw:'ICI award 2026',sc:'Architecture + Interiors',d:'A concrete family home where the structure is the architecture: a cantilevered balcony slab over the entrance, a geometric steel screen around the stair tower and a helical timber stair through a double-height atrium.',im:[['villa-110-front','Built: street front'],['villa-110-living','Built: living room. Furniture and curtains digitally added']]},
 {id:'menashinkai',t:'Menashinkai Residence',s:['homes'],st:'Design',sc:'Architecture + Interiors',d:'A classical street front of arched balconies, moulded cornices and timber-framed windows, carried inside across three floors in book-matched marble, walnut and soft concealed light.',im:[['menashinkai-elevation','Street elevation, design render'],['menashinkai-living','Double-height living room, design render']]},
 {id:'mantur',t:'Mantur Residence',s:['homes'],st:'Design',sc:'Interiors, lighting + furniture',d:'A double-height family home in walnut, cream marble and warm cove light. The living room opens to the stair and the upper gallery, tying both floors into one volume.',im:[['mantur-living','Living room and feature stair, design render']]},
 {id:'patil-residence',t:'Patil Residence',s:['homes'],st:'In progress',sc:'Architecture + Interiors',d:'Pitched roofs over timber-louvred openings, set behind a stone boundary wall. Inside, carved-timber sofas, jaali screens and sage-green accents give the home a warm, traditional feel.',im:[['patil-residence-elevation','Proposed street elevation, design render'],['patil-residence-living','Living room, design render']]},
 {id:'house-a',t:'Patil Homes, House A',s:['homes'],st:'Design',sc:'Architecture',d:'One of two homes for two brothers on adjoining plots. Stone-clad walls, a deep fluted parapet and slatted screens give a calm, horizontal street front.',im:[['patil-house-a','Street elevation, design render']]},
 {id:'house-b',t:'Patil Homes, House B',s:['homes'],st:'Design',sc:'Architecture',d:'The second of the brothers\u2019 homes: a low, wide house with a cantilevered porch roof, a deep framed terrace and a two-storey wing set back from the street.',im:[['patil-house-b','Street elevation, design render']]},
 {id:'cafe-bakery',t:'Caf\u00e9 and Bakery',s:['cafes'],st:'Built',sc:'Facade + Interiors',d:'A two-storey caf\u00e9 and bakery behind a calm, curved facade. Inside, arched windows, patterned encaustic floor tiles, a long lit display counter and cream niches under pendant lights.',im:[['cafe-bakery-facade','Street facade, design render'],['cafe-bakery-interior','Ground-floor seating, design render']]},
 {id:'beach-cafe',t:'Beach Caf\u00e9',s:['cafes','hospitality'],st:'Design',sc:'Architecture + Interiors',d:'A beach caf\u00e9 designed together with its interior: a tiled roof over a timber and steel frame, open decks on two levels and a pool at the front.',im:[['beach-cafe','Design visualisation']]},
 {id:'cafe-courtyard',t:'Caf\u00e9 and Courtyard',s:['cafes','hospitality'],st:'Concept',sc:'Outdoor guest spaces',d:'A coffee shop with a timber deck and courtyard seating, planned as one outdoor room for guests.',im:[['cafe-courtyard','Concept render']]},
 {id:'aurora-towers',t:'Aurora Towers',s:['hospitality'],st:'Design',sc:'Architecture',d:'A three-storey frontage on a narrow, deep plot. A double-height glass stair hall marks the entrance; timber soffits, deep balconies and a broad stone stair bring the facade down to the street.',im:[['aurora-towers','Street facade at dusk, design render']]},
 {id:'resort-hall',t:'Resort Event Hall',s:['hospitality'],st:'Design',sc:'Architecture',d:'A long, low event building facing the wedding lawn, with a repeating arched colonnade and a lit frontage designed for evening functions.',im:[['resort-event-hall','Elevation at dusk, design render']]},
 {id:'hospital-50',t:'50-bed Hospital',s:['healthcare'],st:'Design study',sc:'Healthcare planning',d:'A test-fit study on a generic plot: basement, ground and three floors, with two operation theatres. The plan shown is the first floor, coloured by ventilation regime.',im:[['hospital-50-bed','First-floor plan by ventilation regime']]},
 {id:'food-unit',t:'Food Production Unit',s:['other'],st:'',sc:'Architecture, equipment + services',d:'A long, single-bay food production unit. Production halls run along one side, with offices, stores and staff facilities in a parallel strip, all coordinated on one base plan.',im:[['food-unit-plan','Ground-floor plan']]}
];
const NAMES={homes:'Homes',cafes:'Caf\u00e9s',hospitality:'Hospitality',healthcare:'Healthcare',other:'Other'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

// header shrink, menu, back to top
const top=$('.top'),up=$('.up');
const onScroll=()=>{const y=scrollY>30;top&&top.classList.toggle('small',y);up&&up.classList.toggle('show',scrollY>600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
$('.burger')?.addEventListener('click',e=>{const o=top.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)});
$$('.menu a').forEach(a=>a.addEventListener('click',()=>{top.classList.remove('open');$('.burger')?.setAttribute('aria-expanded','false')}));
up?.addEventListener('click',()=>scrollTo({top:0,behavior:reduce?'auto':'smooth'}));

// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
const watch=()=>$$('.rv:not(.in),.steps:not(.in)').forEach(el=>io.observe(el));

// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,n=+el.dataset.n,suf=el.dataset.s||'';if(reduce){el.textContent=n+suf;return}const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-(1-k)**3))+suf;if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}),{threshold:.6});
$$('[data-n]').forEach(el=>co.observe(el));

// hero slides
const sl=$('.slides');
if(sl){const figs=$$('figure',sl),dots=$$('.dots button',sl);let i=0,tm;
 const show=k=>{i=(k+figs.length)%figs.length;figs.forEach((f,j)=>f.classList.toggle('on',j===i));dots.forEach((d,j)=>d.setAttribute('aria-pressed',j===i))};
 const play=()=>{clearInterval(tm);if(!reduce)tm=setInterval(()=>show(i+1),5200)};
 dots.forEach((d,j)=>d.addEventListener('click',()=>{show(j);play()}));show(0);play();}

// project grid + filters
// label on each card picture, taken from its caption
const kind=c=>/render|visualisation/i.test(c)?'Design render':/plan/i.test(c)?'Drawing':'Photo';
const card=p=>`<button class="card rv" data-id="${esc(p.id)}" data-s="${esc(p.s.join(' '))}" data-st="${esc(p.st)}" aria-label="Open ${esc([p.t,p.st,kind(p.im[0][1]),p.aw].filter(Boolean).join(', '))}"><div class="im"><img loading="lazy" src="${P}${esc(p.im[0][0])}.jpg" alt="${esc(p.t)}: ${esc(p.im[0][1])}"><span class="kind">${kind(p.im[0][1])}</span></div><div class="bd"><h3>${esc(p.t)}</h3><div class="meta">${p.s.map(s=>`<span class="tag">${esc(NAMES[s])}</span>`).join('')}${p.st?`<span class="tag${p.st==='Built'?' built':''}">${esc(p.st)}</span>`:''}${p.aw?`<span class="tag award-tag">${esc(p.aw)}</span>`:''}</div></div></button>`;
$$('[data-grid]').forEach(g=>{
 const only=g.dataset.grid;const list=only==='all'?PROJECTS:PROJECTS.filter(p=>p.s.includes(only));
 g.innerHTML=list.map(card).join('');
 const bar=$(`[data-chips="${g.id}"]`);
 if(bar){const keys=['all',...Object.keys(NAMES).filter(k=>list.some(p=>p.s.includes(k)))];
  bar.innerHTML=keys.map(k=>`<button type="button" data-k="${k}" aria-pressed="${k==='all'}">${k==='all'?'All':esc(NAMES[k])}<span class="count">${k==='all'?list.length:list.filter(p=>p.s.includes(k)).length}</span></button>`).join('')+`<button type="button" data-built aria-pressed="false">Built only</button>`;
  let cur='all',built=false;
  const apply=()=>{let shown=0;$$('.card',g).forEach(c=>{const ok=(cur==='all'||c.dataset.s.split(' ').includes(cur))&&(!built||c.dataset.st==='Built');c.classList.toggle('hide',!ok);c.classList.remove('pop');if(ok){shown++;void c.offsetWidth;c.classList.add('pop','in')}});const em=$(`#${g.id}-empty`);if(em)em.hidden=shown>0};
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-built')){built=!built;b.setAttribute('aria-pressed',built)}else{cur=b.dataset.k;$$('[data-k]',bar).forEach(x=>x.setAttribute('aria-pressed',x===b))}apply()});}
});
watch();

// lightbox
const lb=$('dialog.lb');let lp=[],li=0,ii=0;
const draw=()=>{const p=lp[li],im=p.im[ii];$('.lbpic img',lb).src=P+im[0]+'.jpg';$('.lbpic img',lb).alt=p.t+': '+im[1];$('.lbcap',lb).textContent=im[1];$('.lbbar h3',lb).textContent=p.t;$('.lbsc',lb).textContent=[p.sc,p.st,p.aw].filter(Boolean).join(' \u00b7 ');$('.lbd',lb).textContent=p.d;
 $('.thumbs',lb).innerHTML=p.im.length>1?p.im.map((m,k)=>`<button type="button" data-k="${k}" aria-pressed="${k===ii}" aria-label="Picture ${k+1}"><img src="${P}${esc(m[0])}.jpg" alt=""></button>`).join(''):''};
const openP=(el)=>{const g=el.closest('[data-grid]');lp=$$('.card:not(.hide)',g).map(c=>PROJECTS.find(p=>p.id===c.dataset.id));li=lp.findIndex(p=>p.id===el.dataset.id);ii=0;draw();lb.showModal()};
document.addEventListener('click',e=>{const c=e.target.closest('.card');if(c&&lb)openP(c);const o=e.target.closest('[data-open]');if(o&&lb){lp=PROJECTS.filter(p=>p.id===o.dataset.open);li=0;ii=0;draw();lb.showModal()}});
if(lb){$('.lbx',lb).addEventListener('click',()=>lb.close());
 $('.lbp',lb).addEventListener('click',()=>{li=(li-1+lp.length)%lp.length;ii=0;draw()});
 $('.lbn',lb).addEventListener('click',()=>{li=(li+1)%lp.length;ii=0;draw()});
 $('.thumbs',lb).addEventListener('click',e=>{const b=e.target.closest('button');if(b){ii=+b.dataset.k;draw()}});
 lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});
 lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight')$('.lbn',lb).click();if(e.key==='ArrowLeft')$('.lbp',lb).click()});}

// enquiry form
const f=$('#enquiry');
if(f){const WA='919482597375',EM='naganand@totager.in';
 const msg=()=>{const v=id=>$('#'+id).value.trim();const lines=['Hello Totager Architecture and Design Studio,',v('q-name')&&`Name: ${v('q-name')}`,`Project: ${v('q-type')}`,v('q-size')&&`Plot or building size: ${v('q-size')}`,v('q-when')&&`Hoping to start: ${v('q-when')}`,v('q-msg')&&`About the project: ${v('q-msg')}`].filter(Boolean);return lines.join('\n')};
 const upd=()=>{const m=msg();$('#wa-send').href=`https://wa.me/${WA}?text=${encodeURIComponent(m)}`;$('#em-send').href=`mailto:${EM}?subject=${encodeURIComponent('Project enquiry: '+$('#q-type').value)}&body=${encodeURIComponent(m)}`};
 f.addEventListener('input',upd);f.addEventListener('change',upd);
 $$('.facts button',f).forEach(b=>b.addEventListener('click',()=>{$('#q-type').value=b.dataset.v;$$('.facts button',f).forEach(x=>x.setAttribute('aria-pressed',x===b));upd()}));
 f.addEventListener('submit',e=>{e.preventDefault();$('#wa-send').click()});
 $('#copy-msg').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(msg());$('.ok',f).textContent='Message copied. Paste it into WhatsApp or email.'}catch(_){$('.ok',f).textContent='Copy was blocked here. Use the WhatsApp or email button instead.'}});
 const pre=new URLSearchParams(location.search).get('type')||document.body.dataset.type;if(pre){$('#q-type').value=pre;$$('.facts button',f).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===pre))}
 upd();}
}
