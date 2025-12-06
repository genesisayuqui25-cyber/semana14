document.addEventListener('DOMContentLoaded', () => {

    // 1. Animación de Bienvenida al Cargar (Hero Section)
    // El CSS ya tiene las clases .animate-in configuradas. 
    // Como los elementos ya tienen esas clases en el HTML, las animaciones se activan automáticamente.
    
    console.log("Animación de Hero Section activada por CSS.");

    // ----------------------------------------------------

    // 2. Animación al Hacer Scroll (Para la Sección de Productos)
    const productItems = document.querySelectorAll('.animate-up');
    
    const observerOptions = {
        root: null, // viewport como root
        rootMargin: '0px',
        threshold: 0.2 // Se dispara cuando el 20% del elemento es visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Si el elemento está en la vista, añade la clase 'visible'
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Dejar de observar una vez visible
            }
        });
    }, observerOptions);

    // Observar cada ítem de producto
    productItems.forEach(item => {
        observer.observe(item);
    });

    // ----------------------------------------------------

    // 3. Efecto de Hover Simple con JS (Para la lata en el Hero)
    const sodaCan = document.querySelector('.soda-can');

    sodaCan.addEventListener('mouseover', () => {
        sodaCan.style.cursor = 'pointer';
        sodaCan.style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.8)';
        sodaCan.style.transition = 'box-shadow 0.3s';
    });

    sodaCan.addEventListener('mouseout', () => {
        sodaCan.style.boxShadow = 'none';
    });
});