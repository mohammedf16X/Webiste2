// Translation data
const translations = {
    ar: {
        home: "الرئيسية",
        hacks: "الهاكات",
        settings: "الإعدادات",
        theme: "الثيم",
        language: "اللغة",
        dark: "داكن",
        light: "فاتح",
        welcome: "أهلاً بكم في سيرفر دحمي الرسمي",
        warning: "إذا في مشكلة في الموقع افتح تكت في سيرفر الديسكورد",
        discord: "انضم للديسكورد",
        "hacks-title": "الهاكات",
        "android-hacks": "هاكات الأندرويد",
        "android-desc": "أحدث هاكات الأندرويد",
        latest: "أحدث إصدار",
        "delta-hack": "هاك دلتا",
        "delta-desc": "أحدث إصدار من هاك دلتا للأندرويد",
        copyright: "جميع الحقوق محفوظة ل"
    },
    en: {
        home: "Home",
        hacks: "Hacks",
        settings: "Settings",
        theme: "Theme",
        language: "Language",
        dark: "Dark",
        light: "Light",
        welcome: "Welcome to D7ME Official Server",
        warning: "If there's a problem with the website, open a ticket in the Discord server",
        discord: "Join Discord",
        "hacks-title": "Hacks",
        "android-hacks": "Android Hacks",
        "android-desc": "Latest Android hacks",
        latest: "Latest Version",
        "delta-hack": "Delta Hack",
        "delta-desc": "Latest version of Delta hack for Android",
        copyright: "All rights reserved to"
    }
};

// DOM Elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettings = document.getElementById('close-settings');
const themeSelector = document.getElementById('theme-selector');
const languageSelector = document.getElementById('language-selector');
const androidHacksCard = document.querySelector('.android-hacks');
const deltaModal = document.getElementById('delta-modal');
const closeDelta = document.getElementById('close-delta');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    initializeAnimations();
    loadUserPreferences();
});

function initializeApp() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
        mirror: false
    });

    // Initialize WOW
    new WOW().init();

    // Initialize ScrollReveal
    ScrollReveal().reveal('.nav-logo', { 
        delay: 200, 
        distance: '50px', 
        origin: 'top' 
    });
    
    ScrollReveal().reveal('.nav-link', { 
        delay: 300, 
        distance: '50px', 
        origin: 'top',
        interval: 100
    });

    // Typed.js for main title
    if (document.querySelector('.main-title')) {
        const currentLang = localStorage.getItem('language') || 'ar';
        const titleText = translations[currentLang].welcome;
        
        new Typed('.main-title', {
            strings: [titleText],
            typeSpeed: 50,
            showCursor: false,
            onComplete: function() {
                gsap.to('.main-title', {
                    duration: 0.5,
                    textShadow: '0 0 30px rgba(0, 255, 136, 0.8)',
                    repeat: -1,
                    yoyo: true,
                    ease: "power2.inOut"
                });
            }
        });
    }
}

function setupEventListeners() {
    // Navigation toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Animate hamburger menu
        gsap.to('.bar', {
            duration: 0.3,
            rotation: navToggle.classList.contains('active') ? 45 : 0,
            stagger: 0.1
        });
    });

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            link.classList.add('active');
            
            // Show/hide sections
            if (target === 'home') {
                showSection('home');
            } else if (target === 'hacks') {
                showSection('hacks');
            }
            
            // Close mobile menu
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Settings modal
    settingsBtn.addEventListener('click', () => {
        settingsModal.style.display = 'block';
        gsap.fromTo('.settings-content', 
            { scale: 0, rotation: 180 },
            { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" }
        );
    });

    closeSettings.addEventListener('click', () => {
        gsap.to('.settings-content', {
            scale: 0,
            rotation: -180,
            duration: 0.3,
            onComplete: () => {
                settingsModal.style.display = 'none';
            }
        });
    });

    // Theme selector
    themeSelector.addEventListener('change', (e) => {
        changeTheme(e.target.value);
    });

    // Language selector
    languageSelector.addEventListener('change', (e) => {
        changeLanguage(e.target.value);
    });

    // Android hacks card
    androidHacksCard.addEventListener('click', () => {
        deltaModal.style.display = 'block';
        gsap.fromTo('.hack-modal-content',
            { y: -100, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" }
        );
    });

    // Close delta modal
    closeDelta.addEventListener('click', () => {
        gsap.to('.hack-modal-content', {
            y: -100,
            opacity: 0,
            duration: 0.3,
            onComplete: () => {
                deltaModal.style.display = 'none';
            }
        });
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === settingsModal) {
            closeSettings.click();
        }
        if (e.target === deltaModal) {
            closeDelta.click();
        }
    });

    // Download button animation
    const downloadBtn = document.querySelector('.download-btn');
    downloadBtn.addEventListener('click', () => {
        // Create download animation
        const burst = new mojs.Burst({
            left: 0, top: 0,
            radius: { 0: 100 },
            angle: 0,
            children: {
                shape: 'line',
                radius: 3,
                scale: 1,
                stroke: '#00ff88',
                strokeDasharray: '100%',
                strokeDashoffset: { '-100%': '100%' },
                duration: 700,
                easing: 'quad.out',
            }
        });

        const coords = downloadBtn.getBoundingClientRect();
        burst
            .tune({ x: coords.left + coords.width/2, y: coords.top + coords.height/2 })
            .replay();

        // Simulate download
        gsap.to(downloadBtn, {
            rotation: 360,
            duration: 1,
            ease: "power2.inOut"
        });
    });
}

function initializeAnimations() {
    // GSAP Timeline for page load
    const tl = gsap.timeline();
    
    tl.from('.navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power2.out"
    })
    .from('.nav-logo h2', {
        scale: 0,
        rotation: 360,
        duration: 1,
        ease: "back.out(1.7)"
    }, "-=0.5")
    .from('.nav-link', {
        y: -50,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.5");

    // Floating animation for icons
    gsap.to('.hack-icon', {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
        stagger: 0.2
    });

    // Discord button hover animation
    const discordBtn = document.querySelector('.discord-btn');
    discordBtn.addEventListener('mouseenter', () => {
        gsap.to(discordBtn, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    discordBtn.addEventListener('mouseleave', () => {
        gsap.to(discordBtn, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
        });
    });

    // Parallax effect for background elements
    gsap.registerPlugin(ScrollTrigger);
    
    gsap.to('body::before', {
        yPercent: -50,
        ease: "none",
        scrollTrigger: {
            trigger: "body",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
}

function showSection(sectionName) {
    const homeSection = document.getElementById('home');
    const hacksSection = document.getElementById('hacks');
    
    if (sectionName === 'home') {
        homeSection.style.display = 'flex';
        hacksSection.style.display = 'none';
        
        // Animate home section
        gsap.fromTo('.home-container > *', 
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out" }
        );
    } else if (sectionName === 'hacks') {
        homeSection.style.display = 'none';
        hacksSection.style.display = 'block';
        
        // Animate hacks section
        gsap.fromTo('.hack-card', 
            { scale: 0, rotation: 180 },
            { scale: 1, rotation: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)" }
        );
    }
}

function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    // Animate theme change
    gsap.to('body', {
        duration: 0.5,
        ease: "power2.inOut"
    });
}

function changeLanguage(lang) {
    localStorage.setItem('language', lang);
    
    // Update document direction
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', 'en');
    }
    
    // Update all translatable elements
    const translatableElements = document.querySelectorAll('[data-translate]');
    translatableElements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // Update select options
    const selectOptions = document.querySelectorAll('option[data-translate]');
    selectOptions.forEach(option => {
        const key = option.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            option.textContent = translations[lang][key];
        }
    });
    
    // Reinitialize typed.js with new language
    const mainTitle = document.querySelector('.main-title');
    if (mainTitle) {
        mainTitle.textContent = '';
        new Typed('.main-title', {
            strings: [translations[lang].welcome],
            typeSpeed: 50,
            showCursor: false,
            onComplete: function() {
                gsap.to('.main-title', {
                    duration: 0.5,
                    textShadow: '0 0 30px rgba(0, 255, 136, 0.8)',
                    repeat: -1,
                    yoyo: true,
                    ease: "power2.inOut"
                });
            }
        });
    }
    
    // Animate language change
    gsap.fromTo('body', 
        { opacity: 0.8 },
        { opacity: 1, duration: 0.5 }
    );
}

function loadUserPreferences() {
    // Load theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    themeSelector.value = savedTheme;
    changeTheme(savedTheme);
    
    // Load language
    const savedLanguage = localStorage.getItem('language') || 'ar';
    languageSelector.value = savedLanguage;
    changeLanguage(savedLanguage);
}

// Particle system for background
function createParticles() {
    const particleCount = 50;
    const particles = [];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: fixed;
            width: 2px;
            height: 2px;
            background: rgba(0, 255, 136, 0.3);
            border-radius: 50%;
            pointer-events: none;
            z-index: -1;
        `;
        
        document.body.appendChild(particle);
        particles.push(particle);
        
        // Animate particle
        gsap.set(particle, {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight
        });
        
        gsap.to(particle, {
            y: "-=100vh",
            duration: Math.random() * 10 + 5,
            repeat: -1,
            ease: "none",
            delay: Math.random() * 5
        });
        
        gsap.to(particle, {
            x: "+=50",
            duration: Math.random() * 5 + 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }
}

// Initialize particles
createParticles();

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading screen
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f2027 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            flex-direction: column;
        ">
            <div style="
                font-size: 4rem;
                color: #00ff88;
                font-weight: 900;
                margin-bottom: 2rem;
                text-shadow: 0 0 30px rgba(0, 255, 136, 0.5);
            ">D7ME</div>
            <div style="
                width: 50px;
                height: 50px;
                border: 3px solid rgba(0, 255, 136, 0.3);
                border-top: 3px solid #00ff88;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;
    
    document.body.appendChild(loader);
    
    setTimeout(() => {
        gsap.to(loader, {
            opacity: 0,
            duration: 1,
            onComplete: () => {
                loader.remove();
            }
        });
    }, 2000);
});

