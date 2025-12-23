// Datos extendidos de juegos con más información
const juegosDetallados = [
    {
        id: 1,
        titulo: "The Legend of Zelda: Tears of the Kingdom",
        descripcion: "La esperada secuela de Breath of the Wild lleva a Link a los cielos sobre Hyrule. Explora vastas tierras y aún más vastos cielos mientras descubres los misterios de la caída del Reino. Utiliza nuevas habilidades para fusionar objetos, crear vehículos y resolver acertijos en este épico viaje.",
        precio: 69.99,
        precioAnterior: 79.99,
        categoria: "nintendo",
        plataforma: "Nintendo Switch",
        plataformasDisponibles: ["Nintendo Switch"],
        imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
        imagenes: [
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=800&q=80"
        ],
        videos: [
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        ],
        rating: 5,
        ratingDetalle: {5: 85, 4: 12, 3: 2, 2: 1, 1: 0},
        stock: 15,
        oferta: true,
        exclusivo: true,
        genero: ["Aventura", "Acción", "RPG"],
        caracteristicas: ["Mundo abierto", "Puzzles complejos", "120+ horas de juego", "Fusión de objetos", "Construcción de vehículos", "Exploración vertical"],
        especificaciones: {
            "Desarrollador": "Nintendo EPD",
            "Editor": "Nintendo",
            "Fecha de lanzamiento": "12/05/2023",
            "Modo": "Un jugador",
            "Idiomas": "Español, Inglés, Francés, Alemán",
            "Tamaño": "18.2 GB",
            "Clasificación": "PEGI 12"
        },
        reseñas: [
            {
                id: 1,
                usuario: "Alex García",
                avatar: "AG",
                fecha: "15/05/2023",
                rating: 5,
                comentario: "Increíble experiencia de juego. La libertad que te da es impresionante. Los nuevos poderes de fusión abren posibilidades infinitas. Definitivamente GOTY.",
                votosUtiles: 245,
                votosTotales: 250
            },
            {
                id: 2,
                usuario: "María López",
                avatar: "ML",
                fecha: "20/05/2023",
                rating: 4,
                comentario: "Muy bueno, aunque la curva de dificultad es alta al principio. Los gráficos son hermosos y la historia captura desde el primer minuto.",
                votosUtiles: 189,
                votosTotales: 200
            },
            {
                id: 3,
                usuario: "Carlos Ruiz",
                avatar: "CR",
                fecha: "01/06/2023",
                rating: 5,
                comentario: "Nintendo ha vuelto a superarse. La exploración vertical es revolucionaria. Cada hora de juego descubre algo nuevo y sorprendente.",
                votosUtiles: 312,
                votosTotales: 320
            }
        ]
    },
    {
        id: 2,
        titulo: "God of War Ragnarok",
        descripcion: "Kratos y Atreus se embarcan en un viaje mítico en busca de respuestas mientras las fuerzas de Asgard se preparan para una guerra profetizada que terminará con el mundo. En este emotivo y desgarrador relato, explorarán los Nueve Reinos para descubrir la verdad.",
        precio: 79.99,
        precioAnterior: 89.99,
        categoria: "playstation",
        plataforma: "PS5",
        plataformasDisponibles: ["PS5", "PS4"],
        imagen: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
        imagenes: [
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=800&q=80"
        ],
        videos: [
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
        ],
        rating: 5,
        ratingDetalle: {5: 92, 4: 7, 3: 1, 2: 0, 1: 0},
        stock: 8,
        oferta: false,
        exclusivo: true,
        genero: ["Acción", "Aventura", "Hack and Slash"],
        caracteristicas: ["Historia épica", "Combate táctico", "Gráficos 4K 60fps", "Mundo semi-abierto", "Relación padre-hijo", "Mitología nórdica"],
        especificaciones: {
            "Desarrollador": "Santa Monica Studio",
            "Editor": "Sony Interactive Entertainment",
            "Fecha de lanzamiento": "09/11/2022",
            "Modo": "Un jugador",
            "Idiomas": "Español, Inglés, Francés, Alemán",
            "Tamaño": "84 GB",
            "Clasificación": "PEGI 18"
        },
        reseñas: [
            {
                id: 1,
                usuario: "David Martínez",
                avatar: "DM",
                fecha: "10/11/2022",
                rating: 5,
                comentario: "Obra maestra absoluta. La evolución de Kratos como personaje es fascinante. Los combates son épicos y la historia te deja sin aliento.",
                votosUtiles: 420,
                votosTotales: 425
            },
            {
                id: 2,
                usuario: "Laura Sánchez",
                avatar: "LS",
                fecha: "15/11/2022",
                rating: 5,
                comentario: "Mejor que el primero en todos los aspectos. Los personajes secundarios están muy bien desarrollados y el mundo es enorme.",
                votosUtiles: 356,
                votosTotales: 360
            }
        ]
    },
    {
        id: 3,
        titulo: "Halo Infinite",
        descripcion: "El Jefe Maestro regresa en la aventura más grande de Halo hasta la fecha. Cuando toda esperanza se pierde y el destino de la humanidad pende de un hilo, el Jefe Maestro debe despertar para enfrentarse al enemigo más despiadado que jamás haya enfrentado.",
        precio: 59.99,
        precioAnterior: 69.99,
        categoria: "xbox",
        plataforma: "Xbox Series X",
        plataformasDisponibles: ["Xbox Series X|S", "Xbox One", "PC"],
        imagen: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
        imagenes: [
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=800&q=80"
        ],
        videos: [
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
        ],
        rating: 4,
        ratingDetalle: {5: 65, 4: 25, 3: 7, 2: 2, 1: 1},
        stock: 12,
        oferta: true,
        exclusivo: true,
        genero: ["Shooter", "Acción", "Ciencia Ficción"],
        caracteristicas: ["Campo de batalla abierto", "Multijugador gratuito", "Nuevo equipamiento", "Grappling Hook", "Combate vehicular", "Personalización"],
        especificaciones: {
            "Desarrollador": "343 Industries",
            "Editor": "Xbox Game Studios",
            "Fecha de lanzamiento": "08/12/2021",
            "Modo": "Un jugador, Multijugador",
            "Idiomas": "Español, Inglés, Francés, Alemán",
            "Tamaño": "50 GB",
            "Clasificación": "PEGI 16"
        },
        reseñas: [
            {
                id: 1,
                usuario: "Roberto Jiménez",
                avatar: "RJ",
                fecha: "09/12/2021",
                rating: 4,
                comentario: "Excelente regreso a las raíces de Halo. El mundo abierto funciona mejor de lo esperado. El multijugador es adictivo y gratuito.",
                votosUtiles: 289,
                votosTotales: 300
            },
            {
                id: 2,
                usuario: "Ana Torres",
                avatar: "AT",
                fecha: "20/12/2021",
                rating: 5,
                comentario: "La mejor campaña desde Halo 3. La sensación de exploración y libertad es increíble. El Jefe Maestro está de vuelta.",
                votosUtiles: 210,
                votosTotales: 215
            }
        ]
    },
    {
        id: 4,
        titulo: "Baldur's Gate 3",
        descripcion: "Un RPG épico ambientado en el universo de Dungeons & Dragons.",
        precio: 59.99,
        precioAnterior: null,
        categoria: "pc",
        plataforma: "PC",
        plataformasDisponibles: ["PC", "PS5", "Xbox Series X|S"],
        imagen: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=800&q=80",
        imagenes: [
            "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80"
        ],
        videos: [
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
        ],
        rating: 5,
        ratingDetalle: {5: 95, 4: 4, 3: 1, 2: 0, 1: 0},
        stock: 20,
        oferta: false,
        exclusivo: false,
        genero: ["RPG", "Aventura", "Estrategia"],
        caracteristicas: ["Cooperativo", "Decisiones importantes", "100+ horas", "Creación de personaje"],
        especificaciones: {
            "Desarrollador": "Larian Studios",
            "Editor": "Larian Studios",
            "Fecha de lanzamiento": "03/08/2023",
            "Modo": "Un jugador, Multijugador",
            "Idiomas": "Español, Inglés, Francés, Alemán",
            "Tamaño": "150 GB",
            "Clasificación": "PEGI 18"
        },
        reseñas: [
            {
                id: 1,
                usuario: "Miguel Ángel",
                avatar: "MA",
                fecha: "04/08/2023",
                rating: 5,
                comentario: "El mejor RPG que he jugado en mi vida. La profundidad de las decisiones es impresionante.",
                votosUtiles: 521,
                votosTotales: 530
            }
        ]
    }
];

// Variables globales
let productoActual = null;
let listaDeseos = JSON.parse(localStorage.getItem('gamezone_wishlist')) || [];
// usuarioLogeado replaced by reading localStorage dynamically when needed
let navigationHistory = JSON.parse(localStorage.getItem('gamezone_nav_history')) || ['home'];

// Elementos del DOM
const pageContent = document.getElementById('page-content');
const backBtn = document.getElementById('back-btn');
const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');

// Evitar conflicto con spa.js - NOMBRE CAMBIADO
if (typeof window.loadPage !== 'undefined' && window.loadPage !== loadPageProducto) {
    window.loadPageOriginal = window.loadPage; // Guardar referencia original
}

// Función para cargar página de producto (NOMBRE CAMBIADO)
function renderProductoPage(page, productoId = null) {
    if (page === 'producto' && productoId) {
        loadProductoPage(productoId);
        return;
    }
    
    // Si existe la función loadPage de spa.js, usarla
    if (typeof window.loadPageOriginal === 'function') {
        window.loadPageOriginal(page);
    } else if (typeof window.loadPage === 'function' && window.loadPage !== loadPageProducto) {
        window.loadPage(page);
    }
}

// Cargar página de producto
function loadProductoPage(juegoId) {
    const juego = juegosDetallados.find(j => j.id === juegoId);
    if (!juego) {
        loadPageProducto('home');
        return;
    }
    
    productoActual = juego;
    
    // Refresh navigation history from localStorage to avoid desync
    navigationHistory = JSON.parse(localStorage.getItem('gamezone_nav_history')) || ['home'];

    // Actualizar historial de navegación
    if (navigationHistory[navigationHistory.length - 1] !== 'producto') {
        navigationHistory.push('producto');
        localStorage.setItem('gamezone_nav_history', JSON.stringify(navigationHistory));
    }
    
    // Actualizar botón de retroceso
    updateBackButton();
    
    // Obtener productos similares
    const productosSimilares = juegosDetallados
        .filter(j => j.categoria === juego.categoria && j.id !== juego.id)
        .slice(0, 4);
    
    // Calcular rating promedio
    const ratingPromedio = calcularRatingPromedio(juego.ratingDetalle);
    
    // Construir HTML
    const html = `
        <div class="producto-page">
            <!-- Breadcrumbs -->
            <div class="producto-breadcrumbs">
                <a href="#" data-page="home">Inicio</a>
                <i class="fas fa-chevron-right"></i>
                <a href="#" data-page="catalogo">Catálogo</a>
                <i class="fas fa-chevron-right"></i>
                <a href="#" data-categoria="${juego.categoria}">${getCategoriaNombre(juego.categoria)}</a>
                <i class="fas fa-chevron-right"></i>
                <span>${juego.titulo}</span>
            </div>
            
            <!-- Contenido principal -->
            <div class="producto-main">
                <!-- Galería -->
                <div class="producto-gallery">
                    <img src="${juego.imagen}" alt="${juego.titulo}" class="producto-image-main" id="main-image">
                    <div class="producto-image-thumbs">
                        ${juego.imagenes.map((img, index) => `
                            <img src="${img}" alt="Imagen ${index + 1}" class="producto-image-thumb ${index === 0 ? 'active' : ''}" 
                                 data-image="${img}" onclick="changeProductImage('${img}', this)">
                        `).join('')}
                    </div>

                    <!-- Calificación completa debajo de las imágenes (estrellas, resumen y barras) -->
                    <div class="producto-rating-below" aria-label="Calificación del producto">
                        <h4 class="producto-rating-heading">Calificación</h4>
                        <div class="producto-review-rating">
                            <div class="producto-review-rating-value">${ratingPromedio.toFixed(1)}</div>
                            <div class="producto-review-rating-stars">
                                ${renderStars(ratingPromedio)}
                            </div>
                            <div class="producto-review-rating-count">
                                ${Object.values(juego.ratingDetalle).reduce((a, b) => a + b, 0)} reseñas
                            </div>
                        </div>
                        <div class="producto-review-bars">
                            ${[5, 4, 3, 2, 1].map(star => {
                                const porcentaje = juego.ratingDetalle[star] || 0;
                                const total = Object.values(juego.ratingDetalle).reduce((a, b) => a + b, 0);
                                const porcentajeTotal = total > 0 ? (porcentaje / total) * 100 : 0;
                                return `
                                    <div class="review-bar">
                                        <span class="review-bar-label">${star} estrellas</span>
                                        <div class="review-bar-progress" aria-hidden="true">
                                            <div class="review-bar-fill" style="width: ${porcentajeTotal}%"></div>
                                        </div>
                                        <span class="review-bar-percent">${porcentajeTotal.toFixed(0)}%</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>

                        <!-- Preview de reseñas (primeras 2) -->
                        <div class="review-preview-list" aria-label="Reseñas recientes">
                            ${juego.reseñas.slice(0, 2).map(reseña => `
                                <div class="review-preview-item">
                                    <div class="review-preview-header">
                                        <strong>${reseña.usuario}</strong>
                                        <span class="review-preview-rating">${renderStars(reseña.rating)}</span>
                                    </div>
                                    <div class="review-preview-content">${reseña.comentario.length > 120 ? reseña.comentario.slice(0, 120) + '...' : reseña.comentario}</div>
                                </div>
                            `).join('')}

                            ${juego.reseñas.length > 2 ? `
                                <div style="margin-top:0.6rem;">
                                    <button class="btn-view-reviews" data-target="#producto-review-list">Ver todas las reseñas (${juego.reseñas.length})</button>
                                </div>
                            ` : ''}
                        </div>
                    </div> <!-- fin producto-rating-below -->
                    <script>console.log('Producto: rating summary rendered for id ${juego.id}');</script>
                </div>
                
                <!-- Información -->
                <div class="producto-info">
                    <span class="producto-category ${juego.categoria}">${juego.plataforma}</span>
                    <h1 class="producto-title">${juego.titulo}</h1>
                    

                    
                    <!-- Plataformas -->
                    <div class="producto-platforms">
                        <div class="producto-platforms-title">Plataformas disponibles:</div>
                        <div class="producto-platforms-list">
                            ${juego.plataformasDisponibles.map(plataforma => `
                                <span class="platform-badge ${plataforma === juego.plataforma ? 'active' : ''}">
                                    <i class="fas fa-${plataforma.includes('Nintendo') ? 'gamepad' : plataforma.includes('PlayStation') ? 'playstation' : plataforma.includes('Xbox') ? 'xbox' : 'desktop'}"></i>
                                    ${plataforma}
                                </span>
                            `).join('')}
                        </div>
                    </div>
                    
                    <!-- Descripción -->
                    <p class="producto-description">${juego.descripcion}</p>
                    
                    <!-- Géneros y características -->
                    <div class="producto-features">
                        ${juego.genero.map(gen => `
                            <div class="producto-feature">
                                <i class="fas fa-tag"></i>
                                <span>${gen}</span>
                            </div>
                        `).join('')}
                        ${juego.caracteristicas.slice(0, 3).map(car => `
                            <div class="producto-feature">
                                <i class="fas fa-check-circle"></i>
                                <span>${car}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <!-- Precio y acciones -->
                    <div class="producto-price-section">
                        <div class="producto-price">
                            <span class="producto-price-current">$${juego.precio.toFixed(2)}</span>
                            ${juego.precioAnterior ? `
                                <span class="producto-price-old">$${juego.precioAnterior.toFixed(2)}</span>
                                <span class="producto-discount">-${Math.round((1 - juego.precio/juego.precioAnterior) * 100)}%</span>
                            ` : ''}
                        </div>

                        <!-- Especificaciones compactas junto al precio -->
                        <div class="producto-specs-inline" aria-label="Especificaciones técnicas">
                            <h4 class="producto-specs-inline-title">Especificaciones</h4>
                            <ul class="spec-list">
                                ${Object.entries(juego.especificaciones).map(([k, v]) => `
                                    <li class="spec-list-item"><span class="spec-label">${k}</span><span class="spec-value">${v}</span></li>
                                `).join('')}
                            </ul>
                        </div>


                        
                        <div class="stock-info" style="display: flex; align-items: center; gap: 0.5rem; margin: 1rem 0;">
                            <i class="fas fa-${juego.stock > 5 ? 'check' : 'exclamation-triangle'}" 
                               style="color: ${juego.stock > 5 ? 'var(--verde)' : 'var(--amarillo)'}"></i>
                            <span>${juego.stock > 5 ? 'En stock' : 'Últimas unidades'} (${juego.stock} disponibles)</span>
                        </div>
                        
                        <div class="producto-actions">
                            <button class="btn-buy" onclick="addToCartAndBuy(${juego.id})">
                                <i class="fas fa-shopping-cart"></i>
                                Añadir al carrito y comprar
                            </button>
                            <button class="btn-wishlist ${listaDeseos.includes(juego.id) ? 'active' : ''}" 
                                    onclick="toggleWishlist(${juego.id})">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            

            
            <!-- Reseñas y opiniones -->
            <div class="producto-reviews">
                <div class="producto-reviews-header">
                    <h3 class="producto-reviews-title">Reseñas y opiniones</h3>
                    <button class="filter-btn" onclick="mostrarFormularioResena()" style="background: var(--azul); color: white; border: none; padding: 0.5rem 1rem; border-radius: 5px; cursor: pointer;">
                        <i class="fas fa-edit"></i>
                        Escribir reseña
                    </button>
                </div>
                
                <!-- Resumen de calificaciones movido arriba, ver la sección de calificación debajo de la galería -->
                
                <div class="producto-review-list collapsed" id="producto-review-list">
                    ${juego.reseñas.map((reseña, idx) => `
                        <div class="producto-review-item" data-review-index="${idx}">
                            <div class="review-item-header">
                                <div class="review-item-user">
                                    <div class="review-item-avatar">${reseña.avatar}</div>
                                    <div>
                                        <div class="review-item-name">${reseña.usuario}</div>
                                        <div class="review-item-date">${reseña.fecha}</div>
                                    </div>
                                </div>
                                <div class="review-item-rating">
                                    ${renderStars(reseña.rating)}
                                </div>
                            </div>
                            <div class="review-item-content">
                                ${reseña.comentario}
                            </div>
                            <div class="review-item-helpful">
                                <span>¿Te resultó útil esta reseña?</span>
                                <button onclick="marcarResenaUtil(${reseña.id})" style="background: none; border: 1px solid #ddd; padding: 0.3rem 0.8rem; border-radius: 4px; cursor: pointer;">
                                    <i class="fas fa-thumbs-up"></i>
                                    Sí (${reseña.votosUtiles})
                                </button>
                                <button onclick="marcarResenaNoUtil(${reseña.id})" style="background: none; border: 1px solid #ddd; padding: 0.3rem 0.8rem; border-radius: 4px; cursor: pointer;">
                                    <i class="fas fa-thumbs-down"></i>
                                    No (${reseña.votosTotales - reseña.votosUtiles})
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <!-- Videos e imágenes -->
            ${(juego.videos.length > 0 || juego.imagenes.length > 1) ? `
                <div class="producto-media">
                    <h3 class="producto-media-title">Videos e imágenes</h3>
                    <div class="producto-media-gallery">
                        ${juego.videos.map((video, index) => `
                            <div class="media-item" onclick="abrirVideoModal('${video}', '${juego.titulo} - Video ${index + 1}')">
                                <video muted style="width: 100%; height: 200px; object-fit: cover;">
                                    <source src="${video}" type="video/mp4">
                                </video>
                                <div class="media-item-overlay">
                                    <i class="fas fa-play"></i> Ver video
                                </div>
                            </div>
                        `).join('')}
                        ${juego.imagenes.slice(1).map((img, index) => `
                            <div class="media-item" onclick="abrirImagenModal('${img}', '${juego.titulo} - Imagen ${index + 2}')">
                                <img src="${img}" alt="Imagen ${index + 2}" style="width: 100%; height: 200px; object-fit: cover;">
                                <div class="media-item-overlay">
                                    <i class="fas fa-expand"></i> Ampliar
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
            
            <!-- Productos similares -->
            ${productosSimilares.length > 0 ? `
                <div class="producto-related">
                    <h3 class="producto-related-title">Productos similares</h3>
                    <div class="producto-related-grid">
                        ${productosSimilares.map(juegoSimilar => `
                            <div class="juego-card" data-id="${juegoSimilar.id}" style="cursor: pointer;">
                                <img src="${juegoSimilar.imagen}" alt="${juegoSimilar.titulo}" class="juego-img">
                                <div class="juego-body">
                                    <span class="juego-categoria ${juegoSimilar.categoria}">${juegoSimilar.plataforma}</span>
                                    <h3 class="juego-title">${juegoSimilar.titulo}</h3>
                                    <div class="juego-price">
                                        <span class="precio-actual">$${juegoSimilar.precio.toFixed(2)}</span>
                                        ${juegoSimilar.precioAnterior ? `
                                            <span class="precio-anterior">$${juegoSimilar.precioAnterior.toFixed(2)}</span>
                                        ` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    // Limpiar y mostrar contenido
    pageContent.innerHTML = '';
    const pageDiv = document.createElement('div');
    pageDiv.id = 'producto-page';
    pageDiv.className = 'page active';
    pageDiv.innerHTML = html;
    pageContent.appendChild(pageDiv);
    
    // Agregar eventos a los enlaces
    setupProductPageLinks();
    setupReviewPreview();
    
    // Configurar eventos para productos similares
    document.querySelectorAll('.producto-related .juego-card').forEach(card => {
        card.addEventListener('click', function() {
            const juegoId = parseInt(this.getAttribute('data-id'));
            loadPageProducto('producto', juegoId);
        });
    });
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Configurar enlaces en la página de producto
function setupProductPageLinks() {
    // Breadcrumbs
    document.querySelectorAll('.producto-breadcrumbs a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (this.getAttribute('data-page')) {
                const page = this.getAttribute('data-page');
                loadPageProducto(page);
            } else if (this.getAttribute('data-categoria')) {
                const categoria = this.getAttribute('data-categoria');
                if (typeof loadCatalogo === 'function') {
                    loadCatalogo(categoria);
                } else {
                    loadPageProducto('catalogo');
                }
            }
        });
    });
}

// Setup show/hide for reviews
function setupReviewPreview() {
    const previewBtn = document.querySelector('.btn-view-reviews');
    const fullList = document.getElementById('producto-review-list');
    if (!previewBtn || !fullList) return;

    previewBtn.addEventListener('click', function() {
        const isCollapsed = fullList.classList.contains('collapsed');
        if (isCollapsed) {
            // expand
            fullList.classList.remove('collapsed');
            previewBtn.textContent = 'Ocultar reseñas';
            // smooth scroll to full list
            setTimeout(() => {
                fullList.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 50);
        } else {
            // collapse
            fullList.classList.add('collapsed');
            previewBtn.textContent = `Ver todas las reseñas (${fullList.querySelectorAll('.producto-review-item').length})`;
            previewBtn.focus();
        }
    });
}

// Actualizar botón de retroceso
function updateBackButton() {
    if (!backBtn) return;
    // Sync with localStorage in case other tabs changed it
    const navHistory = JSON.parse(localStorage.getItem('gamezone_nav_history')) || ['home'];
    // Hide back button on home or when there is no meaningful previous page
    if (navHistory.length <= 1 || (window.currentPage && window.currentPage === 'home')) {
        backBtn.style.display = 'none';
        backBtn.onclick = null;
    } else {
        backBtn.style.display = 'flex';
        backBtn.onclick = goBack;
    }
}

// Navegar hacia atrás
function goBack() {
    // Ensure we have the latest navigation history from localStorage
    navigationHistory = JSON.parse(localStorage.getItem('gamezone_nav_history')) || ['home'];

    if (navigationHistory.length > 1) {
        navigationHistory.pop();
        localStorage.setItem('gamezone_nav_history', JSON.stringify(navigationHistory));
        
        const previousPage = navigationHistory[navigationHistory.length - 1];
        
        if (previousPage === 'home') {
            if (typeof loadPageProducto === 'function') {
                loadPageProducto('home');
            } else if (typeof loadPage === 'function') {
                loadPage('home');
            }
        } else if (previousPage === 'catalogo') {
            if (typeof loadCatalogo === 'function') {
                loadCatalogo('all');
            } else if (typeof loadPageProducto === 'function') {
                loadPageProducto('catalogo');
            } else if (typeof loadPage === 'function') {
                loadPage('catalogo');
            }
        } else {
            if (typeof loadPageProducto === 'function') {
                loadPageProducto(previousPage);
            } else if (typeof loadPage === 'function') {
                loadPage(previousPage);
            }
        }
        
        if (navigationHistory.length === 1 && navigationHistory[0] === 'home') {
            backBtn.style.display = 'none';
        }
    }
}

// Cambiar imagen principal del producto
function changeProductImage(imageUrl, element) {
    // Cambiar imagen principal
    const mainImage = document.getElementById('main-image');
    if (mainImage) {
        mainImage.src = imageUrl;
    }
    
    // Actualizar thumbs activos
    document.querySelectorAll('.producto-image-thumb').forEach(thumb => {
        thumb.classList.remove('active');
    });
    
    element.classList.add('active');
}

// Renderizar estrellas
function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Calcular rating promedio
function calcularRatingPromedio(ratingDetalle) {
    let totalPuntos = 0;
    let totalReseñas = 0;
    
    for (const [estrellas, cantidad] of Object.entries(ratingDetalle)) {
        totalPuntos += parseInt(estrellas) * cantidad;
        totalReseñas += cantidad;
    }
    
    return totalReseñas > 0 ? totalPuntos / totalReseñas : 0;
}

// Añadir al carrito y comprar
function addToCartAndBuy(juegoId) {
    const juego = juegosDetallados.find(j => j.id === juegoId);
    if (!juego) return;
    
    // Añadir al carrito
    if (typeof addToCart === 'function') {
        addToCart(juegoId);
    }
    
    // Mostrar mensaje
    showNotification(`${juego.titulo} añadido al carrito. ¿Deseas proceder al pago?`, 'success');
    
    // Abrir modal del carrito después de un segundo
    setTimeout(() => {
        if (typeof openCartModal === 'function') {
            openCartModal();
        }
    }, 1000);
}

// Alternar lista de deseos
function toggleWishlist(juegoId) {
    const index = listaDeseos.indexOf(juegoId);
    const btn = document.querySelector('.btn-wishlist');
    
    if (index === -1) {
        // Añadir a lista de deseos
        listaDeseos.push(juegoId);
        if (btn) btn.classList.add('active');
        showNotification('Añadido a lista de deseos', 'success');
    } else {
        // Quitar de lista de deseos
        listaDeseos.splice(index, 1);
        if (btn) btn.classList.remove('active');
        showNotification('Eliminado de lista de deseos', 'info');
    }
    
    // Guardar en localStorage
    localStorage.setItem('gamezone_wishlist', JSON.stringify(listaDeseos));
}

// Abrir modal de video
function abrirVideoModal(videoUrl, titulo) {
    const modal = document.createElement('div');
    modal.className = 'modal video-modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            <h3 class="modal-title">${titulo}</h3>
            <div class="video-container">
                <video controls autoplay style="width: 100%; height: 100%;">
                    <source src="${videoUrl}" type="video/mp4">
                    Tu navegador no soporta el elemento de video.
                </video>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.remove();
        }
    });
}

// Abrir modal de imagen
function abrirImagenModal(imageUrl, titulo) {
    const modal = document.createElement('div');
    modal.className = 'modal image-modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            <img src="${imageUrl}" alt="${titulo}" style="max-width: 100%; max-height: 80vh;">
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.remove();
        }
    });
}

// Mostrar formulario de reseña
function mostrarFormularioResena() {
    if (!isLoggedIn()) {
        showNotification('Debes iniciar sesión para escribir una reseña', 'error');
        const lm = document.getElementById('login-modal'); if (lm) lm.classList.add('active');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 500px;">
            <button class="modal-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
            <h2 class="modal-title"><i class="fas fa-edit"></i> Escribe tu reseña</h2>
            <div class="modal-body">
                <form id="review-form">
                    <div class="form-group">
                        <label>Calificación</label>
                        <div class="rating-input" style="display: flex; gap: 0.5rem; font-size: 1.5rem;">
                            ${[1,2,3,4,5].map(i => `
                                <i class="far fa-star" data-rating="${i}" 
                                   onmouseover="hoverRating(this)" 
                                   onclick="selectRating(this)"
                                   style="cursor: pointer; color: #ddd;"></i>
                            `).join('')}
                        </div>
                        <input type="hidden" id="review-rating" value="5">
                    </div>
                    
                    <div class="form-group">
                        <label for="review-title">Título</label>
                        <input type="text" id="review-title" class="form-control" placeholder="Resumen de tu opinión" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="review-content">Reseña</label>
                        <textarea id="review-content" class="form-control" rows="5" placeholder="Comparte tu experiencia con este juego..." required></textarea>
                    </div>
                    
                    <div class="form-group">
                        <label class="checkbox-label">
                            <input type="checkbox" id="recommend-game" checked>
                            <span>Recomiendo este juego</span>
                        </label>
                    </div>
                    
                    <button type="submit" class="btn-submit" style="background: var(--verde); color: white; border: none; padding: 1rem; border-radius: 5px; width: 100%; cursor: pointer;">
                        <i class="fas fa-paper-plane"></i>
                        Publicar reseña
                    </button>
                </form>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Configurar formulario
    const form = modal.querySelector('#review-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const rating = document.getElementById('review-rating').value;
        const title = document.getElementById('review-title').value;
        const content = document.getElementById('review-content').value;
        const recommend = document.getElementById('recommend-game').checked;
        
        showNotification('¡Reseña publicada con éxito!', 'success');
        modal.remove();
    });
    
    // Cerrar modal al hacer clic fuera
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.remove();
        }
    });
}

// Funciones auxiliares para rating
let currentHoverRating = 0;

function hoverRating(element) {
    const rating = parseInt(element.getAttribute('data-rating'));
    const stars = element.parentElement.querySelectorAll('i');
    
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
            star.style.color = 'var(--amarillo)';
        } else {
            star.classList.remove('fas');
            star.classList.add('far');
            star.style.color = '#ddd';
        }
    });
    
    currentHoverRating = rating;
}

function selectRating(element) {
    const rating = parseInt(element.getAttribute('data-rating'));
    document.getElementById('review-rating').value = rating;
    
    const stars = element.parentElement.querySelectorAll('i');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.remove('far');
            star.classList.add('fas');
            star.style.color = 'var(--amarillo)';
        } else {
            star.classList.remove('fas');
            star.classList.add('far');
            star.style.color = '#ddd';
        }
    });
}

// Marcar reseña como útil
function marcarResenaUtil(resenaId) {
    if (!isLoggedIn()) {
        showNotification('Debes iniciar sesión para votar', 'error');
        const lm = document.getElementById('login-modal'); if (lm) lm.classList.add('active');
        return;
    }
    
    showNotification('¡Gracias por tu voto!', 'success');
}

// Marcar reseña como no útil
function marcarResenaNoUtil(resenaId) {
    if (!isLoggedIn()) {
        showNotification('Debes iniciar sesión para votar', 'error');
        const lm = document.getElementById('login-modal'); if (lm) lm.classList.add('active');
        return;
    }
    
    showNotification('¡Gracias por tu voto!', 'success');
}

// Obtener nombre de categoría
function getCategoriaNombre(categoria) {
    const categorias = {
        all: 'Catálogo Completo',
        nintendo: 'Juegos Nintendo',
        playstation: 'Juegos PlayStation',
        xbox: 'Juegos Xbox',
        pc: 'Juegos PC'
    };
    
    return categorias[categoria] || 'Catálogo';
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    // Primero, eliminar notificaciones existentes
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: ${type === 'success' ? 'var(--verde)' : type === 'error' ? 'var(--rojo)' : 'var(--azul)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Configurar sistema de login
function setupLoginSystem() {
	const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    if (!loginBtn || !loginModal) return;
    
    // Botón de login
    loginBtn.addEventListener('click', (e) => {
        // If not logged, open the modal and default to login tab
        if (!isLoggedIn()) {
            loginModal.classList.add('active');
            const loginTab = document.querySelector('.auth-tab[data-target="#login-panel"]');
            if (loginTab) loginTab.click();
            return;
        }

        // If logged in, navigate to the account page
        if (typeof loadPage === 'function') {
            loadPage('mi-cuenta');
            return;
        }
        // Fallback behavior
        showNotification('Ya estás conectado. Redirigiendo a Mi Cuenta...', 'info');
    });
    
    // Cerrar modal de login
    const closeBtn = loginModal.querySelector('.modal-close');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });
    }
    
    // Formulario de login: dejar el manejo centralizado en init.js para validar credenciales
    // No se añade aquí ningún submit handler para evitar dobles-inicios de sesión.
    // Si se desea añadir comportamientos específicos (p.ej. prefill), se pueden implementar aquí sin iniciar sesión directamente.

    
    // Botones sociales
    document.querySelectorAll('.btn-social').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Funcionalidad en desarrollo', 'info');
        });
    });
    
    // Enlace a registro
    const registerLink = document.getElementById('register-link');
    if (registerLink) {
        registerLink.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Página de registro en desarrollo', 'info');
        });
    }
    
    // Actualizar botón de login inicialmente
    updateLoginButton();
}

// Actualizar botón de login
function updateLoginButton() {
    const loginBtn = document.getElementById('login-btn');
    if (!loginBtn) return;
    
    let user = null;
    try { user = JSON.parse(localStorage.getItem('gamezone_user')); } catch (e) { user = null; }

    if (user && (user.email || user.user)) {
        loginBtn.innerHTML = `<i class="fas fa-user-check"></i>`;
        loginBtn.title = `Hola, ${user.nombre || user.user || user.email}`;
    } else {
        loginBtn.innerHTML = `<i class="fas fa-user"></i>`;
        loginBtn.title = 'Iniciar sesión';
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Configurar sistema de login si existe
    if (typeof setupLoginSystem === 'function') {
        setupLoginSystem();
    }
    
    // Actualizar juegos en spa.js con los detallados si existe
    if (window.juegos) {
        window.juegos = juegosDetallados.map(j => ({
            id: j.id,
            titulo: j.titulo,
            descripcion: j.descripcion.substring(0, 100) + '...',
            precio: j.precio,
            precioAnterior: j.precioAnterior,
            categoria: j.categoria,
            plataforma: j.plataforma,
            imagen: j.imagen,
            rating: j.rating,
            stock: j.stock,
            oferta: j.oferta,
            exclusivo: j.exclusivo,
            caracteristicas: j.caracteristicas.slice(0, 3)
        }));
    }
});

// Exportar funciones para uso global




window.loadProductoPage = loadProductoPage;
window.loadPageProducto = loadPageProducto;
window.changeProductImage = changeProductImage;
window.abrirVideoModal = abrirVideoModal;
window.abrirImagenModal = abrirImagenModal;
window.mostrarFormularioResena = mostrarFormularioResena;
window.hoverRating = hoverRating;
window.selectRating = selectRating;
window.marcarResenaUtil = marcarResenaUtil;
window.marcarResenaNoUtil = marcarResenaNoUtil;
window.addToCartAndBuy = addToCartAndBuy;
window.toggleWishlist = toggleWishlist;
window.showNotification = showNotification;
window.updateBackButton = updateBackButton;
window.goBack = goBack;
// Reemplaza las exportaciones confusas por:
window.GameZone = window.GameZone || {};
window.GameZone.renderProductoPage = renderProductoPage;
window.GameZone.updateBackButton = updateBackButton;
window.GameZone.goBack = goBack;