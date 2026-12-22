const cfg = window.STREETFLOW_CONFIG || {};
const ready = cfg.supabaseUrl && cfg.supabaseAnonKey &&
  !cfg.supabaseUrl.includes("YOUR_") && !cfg.supabaseAnonKey.includes("YOUR_");
const db = ready ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey) : null;
let allStories = [], category = "All", language = localStorage.getItem("streetflow-language") || "en";

const copy = {
 en:{latest:"LATEST",categories:"CATEGORIES",about:"ABOUT",heroKicker:"NO FILTER. NO FOLLOWING. JUST CULTURE.",heroDesc:"Independent perspectives on hip-hop, music, film and the culture that moves us.",explore:"EXPLORE THE STORIES",latestStories:"LATEST STORIES",fresh:"FRESH PERSPECTIVES.<br>REAL CULTURE.",manifesto:"We document the sound, the stories and the ideas shaping culture — from the underground to the mainstream, and everything in between."},
 mm:{latest:"နောက်ဆုံးရ",categories:"အမျိုးအစားများ",about:"အကြောင်း",heroKicker:"အတုအယောင်မရှိ။ ယဉ်ကျေးမှုအစစ်အမှန်။",heroDesc:"ဟစ်ဟော့ပ်၊ ဂီတ၊ ရုပ်ရှင်နဲ့ ယဉ်ကျေးမှုအကြောင်း လွတ်လပ်တဲ့အမြင်များ။",explore:"ဆောင်းပါးများဖတ်ရှုရန်",latestStories:"နောက်ဆုံးရဆောင်းပါးများ",fresh:"အမြင်သစ်များ။<br>ယဉ်ကျေးမှုအစစ်အမှန်။",manifesto:"မြေအောက်ဂီတလှုပ်ရှားမှုမှ လူကြိုက်များယဉ်ကျေးမှုအထိ အသံများ၊ ဇာတ်လမ်းများနဲ့ အတွေးအခေါ်များကို မှတ်တမ်းတင်ထားပါတယ်။"}
};
function applyLanguage(){
 document.body.classList.toggle("mm",language==="mm");
 document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(copy[language][k])el.innerHTML=copy[language][k]});
 const b=document.getElementById("language-toggle");if(b)b.textContent=language==="en"?"မြန်မာ / EN":"EN / မြန်မာ";
 renderStories();
}
function storyText(s,field){return language==="mm"?(s[field+"_mm"]||s[field]||""):(s[field]||"")}
function escapeHTML(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderStories(){
 const grid=document.getElementById("story-grid");if(!grid)return;
 const term=(document.getElementById("search")?.value||"").toLowerCase();
 const rows=allStories.filter(s=>(category==="All"||s.category===category)&&
   [s.title,s.title_mm,s.excerpt,s.excerpt_mm,s.category].join(" ").toLowerCase().includes(term));
 grid.innerHTML=rows.length?rows.map((s,i)=>`<article class="story-card ${i===0?"story-card-featured":""}">
  <a class="story-cover-link" href="article.html?id=${encodeURIComponent(s.id)}" aria-label="${escapeHTML(storyText(s,"title"))}">
    <div class="story-cover">${s.cover_url?`<img loading="lazy" src="${escapeHTML(s.cover_url)}" alt="">`:`<span class="cover-mark">SF.</span>`}<span class="cover-stamp">STREET FLOW / ${String(i+1).padStart(2,"0")}</span></div>
  </a>
  <div class="story-card-copy">
    <div class="story-meta"><span class="cat">${escapeHTML((s.category||"STORY").toUpperCase())}</span><span>${escapeHTML(s.published_at||"")}</span>${s.read_time?`<span>${escapeHTML(s.read_time)}</span>`:""}</div>
    <h3><a href="article.html?id=${encodeURIComponent(s.id)}">${escapeHTML(storyText(s,"title"))}</a></h3>
    <p>${escapeHTML(storyText(s,"excerpt"))}</p><a class="read" href="article.html?id=${encodeURIComponent(s.id)}">${language==="mm"?"ဆက်လက်ဖတ်ရှုရန် ↗":"READ THE STORY ↗"}</a>
  </div>
 </article>`).join(""):`<p class="empty">${ready?"NO STORIES FOUND.":"Connect Supabase to load your published stories. See README.md for setup."}</p>`;
}
async function loadStories(){
 if(!db){allStories=[];renderStories();return}
 const {data,error}=await db.from("articles").select("*").eq("published",true).order("created_at",{ascending:false});
 if(error){document.getElementById("story-grid").innerHTML='<p class="empty">Could not load stories. Check your Supabase setup.</p>';return}
 allStories=data||[];renderStories();
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active")?.classList.remove("active");b.classList.add("active");category=b.dataset.category;renderStories()}));
document.getElementById("search")?.addEventListener("input",renderStories);
document.getElementById("language-toggle")?.addEventListener("click",()=>{language=language==="en"?"mm":"en";localStorage.setItem("streetflow-language",language);applyLanguage()});
document.querySelector(".nav-toggle")?.addEventListener("click",()=>{const n=document.querySelector(".nav");const open=n.classList.toggle("open");document.querySelector(".nav-toggle").setAttribute("aria-expanded",String(open))});
document.getElementById("year").textContent=new Date().getFullYear();applyLanguage();loadStories();