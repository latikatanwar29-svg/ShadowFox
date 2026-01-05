// 1. Dark Mode Toggle
document.getElementById("darkToggle")?.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// 2. Smooth Scrolling for Nav Links
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// 3. Fade-In Animations on Scroll
const faders = document.querySelectorAll(".fade-in");
window.addEventListener("scroll", () => {
  faders.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});

// 4. Typing Effect for Tagline
const text = "Open to internships in Web Development, AI, and Cybersecurity.";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    document.getElementById("tagline").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}
window.onload = typeWriter;

// 5. Download Resume as PDF
document.getElementById("downloadBtn")?.addEventListener("click", () => {
  window.print();
});

// 6. Skill Hover Highlight
document.querySelectorAll(".skill").forEach(skill => {
  skill.addEventListener("mouseover", () => {
    skill.style.transform = "scale(1.1)";
    skill.style.backgroundColor = "#6a11cb";
  });
  skill.addEventListener("mouseout", () => {
    skill.style.transform = "scale(1)";
    skill.style.backgroundColor = "#2575fc";
  });
});

// 7. Project Card Flip Animation
document.querySelectorAll(".project").forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("flipped");
  });
});

// 8. Back to Top Button
const backToTop = document.createElement("button");
backToTop.innerText = "⬆ Back to Top";
backToTop.id = "backToTop";
backToTop.style.position = "fixed";
backToTop.style.bottom = "20px";
backToTop.style.right = "20px";
backToTop.style.padding = "10px";
backToTop.style.display = "none";
document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
