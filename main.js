document.addEventListener('DOMContentLoaded', () => {

    // 1. SCROLL FLUIDE (Déjà inclus, mais gardé pour la cohérence)
    // Rend le défilement fluide lorsque l'on clique sur les liens de navigation.
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Exemple d'ajout HTML dans <header> : <button id="menu-toggle" aria-label="Toggle menu">☰</button>
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('nav ul');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            // Bascule une classe 'active' pour afficher/masquer la navigation en CSS
            nav.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Ferme le menu quand on clique sur un lien (sur mobile)
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });
    }


    // 3. ANIMATION À L'APPARITION (Intersection Observer)
    // Ajoute une classe 'visible' aux éléments lorsqu'ils entrent dans la zone d'affichage.
    const sections = document.querySelectorAll('.content-section, .hero, footer');
    
    // Options de l'observateur (déclenche quand 10% de l'élément est visible)
    const observerOptions = {
        root: null,
        threshold: 0.1, 
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // L'élément est dans la zone d'affichage, on ajoute la classe d'animation
                entry.target.classList.add('fade-in'); 
                // Arrête d'observer une fois l'animation déclenchée
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // NOTE IMPORTANTE : Vous devez ajouter le CSS correspondant pour l'animation (voir section CSS ci-dessous)


    // 4. VALIDATION DE BASE DU FORMULAIRE DE CONTACT
    const contactForm = document.querySelector('#contact form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const nom = document.getElementById('nom').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Validation simple
            if (nom === '' || email === '' || message === '') {
                e.preventDefault(); // Empêche l'envoi si des champs sont vides
                alert('Veuillez remplir tous les champs du formulaire.');
                return;
            }

            // Validation de l'email (très basique)
            if (!email.includes('@') || !email.includes('.')) {
                e.preventDefault();
                alert('Veuillez entrer une adresse email valide.');
                return;
            }

            // Si tout est bon, le formulaire est soumis à l'action définie dans le HTML.
            // En production, vous aurez besoin d'un service back-end (PHP, Node.js, etc.) pour traiter et envoyer l'e-mail.
        });
    }

});