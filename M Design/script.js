// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("bg-white", "shadow");
  } else {
    navbar.classList.remove("bg-white", "shadow");
  }
});

// Smooth scrolling
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Counter animation
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;
    const increment = target / 100;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 30);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
});

// Portfolio filter
const filterBtns = document.querySelectorAll(".filter-btn");
const items = document.querySelectorAll(".portfolio-item");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    filterBtns.forEach(b => b.classList.remove("bg-green-600", "text-white"));
    btn.classList.add("bg-green-600", "text-white");

    items.forEach(item => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

// Testimonials slider
let index = 0;
const slides = document.querySelectorAll("#testimonial-slider .slide");

function showSlide(i) {
  slides.forEach((slide, idx) => {
    slide.classList.add("hidden");
    if (i === idx) slide.classList.remove("hidden");
  });
}

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});
document.getElementById("prev").addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});

showSlide(index);
setInterval(() => {
  index = (index + 1) % slides.length;
  showSlide(index);
}, 5000);

// Contact form validation
document.getElementById("contact-form")?.addEventListener("submit", e => {
  e.preventDefault();
  const inputs = e.target.querySelectorAll("input, textarea");
  let valid = true;
  inputs.forEach(input => {
    if (input.value.trim() === "") valid = false;
  });
  if (!valid) {
    alert("Please fill all fields!");
  } else {
    alert("Message sent successfully!");
    e.target.reset();
  }
});

// Dark/Light mode toggle
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("bg-gray-900");
  document.body.classList.toggle("text-white");
});