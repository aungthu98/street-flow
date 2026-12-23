const cfg=window.STREETFLOW_CONFIG||{};
const ready=cfg.supabaseUrl&&!cfg.supabaseUrl.includes("YOUR_")&&cfg.supabaseAnonKey&&!cfg.supabaseAnonKey.includes("YOUR_");
const db=ready?window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey):null;
let lang=localStorage.getItem("streetflow-language")||"en";
const root=document.getElementById("article-root");
const id=new URLSearchParams(location.search).get("id");

function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function val(s,k){
 if(k==="body_html"){
   return lang==="mm"
     ? (s.body_html_mm || s.body_html || "")
     : (s.body_html || s.body_html_mm || "");
 }
 return lang==="mm"
   ? (s[k+"_mm"] || s[k] || "")
   : (s[k] || "");
}
function renderBody(raw){
 const body=String(raw??"").trim();
 if(!body)return "";

 // Preserve existing HTML formatting
 if(/<(p|div|h[1-6]|ul|ol|blockquote|br)\b/i.test(body)){
   return body;
 }

 // Convert plain text into separate paragraphs
 return body
   .split(/\r?\n\s*\r?\n/)
   .filter(p=>p.trim())
   .map(p=>`<p>${esc(p.trim()).replace(/\r?\n/g,"<br>")}</p>`)
   .join("\n");
}
function setLanguageButton(){const b=document.getElementById("language-toggle");if(b)b.textContent=lang==="en"?"မြန်မာ / EN":"EN / မြန်မာ";document.body.classList.toggle("mm",lang==="mm")}
async function run(){
 setLanguageButton();
 if(!db||!id){root.innerHTML='<div class="article-message wrap"><p class="empty">Story unavailable. Please connect the site to Supabase or return to the homepage.</p><a class="back" href="index.html#latest">← BACK TO THE FEED</a></div>';return}
 const {data:s,error}=await db.from("articles").select("*").eq("id",id).eq("published",true).single();
 if(error||!s){root.innerHTML='<div class="article-message wrap"><p class="empty">This story could not be found.</p><a class="back" href="index.html#latest">← BACK TO THE FEED</a></div>';return}
 const title=val(s,"title"), excerpt=val(s,"excerpt");
 document.title=title+" — STREET FLOW";
 root.innerHTML=`
  <div class="article-top-band"><div class="wrap article-top-band-inner"><span>STREET FLOW / JOURNAL</span><span>INDEPENDENT THOUGHTS · UNFILTERED CULTURE</span></div></div>
  <article class="article-layout">
   <div class="article-main">
    <a class="back article-back" href="index.html#latest">← BACK TO THE FEED</a>
    <div class="article-meta"><span>${esc((s.category||"STORY").toUpperCase())}</span><span>${esc(s.published_at||"")}</span>${s.read_time?`<span>${esc(s.read_time)}</span>`:""}</div>
    <h1 class="article-title">${esc(title)}</h1>
    ${excerpt?`<p class="article-deck">${esc(excerpt)}</p>`:""}
    ${s.cover_url?`<figure class="article-figure"><img class="article-cover" src="${esc(s.cover_url)}" alt=""><figcaption>STREET FLOW · ${esc((s.category||"CULTURE").toUpperCase())}</figcaption></figure>`:""}
    <div class="article-content">${renderBody(val(s,"body_html"))}</div>
    <div class="article-endmark"><span>SF</span><span>END OF STORY · KEEP THE CULTURE MOVING</span></div>
    <a class="back article-more" href="index.html#latest">← MORE STORIES</a>
   </div>
   <aside class="article-rail"><div class="rail-card"><span class="rail-index">SF / 001</span><img src="assets/street-flow-logo.webp" alt="STREET FLOW"><p>FROM THE BLOCK.<br>FOR THE CULTURE.</p><span class="rail-rule"></span><small>HIP HOP · MUSIC · FILM · CULTURE</small></div></aside>
  </article>`;
}
document.getElementById("language-toggle")?.addEventListener("click",()=>{lang=lang==="en"?"mm":"en";localStorage.setItem("streetflow-language",lang);run()});
document.querySelector(".nav-toggle")?.addEventListener("click",()=>{const n=document.querySelector(".nav");const open=n.classList.toggle("open");document.querySelector(".nav-toggle").setAttribute("aria-expanded",String(open))});
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
run();
