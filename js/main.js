/* ImportNow recreation: page behaviour (nav, reveal, counters, cards, FAQ, form). */
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const S=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const flag=c=>`<svg class="flag"><use href="#flag-${c}"/></svg>`;
if(location.search.includes("static"))document.documentElement.classList.add("static");

const svc=[
 ["Product sourcing","We find verified manufacturers across Yiwu, Guangzhou, Shenzhen and Foshan, and negotiate prices on your behalf.",'<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6M11 8v6"/>'],
 ["Factory inspection","Our team visits the factory in person. We check licences, samples and production capacity before you pay.",'<path d="M3 21V9l6 4V9l6 4V5l6 4v12H3z"/><path d="M7 17h2M12 17h2M17 17h1"/>'],
 ["Quality control","Pre-shipment checks with photo and video reports, done before the container is sealed.",'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>'],
 ["Shipping & logistics","Full-container and shared-container sea freight from Chinese ports, plus air cargo for urgent orders.",'<use href="#i-ship"/>'],
 ["Customs clearance","Documentation, duties, GST and clearance at Indian ports. No surprises when the ship lands.",'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>'],
 ["Doorstep delivery","From the port straight to your shop, warehouse, villa or site, with the container unloaded on location.",'<path d="M1 6h13v10H1zM14 10h4l4 3v3h-8z"/><circle cx="5.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>']];
if($("#svc"))$("#svc").innerHTML=svc.map((s,i)=>`<article class="card tilt rv ${["","d1","d2"][i%3]}"><span class="num">0${i+1}</span><div class="icon">${S(s[2])}</div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></article>`).join("");

const ind=[
 ["Foshan hub","Furniture & interiors",["Complete home and villa furniture","Office desks and executive chairs","Banquet hall and hotel fit-outs"],"Height-adjustable desk from ₹45,000 · MOQ 1",'<path d="M3 11h18v6H3zM5 17v3M19 17v3M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4"/>'],
 ["Shenzhen hub","Electronics & tech",["LED screens and digital signage","Mobile accessories in bulk","Power bank rental kiosks"],"Business ideas India doesn't have yet",'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>'],
 ["Guangzhou hub","EV & automotive",["Electric scooters as kits for assembly in India","Battery cells sourced separately","Car LED lights with your own brand"],"Car LED private label · MOQ 500",'<circle cx="5.5" cy="17" r="3.5"/><circle cx="18.5" cy="17" r="3.5"/><path d="M5.5 17l4-8h5l4 8M9 6h3"/>'],
 ["Guzhen hub","Lighting",["Decorative and architectural lighting","Commercial LED fixtures","Custom designs for projects"],"Direct from the lighting capital of China",'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9V16h7v-2.1A6 6 0 0012 3z"/>'],
 ["Yiwu hub","Supermarket & general goods",["Complete store stock in one container","Home, kitchen, toys and gifts","Choose products over video call"],"World's largest small-goods market",'<path d="M3 4h2l2.5 11h11L21 7H7M9 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z"/>'],
 ["Pan-China","Machinery & automation",["Production and packaging machines","Smart vending and robotic kiosks","Spares and after-sales support"],"Tell us the machine, we find the factory",'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>']];
if($("#ind"))$("#ind").innerHTML=ind.map((c,i)=>`<article class="card prod tilt rv ${["","d1","d2"][i%3]}">${S(c[4]).replace("<svg",'<svg class="art"')}<span class="hub">${flag("cn")} ${c[0]}</span><h3>${esc(c[1])}</h3><ul>${c[2].map(x=>`<li>${esc(x)}</li>`).join("")}</ul><span class="tag">${esc(c[3])}</span></article>`).join("");

const inc=[["Visa guidance & invitation letter",'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'],["Hotels close to the fair",'<path d="M3 21V8l9-5 9 5v13M9 21v-6h6v6"/>'],["Indian food daily, veg & non-veg",'<path d="M4 11h16a8 8 0 01-16 0zM12 3v4M8 5v2M16 5v2"/>'],["Guides & translators",'<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c-1 4-4 7-7 8M14 21l4-9 4 9M15.5 18h5"/>'],["Factory visits you choose",'<path d="M3 21V9l6 4V9l6 4V5l6 4v12H3z"/>'],["Sightseeing between markets",'<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>']];
if($("#inc"))$("#inc").innerHTML=inc.map(x=>`<div>${S(x[1])}${esc(x[0])}</div>`).join("");

const cases=[["Foshan","Villa","Complete villa furniture","Sofas, dining sets, office furniture and pergolas, all in one container delivered to a luxury villa.",["Full container","Door delivery"],"ph1",ind[0][4]],
 ["Yiwu","Adilabad","Sagar Supermarket","Complete supermarket stock sourced from Yiwu over video calls and delivered to the client's warehouse.",["Retail","Video sourcing"],"ph2",ind[4][4]],
 ["China","Convention","Sreeman Convention Centre","Cots, beds, dining sets and office furniture for a convention venue, with better finish for the same budget.",["Hospitality","Bulk order"],"ph3",'<path d="M3 21V8l9-5 9 5v13M9 21v-6h6v6M7 10h2M15 10h2"/>'],
 ["China","Hyderabad","Smart office desks","Motorised height-adjustable L-shaped desks, imported even as a single piece.",["MOQ 1","~30 days"],"ph4",'<path d="M3 8h18v3H3zM5 11v9M19 11v9M10 8V5h4v3"/>']];
if($("#cases"))$("#cases").innerHTML=cases.map((c,i)=>`<article class="card work tilt rv ${["","d1","d2","d3"][i]}"><div class="ph ${c[5]}">${S(c[6])}<span class="route-chip">${flag("cn")} ${c[0]} → ${c[1]}</span></div><div class="body"><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p><div class="pills">${c[4].map(p=>`<span>${esc(p)}</span>`).join("")}</div></div></article>`).join("");

const quotes=[["I came to source LED screens and electronics. The Guangzhou and Shenzhen markets were easy to navigate, and hotels, food and travel were all taken care of.","S","Sai","Ad-tech startup · Siddipet"],["Twelve days covering the Canton Fair and factories of my choice. Visa, guidance, Indian food every day. It felt like a personal trip, not a business tour.","M","Mahender Reddy","Canton Fair trip client"],["We picked our products on video calls, and the container came straight from Yiwu to our warehouse. The whole process was hassle-free.","SS","Sagar Supermarket","Retail · Adilabad"]];
if($("#quotes"))$("#quotes").innerHTML=quotes.map((q,i)=>`<article class="card quote tilt rv ${["","d1","d2"][i]}"><div class="q-mark">“</div><p class="q">${esc(q[0])}</p><div class="who"><span class="avatar">${q[1]}</span><div><b>${esc(q[2])}</b><small>${esc(q[3])}</small></div></div></article>`).join("");

const faq=[["Can I import just one piece?","Yes, for many products. Furniture like height-adjustable desks can be imported with a minimum order of one piece. Private-label products, such as car LED lights, usually start from around 500 units."],["How long does delivery take?","Most sea shipments reach your door in about 30 to 40 days, depending on the product, the factory's production time and the destination port. Air cargo is faster for urgent orders."],["Do you handle customs and GST?","Yes. We prepare the documentation and manage duties, GST and clearance at the Indian port, then deliver to your address."],["Do I need an Import Export Code (IEC)?","For commercial imports, yes. If you don't have one yet, we'll guide you through getting it."],["Can I visit the factories myself?","Absolutely. Join one of our guided China business trips, or we can arrange visits to the factories you've shortlisted."],["What's the best business to start by importing from China?","It depends on your interests and budget. Popular choices with our clients include furniture, EV scooters, car accessories, lighting and supermarket goods. Talk to us and we'll suggest options that fit your market."]];
if($("#faqs"))$("#faqs").innerHTML=faq.map((f,i)=>`<details${i===0?" open":""}><summary>${esc(f[0])}<i></i></summary><p>${esc(f[1])}</p></details>`).join("");
// one open at a time
document.querySelectorAll(".faq details").forEach(d=>d.addEventListener("toggle",()=>{if(d.open)document.querySelectorAll(".faq details").forEach(o=>{if(o!==d)o.open=false})}));

const routes=["Yiwu|Adilabad","Foshan|Hyderabad","Shenzhen|Siddipet","Guangzhou|Chennai","Shanghai|Nhava Sheva","Guzhen|Vizag","Yiwu|Mumbai","Foshan|Bengaluru"];
const mq=routes.map(r=>{const[a,b]=r.split("|");return `<span>${a} <em>→</em> ${b}</span>`}).join("");if($("#mq"))$("#mq").innerHTML=mq+mq;

// blog cards
const ICON={route:'<circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="5" r="2.5"/><path d="M7 18h7a3 3 0 000-6h-4a3 3 0 010-6h7" stroke-dasharray="3 3"/>',market:'<path d="M4 10l1.5-5h13L20 10M4 10v9h16v-9M4 10h16M10 19v-5h4v5"/>',sofa:'<path d="M5 11V8a3 3 0 013-3h8a3 3 0 013 3v3M3 14a2 2 0 014 0v1h10v-1a2 2 0 014 0v4H3zM6 18v2M18 18v2"/>',scooter:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M5.5 17h8l3-10h3M13 7h-3"/>',plane:'<path d="M2 14l8-2 4-9 2 1-2 8 7 1-1 2-8-1-4 5-2-1 1-5z"/>',shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',container:'<path d="M3 7h18v10H3zM7 7v10M11 7v10M15 7v10M19 7v10"/>',doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9V16h7v-2.1A6 6 0 0012 3z"/>'};
const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
window.postCard=p=>`<article class="card post tilt rv"><div class="cover ${p.cv}"><span class="cat">${esc(p.cat)}</span><div><div class="fl">${flag("cn")} → ${flag("in")}</div><div class="ct">${esc(p.title.split(":")[0].replace(" in 2026",""))}</div></div><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">${ICON[p.icon]||ICON.route}</svg></div><div class="pb"><h3>${esc(p.title)}</h3><div class="meta">${fmt(p.date)} &nbsp;•&nbsp; ${p.mins} min read</div><p>${esc(p.excerpt)}</p><a class="btn btn-primary" href="blog.html#${p.slug}">Read more →</a></div></article>`;
window.fmtDate=fmt;
const POSTS=window.POSTS||[];
if($("#latest"))$("#latest").innerHTML=POSTS.slice(0,3).map(window.postCard).join("");
if($("#footposts"))$("#footposts").innerHTML=POSTS.slice(0,5).map(p=>`<a href="blog.html#${p.slug}">${esc(p.title)}</a>`).join("");

// nav
const nav=$("#nav"),links=$("#links"),burger=$("#burger"),ptop=$("#ptop");
function onScroll(){nav.classList.toggle("scrolled",scrollY>20);const h=document.documentElement.scrollHeight-innerHeight;ptop.style.width=(h>0?scrollY/h*100:0)+"%"}
addEventListener("scroll",onScroll,{passive:true});onScroll();
burger.addEventListener("click",()=>{const o=links.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")});
links.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");burger.setAttribute("aria-expanded","false")}));
// active link
const secs=[...links.querySelectorAll('a[href^="#"]')].map(a=>[a,$(a.getAttribute("href"))]).filter(x=>x[1]);
addEventListener("scroll",()=>{let cur=null;for(const[a,s]of secs){if(s.getBoundingClientRect().top<innerHeight*.4)cur=a}secs.forEach(([a])=>a.classList.toggle("active",a===cur))},{passive:true});

// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".rv").forEach(e=>io.observe(e));
// counters (start at final value in markup; animate when hero visible)
if(!matchMedia("(prefers-reduced-motion:reduce)").matches&&!location.search.includes("static")){
 document.querySelectorAll("[data-count]").forEach(el=>{const t=+el.dataset.count,t0=performance.now();el.textContent=0;(function f(n){const p=Math.min(1,(n-t0)/1500);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)});
}
// card tilt (pointer fine only)
if(matchMedia("(hover:hover)").matches){const lic=$("#license");const st=$(".license-stage");if(lic&&st){st.addEventListener("pointermove",e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;lic.style.transform=`rotateY(${x*14}deg) rotateX(${-y*12}deg) rotate(1deg)`});st.addEventListener("pointerleave",()=>lic.style.transform="")}}

// quote form -> WhatsApp (opens only when the visitor submits)
const WA="919989724320";
$("#qform")?.addEventListener("submit",e=>{e.preventDefault();
 const v=id=>$("#"+id).value.trim(),name=v("f-name"),note=$("#fnote");
 $("#f-name").parentElement.classList.toggle("bad",!name);
 if(!name){note.textContent="Please add your name so we know who to reply to.";note.classList.add("err");$("#f-name").focus();return}
 note.classList.remove("err");note.textContent="Opening WhatsApp with your details filled in.";
 const lines=[`Hi ImportNow, I'd like a sourcing quote.`,`Name: ${name}`,v("f-city")&&`City: ${v("f-city")}`,`Interested in: ${$("#f-cat").value}`,v("f-qty")&&`Quantity: ${v("f-qty")}`,`Budget: ${$("#f-budget").value}`,v("f-msg")&&`Details: ${v("f-msg")}`].filter(Boolean);
 window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`,"_blank","noopener");
});
