// Initialize Icons
lucide.createIcons();

// Mobile Menu
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');
btn?.addEventListener('click', () => menu.classList.toggle('hidden'));

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeToggleMobile = document.getElementById('theme-toggle-mobile');
const moonIcon = document.getElementById('theme-icon-moon');
const sunIcon = document.getElementById('theme-icon-sun');

const navbar = document.getElementById('navbar');

const updateNavbarBackground = () => {
    if (!navbar) return;
    const isDark = document.documentElement.classList.contains('dark');
    const scrolled = window.scrollY > 20;
    const bg = scrolled
        ? (isDark ? 'rgba(15, 15, 20, 0.8)' : 'rgba(255, 255, 255, 0.85)')
        : (isDark ? 'rgba(15, 15, 20, 0.7)' : 'rgba(255, 255, 255, 0.75)');

    navbar.classList.toggle('shadow-glass', scrolled);
    navbar.style.background = bg;
};

const setTheme = (isDark) => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', isDark);
    if (moonIcon && sunIcon) {
        moonIcon.classList.toggle('hidden', isDark);
        sunIcon.classList.toggle('hidden', !isDark);
    }
    updateNavbarBackground();
};

const storedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
setTheme(storedTheme ? storedTheme === 'dark' : prefersDark);

const toggleTheme = () => setTheme(!document.documentElement.classList.contains('dark'));
themeToggle?.addEventListener('click', toggleTheme);
themeToggleMobile?.addEventListener('click', toggleTheme);

// Scroll Animation Observer
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
});

// Navbar Blur on Scroll
window.addEventListener('scroll', updateNavbarBackground);
updateNavbarBackground();

// HERO SLIDESHOW LOGIC (SLIDING)
const heroWrapper = document.getElementById('hero-slider');
const heroSlides = heroWrapper ? heroWrapper.children : [];
let currentSlide = 0;
const totalSlides = heroSlides.length;

function updateSlider() {
    if (!heroWrapper) return;
    const offset = currentSlide * 100;
    heroWrapper.style.transform = `translateX(-${offset}%)`;
}

function nextSlide() {
    if (!totalSlides) return;
    currentSlide = (currentSlide + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    if (!totalSlides) return;
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateSlider();
}

// Expose to inline buttons
window.nextSlide = nextSlide;
window.prevSlide = prevSlide;

// Auto Slide every 5 seconds
if (totalSlides) setInterval(nextSlide, 5000);

// ABOUT SECTION SLIDESHOW (FADING)
const aboutSlides = document.querySelectorAll('.about-slide');
const aboutCaption = document.getElementById('about-slide-title');
let currentAboutSlide = 0;

function nextAboutSlide() {
    if (!aboutSlides.length) return;
    aboutSlides[currentAboutSlide].classList.remove('opacity-100');
    aboutSlides[currentAboutSlide].classList.add('opacity-0');
    
    currentAboutSlide = (currentAboutSlide + 1) % aboutSlides.length;
    
    aboutSlides[currentAboutSlide].classList.remove('opacity-0');
    aboutSlides[currentAboutSlide].classList.add('opacity-100');

    if (aboutCaption) {
        aboutCaption.style.opacity = '0';
        setTimeout(() => {
            aboutCaption.innerText = aboutSlides[currentAboutSlide].getAttribute('data-caption');
            aboutCaption.style.opacity = '1';
        }, 300);
    }
}

// Change About slide every 3.5 seconds
if (aboutSlides.length) setInterval(nextAboutSlide, 3500);

// CHATBOT LOGIC
const chatToggle = document.getElementById('chat-toggle');
const chatClose = document.getElementById('chat-close');
const chatWindow = document.getElementById('chat-window');

chatToggle?.addEventListener('click', () => {
    if (!chatWindow) return;
    if (chatWindow.classList.contains('hidden')) {
        chatWindow.classList.remove('hidden');
        setTimeout(() => {
            chatWindow.classList.add('chat-enter');
            chatWindow.classList.remove('opacity-0', 'scale-95');
        }, 10);
    } else {
        chatWindow.classList.remove('chat-enter');
        chatWindow.classList.add('opacity-0', 'scale-95');
        setTimeout(() => {
            chatWindow.classList.add('hidden');
        }, 300);
    }
});

chatClose?.addEventListener('click', () => {
    if (!chatWindow) return;
    chatWindow.classList.remove('chat-enter');
    chatWindow.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
        chatWindow.classList.add('hidden');
    }, 300);
});

