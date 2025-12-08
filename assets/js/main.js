// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});


var typed = new Typed(".typing", {
  strings: ["Frontend Developer", "WordPress Expert", "Designer"],
  typeSpeed: 100,
  backSpeed: 60,
  loop: true
});
