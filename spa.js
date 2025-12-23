// Datos de juegos
const juegos = [
    {
        id: 1,
        titulo: "The Legend of Zelda: Tears of the Kingdom",
        descripcion: "La esperada secuela de Breath of the Wild. Explora los cielos y descubre los misterios de Hyrule.",
        precio: 69.99,
        precioAnterior: 79.99,
        categoria: "nintendo",
        plataforma: "Nintendo Switch",
        imagen: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 15,
        oferta: true,
        exclusivo: true,
        caracteristicas: ["Mundo abierto", "Puzzles", "Aventura épica", "120+ horas de juego"]
    },
    {
        id: 2,
        titulo: "God of War Ragnarok",
        descripcion: "Kratos y Atreus se embarcan en un viaje mítico para prevenir el Ragnarok.",
        precio: 79.99,
        precioAnterior: 89.99,
        categoria: "playstation",
        plataforma: "PS5",
        imagen: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 8,
        oferta: false,
        exclusivo: true,
        caracteristicas: ["Acción", "Historia épica", "Combate táctico", "Gráficos 4K"]
    },
    {
        id: 3,
        titulo: "Halo Infinite",
        descripcion: "El Jefe Maestro regresa en la aventura más grande de Halo hasta la fecha.",
        precio: 59.99,
        precioAnterior: 69.99,
        categoria: "xbox",
        plataforma: "Xbox Series X",
        imagen: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=400&q=80",
        rating: 4,
        stock: 12,
        oferta: true,
        exclusivo: true,
        caracteristicas: ["Shooter", "Multijugador", "Campaña épica", "Mundo abierto"]
    },
    {
        id: 4,
        titulo: "Baldur's Gate 3",
        descripcion: "Un RPG épico ambientado en el universo de Dungeons & Dragons.",
        precio: 59.99,
        precioAnterior: null,
        categoria: "pc",
        plataforma: "PC",
        imagen: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 20,
        oferta: false,
        exclusivo: false,
        caracteristicas: ["RPG", "Cooperativo", "Decisiones importantes", "100+ horas"]
    },
    {
        id: 5,
        titulo: "Super Mario Odyssey",
        descripcion: "Únete a Mario en una aventura 3D por todo el mundo para rescatar a la Princesa Peach.",
        precio: 49.99,
        precioAnterior: 59.99,
        categoria: "nintendo",
        plataforma: "Nintendo Switch",
        imagen: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 25,
        oferta: true,
        exclusivo: true,
        caracteristicas: ["Plataformas 3D", "Multijugador", "Mundos diversos", "Para todas las edades"]
    },
    {
        id: 6,
        titulo: "Spider-Man 2",
        descripcion: "Peter Parker y Miles Morales se unen para enfrentar nuevas amenazas en Nueva York.",
        precio: 79.99,
        precioAnterior: null,
        categoria: "playstation",
        plataforma: "PS5",
        imagen: "https://images.unsplash.com/photo-1632501641765-e568d28bc6c8?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 10,
        oferta: false,
        exclusivo: true,
        caracteristicas: ["Acción", "Mundo abierto", "Dos protagonistas", "Trajes alternativos"]
    },
    {
        id: 7,
        titulo: "Starfield",
        descripcion: "Explora más de 1000 planetas en este RPG espacial de los creadores de Skyrim.",
        precio: 69.99,
        precioAnterior: 79.99,
        categoria: "xbox",
        plataforma: "Xbox Series X",
        imagen: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?auto=format&fit=crop&w=400&q=80",
        rating: 4,
        stock: 18,
        oferta: true,
        exclusivo: true,
        caracteristicas: ["RPG espacial", "Exploración", "Creación de personaje", "1000+ planetas"]
    },
    {
        id: 8,
        titulo: "Cyberpunk 2077: Phantom Liberty",
        descripcion: "Expansión completa con nueva historia, personajes y área para explorar.",
        precio: 29.99,
        precioAnterior: 49.99,
        categoria: "pc",
        plataforma: "PC",
        imagen: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=400&q=80",
        rating: 4,
        stock: 30,
        oferta: true,
        exclusivo: false,
        caracteristicas: ["RPG", "Ciberpunk", "Mundo abierto", "Historia ramificada"]
    },
    {
        id: 9,
        titulo: "Animal Crossing: New Horizons",
        descripcion: "Crea tu propia isla paradisíaca y vive una vida tranquila con animales adorables.",
        precio: 54.99,
        precioAnterior: 59.99,
        categoria: "nintendo",
        plataforma: "Nintendo Switch",
        imagen: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 22,
        oferta: true,
        exclusivo: true,
        caracteristicas: ["Simulación", "Multijugador", "Personalización", "Eventos estacionales"]
    },
    {
        id: 10,
        titulo: "Final Fantasy XVI",
        descripcion: "Una nueva entrega de la saga Final Fantasy con combate acción y historia épica.",
        precio: 69.99,
        precioAnterior: null,
        categoria: "playstation",
        plataforma: "PS5",
        imagen: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 14,
        oferta: false,
        exclusivo: true,
        caracteristicas: ["RPG", "Combate acción", "Historia épica", "Gráficos cinematográficos"]
    },
    {
        id: 11,
        titulo: "Forza Horizon 5",
        descripcion: "Carreras en mundo abierto en los vibrantes paisajes de México.",
        precio: 59.99,
        precioAnterior: 69.99,
        categoria: "xbox",
        plataforma: "Xbox Series X",
        imagen: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 16,
        oferta: true,
        exclusivo: true,
        caracteristicas: ["Carreras", "Mundo abierto", "500+ coches", "Multijugador"]
    },
    {
        id: 12,
        titulo: "Elden Ring",
        descripcion: "RPG de acción en un vasto mundo fantástico creado por Hidetaka Miyazaki y George R.R. Martin.",
        precio: 59.99,
        precioAnterior: 69.99,
        categoria: "pc",
        plataforma: "PC",
        imagen: "https://images.unsplash.com/photo-1512138664757-360e0aad5132?auto=format&fit=crop&w=400&q=80",
        rating: 5,
        stock: 9,
        oferta: true,
        exclusivo: false,
        caracteristicas: ["RPG", "Mundo abierto", "Desafiante", "Cooperativo"]
    }
];

// Variables globales de SPA
let currentPage = 'home';
let currentCategory = 'all';
let currentSearch = '';
let carrito = [];
try {
    const raw = localStorage.getItem('gamezone_carrito');
    carrito = raw ? JSON.parse(raw) : [];
} catch (err) {
    console.warn('No se pudo parsear gamezone_carrito, inicializando carrito vacío.', err);
    carrito = [];
}

// Elementos del DOM
const cartCount = document.querySelector('.cart-count');
const cartCountNav = document.querySelector('.cart-count-nav');
const cartBtn = document.querySelector('.cart-btn');
const cartModal = document.getElementById('cart-modal');
const productModal = document.getElementById('product-modal');
const searchBar = document.querySelector('.search-bar');
const searchResults = document.querySelector('.search-results');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mainNav = document.querySelector('.main-nav');

// Páginas disponibles
const pages = {
    home: 'home',
    catalogo: 'catalogo',
    ofertas: 'ofertas',
    carrito: 'carrito',
    contacto: 'contacto',
    nosotros: 'nosotros',
    tiendas: 'tiendas',
    trabajos: 'trabajos',
    preguntas: 'preguntas',
    envios: 'envios',
    garantia: 'garantia',
    privacidad: 'privacidad',
    cookies: 'cookies',
    terminos: 'terminos',
    aviso: 'aviso',
    exclusivo: 'exclusivo',
    masvendidos: 'masvendidos',
    soporte: 'soporte',
    producto: 'producto',
    'mi-cuenta': 'mi-cuenta'
};

// Inicialización
function init() {
    console.log('SPA inicializando...');
    updateCartCount();
    loadPage('home');
    setupEventListeners();
    setupNavigation();
}

// Configurar event listeners
function setupEventListeners() {
    // Menú móvil (mejorado)
    if (mobileMenuToggle && mainNav) {
        // ensure mainNav has an id for a11y
        if (!mainNav.id) mainNav.id = 'main-nav';
        mobileMenuToggle.setAttribute('aria-controls', mainNav.id);
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mainNav.setAttribute('aria-hidden', 'true');

        mobileMenuToggle.addEventListener('click', () => {
            const opening = !mainNav.classList.contains('active');
            mainNav.classList.toggle('active');
            mobileMenuToggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
            mainNav.setAttribute('aria-hidden', opening ? 'false' : 'true');
            mobileMenuToggle.innerHTML = mainNav.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';

            if (opening) {
                // focus first visible nav link for accessibility
                const firstLink = mainNav.querySelector('.nav-link, a');
                if (firstLink) firstLink.focus();
            } else {
                mobileMenuToggle.focus();
            }
        });
    }

    // Búsqueda
    if (searchBar) {
        searchBar.addEventListener('input', handleSearch);
        searchBar.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchBar.value);
            }
        });
    }

    // Cerrar modales al hacer clic fuera y comportamientos globales
    document.addEventListener('click', (e) => {
        if (e.target && e.target.classList && e.target.classList.contains('modal')) {
            closeModal(e.target);
        }

        if (searchResults && !e.target.closest('.search-wrapper')) {
            searchResults.classList.remove('active');
        }

        if (mainNav && !e.target.closest('.main-nav') && !e.target.closest('.mobile-menu-toggle')) {
            mainNav.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });

    // Botones de cerrar modal
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });

    // Carrito
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            openCartModal();
        });
    }
}

// Configurar navegación
function setupNavigation() {
    // Navegación por enlaces
    document.querySelectorAll('[data-page]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            loadPage(page);
            
            // Cerrar menú móvil
            if (window.innerWidth < 768) {
                mainNav.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
                }
            }
        });
    });

    // Navegación por categorías
    document.querySelectorAll('[data-categoria]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const categoria = this.getAttribute('data-categoria');
            loadCatalogo(categoria);
        });
    });
}

// Cargar página
function loadPage(page, productoId = null) {
    console.log('Cargando página:', page, 'productoId:', productoId);
    
    // Si es página de producto y tenemos ID, usar la función de producto.js
    if (page === 'producto' && productoId !== null) {
        if (typeof loadProductoPage === 'function') {
            loadProductoPage(productoId);
            currentPage = 'producto';
            updateActiveNav();
            return;
        }
    }
    
    if (!pages[page]) {
        console.error('Página no encontrada:', page);
        page = 'home';
    }
    
    currentPage = page;
    updateActiveNav();

    // Update navigation history so back button returns to previous SPA page
    let navHistory = JSON.parse(localStorage.getItem('gamezone_nav_history')) || ['home'];
    if (page === 'home') {
        // When user navigates to home, we treat it as a reset point — clear history so "back" isn't needed.
        navHistory = ['home'];
        localStorage.setItem('gamezone_nav_history', JSON.stringify(navHistory));
    } else {
        if (navHistory[navHistory.length - 1] !== page) {
            navHistory.push(page);
            localStorage.setItem('gamezone_nav_history', JSON.stringify(navHistory));
        }
    }

    // Toggle back button visibility based on whether there's a meaningful previous page
    const backBtn = document.getElementById('back-btn');
    if (backBtn) {
        if (page === 'home' || (navHistory.length <= 1)) {
            backBtn.style.display = 'none';
        } else {
            backBtn.style.display = 'flex';
        }
    }

    switch(page) {
        case 'home':
            loadHomePage();
            break;
        case 'catalogo':
            loadCatalogo();
            break;
        case 'ofertas':
            loadOfertasPage();
            break;
        case 'carrito':
            loadCarritoPage();
            break;
        case 'contacto':
            loadContactoPage();
            break;
        case 'exclusivo':
            loadExclusivoPage();
            break;
        case 'masvendidos':
            loadMasVendidosPage();
            break;
        case 'soporte':
            loadSoportePage();
            break;
        case 'mi-cuenta':
            loadUserPage();
            break;
        default:
            loadGenericPage(page);
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Actualizar navegación activa
function updateActiveNav() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Cargar página de inicio
function loadHomePage() {
    const pageContent = document.getElementById('page-content');
    if (!pageContent) {
        console.error('Elemento page-content no encontrado');
        return;
    }
    
    const html = `
        <div class="introduccion">
            <div class="intro-content">
                <h1 class="intro-title">Bienvenido a GameZone</h1>
                <p class="intro-text">
                    Tu destino definitivo para videojuegos, consolas y accesorios. En GameZone nos apasiona el mundo gaming 
                    y queremos ofrecerte la mejor experiencia de compra con los últimos lanzamientos, ofertas exclusivas 
                    y el catálogo más completo del mercado.
                </p>
                
                <div class="intro-features">
                    <div class="feature-item shipping">
                        <i class="fas fa-shipping-fast feature-icon"></i>
                        <h3>Envío Rápido</h3>
                        <p>Entrega en 24-48 horas</p>
                    </div>
                    
                    <div class="feature-item feature-highlight">
                        <i class="fas fa-shield-alt feature-icon"></i>
                        <h3>Garantía</h3>
                        <p>2 años en todos los productos</p>
                    </div>
                    
                    <div class="feature-item feature-highlight">
                        <i class="fas fa-tags feature-icon"></i>
                        <h3>Mejores Precios</h3>
                        <p>Garantía de precio más bajo</p>
                    </div>
                    
                    <div class="feature-item feature-highlight">
                        <i class="fas fa-headset feature-icon"></i>
                        <h3>Soporte 24/7</h3>
                        <p>Asistencia técnica especializada</p>
                    </div>
                </div>
            </div>
        </div>
        
        <section class="destacados">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Juegos Destacados</h2>
                <a href="#catalogo" class="filter-btn" data-page="catalogo">
                    Ver Todos
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
            
            <div class="catalogo-grid" id="destacados-grid">
                        ${renderSitemapCarousel(juegos.slice(0, 4), 'destacados')}
            </div>
        </section>
        
        <section class="ofertas">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Ofertas Especiales</h2>
                <a href="#ofertas" class="filter-btn" data-page="ofertas">
                    Ver Todas
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
            
            <div class="catalogo-grid" id="ofertas-grid">
                ${renderSitemapCarousel(juegos.filter(juego => juego.oferta).slice(0, 4), 'ofertas')}
            </div>
        </section>
    `;
    
    pageContent.innerHTML = `<div id="home-page" class="page active">${html}</div>`;
    // Inicializar comportamientos: carrusel y botones
    setupSitemapCarousel('destacados');
    setupSitemapCarousel('ofertas');
    setupJuegoButtons();
}

// Cargar catálogo
function loadCatalogo(categoria = 'all') {
    currentCategory = categoria;
    const pageContent = document.getElementById('page-content');
    
    let filteredJuegos = juegos;
    if (categoria !== 'all') {
        filteredJuegos = juegos.filter(juego => juego.categoria === categoria);
    }
    
    const categoriaNombre = getCategoriaNombre(categoria);
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">${categoriaNombre}</h2>
                <div class="catalogo-filters">
                    <button class="filter-btn ${categoria === 'all' ? 'active' : ''}" data-filter="all">
                        <i class="fas fa-th"></i>
                        Todos
                    </button>
                    <button class="filter-btn ${categoria === 'nintendo' ? 'active' : ''}" data-filter="nintendo">
                        <i class="fas fa-gamepad"></i>
                        Nintendo
                    </button>
                    <button class="filter-btn ${categoria === 'playstation' ? 'active' : ''}" data-filter="playstation">
                        <i class="fab fa-playstation"></i>
                        PlayStation
                    </button>
                    <button class="filter-btn ${categoria === 'xbox' ? 'active' : ''}" data-filter="xbox">
                        <i class="fab fa-xbox"></i>
                        Xbox
                    </button>
                    <button class="filter-btn ${categoria === 'pc' ? 'active' : ''}" data-filter="pc">
                        <i class="fas fa-desktop"></i>
                        PC
                    </button>
                </div>
            </div>
            
            <div class="catalogo-grid" id="catalogo-grid">
                ${renderJuegos(filteredJuegos)}
            </div>
        </div>
    `;
    
    pageContent.innerHTML = `<div id="catalogo-page" class="page active">${html}</div>`;
    setupFilterButtons();
    setupJuegoButtons();
}

// Cargar página de ofertas
function loadOfertasPage() {
    const ofertasJuegos = juegos.filter(juego => juego.oferta);
    const pageContent = document.getElementById('page-content');
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Ofertas Especiales</h2>
                <div class="catalogo-filters">
                    <button class="filter-btn active" data-filter="all">
                        <i class="fas fa-fire"></i>
                        Todas las Ofertas
                    </button>
                </div>
            </div>
            
            ${ofertasJuegos.length > 0 ? `
                <div class="catalogo-grid">
                    ${renderJuegos(ofertasJuegos)}
                </div>
            ` : `
                <div class="no-results">
                    <i class="fas fa-tag fa-3x"></i>
                    <h3>No hay ofertas disponibles en este momento</h3>
                    <p>Vuelve pronto para descubrir nuestras promociones especiales</p>
                </div>
            `}
        </div>
    `;
    
    pageContent.innerHTML = `<div id="ofertas-page" class="page active">${html}</div>`;
    setupJuegoButtons();
}

// Cargar página del carrito
function loadCarritoPage() {
    const pageContent = document.getElementById('page-content');
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Mi Carrito</h2>
                ${carrito.length > 0 ? `
                    <button class="filter-btn" id="clear-cart-btn">
                        <i class="fas fa-trash"></i>
                        Vaciar Carrito
                    </button>
                ` : ''}
            </div>
            
            ${carrito.length > 0 ? `
                <div class="cart-items">
                    ${carrito.map(item => `
                        <div class="cart-item" data-id="${item.id}">
                            <img src="${item.imagen}" alt="${item.titulo}" class="cart-item-img">
                            <div class="cart-item-info">
                                <div class="cart-item-title">${item.titulo}</div>
                                <div class="cart-item-platform">${item.plataforma}</div>
                                <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn" data-action="decrease">-</button>
                                    <span class="quantity">${item.cantidad}</span>
                                    <button class="quantity-btn" data-action="increase">+</button>
                                </div>
                            </div>
                            <button class="cart-item-remove" data-id="${item.id}">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>
                    `).join('')}
                </div>
                
                <div class="cart-total">
                    <span>Total:</span>
                    <span>$${calculateCartTotal().toFixed(2)}</span>
                </div>
                
                <div class="cart-actions">
                    <button class="btn-checkout">
                        <i class="fas fa-credit-card"></i>
                        Proceder al Pago
                    </button>
                </div>
            ` : `
                <div class="no-results">
                    <i class="fas fa-shopping-cart fa-3x"></i>
                    <h3>Tu carrito está vacío</h3>
                    <p>¡Explora nuestro catálogo y añade algunos juegos!</p>
                    <button class="btn-add" data-page="catalogo" style="margin-top: 1rem;">
                        <i class="fas fa-gamepad"></i>
                        Ver Catálogo
                    </button>
                </div>
            `}
        </div>
    `;
    
    pageContent.innerHTML = `<div id="carrito-page" class="page active">${html}</div>`;
    setupCartPageButtons();
}

// Cargar página de contacto
function loadContactoPage() {
    const pageContent = document.getElementById('page-content');
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Contáctanos</h2>
            </div>
            
            <div class="contacto-form">
                <div class="form-group">
                    <label for="nombre">Nombre</label>
                    <input type="text" id="nombre" class="form-control" placeholder="Tu nombre">
                </div>
                
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" class="form-control" placeholder="tu@email.com">
                </div>
                
                <div class="form-group">
                    <label for="asunto">Asunto</label>
                    <input type="text" id="asunto" class="form-control" placeholder="¿En qué podemos ayudarte?">
                </div>
                
                <div class="form-group">
                    <label for="mensaje">Mensaje</label>
                    <textarea id="mensaje" class="form-control" placeholder="Escribe tu mensaje aquí..."></textarea>
                </div>
                
                <button class="btn-submit" id="submit-contact">
                    <i class="fas fa-paper-plane"></i>
                    Enviar Mensaje
                </button>
            </div>
            
            <div style="margin-top: 3rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem;">
                <div class="feature-item">
                    <i class="fas fa-phone feature-icon"></i>
                    <h3>Teléfono</h3>
                    <p>+34 900 123 456</p>
                </div>
                
                <div class="feature-item">
                    <i class="fas fa-envelope feature-icon"></i>
                    <h3>Email</h3>
                    <p>info@gamezone.com</p>
                </div>
                
                <div class="feature-item">
                    <i class="fas fa-clock feature-icon"></i>
                    <h3>Horario</h3>
                    <p>Lunes a Viernes: 9:00 - 20:00</p>
                    <p>Sábados: 10:00 - 14:00</p>
                </div>
            </div>
        </div>
    `;
    
    pageContent.innerHTML = `<div id="contacto-page" class="page active">${html}</div>`;
    setupContactForm();
}

// Cargar página genérica
function loadGenericPage(page) {
    const pageContent = document.getElementById('page-content');
    
    const pageTitles = {
        nosotros: "Sobre Nosotros",
        tiendas: "Nuestras Tiendas",
        trabajos: "Trabaja con Nosotros",
        preguntas: "Preguntas Frecuentes",
        envios: "Envíos y Devoluciones",
        garantia: "Garantía",
        privacidad: "Política de Privacidad",
        cookies: "Política de Cookies",
        terminos: "Términos y Condiciones",
        aviso: "Aviso Legal",
        'mi-cuenta': 'Mi Cuenta'
    };
    
    const pageContentText = {
        nosotros: "<p>GameZone nació en 2014 con la misión de llevar la mejor experiencia gaming a todos los jugadores. Con más de 10 años en el sector, nos hemos consolidado como la tienda de referencia para los amantes de los videojuegos.</p>",
        tiendas: "<p>Contamos con 5 tiendas físicas en las principales ciudades. Visítanos y descubre nuestro amplio catálogo en persona.</p>",
        trabajos: "<p>¿Te apasionan los videojuegos? Únete a nuestro equipo. Envía tu CV a trabajos@gamezone.com</p>",
        preguntas: "<p>Aquí respondemos a las preguntas más frecuentes de nuestros clientes.</p>",
        envios: "<p>Envío gratuito a partir de 50€. Devoluciones gratuitas en 30 días.</p>",
        garantia: "<p>Todos nuestros productos tienen garantía de 2 años. Consulte condiciones.</p>",
        privacidad: "<p>Respetamos tu privacidad. Consulta nuestra política completa.</p>",
        cookies: "<p>Utilizamos cookies para mejorar tu experiencia. Puedes configurarlas en cualquier momento.</p>",
        terminos: "<p>Condiciones generales de uso de la tienda online GameZone.</p>",
        aviso: "<p>Aviso legal de la tienda GameZone.</p>"
    };
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">${pageTitles[page] || page}</h2>
            </div>
            
            <div class="page-content">
                ${pageContentText[page] || "<p>Contenido no disponible.</p>"}
            </div>
        </div>
    `;
    
    pageContent.innerHTML = `<div id="${page}-page" class="page active">${html}</div>`;
}

// Cargar página de la cuenta de usuario
function loadUserPage() {
    const pageContent = document.getElementById('page-content');
    const user = (function() { try { return JSON.parse(localStorage.getItem('gamezone_user')); } catch (e) { return null; } })();
    const nombre = user && (user.nombre || user.user) ? (user.nombre || user.user) : null;

    // Cargar historial de pedidos
    let historial = [];
    try { historial = JSON.parse(localStorage.getItem('gamezone_historial')) || []; } catch (e) { historial = []; }

    const pedidosHtml = historial.length ? historial.map(p => `
        <div class="order-item">
            <div class="order-row">
                <div>
                    <div class="order-id">Pedido #${p.id}</div>
                    <div class="order-date">${new Date(p.fecha).toLocaleString('es-ES')}</div>
                </div>
                <div class="order-total">€${(p.total || 0).toFixed(2)}</div>
            </div>
            <div class="order-items">${(p.items || []).map(i => `${i.titulo} x${i.cantidad}`).join(' · ')}</div>
        </div>
    `).join('') : `<div class="order-empty">Aún no tienes pedidos</div>`;

    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Mi Cuenta</h2>
            </div>

            <div class="account-grid">
                <div class="account-left">
                    <div class="account-welcome">
                        <i class="fas fa-user-check fa-3x" style="color:var(--azul);"></i>
                        <div style="margin-left:12px;">
                            <h3 style="margin:0">Bienvenido${nombre ? ', ' + nombre : ''}</h3>
                            <p style="margin:6px 0 0;color:#666">Accede a tus opciones de usuario</p>
                        </div>
                    </div>

                    <div style="margin-top:1rem;display:flex;flex-direction:column;gap:0.6rem;">
                        <button class="btn-details" id="account-options">Opciones de usuario</button>
                        <button class="btn-details" id="account-logout" style="color:var(--naranja);">Cerrar sesión</button>
                    </div>
                </div>

                <div class="account-right">
                    <h3 style="color:var(--azul);margin-bottom:0.6rem">Mis pedidos</h3>
                    <div id="orders-box" class="orders-box">${pedidosHtml}</div>
                </div>
            </div>
        </div>
    `;

    pageContent.innerHTML = `<div id="mi-cuenta-page" class="page active">${html}</div>`;

    const opt = document.getElementById('account-options');
    if (opt) opt.addEventListener('click', () => showNotification('Opciones de usuario (en desarrollo)', 'info'));

    const logout = document.getElementById('account-logout');
    if (logout) logout.addEventListener('click', async () => {
        const ok = await showConfirm('¿Cerrar sesión?', { okText: 'Cerrar sesión', cancelText: 'Cancelar' });
        if (!ok) return;
        localStorage.removeItem('gamezone_user');
        showNotification('Sesión cerrada', 'info');
        if (window.updateAuthUI) window.updateAuthUI();
        loadPage('home');
    });
}

// Cargar página exclusivo
function loadExclusivoPage() {
    const exclusivos = juegos.filter(juego => juego.exclusivo);
    const pageContent = document.getElementById('page-content');
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Juegos Exclusivos</h2>
                <div class="catalogo-filters">
                    <button class="filter-btn active" data-filter="all">
                        <i class="fas fa-crown"></i>
                        Todos los Exclusivos
                    </button>
                </div>
            </div>
            
            ${exclusivos.length > 0 ? `
                <div class="catalogo-grid">
                    ${renderJuegos(exclusivos)}
                </div>
            ` : `
                <div class="no-results">
                    <i class="fas fa-crown fa-3x"></i>
                    <h3>No hay juegos exclusivos disponibles</h3>
                    <p>Pronto tendremos nuevos lanzamientos exclusivos</p>
                </div>
            `}
        </div>
    `;
    
    pageContent.innerHTML = `<div id="exclusivo-page" class="page active">${html}</div>`;
    setupJuegoButtons();
}

// Cargar página más vendidos
function loadMasVendidosPage() {
    const masVendidos = [...juegos].sort((a, b) => b.rating - a.rating).slice(0, 8);
    const pageContent = document.getElementById('page-content');
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Más Vendidos</h2>
                <div class="catalogo-filters">
                    <button class="filter-btn active" data-filter="all">
                        <i class="fas fa-chart-line"></i>
                        Top Ventas
                    </button>
                </div>
            </div>
            
            ${masVendidos.length > 0 ? `
                <div class="catalogo-grid">
                    ${masVendidos.map((juego, index) => `
                        <div class="juego-card" data-id="${juego.id}">
                            <div class="juego-badge" style="background: var(--amarillo);">
                                #${index + 1}
                            </div>
                            ${juego.oferta ? '<div class="juego-badge oferta">OFERTA</div>' : ''}
                            
                            <img src="${juego.imagen}" alt="${juego.titulo}" class="juego-img">
                            
                            <div class="juego-body">
                                <span class="juego-categoria ${juego.categoria}">${juego.plataforma}</span>
                                <h3 class="juego-title">${juego.titulo}</h3>
                                <p class="juego-description">${juego.descripcion}</p>
                                
                                <div class="juego-rating">
                                    ${'<i class="fas fa-star"></i>'.repeat(juego.rating)}
                                    ${'<i class="far fa-star"></i>'.repeat(5 - juego.rating)}
                                </div>
                                
                                <div class="juego-price">
                                    <span class="precio-actual">$${juego.precio.toFixed(2)}</span>
                                    ${juego.precioAnterior ? `
                                        <span class="precio-anterior">$${juego.precioAnterior.toFixed(2)}</span>
                                        <span class="descuento">-${Math.round((1 - juego.precio/juego.precioAnterior) * 100)}%</span>
                                    ` : ''}
                                </div>
                                
                                <div class="juego-sales">
                                    <i class="fas fa-fire"></i>
                                    <span>${Math.floor(Math.random() * 1000) + 500} vendidos</span>
                                </div>
                                
                                <div class="juego-actions">
                                    <button class="btn-details" data-id="${juego.id}">
                                        <i class="fas fa-eye"></i>
                                        Ver detalles
                                    </button>
                                    <button class="btn-add" data-id="${juego.id}">
                                        <i class="fas fa-cart-plus"></i>
                                        Añadir
                                    </button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            ` : `
                <div class="no-results">
                    <i class="fas fa-chart-line fa-3x"></i>
                    <h3>No hay datos de ventas disponibles</h3>
                    <p>Los datos se actualizarán pronto</p>
                </div>
            `}
        </div>
    `;
    
    pageContent.innerHTML = `<div id="masvendidos-page" class="page active">${html}</div>`;
    setupJuegoButtons();
}

// Cargar página de soporte
function loadSoportePage() {
    const pageContent = document.getElementById('page-content');
    
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">Soporte Técnico</h2>
            </div>
            
            <div style="margin: 2rem 0;">
                <div class="intro-features" style="background: none; color: inherit;">
                    <div class="feature-item">
                        <i class="fas fa-headset feature-icon"></i>
                        <h3>Soporte 24/7</h3>
                        <p>Asistencia técnica disponible las 24 horas del día, los 7 días de la semana</p>
                        <button class="btn-details" style="margin-top: 1rem;" onclick="window.open('tel:+34900123456')">
                            <i class="fas fa-phone"></i>
                            Llamar ahora
                        </button>
                    </div>
                    
                    <div class="feature-item">
                        <i class="fas fa-comments feature-icon"></i>
                        <h3>Chat en vivo</h3>
                        <p>Habla con nuestros especialistas en tiempo real</p>
                        <button class="btn-details" style="margin-top: 1rem;" onclick="showNotification('Chat en línea disponible de 9:00 a 21:00', 'info')">
                            <i class="fas fa-comment"></i>
                            Iniciar chat
                        </button>
                    </div>
                    
                    <div class="feature-item">
                        <i class="fas fa-envelope feature-icon"></i>
                        <h3>Email</h3>
                        <p>soporte@gamezone.com</p>
                        <button class="btn-details" style="margin-top: 1rem;" onclick="window.location.href='mailto:soporte@gamezone.com'">
                            <i class="fas fa-paper-plane"></i>
                            Enviar email
                        </button>
                    </div>
                    
                    <div class="feature-item">
                        <i class="fas fa-file-alt feature-icon"></i>
                        <h3>Manuales</h3>
                        <p>Documentación y guías de usuario</p>
                        <button class="btn-details" style="margin-top: 1rem;" onclick="showNotification('Manuales disponibles en la sección de descargas', 'info')">
                            <i class="fas fa-download"></i>
                            Descargar
                        </button>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 3rem;">
                <h3 style="color: var(--azul); margin-bottom: 1rem;">Preguntas Frecuentes</h3>
                <div class="faq-list">
                    ${[
                        {q: "¿Cuánto tardan los envíos?", a: "Entre 24-48 horas en península"},
                        {q: "¿Puedo devolver un juego?", a: "Sí, hasta 30 días después de la compra"},
                        {q: "¿Ofrecen garantía?", a: "Todos los productos tienen 2 años de garantía"},
                        {q: "¿Cómo activo mi juego digital?", a: "Te enviamos el código por email al completar la compra"}
                    ].map(faq => `
                        <div class="faq-item" style="border-bottom: 1px solid #eee; padding: 1rem 0;">
                            <div style="font-weight: bold; color: var(--azul);">${faq.q}</div>
                            <div style="color: #666; margin-top: 0.5rem;">${faq.a}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    pageContent.innerHTML = `<div id="soporte-page" class="page active">${html}</div>`;
}

// Renderizar juegos
function renderJuegos(juegosArray) {
    return juegosArray.map(juego => `
        <div class="juego-card" data-id="${juego.id}">
            ${juego.oferta ? '<div class="juego-badge oferta">OFERTA</div>' : ''}
            ${juego.exclusivo ? '<div class="juego-badge exclusivo">EXCLUSIVO</div>' : ''}
            ${juego.stock < 5 ? '<div class="juego-badge">ÚLTIMAS UNIDADES</div>' : ''}
            
            <img src="${juego.imagen}" alt="${juego.titulo}" class="juego-img">
            
            <div class="juego-body">
                <span class="juego-categoria ${juego.categoria}">${juego.plataforma}</span>
                <h3 class="juego-title">${juego.titulo}</h3>
                <p class="juego-description">${juego.descripcion}</p>
                
                <div class="juego-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(juego.rating)}
                    ${'<i class="far fa-star"></i>'.repeat(5 - juego.rating)}
                </div>
                
                <div class="juego-price">
                    <span class="precio-actual">$${juego.precio.toFixed(2)}</span>
                    ${juego.precioAnterior ? `
                        <span class="precio-anterior">$${juego.precioAnterior.toFixed(2)}</span>
                        <span class="descuento">-${Math.round((1 - juego.precio/juego.precioAnterior) * 100)}%</span>
                    ` : ''}
                </div>
                
                <div class="juego-actions">
                    <button class="btn-details" data-id="${juego.id}">
                        <i class="fas fa-eye"></i>
                        Ver detalles
                    </button>
                    <button class="btn-add" data-id="${juego.id}">
                        <i class="fas fa-cart-plus"></i>
                        Añadir
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Configurar botones de filtro
function setupFilterButtons() {
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            loadCatalogo(filter);
        });
    });
}

// Configurar botones de juegos
function setupJuegoButtons() {
    // Botones "Ver detalles"
    document.querySelectorAll('.btn-details').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const juegoId = parseInt(this.getAttribute('data-id'));
            loadPage('producto', juegoId);
        });
    });
    
    // Botones "Añadir al carrito"
    document.querySelectorAll('.btn-add').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const juegoId = parseInt(this.getAttribute('data-id'));
            addToCart(juegoId);
            
            // Feedback visual
            this.classList.add('added');
            this.innerHTML = '<i class="fas fa-check"></i> Añadido';
            
            setTimeout(() => {
                this.classList.remove('added');
                this.innerHTML = '<i class="fas fa-cart-plus"></i> Añadir';
            }, 2000);
        });
    });
    
    // Permitir clic en toda la tarjeta del juego
    document.querySelectorAll('.juego-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-add') && !e.target.closest('.btn-details')) {
                const juegoId = parseInt(this.getAttribute('data-id'));
                loadPage('producto', juegoId);
            }
        });
    });
}

// Configurar botones de la página del carrito
function setupCartPageButtons() {
    // Vaciar carrito
    const clearCartBtn = document.getElementById('clear-cart-btn');
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', clearCart);
    }
    
    // Eliminar item
    document.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', function() {
            const juegoId = parseInt(this.getAttribute('data-id'));
            removeFromCart(juegoId);
        });
    });
    
    // Cambiar cantidad
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.getAttribute('data-action');
            const juegoId = parseInt(this.closest('.cart-item').getAttribute('data-id'));
            const item = carrito.find(item => item.id === juegoId);
            
            if (item) {
                if (action === 'increase') {
                    item.cantidad++;
                } else if (action === 'decrease' && item.cantidad > 1) {
                    item.cantidad--;
                } else if (action === 'decrease' && item.cantidad === 1) {
                    removeFromCart(juegoId);
                    return;
                }
                
                updateCart();
                loadCarritoPage();
            }
        });
    });
    
    // Proceder al pago
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            initiateCheckout();
        });
    }
}

// Configurar formulario de contacto
function setupContactForm() {
    const submitBtn = document.getElementById('submit-contact');
    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const email = document.getElementById('email').value;
            const asunto = document.getElementById('asunto').value;
            const mensaje = document.getElementById('mensaje').value;
            
            if (!nombre || !email || !asunto || !mensaje) {
                showNotification('Por favor, completa todos los campos', 'error');
                return;
            }
            
            showNotification('Mensaje enviado correctamente. Te responderemos pronto.', 'success');
            
            // Limpiar formulario
            document.getElementById('nombre').value = '';
            document.getElementById('email').value = '';
            document.getElementById('asunto').value = '';
            document.getElementById('mensaje').value = '';
        });
    }
}

// Manejar búsqueda
function handleSearch(e) {
    const term = e.target.value.toLowerCase();
    currentSearch = term;
    
    if (term.length === 0) {
        searchResults.classList.remove('active');
        return;
    }
    
    const resultados = juegos.filter(juego =>
        juego.titulo.toLowerCase().includes(term) ||
        juego.descripcion.toLowerCase().includes(term) ||
        juego.plataforma.toLowerCase().includes(term) ||
        juego.categoria.toLowerCase().includes(term)
    );
    
    if (resultados.length > 0) {
        searchResults.innerHTML = resultados.map(juego => `
            <div class="search-result-item" data-id="${juego.id}">
                <div class="result-title">${juego.titulo}</div>
                <div>
                    <span class="result-platform">${juego.plataforma}</span>
                    <span class="result-price">$${juego.precio.toFixed(2)}</span>
                </div>
            </div>
        `).join('');
        
        searchResults.classList.add('active');
        
        // Agregar eventos a los resultados
        document.querySelectorAll('.search-result-item').forEach(item => {
            item.addEventListener('click', function() {
                const juegoId = parseInt(this.getAttribute('data-id'));
                const juego = juegos.find(j => j.id === juegoId);
                if (juego) {
                    loadPage('producto', juegoId);
                    searchResults.classList.remove('active');
                    searchBar.value = '';
                }
            });
        });
    } else {
        searchResults.innerHTML = `
            <div class="search-result-item">
                <div class="result-title">No se encontraron resultados</div>
                <div>Intenta con otros términos</div>
            </div>
        `;
        searchResults.classList.add('active');
    }
}

// Realizar búsqueda
function performSearch(term) {
    if (term.trim()) {
        loadCatalogo();
        // Filtrar resultados en la página de catálogo
        setTimeout(() => {
            const juegosCards = document.querySelectorAll('.juego-card');
            juegosCards.forEach(card => {
                const titulo = card.querySelector('.juego-title').textContent.toLowerCase();
                const descripcion = card.querySelector('.juego-description').textContent.toLowerCase();
                const categoria = card.querySelector('.juego-categoria').textContent.toLowerCase();
                
                if (titulo.includes(term.toLowerCase()) || 
                    descripcion.includes(term.toLowerCase()) ||
                    categoria.includes(term.toLowerCase())) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }, 100);
    }
}

// Abrir modal del carrito
function openCartModal() {
    const cartModalBody = document.getElementById('cart-modal-body');
    
    if (carrito.length === 0) {
        cartModalBody.innerHTML = `
            <div class="no-results" style="text-align: center; padding: 3rem;">
                <i class="fas fa-shopping-cart fa-3x" style="color: #ddd; margin-bottom: 1rem;"></i>
                <h3 style="color: #666; margin-bottom: 1rem;">Tu carrito está vacío</h3>
                <p style="color: #999;">¡Añade algunos juegos!</p>
            </div>
        `;
    } else {
        cartModalBody.innerHTML = `
            <div class="cart-items">
                ${carrito.map(item => `
                    <div class="cart-item" data-id="${item.id}">
                        <img src="${item.imagen}" alt="${item.titulo}" class="cart-item-img">
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.titulo}</div>
                            <div class="cart-item-platform">${item.plataforma}</div>
                            <div class="cart-item-price">$${item.precio.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn" data-action="decrease">-</button>
                                <span class="quantity">${item.cantidad}</span>
                                <button class="quantity-btn" data-action="increase">+</button>
                            </div>
                        </div>
                        <button class="cart-item-remove" data-id="${item.id}">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `).join('')}
            </div>
            
            <div class="cart-total">
                <span>Total:</span>
                <span>$${calculateCartTotal().toFixed(2)}</span>
            </div>
            
            <div class="cart-actions">
                <button class="btn-checkout" id="modal-checkout">
                    <i class="fas fa-credit-card"></i>
                    Proceder al Pago
                </button>
                <button class="btn-clear-cart" id="modal-clear-cart">
                    <i class="fas fa-trash"></i>
                    Vaciar
                </button>
            </div>
        `;
        
        // Configurar eventos del modal
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', function() {
                const juegoId = parseInt(this.getAttribute('data-id'));
                removeFromCart(juegoId);
                openCartModal(); // Recargar modal
            });
        });
        
        document.querySelectorAll('.quantity-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.getAttribute('data-action');
                const juegoId = parseInt(this.closest('.cart-item').getAttribute('data-id'));
                const item = carrito.find(item => item.id === juegoId);
                
                if (item) {
                    if (action === 'increase') {
                        item.cantidad++;
                    } else if (action === 'decrease' && item.cantidad > 1) {
                        item.cantidad--;
                    } else if (action === 'decrease' && item.cantidad === 1) {
                        removeFromCart(juegoId);
                        openCartModal();
                        return;
                    }
                    
                    updateCart();
                    openCartModal(); // Recargar modal
                }
            });
        });
        
        const modalCheckoutBtn = document.getElementById('modal-checkout');
        if (modalCheckoutBtn) {
            modalCheckoutBtn.addEventListener('click', () => {
                initiateCheckout();
            });
        }
        
        document.getElementById('modal-clear-cart').addEventListener('click', () => {
            clearCart();
            closeModal(cartModal);
        });
    }
    
    cartModal.classList.add('active');
}

// Cerrar modal
function closeModal(modal) {
    modal.classList.remove('active');
}

// Añadir al carrito
function addToCart(juegoId) {
    const juego = juegos.find(j => j.id === juegoId);
    
    if (!juego) return;
    
    const existingItem = carrito.find(item => item.id === juegoId);
    
    if (existingItem) {
        existingItem.cantidad++;
    } else {
        carrito.push({
            id: juego.id,
            titulo: juego.titulo,
            precio: juego.precio,
            imagen: juego.imagen,
            plataforma: juego.plataforma,
            cantidad: 1
        });
    }
    
    updateCart();
    showNotification(`${juego.titulo} añadido al carrito`, 'success');
}

// Eliminar del carrito (con confirmación)
async function removeFromCart(juegoId) {
    const itemIndex = carrito.findIndex(item => item.id === juegoId);
    
    if (itemIndex !== -1) {
        const item = carrito[itemIndex];
        const ok = await showConfirm(`¿Eliminar "${item.titulo}" del carrito?`, { okText: 'Eliminar', cancelText: 'Cancelar' });
        if (!ok) return;
        carrito.splice(itemIndex, 1);
        updateCart();
        showNotification(`${item.titulo} eliminado del carrito`, 'info');
    }
}

// Vaciar carrito
function clearCart() {
    carrito = [];
    updateCart();
    showNotification('Carrito vaciado', 'info');
}

// Actualizar carrito
function updateCart() {
    localStorage.setItem('gamezone_carrito', JSON.stringify(carrito));
    updateCartCount();
    
    // Si estamos en la página del carrito, recargarla
    if (currentPage === 'carrito') {
        loadCarritoPage();
    }
}

// Actualizar contador del carrito
function updateCartCount() {
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    
    if (cartCount) cartCount.textContent = totalItems;
    if (cartCountNav) cartCountNav.textContent = totalItems;
}

// Calcular total del carrito
function calculateCartTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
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

// --- Confirm modal helper ---
let _confirmPromise = null;
function showConfirm(message, opts = { title: 'Confirmación', okText: 'Confirmar', cancelText: 'Cancelar' }) {
    return new Promise((resolve) => {
        if (_confirmPromise) { resolve(false); return; }
        const modal = document.getElementById('confirm-modal');
        const msg = document.getElementById('confirm-message');
        const okBtn = document.getElementById('confirm-ok');
        const cancelBtn = document.getElementById('confirm-cancel');
        const closeBtn = document.getElementById('confirm-close');

        if (!modal || !msg || !okBtn || !cancelBtn) { resolve(false); return; }
        msg.textContent = message;
        const titleEl = document.getElementById('confirm-title');
        if (titleEl) titleEl.textContent = opts.title || 'Confirmación';
        okBtn.textContent = opts.okText || 'Confirmar';
        cancelBtn.textContent = opts.cancelText || 'Cancelar';

        modal.classList.add('active');
        _confirmPromise = (answer) => {
            modal.classList.remove('active');
            cleanup();
            resolve(answer);
            _confirmPromise = null;
        };

        function cleanup() {
            okBtn.removeEventListener('click', onOk);
            cancelBtn.removeEventListener('click', onCancel);
            closeBtn && closeBtn.removeEventListener('click', onCancel);
            document.removeEventListener('keydown', onKey);
        }

        function onOk() { _confirmPromise(true); }
        function onCancel() { _confirmPromise(false); }
        function onKey(e) { if (e.key === 'Escape') _confirmPromise(false); }

        okBtn.addEventListener('click', onOk);
        cancelBtn.addEventListener('click', onCancel);
        closeBtn && closeBtn.addEventListener('click', onCancel);
        document.addEventListener('keydown', onKey);
    });
}

window.showConfirm = showConfirm;

// Agregar estilos de animación para notificaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification {
        font-family: inherit;
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .no-results {
        text-align: center;
        padding: 4rem 2rem;
        color: #666;
    }
    
    .no-results i {
        margin-bottom: 1rem;
        color: #ddd;
    }
    
    .no-results h3 {
        margin-bottom: 0.5rem;
        color: #444;
    }
    
    .cart-item-quantity {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-top: 0.5rem;
    }
    
    .quantity-btn {
        width: 25px;
        height: 25px;
        border: 1px solid #ddd;
        background: white;
        border-radius: 4px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .quantity {
        min-width: 30px;
        text-align: center;
    }
`;
document.head.appendChild(style);

// Exportar funciones para uso global
window.juegos = juegos;
window.carrito = carrito;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.updateCart = updateCart;
window.calculateCartTotal = calculateCartTotal;
window.loadPage = loadPage;
window.showNotification = showNotification;
window.getCategoriaNombre = getCategoriaNombre;

// --- Login, pago y factura ---

window.pendingCheckout = false;

function isLoggedIn() {
    try {
        const u = JSON.parse(localStorage.getItem('gamezone_user'));
        return !!(u && u.email);
    } catch (e) {
        return false;
    }
}

function updateAuthUI() {
    const loginBtn = document.getElementById('login-btn');
    if (!loginBtn) return;
    let user = null;
    try { user = JSON.parse(localStorage.getItem('gamezone_user')); } catch (e) { user = null; }
    if (user && (user.email || user.user)) {
        // Compact icon only (person with check). No username to save space in header.
        loginBtn.innerHTML = `<i class="fas fa-user-check"></i>`;
        loginBtn.classList.add('logged-in');
        loginBtn.title = 'Mi cuenta';
    } else {
        loginBtn.innerHTML = `<i class="fas fa-user"></i>`;
        loginBtn.classList.remove('logged-in');
        loginBtn.title = 'Iniciar sesión';
    }
}

function setupLoginSystem() {
    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const loginForm = document.getElementById('login-form');

    if (loginBtn && loginModal) {
        loginBtn.addEventListener('click', (e) => {
            // if not logged, open modal and default to login tab
            if (!isLoggedIn()) {
                loginModal.classList.add('active');
                const loginTab = document.querySelector('.auth-tab[data-target="#login-panel"]');
                if (loginTab) loginTab.click();
                return;
            }

            // If already logged, go to the account page
            loadPage('mi-cuenta');
            return;
        });
    }

    // We no longer auto-handle login form here; client-side handler (init.js) will perform network calls.
    if (loginForm) {
        // focus email when modal opens (handled via tab switch)
    }

    // initialize UI state
    updateAuthUI();
}

window.updateAuthUI = updateAuthUI;

function initiateCheckout() {
    if (!isLoggedIn()) {
        // Abrir modal de login y marcar pedido pendiente
        const loginModal = document.getElementById('login-modal');
        if (loginModal) loginModal.classList.add('active');
        window.pendingCheckout = true;
        console.log('Checkout pending — user directed to login');
        return;
    }

    // Abrir confirmación de pago (selección de método, formato y dirección)
    showCheckoutConfirmation();
}

function processPayment(options = {}) {
    if (carrito.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }

    showNotification('Procesando pago...', 'info');
    setTimeout(() => {
        const orderNumber = Math.floor(Math.random() * 1000000);
        const total = calculateCartTotal();

        // Helper to generate pseudo installation codes for digital items
        function generateInstallCode() { return 'GAME-' + Math.random().toString(36).substr(2,8).toUpperCase(); }

        // Build items with format information (default to 'digital' if not provided)
        const itemsWithFormat = carrito.map(i => {
            const fmt = (options.formats && options.formats[i.id]) || i.formato || 'digital';
            const item = { ...i, formato: fmt };
            if (fmt === 'digital') item.codigo = generateInstallCode();
            return item;
        });

        const pedido = {
            id: orderNumber,
            fecha: new Date().toISOString(),
            items: itemsWithFormat,
            total,
            pago: {
                metodo: options.paymentMethod || (getCurrentUser() && getCurrentUser().metodoPago) || 'Tarjeta',
            },
            envio: {
                direccion: options.address || (getCurrentUser() && getCurrentUser().direccion) || null
            }
        };

        // Guardar historial
        try {
            const historialRaw = localStorage.getItem('gamezone_historial');
            const historial = historialRaw ? JSON.parse(historialRaw) : [];
            historial.push(pedido);
            localStorage.setItem('gamezone_historial', JSON.stringify(historial));
        } catch (e) {}

        // Post-payment actions
        // For digital items, notify that codes are sent
        const digitalItems = pedido.items.filter(it => it.formato === 'digital');
        if (digitalItems.length > 0) {
            showNotification('Se ha enviado el código de instalación del juego al correo asociado', 'success');
        }

        // For physical items, ensure address exists
        const physicalItems = pedido.items.filter(it => it.formato === 'fisico');
        if (physicalItems.length > 0 && !pedido.envio.direccion) {
            // If no address provided, warn but still proceed
            showNotification('Atención: no se ha proporcionado dirección de envío. Revisa tu cuenta.', 'warning');
        }

        // Close cart modal if it's open to avoid overlapping modals
        const cartModalEl = document.getElementById('cart-modal');
        if (cartModalEl) closeModal(cartModalEl);

        clearCart();
        showNotification(`Pago completado. Pedido #${orderNumber}`, 'success');

        // Do NOT auto-generate the invoice; wait for the user to click 'Imprimir Factura'
        // Mostrar página de confirmación con detalles (incluye formatos y dirección)
        showConfirmationPage(pedido);
    }, 1500);
}

// Helper: get current logged user object
function getCurrentUser() {
    try { return JSON.parse(localStorage.getItem('gamezone_user')); } catch (e) { return null; }
}

// Mostrar modal para confirmar método de pago, formato y dirección
function showCheckoutConfirmation() {
    if (carrito.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }

    const user = getCurrentUser();

    // Build modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'checkout-modal';

    const itemsHtml = carrito.map(it => `
        <div class="checkout-item" data-id="${it.id}" style="border-bottom:1px solid #eee;padding:0.6rem 0;">
            <div style="display:flex;gap:0.75rem;align-items:center;">
                <img src="${it.imagen || ''}" alt="${it.titulo}" style="width:56px;height:40px;object-fit:cover;border-radius:6px;">
                <div style="flex:1;min-width:0;">
                    <div style="font-weight:600">${it.titulo}</div>
                    <div style="font-size:0.9rem;color:#666">€${it.precio.toFixed(2)} x ${it.cantidad}</div>
                </div>
                <div style="min-width:170px;display:flex;flex-direction:column;gap:0.4rem;">
                    <label style="font-size:0.85rem;color:#444">Formato</label>
                    <select class="format-select" data-id="${it.id}">
                        <option value="digital" ${it.formato && it.formato !== 'fisico' ? 'selected' : ''}>Digital</option>
                        <option value="fisico" ${it.formato === 'fisico' ? 'selected' : ''}>Físico</option>
                    </select>
                </div>
            </div>
        </div>
    `).join('');

    modal.innerHTML = `
        <div class="modal-content" style="max-width:820px;">
            <button class="modal-close" onclick="document.getElementById('checkout-modal')?.remove()">&times;</button>
            <h2 class="modal-title"><i class="fas fa-credit-card"></i> Confirmar detalles del pedido</h2>
            <div class="modal-body">
                <div style="display:flex;gap:1rem;">
                    <div style="flex:1;">
                        <h4>Productos</h4>
                        ${itemsHtml}
                    </div>
                    <div style="width:300px;">
                        <h4>Método de pago</h4>
                        <select id="checkout-payment-method" style="width:100%;padding:0.5rem;margin-bottom:1rem;">
                            ${user && user.metodoPago ? `<option value="${user.metodoPago}">${user.metodoPago}</option>` : ''}
                            <option value="Tarjeta">Tarjeta</option>
                            <option value="PayPal">PayPal</option>
                        </select>

                        <div id="shipping-address-box" style="display:none;">
                            <h4>Dirección de envío</h4>
                            <textarea id="checkout-address" style="width:100%;height:90px;padding:0.5rem;">${user && user.direccion ? user.direccion : ''}</textarea>
                        </div>

                        <div style="margin-top:1rem;">
                            <button id="checkout-cancel" class="btn-details" style="margin-right:0.5rem;">Cancelar</button>
                            <button id="checkout-confirm" class="btn-add">Confirmar y Pagar</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Show address box if any item set to physical
    function refreshAddressVisibility() {
        const selects = modal.querySelectorAll('.format-select');
        const anyPhysical = Array.from(selects).some(s => s.value === 'fisico');
        const box = document.getElementById('shipping-address-box');
        if (box) box.style.display = anyPhysical ? 'block' : 'none';
    }

    modal.querySelectorAll('.format-select').forEach(sel => {
        sel.addEventListener('change', refreshAddressVisibility);
    });

    // Init visibility
    refreshAddressVisibility();

    // Cancel
    const cancelBtn = document.getElementById('checkout-cancel');
    if (cancelBtn) cancelBtn.addEventListener('click', () => modal.remove());

    // Confirm
    const confirmBtn = document.getElementById('checkout-confirm');
    if (confirmBtn) confirmBtn.addEventListener('click', () => {
        // collect formats
        const formats = {};
        modal.querySelectorAll('.format-select').forEach(s => {
            const id = parseInt(s.getAttribute('data-id'));
            formats[id] = s.value;
        });

        const paymentMethod = document.getElementById('checkout-payment-method')?.value;
        const address = document.getElementById('checkout-address')?.value?.trim() || null;

        // Basic validation: if any fisico selected, require address
        const anyPhysical = Object.values(formats).some(v => v === 'fisico');
        if (anyPhysical && !address) {
            showNotification('Para artículos físicos debes indicar una dirección de envío', 'error');
            return;
        }

        // Close modal
        modal.remove();

        // Proceed to payment with selected options
        processPayment({ formats, paymentMethod, address });
    });
}

function generateInvoice(pedido) {
    const invoiceWindow = window.open('', '_blank');
    if (!invoiceWindow) return;

    const itemsHtml = pedido.items.map(it => `
        <tr>
            <td style="padding:8px;border:1px solid #ddd">${it.titulo}</td>
            <td style="padding:8px;border:1px solid #ddd">${it.plataforma}</td>
            <td style="padding:8px;border:1px solid #ddd">${(it.formato === 'fisico') ? 'Físico' : 'Digital'}</td>
            <td style="padding:8px;border:1px solid #ddd;text-align:center">${it.cantidad}</td>
            <td style="padding:8px;border:1px solid #ddd;text-align:right">€${it.precio.toFixed(2)}</td>
            <td style="padding:8px;border:1px solid #ddd;text-align:right">€${(it.precio * it.cantidad).toFixed(2)}</td>
        </tr>
    `).join('');

    const html = `
    <html>
    <head>
        <title>Factura Pedido #${pedido.id}</title>
        <style>
            body{font-family:Arial,Helvetica,sans-serif;padding:20px;color:#222}
            .header{display:flex;justify-content:space-between;align-items:center}
            table{width:100%;border-collapse:collapse;margin-top:20px}
        </style>
    </head>
    <body>
        <div class="header">
            <div>
                <h2>GameZone</h2>
                <div>factura@gamezone.com</div>
            </div>
            <div>
                <strong>Factura #${pedido.id}</strong><br>
                Fecha: ${new Date(pedido.fecha).toLocaleString('es-ES')}<br>
                Total: €${pedido.total.toFixed(2)}
            </div>
        </div>
        <table>
            <thead>
                <tr>
                    <th style="padding:8px;border:1px solid #ddd;text-align:left">Producto</th>
                    <th style="padding:8px;border:1px solid #ddd;text-align:left">Plataforma</th>
                    <th style="padding:8px;border:1px solid #ddd;text-align:left">Formato</th>
                    <th style="padding:8px;border:1px solid #ddd;text-align:center">Cant.</th>
                    <th style="padding:8px;border:1px solid #ddd;text-align:right">Precio</th>
                    <th style="padding:8px;border:1px solid #ddd;text-align:right">Subtotal</th>
                </tr>
            </thead>
            <tbody>
                ${itemsHtml}
            </tbody>
        </table>
        <div style="margin-top:12px;">
            ${pedido.envio && pedido.envio.direccion ? `<strong>Dirección de envío:</strong> ${pedido.envio.direccion}<br>` : ''}
            <strong>Método de pago:</strong> ${pedido.pago && pedido.pago.metodo ? pedido.pago.metodo : ''}
            ${pedido.items.some(it => it.codigo) ? `<div style="margin-top:0.8rem;"><strong>Códigos instalables:</strong><ul>${pedido.items.filter(it => it.codigo).map(it => `<li>${escapeHtml(it.titulo)}: ${escapeHtml(it.codigo)}</li>`).join('')}</ul></div>` : ''}
        </div>
        <div style="margin-top:20px;text-align:right;font-weight:bold">Total: €${pedido.total.toFixed(2)}</div>
        <script>window.onload = function(){ window.print(); }</script>
    </body>
    </html>
    `;

    invoiceWindow.document.open();
    invoiceWindow.document.write(html);
    invoiceWindow.document.close();
}

// Mostrar página de confirmación (si no existe ya en otro archivo)
function showConfirmationPage(pedido) {
    const pageContent = document.getElementById('page-content');
    if (!pageContent) return;

    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">¡Pedido Confirmado!</h2>
            </div>
            <div style="text-align:center;padding:2rem;background:#f8f9fa;border-radius:12px;margin:2rem 0;">
                <i class="fas fa-check-circle" style="font-size:4rem;color:var(--verde);margin-bottom:1rem"></i>
                <h3 style="color:var(--azul);margin-bottom:1rem">Gracias por tu compra</h3>
                <p style="color:#666;margin-bottom:0.5rem">Número de pedido: <strong>#${pedido.id}</strong></p>
                <p style="color:#666;margin-bottom:0.5rem">Fecha: ${new Date(pedido.fecha).toLocaleDateString('es-ES')}</p>
                <p style="color:#666;margin-bottom:1.5rem">Total: <strong>€${pedido.total.toFixed(2)}</strong></p>
                <div style="margin-top:2rem;">
                    <button class="btn-add" data-page="home" style="margin-right:1rem;"><i class="fas fa-home"></i> Volver al Inicio</button>
                    <button class="btn-details" id="print-order"><i class="fas fa-print"></i> Imprimir Factura</button>
                </div>
            </div>
            <div style="margin-top:3rem;">
                <h4 style="color:var(--azul);margin-bottom:1rem">Resumen del Pedido</h4>
                <div class="cart-items">
                    ${pedido.items.map(item => `
                        <div class="cart-item">
                            <img src="${item.imagen}" alt="${item.titulo}" class="cart-item-img">
                            <div class="cart-item-info">
                                <div class="cart-item-title">${item.titulo} ${item.formato ? `<small style="color:#666">(${item.formato === 'fisico' ? 'Físico' : 'Digital'})</small>` : ''}</div>
                                <div class="cart-item-platform">${item.plataforma}</div>
                                <div class="cart-item-price">€${item.precio.toFixed(2)} x ${item.cantidad}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div style="margin-top:1.2rem;">
                    ${pedido.items.some(it => it.formato === 'digital') ? `
                        <p style="color:var(--verde)"><i class="fas fa-envelope"></i> Se ha enviado el código de instalación de los títulos digitales al correo asociado.</p>
                        <ul style="text-align:left;display:inline-block;margin-top:0.5rem;">
                            ${pedido.items.filter(it => it.formato === 'digital').map(it => `<li><strong>${it.titulo}:</strong> ${it.codigo || 'N/A'}</li>`).join('')}
                        </ul>
                    ` : ''}
                    ${pedido.envio && pedido.envio.direccion ? `<p><strong>Envío a:</strong> ${pedido.envio.direccion}</p>` : ''}
                </div>
            </div>
        </div>
    `;

    pageContent.innerHTML = `<div id="confirmacion-page" class="page active">${html}</div>`;

    // Enlazar botones
    const homeBtn = document.querySelector('[data-page="home"]');
    if (homeBtn) homeBtn.addEventListener('click', (e) => { e.preventDefault(); loadPage('home'); });

    const printBtn = document.getElementById('print-order');
    if (printBtn) printBtn.addEventListener('click', () => generateInvoice(pedido));
}

window.setupLoginSystem = setupLoginSystem;


// Inicializar la aplicación cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Renderizar versión compacta tipo 'mapa del sitio' para secciones de inicio
function renderSitemap(juegosArray, max = 4) {
    return juegosArray.slice(0, max).map(juego => `
        <div class="juego-card sitemap-item compact" data-id="${juego.id}" style="display:flex;align-items:center;gap:1rem;padding:0.6rem;border-radius:8px;">
            <img src="${juego.imagen}" alt="${juego.titulo}" class="juego-img" style="width:90px;height:64px;object-fit:cover;border-radius:6px;flex-shrink:0;">
            <div style="flex:1;min-width:0;">
                <h4 class="juego-title" style="font-size:1rem;margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${juego.titulo}</h4>
                <div class="juego-price" style="margin-top:0.25rem;font-size:0.95rem;color:#666;">
                    <span class="precio-actual">$${juego.precio.toFixed(2)}</span>
                    ${juego.precioAnterior ? `<span class="precio-anterior" style="margin-left:0.5rem;color:#999;text-decoration:line-through;">$${juego.precioAnterior.toFixed(2)}</span>` : ''}
                </div>
            </div>
            <div style="margin-left:8px;">
                <button class="btn-details" data-id="${juego.id}" style="padding:0.4rem 0.6rem;font-size:0.9rem;">Ver</button>
            </div>
        </div>
    `).join('');
}

// Helper: devuelve una razón para destacar un juego (oferta, exclusivo, mejor valorado, etc.)
function getHighlightReason(juego, prefix) {
    if (!juego) return '';
    // Prioridad: ofertas (especialmente en la sección de ofertas), exclusivos, mejor valorado, últimas unidades, más vendido (simulado)
    if (prefix === 'ofertas' || juego.oferta) return 'Oferta especial';
    if (juego.exclusivo) return 'Exclusivo';
    if (juego.rating >= 5) return 'Mejor valorado';
    if (juego.stock !== undefined && juego.stock < 5) return 'Últimas unidades';
    // Simular "más vendido" si id es impar (solo para ejemplo) — puedes sustituir por datos reales
    if (juego.id % 2 === 1) return 'Más vendido';
    return 'Destacado';
}

// Renderizar carrusel compacto: un cuadro con un juego principal y miniaturas
function renderSitemapCarousel(juegosArray, prefix = 'carousel') {
    const items = juegosArray.slice(0, 4);
    if (items.length === 0) return '';
    const first = items[0];
    const thumbs = items.map(j => `
        <div class="sitemap-thumb" data-id="${j.id}" title="${escapeHtml(j.titulo)}">
            <div class="thumb-badge">${escapeHtml(getHighlightReason(j, prefix))}</div>
            <img src="${j.imagen}" alt="${escapeHtml(j.titulo)}" />
            <div class="thumb-content compact">
                <div class="thumb-title">${escapeHtml(j.titulo)}</div>
                <div class="thumb-price">
                    ${j.precioAnterior ? `<span class="old-price">€${j.precioAnterior.toFixed(2)}</span>` : ''}
                    <span class="new-price">€${j.precio.toFixed(2)}</span>
                    ${j.precioAnterior ? `<span class="thumb-discount">-${Math.round((1 - (j.precio / j.precioAnterior)) * 100)}%</span>` : ''}
                </div>
            </div>
        </div>
    `).join('');

    const reason = getHighlightReason(first, prefix);

    return `
        <div class="sitemap-carousel" id="${prefix}-carousel">
            <button class="sitemap-arrow sitemap-prev" aria-label="Anterior"><i class="fas fa-chevron-left"></i></button>

            <div class="sitemap-main" data-id="${first.id}">
                <img src="${first.imagen}" alt="${escapeHtml(first.titulo)}" class="sitemap-main-img" />
                <div class="sitemap-main-info">
                    <div>
                        <h3 class="sitemap-main-title">${first.titulo}</h3>
                        <div class="sitemap-main-price">€${first.precio.toFixed(2)}</div>
                    </div>
                    <div class="sitemap-main-reason">${escapeHtml(reason)}</div>
                </div>
            </div>

            <div class="sitemap-thumbs">
                ${thumbs}
            </div>

            <button class="sitemap-arrow sitemap-next" aria-label="Siguiente"><i class="fas fa-chevron-right"></i></button>
        </div>
    `; 
}

// Setup interactive behavior for the sitemap carousel
function setupSitemapCarousel(prefix) {
    const root = document.getElementById(`${prefix}-carousel`);
    if (!root) return;

    const main = root.querySelector('.sitemap-main');
    const thumbs = Array.from(root.querySelectorAll('.sitemap-thumb'));
    if (!main || thumbs.length === 0) return;

    // Build ordered id list from thumbnails
    const ids = thumbs.map(t => t.getAttribute('data-id'));
    let index = Math.max(0, ids.indexOf(main.getAttribute('data-id')));
    const INTERVAL = 3000;
    let timer = null;

    function setMainByIndex(i) {
        if (i < 0 || i >= ids.length) return;
        const id = ids[i];
        const juego = juegos.find(j => String(j.id) === String(id));
        if (!juego) return;
        index = i;
        main.setAttribute('data-id', juego.id);
        main.dataset.id = juego.id;
        const img = main.querySelector('.sitemap-main-img');
        if (img) img.src = juego.imagen;
        const title = main.querySelector('.sitemap-main-title');
        if (title) title.textContent = juego.titulo;
        const price = main.querySelector('.sitemap-main-price');
        if (price) price.textContent = `€${juego.precio.toFixed(2)}`;
        // Update reason badge
        const reasonEl = main.querySelector('.sitemap-main-reason');
        if (reasonEl) reasonEl.textContent = getHighlightReason(juego, prefix);
        thumbs.forEach((t, idx) => t.classList.toggle('active', idx === i));
    }

    // Add prev/next arrow handlers
    const prevBtn = root.querySelector('.sitemap-prev');
    const nextBtn = root.querySelector('.sitemap-next');

    if (prevBtn) prevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMainByIndex((index - 1 + ids.length) % ids.length);
        start();
    });

    if (nextBtn) nextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMainByIndex((index + 1) % ids.length);
        start();
    });

    function next() {
        const nextIndex = (index + 1) % ids.length;
        setMainByIndex(nextIndex);
    }

    function start() {
        stop();
        timer = setInterval(next, INTERVAL);
        root._sitemapTimer = timer;
    }

    function stop() {
        if (timer) clearInterval(timer);
        timer = null;
        if (root._sitemapTimer) {
            clearInterval(root._sitemapTimer);
            root._sitemapTimer = null;
        }
    }

    // Click thumbnails: navigate to product page directly
    thumbs.forEach((t, idx) => {
        t.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = t.getAttribute('data-id');
            if (id) {
                if (typeof loadPage === 'function') loadPage('producto', parseInt(id));
            }
        });
    });

    // Click main -> navigate to product page
    main.addEventListener('click', () => {
        const id = main.getAttribute('data-id') || main.dataset.id;
        if (id) {
            if (typeof loadPage === 'function') loadPage('producto', parseInt(id));
        }
    });

    // Pause on hover, resume on leave
    root.addEventListener('mouseenter', stop);
    root.addEventListener('mouseleave', start);

    // Initialize
    setMainByIndex(index >= 0 ? index : 0);
    start();
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function(s) {
        return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[s];
    });
}