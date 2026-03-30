// --- DOM Elements ---
const navbar = document.getElementById('navbar');
const themeToggle = document.getElementById('theme-toggle');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const htmlEl = document.documentElement;

const filterBtns = document.querySelectorAll('.filter-btn');
const serviceCards = document.querySelectorAll('.service-card');

const orderModal = document.getElementById('order-modal');
const closeBtns = document.querySelectorAll('.close-modal');
const orderForm = document.getElementById('order-form');

// --- Navbar Scroll Effect ---
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        if (navbar) navbar.classList.add('scrolled');
    } else {
        if (navbar) navbar.classList.remove('scrolled');
    }
});

// --- Theme Toggling ---
function initTheme() {
    const currentTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    htmlEl.setAttribute('data-theme', currentTheme);
    updateThemeIcon(currentTheme);
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        let theme = htmlEl.getAttribute('data-theme');
        let newTheme = theme === 'dark' ? 'light' : 'dark';
        htmlEl.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.replace('fa-moon', 'fa-sun');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
    }
}

// --- Mobile Navigation ---
if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('active')) {
            icon.classList.replace('fa-bars', 'fa-xmark');
        } else {
            icon.classList.replace('fa-xmark', 'fa-bars');
        }
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
            const icon = mobileMenuBtn.querySelector('i');
            icon.classList.replace('fa-xmark', 'fa-bars');
        });
    });
}

// --- Services Filtering ---
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(f => f.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');

        serviceCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                setTimeout(() => card.style.display = 'none', 300);
            }
        });
    });
});

// --- Service Card Glow Effect ---
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// --- Modal Logic ---
function openModal(serviceName = '') {
    if (!orderModal) return;
    if (serviceName) {
        const select = document.getElementById('order-service');
        if (select) {
            for (let i = 0; i < select.options.length; i++) {
                if (select.options[i].text.includes(serviceName)) {
                    select.selectedIndex = i;
                    break;
                }
            }
        }
    }
    orderModal.style.display = 'flex';
    setTimeout(() => orderModal.style.opacity = '1', 10);
}

function closeModal() {
    if (!orderModal) return;
    orderModal.style.opacity = '0';
    setTimeout(() => orderModal.style.display = 'none', 300);
}

closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
window.addEventListener('click', (e) => { if (e.target === orderModal) closeModal(); });

// --- Order & Auth Handling ---
document.querySelectorAll('.btn-order').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true' || localStorage.getItem('isUserLoggedIn') === 'true';
        if (isLoggedIn) {
            window.location.href = 'chat.html';
        } else {
            window.location.href = 'login.html?redirect=chat';
        }
    });
});

// Free consultation button
document.querySelectorAll('[data-trn-key="free_consultation"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true' || localStorage.getItem('isUserLoggedIn') === 'true';
        if (isLoggedIn) {
            window.location.href = 'chat.html';
        } else {
            window.location.href = 'login.html?redirect=chat';
        }
    });
});

if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const orderData = {
            name: document.getElementById('order-name').value,
            phone: document.getElementById('order-phone').value,
            service: document.getElementById('order-service').value
        };
        sessionStorage.setItem('currentOrder', JSON.stringify(orderData));
        window.location.href = 'chat.html';
    });
}

// --- Translation Engine ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initTranslations();
    
    // Initial login prompt logic
    const isLoggedIn = sessionStorage.getItem('isLoggedIn') === 'true' || localStorage.getItem('isUserLoggedIn') === 'true';
    if (!isLoggedIn && !sessionStorage.getItem('loginPromptShown')) {
        const prompt = document.getElementById('initial-login-prompt');
        const closePrompt = document.getElementById('close-initial-prompt');
        if (prompt && closePrompt) {
            setTimeout(() => {
                prompt.style.display = 'flex';
                prompt.style.opacity = '0';
                prompt.style.transition = 'opacity 0.3s ease';
                setTimeout(() => prompt.style.opacity = '1', 10);
            }, 1500); // Show after 1.5 seconds

            closePrompt.addEventListener('click', () => {
                prompt.style.opacity = '0';
                setTimeout(() => prompt.style.display = 'none', 300);
                sessionStorage.setItem('loginPromptShown', 'true');
            });
        }
    }

    const langSelector = document.getElementById('custom-lang-selector');
    let currentLang = localStorage.getItem('site_lang') || 'ar';
    if(langSelector) {
        langSelector.value = currentLang;
        langSelector.addEventListener('change', (e) => setLanguage(e.target.value));
    }
    if(currentLang !== 'ar') setLanguage(currentLang);
});

function initTranslations() {
    if(typeof translations === 'undefined') return;
    const arDict = translations['ar'];
    
    function walkNode(node) {
        if (node.nodeType === 3) {
            let text = node.nodeValue.trim();
            if (text.length > 0) {
                for (let key in arDict) {
                    if (text === arDict[key].trim()) {
                        const span = document.createElement('span');
                        span.setAttribute('data-trn-key', key);
                        span.textContent = node.nodeValue; 
                        node.parentNode.replaceChild(span, node);
                        break;
                    }
                }
            }
        } else if (node.nodeType === 1 && node.nodeName !== 'SCRIPT' && node.nodeName !== 'STYLE') {
            if (node.placeholder) {
                for (let key in arDict) {
                    if (node.placeholder.trim() === arDict[key].trim()) {
                        node.setAttribute('data-trn-placeholder', key);
                        break;
                    }
                }
            }
            if (node.tagName === 'OPTION' && node.textContent.trim()) {
                for (let key in arDict) {
                    if (node.textContent.trim() === arDict[key].trim()) {
                        node.setAttribute('data-trn-key', key);
                        break;
                    }
                }
            }
            Array.from(node.childNodes).forEach(walkNode);
        }
    }
    walkNode(document.body);
}

function setLanguage(lang) {
    if(typeof translations === 'undefined') return;
    localStorage.setItem('site_lang', lang);
    const dict = translations[lang] || translations['ar'];
    document.title = dict["title"] || document.title;

    document.querySelectorAll('[data-trn-key]').forEach(el => {
        const key = el.getAttribute('data-trn-key');
        if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-trn-placeholder]').forEach(el => {
        const key = el.getAttribute('data-trn-placeholder');
        if (dict[key]) el.placeholder = dict[key];
    });
    
    const isRTL = (lang === 'ar' || lang === 'ur');
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    document.body.style.fontFamily = isRTL ? "'Tajawal', sans-serif" : "system-ui, -apple-system, sans-serif";
}
