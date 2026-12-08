const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$("#y").textContent = new Date().getFullYear();
const root = document.documentElement;
let dark = true;
try { const s = localStorage.getItem("th"); if (s) dark = s === "dark" } catch { }
function setTheme(d) { dark = d; root.dataset.theme = d ? "dark" : "light"; const b = $("#th"); b.textContent = d ? "☀" : "☾"; b.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme"); try { localStorage.setItem("th", d ? "dark" : "light") } catch { } }
setTheme(dark);
$("#th").onclick = () => { root.classList.add("tt"); setTheme(!dark); setTimeout(() => root.classList.remove("tt"), 500) };
$$("main section h2").forEach(h => h.dataset.e = ({ skills: "What I know", education: "My studies", projects: "What I built", contact: "Say hello" })[h.closest("section").id] || "");
$("#burger").onclick = e => { const o = $("#menu").classList.toggle("open"); e.currentTarget.setAttribute("aria-expanded", o) };
$("#menu").onclick = e => { if (e.target.tagName === "A") $("#menu").classList.remove("open") };
const roles = ["I’m a Tech Enthusiast", "and Full - Stack Web Developer"]; let ri = 0, ci = 0, del = false;
(function t() {
    const w = roles[ri]; ci += del ? -1 : 1; $("#role").textContent = w.slice(0, ci); let d = del ? 45 : 90;
    if (!del && ci === w.length) { del = true; d = 1300 } else if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length; d = 350 } setTimeout(t, d)
})();
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const x = e.target; x.classList.add("in"); setTimeout(() => { x.classList.add("done"); x.style.transitionDelay = "0s" }, 1000); io.unobserve(x) } }), { threshold: .15 });
$$(".rv").forEach(r => io.observe(r));
const nio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id)) }), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => nio.observe(s));
$("#form").onsubmit = async e => {
    e.preventDefault(); const f = e.target; let ok = true;
    const rules = { name: v => v.trim().length > 1 || "Please enter your name.", email: v => /^\S+@\S+\.\S+$/.test(v) || "Please enter a valid email.", message: v => v.trim().length > 4 || "Please type your message." };
    for (const k in rules) { const x = f.elements[k], r = rules[k](x.value); x.nextElementSibling.textContent = r === true ? "" : r; if (r !== true) ok = false }
    if (!ok) return;
    const btn = f.querySelector("button[type=submit]"), box = $("#ok"); btn.disabled = true; btn.textContent = "Sending...";
    try {
        const r = await fetch(f.action, { method: "POST", body: new FormData(f) }); const j = await r.json();
        if (!j.success) throw new Error("failed"); f.reset(); box.textContent = "Your message is sent. Thank you!"
    }
    catch (err) { box.textContent = "Sorry, the message could not be sent. Please email me directly." }
    box.classList.add("show"); btn.disabled = false; btn.textContent = "Send message"; setTimeout(() => box.classList.remove("show"), 6000)
};
const IMG = { Python: "images/python.png", C: "images/c.png", "C++": "images/cpp.png", Java: "images/java.svg", HTML: "images/html.png", CSS: "images/css.png", JavaScript: "images/js1.png",  SQLite: "https://cdn.simpleicons.org/sqlite/003B57"};
const AB = { "Responsive Web Design": "RWD", Django: "Dj", "Node.js": "No", "Express.js": "Ex", MongoDB: "Mo", PostgreSQL: "Pg", "API Integration": "API", "Material-UI": "MUI", Git: "Git", GitHub: "GH" };
const SV = {
    Django: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#092E20"/><text x="20" y="27" font-size="18" font-family="Poppins,Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">dj</text></svg>`,
    "Django Templates": `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#092E20"/><text x="20" y="26" font-family="Poppins,Arial,sans-serif" font-weight="700" font-size="15" text-anchor="middle" fill="#44B78B">{%</text></svg>`,
    "Node.js": `<svg viewBox="0 0 40 40"><path d="M20 3l14 8v18l-14 8-14-8V11z" fill="#539E43"/><text x="20" y="25" font-size="11" font-family="Poppins,Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">JS</text></svg>`,
    "Express.js": `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#3d3d3d"/><text x="20" y="27" font-size="17" font-family="Poppins,Arial,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">ex</text></svg>`,
    MongoDB: `<svg viewBox="0 0 40 40"><path d="M20 3c6 7 9 12 9 19a9 9 0 0 1-18 0c0-7 3-12 9-19z" fill="#47A248"/><path d="M20 13v17" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
    PostgreSQL: `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#336791"/><ellipse cx="20" cy="12" rx="9" ry="3.5" fill="none" stroke="#fff" stroke-width="2"/><path d="M11 12v16c0 2 4 3.5 9 3.5s9-1.5 9-3.5V12M11 20c0 2 4 3.5 9 3.5s9-1.5 9-3.5" fill="none" stroke="#fff" stroke-width="2"/></svg>`,
    "API Integration": `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0d9488"/><circle cx="10" cy="20" r="4" fill="#fff"/><circle cx="30" cy="20" r="4" fill="#fff"/><path d="M14 20h11" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M21 16l4 4-4 4" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "Material-UI": `<svg viewBox="0 0 40 40"><path d="M6 28V12l14 9 14-9v16" fill="none" stroke="#007FFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    "Responsive Web Design": `<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#7c3aed"/><rect x="7" y="10" width="20" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M13 28h8M17 24v4" stroke="#fff" stroke-width="2" stroke-linecap="round"/><rect x="25" y="17" width="9" height="14" rx="2" fill="#7c3aed" stroke="#fff" stroke-width="2"/></svg>`,
    Git: `<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" rx="5" transform="rotate(45 20 20)" fill="#F05033"/><g stroke="#fff" stroke-width="2.4" fill="#fff"><path d="M16 14v12M16 20l8-4" fill="none"/><circle cx="16" cy="14" r="2.8"/><circle cx="16" cy="26" r="2.8"/><circle cx="24" cy="16" r="2.8"/></g></svg>`,
    GitHub: `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>`
};
const S = [["{ }", "Programming Languages", "Languages I use to solve problems and build things.", ["Python", "C", "C++", "Java"]],
["&lt;/&gt;", "Frontend Development", "Building fast, responsive interfaces people enjoy using.", ["HTML", "CSS", "JavaScript", "Django Templates", "Responsive Web Design"]], ["⚙", "Backend Development", "Server-side logic, routes and APIs.", ["Django", "Node.js", "Express.js"]],
["▤", "Database Management", "Storing, organising and querying data.", ["MongoDB", "PostgreSQL", "SQLite"]],["◈", "Web Technologies", "Connecting services and building interfaces faster.", ["API Integration", "Material-UI"]],
["⌘", "Development Tools", "Version control to track and manage my code.", ["Git", "GitHub"]]];
$("#tabs").innerHTML = S.map((s, i) => `<button role="tab" aria-selected="${!i}" data-i="${i}"><span class="ico" aria-hidden="true">${s[0]}</span>${s[1]}</button>`).join("");
function pane(i) { const s = S[i]; $("#pane").innerHTML = `<h3>${s[1]}</h3><p>${s[2]}</p><div class="tech">${s[3].map((n, k) => `<div class="tc" style="--i:${k}">${IMG[n] ? `<img src="${IMG[n]}" alt="">` : SV[n] ? `<span class="sv" aria-hidden="true">${SV[n]}</span>` : `<u aria-hidden="true">${AB[n]}</u>`}${n}</div>`).join("")}</div>` }
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (!b) return; $$("#tabs button").forEach(x => x.setAttribute("aria-selected", x === b)); pane(b.dataset.i) }; pane(0);
$$(".rv").forEach(r => { if (!r.classList.contains("in")) io.observe(r) });
const PJ = [["Weather Widget", "Search any city and see its current weather and it's TimeZone. The page background changes with the conditions, so you can feel the weather at a glance.", ["HTML", "CSS", "JavaScript"], "https://weathercast-vm.netlify.app/"],
["E-Commerce", "Re-SHARE is a web-based platform designed to connect students for buying and selling used academic books at affordable prices. Users can browse books across academic categories, while sellers can create listings and upload book cover images.", ["HTML", "CSS", "JavaScript"], "https://re-share.onrender.com/"],
["TwinCare", "TwinCare is an intelligent health prediction system that uses machine learning to identify potential risks of heart disease, diabetes, and hypertension. It offers personalized health suggestions and a What-If analysis feature that allows users to explore how lifestyle changes can influence their health risks.", ["HTML","django template","CSS", "JavaScript", "Python"], "https://twincare-vlqy.onrender.com/"]];
function openM(i) { const p = PJ[i], m = $("#modal"); const h = m.querySelector(".mh"), im = $$(".pj .im")[i]; h.innerHTML = im.innerHTML; h.style.setProperty("--c1", im.style.getPropertyValue("--c1")); h.style.setProperty("--c2", im.style.getPropertyValue("--c2")); m.querySelector("h3").textContent = p[0]; m.querySelector(".chips").innerHTML = p[2].map(x => `<span>${x}</span>`).join(""); m.querySelector("p").textContent = p[1]; const a = m.querySelector("a"); a.style.display = p[3] === "#" ? "none" : ""; a.href = p[3]; m.classList.add("open"); m.querySelector(".x").focus() }
document.addEventListener("click", e => { const d = e.target.closest("[data-p]"); if (d) openM(+d.dataset.p); else if (e.target.id === "modal" || e.target.closest(".x")) $("#modal").classList.remove("open") });
addEventListener("keydown", e => { if (e.key === "Escape") $("#modal").classList.remove("open") });
if (!matchMedia("(prefers-reduced-motion:reduce)").matches) $$(".pj").forEach(c => { c.onpointermove = e => { const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)` }; c.onpointerleave = () => c.style.transform = "" });
$$("[data-n]").forEach(el => setTimeout(() => { const n = +el.dataset.n, s = performance.now(); (function f(t) { const p = Math.min((t - s) / 1200, 1); el.textContent = Math.round(n * p); if (p < 1) requestAnimationFrame(f) })(s) }, 700));
const nw = ["modern frameworks", "new web trends", "JavaScript", "better user experiences"]; let ni = 0;
setInterval(() => { const b = $("#now"); b.style.opacity = 0; setTimeout(() => { ni = (ni + 1) % nw.length; b.textContent = nw[ni]; b.style.opacity = 1 }, 300) }, 2600);
addEventListener("scroll", () => { $("#bar").style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + "%" }, { passive: true });
$("#copy").onclick = async e => { const b = e.currentTarget; try { await navigator.clipboard.writeText("vishalmali17903@gmail.com"); b.textContent = "Copied!" } catch { b.textContent = "Press Ctrl+C" } setTimeout(() => b.textContent = "Copy", 2000) };
$("textarea").oninput = e => $("#cc").textContent = e.target.value.length + " / 500";
$("#form").addEventListener("reset", () => setTimeout(() => $("#cc").textContent = "0 / 500"));
