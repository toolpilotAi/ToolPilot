const tools = [
 {name:"Elementor",category:"Design",icon:"E",desc:"A visual WordPress website builder for designing and managing websites.",tags:"wordpress website builder web design landing pages",url:"https://elementor.com/",affiliateUrl:"https://be.elementor.com/visit/?bta=233188&brand=elementor",infoUrl:"elementor.html"},
 {name:"Buildy.ai",category:"AI",icon:"B",desc:"An AI-powered builder for creating websites and apps.",tags:"website builder app builder no code",url:"https://www.buildy.ai/",affiliateUrl:"https://www.buildy.ai/?aff=WEHWzVegiuPt",infoUrl:"buildy.html"},
 {name:"ChatGPT",category:"AI",icon:"AI",desc:"An AI assistant for brainstorming, explanations, drafting and everyday problem-solving.",tags:"assistant writing research learning",url:"https://chatgpt.com/"},
 {name:"Google Gemini",category:"AI",icon:"G",desc:"Google's AI assistant for asking questions, exploring ideas and working across supported Google services.",tags:"assistant research google",url:"https://gemini.google.com/"},
 {name:"Claude",category:"AI",icon:"C",desc:"An AI assistant useful for writing, analysis, coding help and working through complex questions.",tags:"assistant writing analysis coding",url:"https://claude.ai/"},
 {name:"Perplexity",category:"AI",icon:"P",desc:"An answer engine designed to help explore questions and discover information with source links.",tags:"research search answers",url:"https://www.perplexity.ai/"},
 {name:"Grammarly",category:"Writing",icon:"Gr",desc:"Writing assistance for clarity, spelling, grammar and tone across supported apps.",tags:"grammar spelling editing",url:"https://www.grammarly.com/"},
 {name:"LanguageTool",category:"Writing",icon:"LT",desc:"A writing checker for spelling, grammar and style in multiple languages.",tags:"grammar spelling proofreading",url:"https://languagetool.org/"},
 {name:"Canva",category:"Design",icon:"Ca",desc:"A visual design platform for presentations, posters, social graphics and other creative work.",tags:"design graphics presentations",url:"https://www.canva.com/"},
 {name:"Adobe Express",category:"Design",icon:"Ae",desc:"A design and content creation app for graphics, short videos, flyers and social content.",tags:"design graphics video",url:"https://www.adobe.com/express/"},
 {name:"Figma",category:"Design",icon:"F",desc:"A collaborative interface design and prototyping platform used for websites and apps.",tags:"ui ux prototype website",url:"https://www.figma.com/"},
 {name:"Photopea",category:"Design",icon:"Ph",desc:"A browser-based image editor that supports many common graphics file formats.",tags:"photo image editor",url:"https://www.photopea.com/"},
 {name:"CapCut",category:"Video",icon:"CC",desc:"A video editor with tools for trimming, captions, effects and social video creation.",tags:"video editing captions shorts",url:"https://www.capcut.com/"},
 {name:"Clipchamp",category:"Video",icon:"Cl",desc:"A browser-friendly video editor for assembling clips, adding text and exporting videos.",tags:"video editing microsoft",url:"https://clipchamp.com/"},
 {name:"Descript",category:"Video",icon:"D",desc:"An audio and video editor with text-based editing and creator-focused workflows.",tags:"video audio podcast editing transcription captions screen recording",url:"https://www.descript.com/",affiliateUrl:"https://get.descript.com/co6mrqjlq2zf",infoUrl:"descript.html"},
 {name:"Fliki",category:"Video",icon:"F",desc:"An AI-powered tool for turning text into videos with voiceovers.",tags:"video text to video ai voiceover",url:"https://fliki.ai/",affiliateUrl:"https://fliki.ai/?via=toolpilot",infoUrl:"fliki.html"},
 {name:"Notion",category:"Productivity",icon:"N",desc:"A flexible workspace for notes, documents, projects and team knowledge.",tags:"notes workspace planning",url:"https://www.notion.com/"},
 {name:"Trello",category:"Productivity",icon:"T",desc:"A visual project management tool that organizes tasks into boards, lists and cards.",tags:"tasks project management kanban",url:"https://trello.com/"},
 {name:"Todoist",category:"Productivity",icon:"✓",desc:"A task manager for capturing to-dos, setting due dates and organizing projects.",tags:"tasks to do planner",url:"https://todoist.com/"},
 {name:"Google Docs",category:"Productivity",icon:"D",desc:"An online document editor for writing and collaborating on documents.",tags:"documents writing collaboration",url:"https://docs.google.com/"},
 {name:"GitHub",category:"Coding",icon:"GH",desc:"A platform for hosting code, tracking changes and collaborating on software projects.",tags:"code repository developer",url:"https://github.com/"},
 {name:"Visual Studio Code",category:"Coding",icon:"VS",desc:"A source-code editor with extensions, debugging and support for many programming languages.",tags:"code editor programming",url:"https://code.visualstudio.com/"},
 {name:"Replit",category:"Coding",icon:"R",desc:"An online development environment for writing, running and sharing code projects.",tags:"coding online ide programming",url:"https://replit.com/"},
 {name:"Metricool",category:"Marketing",icon:"M",desc:"A social media management platform for planning, publishing and analysing content.",tags:"social media marketing scheduling analytics",url:"https://www.metricool.com/",affiliateUrl:"https://i.mtr.cool/tool",infoUrl:"metricool.html",couponCode:"TOOLPILOT100"},
 {name:"systeme.io",category:"Marketing",icon:"S",desc:"An all-in-one platform for building websites, email campaigns, sales funnels and online courses.",tags:"email marketing sales funnels website builder automation online courses",url:"https://systeme.io/",affiliateUrl:"https://systeme.io/?sa=sa02879939632c0049efdc98cac8d881f888ed3c81",infoUrl:"systemeio.html"},
 {name:"Hostinger",category:"Website",icon:"H",desc:"Website hosting and domain services. Use coupon code TOOLPILOT2012 at checkout where eligible.",tags:"web hosting wordpress hosting domains website builder server",url:"https://www.hostinger.com/",affiliateUrl:"https://www.hostg.xyz/aff_c?offer_id=815&aff_id=251233&url_id=5282",infoUrl:"hostinger.html",couponCode:"TOOLPILOT2012"}
];
const grid=document.getElementById("toolGrid");
const search=document.getElementById("searchInput");
const filters=document.getElementById("filters");
const empty=document.getElementById("emptyState");
const count=document.getElementById("resultCount");
let category="All";
// Match everyday task descriptions, including common Hinglish phrasing, to relevant tools.
const searchIntents=[
 {match:/\\b(hosting|web hosting|server|website speed|domain name)\\b/i,tools:["Hostinger"],terms:["hosting","domain","server"]},
 {match:/\\b(wordpress|elementor|page builder|landing page)\\b/i,tools:["Elementor","Hostinger"],terms:["wordpress","landing pages","website builder"]},
 {match:/\\b(app|mobile app|application)\\b|app.{0,12}(bna|bana|create|build)/i,tools:["Buildy.ai"],terms:["app builder","no code","app"]},
 {match:/\\b(email marketing|email campaign|newsletter|mailing list|sales funnel|funnel|online course|automation)\\b/i,tools:["systeme.io"],terms:["email marketing","sales funnel","automation","online courses"]},
 {match:/\\b(instagram|social media|socials|facebook|content calendar|post schedule)\\b|followers|engagement|social.{0,12}(manage|grow|schedule)/i,tools:["Metricool","Canva"],terms:["social media","analytics","scheduling","content planning","graphics"]},
 {match:/\\b(video|reel|shorts|youtube|voiceover|text to video)\\b|video.{0,12}(bna|bana|create|edit)|(?:bna|bana|create|edit).{0,12}video/i,tools:["Fliki","CapCut","Clipchamp","Descript"],terms:["video","text to video","voiceover","video editing","captions"]},
 {match:/\\b(logo|poster|thumbnail|presentation|graphic|design|banner|social post)\\b|design.{0,12}(bna|bana|create)/i,tools:["Canva","Adobe Express","Figma"],terms:["design","graphics","presentations","prototype"]},
 {match:/\\b(website|web site|webpage|web page|site|domain)\\b|website.{0,18}(bna|bana|banan|create|build|make)|(?:bna|bana|banan|create|build|make).{0,18}website/i,tools:["Hostinger","Elementor","Buildy.ai","systeme.io"],terms:["website","website builder","domain","landing page","no code","online store"]}
];
const stopWords=new Set(["i","me","my","mujhe","hai","h","ke","liye","a","an","the","to","ka","ki","karo","karna","chahiye","please","want","need","make","create","build"]);
function getSearchScore(t,q){
 if(!q)return 1;
 const corpus=[t.name,t.category,t.desc,t.tags,t.searchAliases||""].join(" ").toLowerCase();
 let score=corpus.includes(q)?20:0;
 const words=q.split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stopWords.has(w));
 for(const word of words)if(corpus.includes(word))score+=3;
 const matchedIntent=searchIntents.find(intent=>intent.match.test(q));
 if(matchedIntent){
  if(matchedIntent.tools.includes(t.name))score+=40;
  else if(matchedIntent.terms.some(term=>corpus.includes(term)))score+=4;
 }
 return score;
}
function getFallbackTools(q){
 const words=q.split(/[^a-z0-9]+/).filter(w=>w.length>2&&!stopWords.has(w));
 return tools.map(t=>{
  const corpus=[t.name,t.category,t.desc,t.tags,t.searchAliases||""].join(" ").toLowerCase();
  const overlap=words.filter(w=>corpus.includes(w)).length;
  const categoryHit=words.some(w=>t.category.toLowerCase().includes(w));
  return {...t,_fallbackScore:overlap*2+(categoryHit?2:0)};
 }).filter(t=>t._fallbackScore>0&&(category==="All"||t.category===category)).sort((a,b)=>b._fallbackScore-a._fallbackScore).slice(0,4);
}
function render(){
 const q=(search.value||"").trim().toLowerCase();
 const ranked=tools.map(t=>({...t,_score:getSearchScore(t,q)}))
  .filter(t=>(category==="All"||t.category===category) && (!q||t._score>0))
  .sort((a,b)=>b._score-a._score);
 const exact=ranked.filter(t=>t._score>=20);
 const relevant=ranked.filter(t=>t._score>0&&t._score<20);
 let shown=ranked;
 let notice="";
 if(q&&ranked.length===0){
  const fallback=getFallbackTools(q);
  if(fallback.length){
   shown=fallback;
   notice='<p class="search-feedback">No exact match found. These tools may be related to your search:</p>';
  }else{
   shown=[];
   notice='<p class="search-feedback">No matching tool found yet. Try a tool name, category, or describe what you want to do.</p>';
  }
 }else if(q&&exact.length===0&&relevant.length){
  notice='<p class="search-feedback">Showing tools related to what you described:</p>';
 }
 grid.innerHTML=notice+shown.map(t=>`<article class="tool-card"><div class="tool-card-top"><span class="tool-icon">${t.icon}</span><span class="tool-category">${t.category}</span></div><h3>${t.name}</h3><p>${t.desc}</p><div class="tool-card-bottom"><span>${t.affiliateUrl?'<span class="partner-label">Partner link</span>':"Official website"}</span><a class="tool-visit" href="${t.infoUrl||t.affiliateUrl||t.url}" ${t.infoUrl?"":"target=\"_blank\""} rel="${t.infoUrl?"noopener noreferrer":t.affiliateUrl?"sponsored noopener noreferrer":"noopener noreferrer"}" aria-label="${t.infoUrl?"Read ToolPilot guide for":"Visit"} ${t.name}">${t.infoUrl?"Read guide ↗":t.affiliateUrl?"Explore tool ↗":"Visit official site ↗"}</a></div></article>`).join("");
 count.textContent=`${shown.length} ${shown.length===1?"tool":"tools"}`;
 empty.hidden=shown.length!==0;
}
filters.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;category=b.dataset.category;filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));render()});
search.addEventListener("input",render);
document.getElementById("resetFilters").addEventListener("click",()=>{category="All";search.value="";filters.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));render()});
const menu=document.getElementById("menuToggle"),nav=document.getElementById("mainNav");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
document.getElementById("year").textContent=new Date().getFullYear();
render();

// Keyboard shortcut: press / to focus the directory search.
document.addEventListener("keydown",e=>{if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();search.focus();}});
