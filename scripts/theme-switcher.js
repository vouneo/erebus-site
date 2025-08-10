// =============================================================================
// EREBUS DREAM REALM - THEME SWITCHER (CLEAN VERSION)
// =============================================================================

let currentTheme = 'theme-dark-metal';

// =============================================================================
// CORE THEME FUNCTIONS
// =============================================================================

function toggleTheme() {
    // Verificar rate limit si el módulo de seguridad está disponible
    if (window.erebusSecurityModule && !window.erebusSecurityModule.checkRateLimit()) {
        console.log('⚡ Theme switching temporarily limited');
        return;
    }
    
    const body = document.getElementById('mainBody');
    const newTheme = currentTheme === 'theme-dark-metal' ? 'theme-light-bardo' : 'theme-dark-metal';
    
    // Add transition class for smooth change
    body.classList.add('theme-transition');
    
    // Change theme classes (only visual changes)
    body.classList.remove(currentTheme);
    body.classList.add(newTheme);
    
    // Update current theme
    currentTheme = newTheme;
    
    // Store preference in localStorage
    try {
        if (typeof(Storage) !== "undefined") {
            localStorage.setItem('erebus-preferred-theme', currentTheme);
        }
    } catch (e) {
        console.log('Theme preference not stored - localStorage unavailable');
    }
    
    // Remove transition class after animation
    setTimeout(() => {
        body.classList.remove('theme-transition');
    }, 500);
    
    // Log theme change (with thematic message)
    const themeMessages = {
        'theme-dark-metal': '🌑 Embracing the darkness...',
        'theme-light-bardo': '🌅 Stepping into the light...'
    };
    
    console.log(themeMessages[newTheme] || 'Theme changed');
}

function loadThemePreference() {
    try {
        if (typeof(Storage) !== "undefined") {
            const savedTheme = localStorage.getItem('erebus-preferred-theme');
            if (savedTheme && (savedTheme === 'theme-dark-metal' || savedTheme === 'theme-light-bardo')) {
                const body = document.getElementById('mainBody');
                body.classList.remove(currentTheme);
                body.classList.add(savedTheme);
                currentTheme = savedTheme;
            }
        }
    } catch (e) {
        console.log('Could not load theme preference - localStorage unavailable');
    }
}

// =============================================================================
// AUTO THEME FUNCTIONS
// =============================================================================

function autoThemeByTime() {
    const hour = new Date().getHours();
    const preferredTheme = (hour >= 6 && hour < 18) ? 'theme-light-bardo' : 'theme-dark-metal';
    
    if (currentTheme !== preferredTheme) {
        const body = document.getElementById('mainBody');
        body.classList.add('theme-transition');
        body.classList.remove(currentTheme);
        body.classList.add(preferredTheme);
        currentTheme = preferredTheme;
        
        // Store the auto-selected theme
        try {
            if (typeof(Storage) !== "undefined") {
                localStorage.setItem('erebus-preferred-theme', currentTheme);
            }
        } catch (e) {
            console.log('Theme preference not stored');
        }
        
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 500);
    }
}

// =============================================================================
// KEYBOARD SHORTCUTS
// =============================================================================

function handleThemeKeyboard(e) {
    // Ctrl/Cmd + Shift + T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        toggleTheme();
    }
}

// =============================================================================
// UTILITY FUNCTIONS
// =============================================================================

function getCurrentTheme() {
    return currentTheme;
}

function setTheme(themeName) {
    if (themeName === 'theme-dark-metal' || themeName === 'theme-light-bardo') {
        const body = document.getElementById('mainBody');
        body.classList.add('theme-transition');
        body.classList.remove(currentTheme);
        body.classList.add(themeName);
        currentTheme = themeName;
        
        try {
            if (typeof(Storage) !== "undefined") {
                localStorage.setItem('erebus-preferred-theme', currentTheme);
            }
        } catch (e) {
            console.log('Theme preference not stored - localStorage unavailable');
        }
        
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 500);
    }
}

// =============================================================================
// VISUAL ENHANCEMENTS
// =============================================================================

function enhanceVisualElements() {
    // Add staggered animations to background decorations
    const decorations = document.querySelectorAll('.bg-decoration');
    decorations.forEach((el, index) => {
        el.style.animationDelay = `-${index * 0.7}s`;
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.sidebar-link, .nav-link, .theme-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(3px)';
        });
        
        el.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
        });
    });
}

// =============================================================================
// INITIALIZATION
// =============================================================================

function initThemeSystem() {
    // Load saved theme preference
    loadThemePreference();
    
    // Add keyboard event listener
    document.addEventListener('keydown', handleThemeKeyboard);
    
    // Enhance visual elements
    enhanceVisualElements();
    
    // Optional: Auto theme by time (uncomment to enable)
    // setInterval(autoThemeByTime, 60000); // Check every minute
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeSystem);
} else {
    initThemeSystem();
}

// =============================================================================
// PUBLIC API
// =============================================================================

window.themeManager = {
    toggle: toggleTheme,
    getCurrent: getCurrentTheme,
    set: setTheme,
    autoByTime: autoThemeByTime,
    loadPreference: loadThemePreference
};

// =============================================================================
// INTEGRATION WITH SECURITY MODULE
// =============================================================================

// Listen for security module events if available
document.addEventListener('erebus-security-loaded', function() {
    console.log('🔗 Theme system integrated with security module');
});