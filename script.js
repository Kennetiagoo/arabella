// Elementos del DOM
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const celebrationModal = document.getElementById('celebrationModal');
const celebrationText = document.getElementById('celebrationText');
const carouselBackground = document.getElementById('carouselBackground');

// Mensaje de celebración
const messageText = `
<p>Esto es mucho más que una invitación, es un recordatorio de que eres la niña más hermosa, con la que quiero compartir cada día de mi vida, con quien quiero construir momentos, recuerdos y sonrisas que duren para siempre.</p>

<p>Eres mi lugar seguro, incluso a la distancia. Con cada videollamada, cada película, serie, video que vemos juntos, cada risa, cada silencio, me confirmas que eres la persona con la que quiero seguir caminando. Me encanta cómo eres, tu forma de ver el mundo, tu sonrisa cuando estás feliz, y hasta esos momentos en los que solo necesitas que esté ahí para ti.</p>

<p>Gracias por dejarme ser parte de tu vida, de tus días normales, de tus planes, de tus sueños y de tus locuras, Ara. Contigo aprendí que el amor también está en lo simple: hablar por horas, jugar, ver videos, dormir en llamada, acompañarnos aunque estemos lejos.</p>

<p>Te amo, Bella, y quiero seguir cuidando lo que tenemos, seguir haciéndote sentir amada, segura y especial, porque para mí lo eres todos los días. 💖</p>

<p class="song-dedication">Esta canción me recordó a ti y espero que te guste: <br>
<a href="https://youtu.be/7fqeesQVS4U" target="_blank" style="color: #c44569; text-decoration: underline;">Escucha "Pedacito de playa" 🎵</a></p>
`;

// Lista de imágenes en la carpeta img
const images = [
    'img/17E6BB29-DE0D-44EE-A359-F7F365694397.jpg',
    'img/22ef7966-2302-4753-902e-a05e64b86c41.jpg',
    'img/36a08eed-5ae2-4a67-bf34-53656723c71c.jpg',
    'img/43380bd8-b58b-4b3a-8804-900ce448f0aa.jpg',
    'img/4ad36b79-8876-4f47-a483-5231dfa4ddb1.jpg',
    'img/4dcf1792-9a27-4fb3-999c-73bc199e8802.jpg',
    'img/582f60b7-e303-43bf-9468-5c2948c90f1c.jpg',
    'img/5fabef4b-c4bf-4037-ae4a-fdf0d367a761.jpg',
    'img/7ea0b70e-fe6b-4cbc-a46f-3ba18720110f.jpg',
    'img/87ac6dd5-71a9-4f2d-bb50-041547c4dce6.jpg',
    'img/9965F3D5-34DB-4CAD-B1D0-F22E6B4A2CC3.jpg',
    'img/9eb8ab0c-7a0d-4493-a5ce-b7eea8ab1dff.jpg',
    'img/IMG_3601.jpg',
    'img/IMG_4385.JPG',
    'img/a6d3f9c2-badb-4c0f-8c28-2f979e8766cb.jpg',
    'img/c12d7447-302f-438f-a9f6-4ed02d8fe474.jpg',
    'img/ca511c44-5d4f-4d64-9ad7-6b54b72425fc.jpg',
    'img/d546b3a2-01c9-4a08-ae11-cb4dc29b6051.jpg',
    'img/f7443d0b-ecf7-4af9-81fe-f3884b7b46d2.jpg'
];

// Crear carrusel de imágenes modo collage
function createCollageCarousel() {
    carouselBackground.innerHTML = '';

    // Crear 3 filas
    const rows = [
        document.createElement('div'),
        document.createElement('div'),
        document.createElement('div')
    ];

    // Configurar filas
    rows[0].className = 'carousel-row row-left';
    rows[1].className = 'carousel-row row-right';
    rows[2].className = 'carousel-row row-left-slow';

    // Distribuir imágenes
    const allImages = [...images, ...images, ...images];
    const shuffledImages = allImages.sort(() => Math.random() - 0.5);
    const imagesPerRow = Math.ceil(shuffledImages.length / 3);

    rows.forEach((row, index) => {
        const start = index * imagesPerRow;
        const end = start + imagesPerRow;
        const rowImages = shuffledImages.slice(start, end);

        rowImages.forEach(imgSrc => {
            const img = document.createElement('img');
            img.src = imgSrc;
            img.alt = 'Memoria';
            row.appendChild(img);
        });

        carouselBackground.appendChild(row);
    });
}

// Inicializar carrusel
createCollageCarousel();

// Lógica de superposición de botones
let originalYesPos = null;

// Guardar posición original del botón Yes (aunque en flexbox no tiene coords fijas, usaremos transform)
function getButtonPositions() {
    const yesRect = yesBtn.getBoundingClientRect();
    const noRect = noBtn.getBoundingClientRect();
    return { yesRect, noRect };
}

// Popup especial
const noPopup = document.getElementById('noPopup');
let noHoverCount = 0;

noBtn.addEventListener('mouseenter', () => {
    noHoverCount++;

    // Si llega a 3 intentos (movimientos sobre el no)
    if (noHoverCount >= 3) {
        noPopup.classList.add('active');

        // Ocultar después de 4 segundos
        setTimeout(() => {
            noPopup.classList.remove('active');
            noHoverCount = 0;
        }, 4000);
    }

    const { yesRect, noRect } = getButtonPositions();

    // Calcular distancia para mover el Yes sobre el No
    const xDiff = noRect.left - yesRect.left;
    const yDiff = noRect.top - yesRect.top;

    // Mover Yes sobre No inmediatamente
    yesBtn.style.transition = 'none';
    yesBtn.offsetHeight; // Forzar reflow para aplicar 'none' inmediatamente
    yesBtn.style.transform = `translate(${xDiff}px, ${yDiff}px) scale(1.1)`;
    yesBtn.style.zIndex = '100'; // Asegurar que esté encima
});

// Restaurar cuando se sale del contenedor de botones o del Yes
yesBtn.addEventListener('mouseleave', () => {
    // Restaurar transición para suavidad al volver
    yesBtn.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

    if (yesBtn.style.transform && yesBtn.style.transform !== 'none') {
        yesBtn.style.transform = 'none';

        // Timeout para el z-index para evitar solapamientos durante la animación
        setTimeout(() => {
            if (yesBtn.style.transform === 'none') {
                yesBtn.style.zIndex = '2';
            }
        }, 500);
    }
});

// Evento del botón "Sí"
yesBtn.addEventListener('click', () => {
    // Usar innerHTML para permitir etiquetas p
    celebrationText.innerHTML = messageText;
    celebrationModal.classList.add('active');

    createConfetti();
});

// Crear efecto de confeti
function createConfetti() {
    const colors = ['#ff6b9d', '#c44569', '#667eea', '#764ba2', '#f093fb', '#4facfe'];
    const confettiCount = 50;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.zIndex = '3000';
        confetti.style.pointerEvents = 'none';

        document.body.appendChild(confetti);

        // Animar confeti
        const duration = Math.random() * 3 + 2;
        const xMovement = (Math.random() - 0.5) * 200;

        confetti.animate([
            {
                top: '-10px',
                left: confetti.style.left,
                opacity: 1,
                transform: `rotate(0deg)`
            },
            {
                top: '100vh',
                left: `calc(${confetti.style.left} + ${xMovement}px)`,
                opacity: 0,
                transform: `rotate(${Math.random() * 720}deg)`
            }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Cerrar modal al hacer click fuera
celebrationModal.addEventListener('click', (e) => {
    if (e.target === celebrationModal) {
        celebrationModal.classList.remove('active');
    }
});
