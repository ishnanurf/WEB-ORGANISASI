console.log("website sekolah aktif");
document.addEventListener("DOMContentLoaded", function(){

  // ========================
  // POPUP GALERI
  // ========================
  const images = document.querySelectorAll(".galeri-img");
  const modalImg = document.getElementById("modalImage");

  images.forEach(img => {
    img.addEventListener("click", () => {
      modalImg.src = img.src;
      new bootstrap.Modal(document.getElementById('galeriModal')).show();
    });
  });

  // ========================
  // NAVBAR SCROLL WARNA
  // ========================
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if(window.scrollY > 50){
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // ========================
  // ACTIVE NAVBAR
  // ========================
  const sections = document.querySelectorAll("section, div[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

});

const fasilitasCards = document.querySelectorAll(".fasilitas-card");

fasilitasCards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("active");
  });
});

// ========================
// BACKGROUND SCROLL EFFECT
// ========================
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;

  if (scrollY < 500) {
    document.body.className = "bg-1";
  } 
  else if (scrollY < 1200) {
    document.body.className = "bg-2";
  } 
  else if (scrollY < 2000) {
    document.body.className = "bg-3";
  } 
  else {
    document.body.className = "bg-4";
  }
});