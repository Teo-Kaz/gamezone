// init.js
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar SPA si existe
    if (typeof init === 'function') {
        init();
    }
    
    // Configurar sistema de login si existe
    if (typeof setupLoginSystem === 'function') {
        setupLoginSystem();
    }
    // Ensure header reflects current login state
    if (window.updateAuthUI) window.updateAuthUI();

    // Auth modal: tabs and small helpers
    function switchAuthTab(targetSelector) {
        document.querySelectorAll('.auth-tab').forEach(t => {
            const isTarget = t.getAttribute('data-target') === targetSelector;
            t.classList.toggle('active', isTarget);
            t.setAttribute('aria-selected', isTarget ? 'true' : 'false');
        });
        document.querySelectorAll('.auth-panel').forEach(p => {
            const isTarget = '#' + p.id === targetSelector;
            p.classList.toggle('active', isTarget);
            p.style.display = isTarget ? 'block' : 'none';
        });
        // focus first input in panel
        const first = document.querySelector(targetSelector + ' input');
        if (first) first.focus();
        // Clear inline login error when showing login panel
        if (targetSelector === '#login-panel') {
            const loginError = document.getElementById('login-error');
            if (loginError) { loginError.style.display = 'none'; loginError.textContent = ''; }
        }
    }

    document.addEventListener('click', function(e) {
        const tab = e.target.closest('.auth-tab');
        if (tab) {
            switchAuthTab(tab.getAttribute('data-target'));
            return;
        }
        if (e.target && e.target.id === 'show-login-help') {
            showNotification('Contacta con soporte: soporte@gamezone.com', 'info');
            return;
        }
    });

    // Handle login/register submissions
    document.addEventListener('submit', function(e) {
        if (e.target && e.target.id === 'login-form') {
            e.preventDefault();
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;
            const loginError = document.getElementById('login-error');
            if (loginError) { loginError.style.display = 'none'; loginError.textContent = ''; }

            function getUsersLocal() {
                try {
                    const raw = localStorage.getItem('gamezone_users');
                    return raw ? JSON.parse(raw) : null;
                } catch (err) { return null; }
            }

            let users = getUsersLocal();
            if (!users) {
                // try to load seed file
                fetch('data/users.json').then(r => r.json()).then(seed => {
                    users = Array.isArray(seed) ? seed : [];
                    proceedLogin(users);
                }).catch(() => {
                    users = [];
                    proceedLogin(users);
                });
            } else {
                proceedLogin(users);
            }

            function proceedLogin(users) {
                const found = users.find(u => u.email === email || u.user === email);
                if (!found || found.password !== password) {
                    console.log('Login failed for', email, 'found:', !!found);
                    if (loginError) {
                        loginError.textContent = 'Credenciales no válidas';
                        loginError.style.display = 'block';
                    } else {
                        showNotification('Credenciales inválidas', 'error');
                    }
                    return;
                }
                // success -> clear any inline error
                console.log('Login success for', found.user || found.email);
                if (loginError) { loginError.style.display = 'none'; loginError.textContent = ''; }
                showNotification('Bienvenido ' + (found.nombre || found.user), 'success');
                // close modal if present
                const modal = document.getElementById('login-modal');
                if (modal) modal.classList.remove('active');
                // set minimal session
                localStorage.setItem('gamezone_user', JSON.stringify({ id: found.id, email: found.email, nombre: found.nombre, user: found.user }));
                // update header UI if available
                if (window.updateAuthUI) window.updateAuthUI();

                // If there was a pending checkout, resume it
                if (window.pendingCheckout) {
                    console.log('Resuming pending checkout after login');
                    window.pendingCheckout = false;
                    if (typeof window.initiateCheckout === 'function') {
                        // small delay to ensure modal has closed and UI updated
                        setTimeout(() => window.initiateCheckout(), 50);
                    }
                }
            }
        }

        if (e.target && e.target.id === 'register-form') {
            e.preventDefault();
            const user = document.getElementById('reg-user').value.trim();
            const nombre = document.getElementById('reg-nombre').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const password = document.getElementById('reg-password').value;
            const metodo = document.getElementById('reg-metodo').value.trim();
            const direccion = document.getElementById('reg-direccion').value.trim();

            if (!user || !email || !password) {
                showNotification('Usuario, correo y contraseña son obligatorios', 'error');
                return;
            }

            // Load existing users from localStorage (or seed from data/users.json if missing)
            function getUsersLocal() {
                try {
                    const raw = localStorage.getItem('gamezone_users');
                    return raw ? JSON.parse(raw) : null;
                } catch (err) { return null; }
            }

            function saveUsersLocal(users) {
                localStorage.setItem('gamezone_users', JSON.stringify(users));
            }

            let users = getUsersLocal();
            if (!users) {
                // try to load seed file
                fetch('data/users.json').then(r => r.json()).then(seed => {
                    users = Array.isArray(seed) ? seed : [];
                    proceedRegister(users);
                }).catch(() => {
                    users = [];
                    proceedRegister(users);
                });
            } else {
                proceedRegister(users);
            }

            function proceedRegister(users) {
                if (users.find(u => u.email === email || u.user === user)) {
                    showNotification('Ya existe un usuario con ese email o nombre', 'error');
                    return;
                }
                const id = users.length ? Math.max(...users.map(u => u.id || 0)) + 1 : 1;
                const newUser = { id, user, nombre, password, metodoPago: metodo, email, direccion };
                users.push(newUser);
                saveUsersLocal(users);
                showNotification('Cuenta creada localmente. Ya puedes iniciar sesión', 'success');
                // Switch to login tab
                const loginTab = document.querySelector('.auth-tab[data-target="#login-panel"]');
                if (loginTab) loginTab.click();
            }
        }
    });
    
    // (Export/Import removed from register panel - controlled in admin tools if needed)

    // Delegated click handler: navegación, categorías y tarjetas
    document.addEventListener('click', function(e) {
        // Enlaces con data-page (navegación SPA)
        const link = e.target.closest('[data-page]');
        if (link) {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (typeof loadProductPage === 'function') {
                loadProductPage(page);
            } else if (typeof loadPage === 'function') {
                loadPage(page);
            }
            return;
        }

        // Enlaces de categoría
        const catLink = e.target.closest('[data-categoria]');
        if (catLink) {
            e.preventDefault();
            const categoria = catLink.getAttribute('data-categoria');
            currentCategory = categoria;
            if (typeof loadProductPage === 'function') {
                loadProductPage('catalogo');
            } else if (typeof loadPage === 'function') {
                loadPage('catalogo');
            }
            return;
        }

        // Clic en tarjeta de juego (abrir producto) — ignorar clicks en botones internos
        const juegoCard = e.target.closest('.juego-card');
        if (juegoCard && !e.target.closest('.btn-add') && !e.target.closest('.btn-details')) {
            const juegoId = parseInt(juegoCard.getAttribute('data-id'));
            if (juegoId) {
                if (typeof loadProductPage === 'function') {
                    loadProductPage('producto', juegoId);
                } else if (typeof loadPage === 'function') {
                    loadPage('producto', juegoId);
                }
            }
        }
    });
});