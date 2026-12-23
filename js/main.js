/* ===== RENDER ===== */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const icon = n => `<i data-lucide="${n}"></i>`;
const C = CONFIG, mail = "mailto:" + C.email;
const contacts = [
 ["Email","mail",mail,C.email],["GitHub","github","https://github.com/"+C.github,C.github],
 ["Instagram","instagram","https://instagram.com/"+C.instagram,"@"+C.instagram],
 ["WhatsApp","message-circle","https://wa.me/"+C.whatsapp,"+"+C.whatsapp]
];
$$("[data-t=name]").forEach(e => e.textContent = C.name);
$$("[data-mail]").forEach(e => e.href = mail);
$$("[data-photo]").forEach(box => {
  const img = new Image(); img.alt = "Foto " + C.name;
  img.onload = () => box.append(img); img.src = C.photo;
});
$("#skillList").innerHTML = SKILLS.map(([n,v,i]) => `<div class="skill"><div><span>${icon(i)}${n}</span><small>${v}%</small></div><div class="bar"><i style="--v:${v}%"></i></div></div>`).join("");
$("#projectList").innerHTML = PROJECTS.map((p,i) => `<article class="card rv"><div class="cover">${icon(p.icon)}${p.image?`<img src="${p.image}" alt="${p.title}">`:""}</div><div class="body"><h3>${p.title}</h3><p>${p.desc}</p><p class="tech">${p.tech}</p><button class="btn" data-p="${i}">View Project</button></div></article>`).join("");
$("#expList").innerHTML = EXPERIENCE.map(([t,d]) => `<article class="rv"><h3>${t}</h3><p>${d}</p></article>`).join("");
const attr = 'target="_blank" rel="noopener"';
$("#contactList").innerHTML = contacts.map(([n,i,u,t]) => `<a href="${u}" ${attr}>${icon(i)}<strong>${n}</strong><small>${t}</small></a>`).join("");
$("#social").innerHTML = contacts.map(([n,i,u]) => `<a href="${u}" aria-label="${n}" ${attr}>${icon(i)}</a>`).join("");
$("#year").textContent = new Date().getFullYear();
window.lucide?.createIcons();

/* ===== INTERAKSI ===== */
const menu = $("#menu"), modal = $("#modal");
const burger = $("#burger");
const setMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.onclick = () => setMenu(false);
addEventListener("click", e => { if (!e.target.closest("header")) setMenu(false); });
addEventListener("keydown", e => e.key === "Escape" && setMenu(false));
$("#projectList").onclick = e => {
  const b = e.target.closest("[data-p]"); if (!b) return;
  const p = PROJECTS[b.dataset.p];
  modal.innerHTML = `<h3>${p.title}</h3><p>${p.desc}</p><ul>${p.steps.map(s=>`<li>${s}</li>`).join("")}</ul><p>${p.tech}</p><div class="btns">${p.link?`<a class="btn red" href="${p.link}" ${attr}>Buka proyek</a>`:""}<button class="btn" data-close>Tutup</button></div>`;
  modal.showModal();
};
modal.onclick = e => { if (e.target === modal || e.target.closest("[data-close]")) modal.close(); };

const reveal = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add("in")), {threshold:.12});
$$(".rv").forEach(e => reveal.observe(e));

function spy(){
  let id = "home";
  $$("#home,section").forEach(s => { if (s.getBoundingClientRect().top < innerHeight*.4) id = s.id; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = "contact";
  $$("#menu a").forEach(a => a.classList.toggle("on", a.hash === "#" + id));
}
addEventListener("scroll", spy, {passive:true}); spy();

/* ===== PARTIKEL ===== */
const cv = $("#fx"), x = cv.getContext("2d"), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
let W, H, dots;
function size(){
  W = cv.width = innerWidth; H = cv.height = innerHeight;
  dots = Array.from({length: Math.min(55, W/24|0)}, (_,i) => ({x:Math.random()*W, y:Math.random()*H, a:Math.random()*.2-.1, b:Math.random()*.2-.1, red:i%7===0}));
}
function draw(){
  x.clearRect(0,0,W,H);
  dots.forEach((d,i) => {
    d.x = (d.x + d.a + W) % W; d.y = (d.y + d.b + H) % H;
    x.fillStyle = d.red ? "#e10d1d" : "#ffffff77";
    x.fillRect(d.x, d.y, 2, 2);
    for (const o of dots.slice(i+1)){
      const r = Math.hypot(d.x-o.x, d.y-o.y);
      if (r < 120){ x.strokeStyle = `rgba(255,255,255,${.12*(1-r/120)})`; x.beginPath(); x.moveTo(d.x,d.y); x.lineTo(o.x,o.y); x.stroke(); }
    }
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener("resize", () => { size(); if (still) draw(); });
size(); draw();
