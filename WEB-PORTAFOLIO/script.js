// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');

    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

    });
});


// Navbar ScrollSpy (Bootstrap)
const navbarSpy = new bootstrap.ScrollSpy(document.body, {
    target: '#navbar',
    offset: 80
});


// Animaciones al aparecer en pantalla
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

        }

    });

}, observerOptions);


// Observamos las tarjetas
document.querySelectorAll('.skill-card, .project-card').forEach(el => {
    observer.observe(el);
});


// Parallax sutil corregido (no rompe el diseño)
window.addEventListener('scroll', () => {

    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-section');

    // Limitamos el movimiento para evitar que se corte el contenido
    if (hero && scrolled < 400) {

        hero.style.transform = `translateY(${scrolled * 0.1}px)`;

    }

});