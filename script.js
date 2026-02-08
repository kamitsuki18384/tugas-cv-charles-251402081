const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => revealObserver.observe(el));

const bars = document.querySelectorAll(".bar div");
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + "%";
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

bars.forEach(bar => skillObserver.observe(bar));

document.querySelectorAll(".filters button").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button")
      .forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    document.querySelectorAll(".project").forEach(p => {
      p.style.display =
        btn.dataset.filter === "all" ||
        p.dataset.type === btn.dataset.filter
          ? "block"
          : "none";
    });
  });
});

document.querySelectorAll(".carousel").forEach(carousel => {
  const track = carousel.querySelector(".carousel-track");
  const images = track.children;
  let index = 0;

  carousel.querySelector(".next").onclick = () => {
    index = (index + 1) % images.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  };

  carousel.querySelector(".prev").onclick = () => {
    index = (index - 1 + images.length) % images.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  };
});