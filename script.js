// ===== YAHAN APNI DETAILS BADLEIN =====
const CONFIG = {
  whatsapp: "9670900248",   // country code + number, bina + ya space
  phone: "+91 9670900248",
  email: "shakshi96709@gmail.com",
  facebook: "https://facebook.com/",
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  youtube: "https://youtube.com/"
};
// ======================================
const links = {
  wa: "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent("Hello Express IT Solution, I want to know about your services."),
  tel: "tel:" + CONFIG.phone.replace(/\s/g, ""),
  mail: "mailto:" + CONFIG.email,
  facebook: CONFIG.facebook, instagram: CONFIG.instagram, linkedin: CONFIG.linkedin, youtube: CONFIG.youtube
};
document.querySelectorAll("[data-link]").forEach(a => {
  a.href = links[a.dataset.link];
  if (a.href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
});
document.querySelectorAll("[data-text]").forEach(e => e.textContent = CONFIG[e.dataset.text]);
document.getElementById("year").textContent = new Date().getFullYear();

const nav = document.querySelector("nav"), menu = document.getElementById("menu");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = e => { if (e.target.tagName === "A") { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); } };

document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  const text = `New enquiry\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nService: ${d.service}\nMessage: ${d.message}`;
  const byEmail = e.submitter && e.submitter.value === "email";
  if (byEmail) location.href = `mailto:${CONFIG.email}?subject=Quote request&body=${encodeURIComponent(text)}`;
  else window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  document.getElementById("status").textContent = `Now press send in ${byEmail ? "your email app" : "WhatsApp"} to finish.`;
};

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(list => list.forEach(x => { if (x.isIntersecting) { x.target.classList.add("show"); io.unobserve(x.target); } }), { threshold: .1 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}
