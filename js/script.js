// ---- Edit your skills here: [name, bootstrap-icon, level (0-100), label] ----
const skills = [
  ["HTML5", "bi-filetype-html", 85, "Comfortable"],
  ["CSS3", "bi-filetype-css", 80, "Comfortable"],
  ["JavaScript", "bi-filetype-js", 70, "Intermediate"],
  ["Bootstrap", "bi-bootstrap", 80, "Comfortable"],
  ["PHP", "bi-filetype-php", 70, "Intermediate"],
  ["Laravel", "bi-box", 60, "Learning"],
  ["Java Programming", "bi-cup-hot", 70, "Intermediate"],
  ["MySQL", "bi-database", 70, "Intermediate"],
  ["Git and GitHub", "bi-git", 65, "Intermediate"],
  ["Responsive Web Design", "bi-phone", 80, "Comfortable"],
  ["Database Management", "bi-server", 65, "Intermediate"],
  ["Web Development", "bi-globe2", 70, "Intermediate"]
];

// ---- Edit your certifications here: [title, bootstrap-icon, certificate image or null, date or null] ----
// Add a certificate later: put the image in images/certificates/ and fill in the last two values.
const C = "images/certificates/";
const certs = [
  ["Cybersecurity 101", "bi-shield-lock", null, null],
  ["DEVCON", "bi-code-slash", null, null],
  ["Cloud Computing & Digital Workplace: Work Smarter, Collaborate Anywhere", "bi-cloud", C + "cloud-computing.jpg", "September 26, 2026"],
  ["Design Cybersecurity Best Practices in Web Development", "bi-shield-check", null, null],
  ["Connect and Configure: A Hands-On Computer Networking Workshop", "bi-diagram-3", null, null],
  ["AI Made Easy: A Beginner's Guide to AI Tools and Prompt Engineering", "bi-stars", null, null],
  ["AI at Work: Boost Productivity, Work Smarter", "bi-robot", C + "ai-at-work.jpg", "October 27, 2026"],
  ["Automate to Accelerate: Turn Repetitive Tasks into Real Results", "bi-gear", C + "automate-to-accelerate.jpg", "October 27, 2026"],
  ["The Power Skills Advantage: Communicate. Negotiate. Influence.", "bi-chat-square-text", C + "power-skills-advantage.jpg", "September 16, 2026"],
  ["Leading Through Change: Adapt. Inspire. Transform.", "bi-arrow-repeat", C + "leading-through-change.jpg", "September 22, 2026"]
];

const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

document.getElementById("skillsGrid").innerHTML = skills.map(([n, i, l, t]) => `
  <div class="col-sm-6 col-lg-4"><div class="skill">
    <div class="skill-head"><i class="bi ${i}"></i>${esc(n)}<small>${t}</small></div>
    <div class="bar" role="progressbar" aria-label="${esc(n)} level" aria-valuenow="${l}" aria-valuemin="0" aria-valuemax="100"><span data-level="${l}"></span></div>
  </div></div>`).join("");

document.getElementById("certGrid").innerHTML = certs.map(([t, i, img, d]) => `
  <div class="col-md-6"><div class="cert">
    <i class="bi ${i}"></i>
    <div class="cert-body">
      <h3>${esc(t)}</h3>
      <p>${d ? "Webinar by MV Consultancy &middot; " + d : "Training / Seminar"}</p>
      ${img ? `<button type="button" class="cert-view" data-img="${img}" data-title="${esc(t)}"><i class="bi bi-image"></i> View certificate</button>` : ""}
    </div>
  </div></div>`).join("");

// Open a certificate in the viewer
const certModal = new bootstrap.Modal(document.getElementById("certModal"));
document.getElementById("certGrid").addEventListener("click", e => {
  const b = e.target.closest(".cert-view"); if (!b) return;
  document.getElementById("certModalTitle").textContent = b.dataset.title;
  document.getElementById("certModalImg").src = b.dataset.img;
  certModal.show();
});

// Animate skill bars when they scroll into view
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + "%"; io.unobserve(e.target); }
}), { threshold: 0.4 });
document.querySelectorAll(".bar span").forEach(b => io.observe(b));

// Navbar background and back-to-top button
const nav = document.getElementById("mainNav"), toTop = document.getElementById("toTop");
const onScroll = () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
  toTop.classList.toggle("show", window.scrollY > 500);
};
window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

// Close the mobile menu after tapping a link
const menu = document.getElementById("navLinks");
document.querySelectorAll("#navLinks .nav-link").forEach(l => l.addEventListener("click", () => {
  if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));

document.getElementById("year").textContent = new Date().getFullYear();
