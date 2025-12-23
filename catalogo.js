// Funcionalidades adicionales para el catálogo

// Ordenar juegos
function sortJuegos(criterio, ascendente = true) {
    const juegosOrdenados = [...juegos];
    
    switch(criterio) {
        case 'precio':
            juegosOrdenados.sort((a, b) => ascendente ? a.precio - b.precio : b.precio - a.precio);
            break;
        case 'rating':
            juegosOrdenados.sort((a, b) => ascendente ? a.rating - b.rating : b.rating - a.rating);
            break;
        case 'titulo':
            juegosOrdenados.sort((a, b) => {
                const tituloA = a.titulo.toLowerCase();
                const tituloB = b.titulo.toLowerCase();
                if (ascendente) {
                    return tituloA.localeCompare(tituloB);
                } else {
                    return tituloB.localeCompare(tituloA);
                }
            });
            break;
        case 'nuevos':
            // Simular fecha de lanzamiento basada en el ID
            juegosOrdenados.sort((a, b) => ascendente ? a.id - b.id : b.id - a.id);
            break;
    }
    
    return juegosOrdenados;
}

// Filtrar juegos por múltiples criterios
function filterJuegos(filtros) {
    return juegos.filter(juego => {
        // Filtro por categoría
        if (filtros.categoria && filtros.categoria !== 'all' && juego.categoria !== filtros.categoria) {
            return false;
        }
        
        // Filtro por plataforma
        if (filtros.plataforma && juego.plataforma !== filtros.plataforma) {
            return false;
        }
        
        // Filtro por precio mínimo
        if (filtros.precioMin && juego.precio < filtros.precioMin) {
            return false;
        }
        
        // Filtro por precio máximo
        if (filtros.precioMax && juego.precio > filtros.precioMax) {
            return false;
        }
        
        // Filtro por rating mínimo
        if (filtros.ratingMin && juego.rating < filtros.ratingMin) {
            return false;
        }
        
        // Filtro por oferta
        if (filtros.soloOfertas && !juego.oferta) {
            return false;
        }
        
        // Filtro por exclusivos
        if (filtros.soloExclusivos && !juego.exclusivo) {
            return false;
        }
        
        // Filtro por stock
        if (filtros.conStock && juego.stock === 0) {
            return false;
        }
        
        return true;
    });
}

// Generar breadcrumbs
function generateBreadcrumbs() {
    const breadcrumbs = [
        { text: 'Inicio', page: 'home' }
    ];
    
    if (currentPage !== 'home') {
        breadcrumbs.push({
            text: getPageTitle(currentPage),
            page: currentPage
        });
    }
    
    if (currentCategory !== 'all' && currentPage === 'catalogo') {
        breadcrumbs.push({
            text: getCategoriaNombre(currentCategory),
            page: null
        });
    }
    
    return breadcrumbs;
}

// Obtener título de página
function getPageTitle(page) {
    const titles = {
        home: 'Inicio',
        catalogo: 'Catálogo',
        ofertas: 'Ofertas',
        carrito: 'Carrito',
        contacto: 'Contacto',
        nosotros: 'Sobre Nosotros',
        tiendas: 'Nuestras Tiendas',
        trabajos: 'Trabaja con Nosotros',
        preguntas: 'Preguntas Frecuentes',
        envios: 'Envíos y Devoluciones',
        garantia: 'Garantía',
        privacidad: 'Política de Privacidad',
        cookies: 'Política de Cookies',
        terminos: 'Términos y Condiciones',
        aviso: 'Aviso Legal'
    };
    
    return titles[page] || page;
}

// Formatear precio
function formatPrice(price) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'EUR'
    }).format(price);
}

// Simular compra
function simulatePurchase() {
    if (carrito.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    
    // Simular procesamiento de pago
    showNotification('Procesando tu pedido...', 'info');
    
    setTimeout(() => {
        // Simular éxito
        const orderNumber = Math.floor(Math.random() * 1000000);
        const total = calculateCartTotal();
        
        showNotification(`¡Pedido #${orderNumber} completado! Total: ${formatPrice(total)}`, 'success');
        
        // Guardar pedido en historial (localStorage)
        const pedido = {
            id: orderNumber,
            fecha: new Date().toISOString(),
            items: [...carrito],
            total: total
        };
        
        const historial = JSON.parse(localStorage.getItem('gamezone_historial')) || [];
        historial.push(pedido);
        localStorage.setItem('gamezone_historial', JSON.stringify(historial));
        
        // Vaciar carrito
        clearCart();
        
        // Redirigir a página de confirmación
        setTimeout(() => {
            showConfirmationPage(pedido);
        }, 1000);
    }, 2000);
}

// Mostrar página de confirmación
function showConfirmationPage(pedido) {
    const html = `
        <div class="catalogo-container">
            <div class="catalogo-header">
                <h2 class="catalogo-title">¡Pedido Confirmado!</h2>
            </div>
            
            <div style="text-align: center; padding: 2rem; background: #f8f9fa; border-radius: 12px; margin: 2rem 0;">
                <i class="fas fa-check-circle" style="font-size: 4rem; color: var(--verde); margin-bottom: 1rem;"></i>
                <h3 style="color: var(--azul); margin-bottom: 1rem;">Gracias por tu compra</h3>
                <p style="color: #666; margin-bottom: 0.5rem;">Número de pedido: <strong>#${pedido.id}</strong></p>
                <p style="color: #666; margin-bottom: 0.5rem;">Fecha: ${new Date(pedido.fecha).toLocaleDateString('es-ES')}</p>
                <p style="color: #666; margin-bottom: 1.5rem;">Total: <strong>${formatPrice(pedido.total)}</strong></p>
                
                <div style="margin-top: 2rem;">
                    <button class="btn-add" data-page="home" style="margin-right: 1rem;">
                        <i class="fas fa-home"></i>
                        Volver al Inicio
                    </button>
                    <button class="btn-details" id="print-order">
                        <i class="fas fa-print"></i>
                        Imprimir Recibo
                    </button>
                </div>
            </div>
            
            <div style="margin-top: 3rem;">
                <h4 style="color: var(--azul); margin-bottom: 1rem;">Resumen del Pedido</h4>
                <div class="cart-items">
                    ${pedido.items.map(item => `
                        <div class="cart-item">
                            <img src="${item.imagen}" alt="${item.titulo}" class="cart-item-img">
                            <div class="cart-item-info">
                                <div class="cart-item-title">${item.titulo}</div>
                                <div class="cart-item-platform">${item.plataforma}</div>
                                <div class="cart-item-price">${formatPrice(item.precio)} x ${item.cantidad}</div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    
    pageContent.innerHTML = `<div id="confirmacion-page" class="page active">${html}</div>`;
    
    // Configurar botones
    document.querySelector('[data-page="home"]').addEventListener('click', (e) => {
        e.preventDefault();
        loadPage('home');
    });
    
    document.getElementById('print-order').addEventListener('click', () => {
        window.print();
    });
}

// Exportar funciones para uso global
window.GameZone = {
    juegos,
    carrito,
    addToCart,
    removeFromCart,
    clearCart,
    updateCart,
    calculateCartTotal,
    loadPage,
    openProductModal,
    simulatePurchase,
    filterJuegos,
    sortJuegos
};