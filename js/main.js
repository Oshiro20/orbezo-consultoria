document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú móvil
    const menuBtn = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // 2. Acordeón de Preguntas Frecuentes (FAQ)
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            item.classList.toggle('active');
        });
    });

    // 3. Animación suave al hacer scroll
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    reveals.forEach(el => observer.observe(el));

    // 4. Formulario directo a WhatsApp (Consultoría Orbezo's Family)
    const contactForm = document.getElementById('whatsappForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('nombre').value.trim();
            const contacto = document.getElementById('contacto_cliente').value.trim();
            const rubro = document.getElementById('rubro').value;
            const mensaje = document.getElementById('mensaje').value.trim();

            const textoWhatsApp = `Hola Consultoría Orbezo's Family,%0A` +
                `*Nombre/Empresa:* ${encodeURIComponent(nombre)}%0A` +
                `*Contacto:* ${encodeURIComponent(contacto)}%0A` +
                `*Rubro de interés:* ${encodeURIComponent(rubro)}%0A` +
                `*Consulta:* ${encodeURIComponent(mensaje)}`;

            window.open(`https://wa.me/51907079538?text=${textoWhatsApp}`, '_blank');
        });
    }
});