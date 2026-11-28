/* Blog list + article view. Routing is hash based: blog.html#slug opens an article. */
(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const fmt=d=>new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
const cats=["All",...new Set(POSTS.map(p=>p.cat))];
let cat="All";
function chips(){$("#chips").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");}
function grid(){$("#grid").innerHTML=POSTS.filter(p=>cat==="All"||p.cat===cat).map(window.postCard).join("");document.querySelectorAll("#grid .rv").forEach(e=>e.classList.add("show"));}
$("#chips").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;cat=b.dataset.c;chips();grid();});
function route(){
  const slug=decodeURIComponent(location.hash.slice(1));
  const p=POSTS.find(x=>x.slug===slug);
  const art=$("#art");
  $("#bh").hidden=$("#list").hidden=!!p;art.hidden=!p;
  if(!p){document.title="Import guides | ImportNow (recreation)";window.scrollTo(0,0);return;}
  document.title=p.title+" | ImportNow";
  art.innerHTML=`<article class="article"><a class="back" href="blog.html">← All articles</a><span class="chip">${esc(p.cat)}</span><h1>${esc(p.title)}</h1><div class="meta">${fmt(p.date)} · ${p.mins} min read</div><div class="prose">${p.body}</div><div class="cta-box"><h3>Want us to handle this for you?</h3><p>Tell us what you want to import and we will reply with a clear plan and quote.</p><a class="btn btn-primary" href="index.html#contact">Get a free quote</a></div></article>`;
  window.scrollTo(0,0);
}
chips();grid();route();addEventListener("hashchange",route);
})();
