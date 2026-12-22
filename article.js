const cfg=window.STREETFLOW_CONFIG||{};const ready=cfg.supabaseUrl&&!cfg.supabaseUrl.includes("YOUR_")&&cfg.supabaseAnonKey&&!cfg.supabaseAnonKey.includes("YOUR_");const db=ready?window.supabase.createClient(cfg.supabaseUrl,cfg.supabaseAnonKey):null;let lang=localStorage.getItem("streetflow-language")||"en";
const root=document.getElementById("article-root");const id=new URLSearchParams(location.search).get("id");
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function val(s,k){return lang==="mm"?(s[k+"_mm"]||s[k]||""):(s[k]||"")}
async function run(){if(!db||!id){root.innerHTML='<p class="empty">Story unavailable. Please connect the site to Supabase or return to the homepage.</p>';return}
 const {data:s,error}=await db.from("articles").select("*").eq("id",id).eq("published",true).single();
 if(error||!s){root.innerHTML='<p class="empty">This story could not be found.</p>';return}
 document.title=val(s,"title")+" — STREET FLOW";
 root.innerHTML=`<a class="back" href="index.html#latest">← BACK TO THE FEED</a><div class="article-meta"><span>${esc(s.category||"STORY").toUpperCase()}</span><span>${esc(s.published_at||"")}</span><span>${esc(s.read_time||"")}</span></div><h1 class="article-title">${esc(val(s,"title"))}</h1><p class="article-deck">${esc(val(s,"excerpt"))}</p>${s.cover_url?`<img class="article-cover" src="${esc(s.cover_url)}" alt="">`:""}<div class="article-content">${val(s,"body_html")||""}</div><p style="margin-top:50px"><a class="back" href="index.html">← MORE STORIES</a></p>`;
 if(lang==="mm")document.body.classList.add("mm");
}
document.getElementById("language-toggle")?.addEventListener("click",()=>{lang=lang==="en"?"mm":"en";localStorage.setItem("streetflow-language",lang);run()});run();