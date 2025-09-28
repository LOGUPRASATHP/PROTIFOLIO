var typed = new Typed(".text",{
    strings: ["Fronted Developer","YouTuber","Web Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});
 // Smooth scroll functionality
 const navbarLinks = document.querySelectorAll('.navbar a');
 navbarLinks.forEach(link => {
     link.addEventListener('click', function(e) {
         e.preventDefault();
         const targetId = this.getAttribute('href').substring(1);
         const targetSection = document.getElementById(targetId);
         targetSection.scrollIntoView({ behavior: 'smooth' });
     });
 });