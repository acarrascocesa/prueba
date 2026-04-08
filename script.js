document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('cta-button');
    const counters = [
        { id: 'counter-1', target: 99 },
        { id: 'counter-2', target: 100 }
    ];

    // Animación de contadores
    counters.forEach(counter => {
        const element = document.getElementById(counter.id);
        let current = 0;
        const duration = 2000; // 2 segundos
        const step = counter.target / (duration / 16); // 60fps aprox

        const updateCounter = () => {
            current += step;
            if (current < counter.target) {
                element.innerText = Math.floor(current) + '%';
                requestAnimationFrame(updateCounter);
            } else {
                element.innerText = counter.target + '%';
            }
        };
        
        updateCounter();
    });

    // Interacción del botón
    btn.addEventListener('click', () => {
        btn.innerText = '¡Cargando magia...!';
        btn.style.opacity = '0.7';
        
        setTimeout(() => {
            alert('¡Hola! Esta página ha sido generada instantáneamente con un diseño premium.');
            btn.innerText = 'Descubrir Más';
            btn.style.opacity = '1';
        }, 1000);
    });

    // Efecto sutil al mover el mouse sobre la tarjeta
    const card = document.querySelector('.glass-card');
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    document.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });

    document.addEventListener('mouseleave', () => {
        card.style.transition = 'all 0.5s ease';
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });
});
