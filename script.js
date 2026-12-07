(() => {
  "use strict";
  const root = document.documentElement;
  const button = document.getElementById("theme");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  function applyTheme(value) {
    root.dataset.theme = value;
    button.setAttribute("aria-label", value === "dark" ? "Switch to light mode" : "Switch to dark mode");
    themeColor.content = value === "dark" ? "#0b101b" : "#eef2f7";
  }
  let saved;
  try { saved = localStorage.getItem("sujit-portfolio-theme"); } catch {}
  applyTheme(saved === "light" ? "light" : "dark");
  button.addEventListener("click", () => {
    const value = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(value);
    try { localStorage.setItem("sujit-portfolio-theme", value); } catch {}
  });
  const menu = document.getElementById("menu");
  const navigation = document.getElementById("navigation");
  function setOpen(value) {
    navigation.classList.toggle("open", value);
    menu.setAttribute("aria-expanded", String(value));
  }
  menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
  navigation.addEventListener("click", event => { if (event.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") { setOpen(false); menu.focus(); } });
  document.addEventListener("click", event => { if (!navigation.contains(event.target) && !menu.contains(event.target)) setOpen(false); });
  document.getElementById("year").textContent = new Date().getFullYear();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("reveal"); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".project,.skill,.journey").forEach(el => observer.observe(el));
  }

const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const roles=["Aspiring Data Scientist","Data Analytics Learner","Python Developer in Training","AI / ML Enthusiast"];
let ri=0;if(!reduced)setInterval(()=>{if(!document.hidden)document.getElementById("rotating-role").textContent=roles[++ri%roles.length];},3500);
const links=[...navigation.querySelectorAll("a[href^='#']")],progress=document.getElementById("reading-progress");let pending=false;
function scrollUpdate(){pending=false;progress.style.transform="scaleX("+Math.min(1,Math.max(0,scrollY/Math.max(1,root.scrollHeight-innerHeight)))+")";let current="";links.forEach(a=>{const el=document.querySelector(a.getAttribute("href"));if(el&&el.getBoundingClientRect().top<=155)current=a.getAttribute("href");});links.forEach(a=>{if(a.getAttribute("href")===current)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}
addEventListener("scroll",()=>{if(!pending){pending=true;requestAnimationFrame(scrollUpdate);}},{passive:true});scrollUpdate();
const filters=[...document.querySelectorAll("[data-filter]")];filters.forEach(b=>b.addEventListener("click",()=>{filters.forEach(x=>x.setAttribute("aria-pressed",String(x===b)));document.querySelectorAll("[data-category]").forEach(el=>{el.hidden=b.dataset.filter!=="all"&&el.dataset.category!==b.dataset.filter;});}));
const copy=document.getElementById("copy-email");if(copy)copy.addEventListener("click",async()=>{const status=document.getElementById("copy-status");try{await navigator.clipboard.writeText("sujitmoharkar0070@gmail.com");status.textContent="Email copied.";}catch{status.textContent="Copy unavailable. Use the email link.";}});
const commands={help:"Available: whoami, skills, projects, contact, clear",whoami:"Sujit Moharkar — B.E. AI & Data Science | SPPU | Class of 2027",skills:"Python, SQL, Pandas, NumPy, scikit-learn. Learning Excel, Power BI and model evaluation.",projects:"MeetMind AI | DecisionLens AI | SQL analytics starter | Data Science Practice | Snaxora",contact:"Email: sujitmoharkar0070@gmail.com | GitHub: github.com/sujit3233",clear:""};
const output=document.getElementById("terminal-output"),input=document.getElementById("terminal-input");
function run(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;output.textContent=cmd==="clear"?"":"$ "+cmd+"\n"+(Object.prototype.hasOwnProperty.call(commands,cmd)?commands[cmd]:"Unknown command. Type help.");input.value="";}
document.getElementById("terminal-form").addEventListener("submit",e=>{e.preventDefault();run(input.value);});document.querySelectorAll("[data-command]").forEach(b=>b.addEventListener("click",()=>run(b.dataset.command)));
async function loadGithub(){const status=document.getElementById("github-status");try{const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),7000);try{const profile=await fetch("https://api.github.com/users/sujit3233",{signal:controller.signal});if(!profile.ok)throw Error();const p=await profile.json();if(typeof p.public_repos!=="number")throw Error();document.getElementById("repo-count").textContent=p.public_repos;const response=await fetch("https://api.github.com/users/sujit3233/repos?sort=updated&per_page=100",{signal:controller.signal});if(!response.ok)throw Error();const repos=await response.json();if(!Array.isArray(repos))throw Error();document.getElementById("repo-langs").textContent=new Set(repos.map(r=>r.language).filter(Boolean)).size+(p.public_repos>repos.length?"+":"");const items=repos.slice(0,4).map(r=>{const a=document.createElement("a");a.href="https://github.com/sujit3233/"+encodeURIComponent(r.name);a.textContent=r.name+" ↗";const date=document.createElement("small");date.textContent=r.updated_at?new Date(r.updated_at).toLocaleDateString():"";a.append(date);return a;});if(items.length)document.getElementById("recent-repos").replaceChildren(...items);status.textContent="Live public GitHub data · repository update dates.";}finally{clearTimeout(timer);}}catch{status.textContent="Live GitHub data unavailable. Direct links are still available.";}}
if("IntersectionObserver" in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();loadGithub();}},{rootMargin:"150px"});observer.observe(document.getElementById("activity"));}else loadGithub();
})();