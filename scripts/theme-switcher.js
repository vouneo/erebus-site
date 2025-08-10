// =============================================================================
// MINIMAL JAVASCRIPT FOR THEME SWITCHING
// =============================================================================

let currentTheme = 'theme-dark-metal';

function toggleTheme() {
    const body = document.getElementById('mainBody');
    const newTheme = currentTheme === 'theme-dark-metal' ? 'theme-light-bardo' : 'theme-dark-metal';
    
    // Add transition class for smooth change
    body.classList.add('theme-transition');
    
    // Change theme
    body.classList.remove(currentTheme);
    body.classList.add(newTheme);
    
    // Update current theme
    currentTheme = newTheme;
    
    // Store preference in localStorage (if available)
    try {
        localStorage.setItem('preferred-theme', currentTheme);
    } catch (e) {
        // localStorage not available, continue without storing
        console.log('Theme preference not stored - localStorage unavailable');
    }
    
    // Remove transition class after animation
    setTimeout(() => {
        body.classList.remove('theme-transition');
    }, 500);
    
    // Update theme-specific content
    updateThemeContent();
}

function updateThemeContent() {
    const isLightTheme = currentTheme === 'theme-light-bardo';
    
    // Update logo text based on theme
    const logoText = document.querySelector('.logo-text');
    const logoSubtitle = document.querySelector('.logo-subtitle');
    
    if (isLightTheme) {
        logoText.textContent = '◆ BARDO METHODOLOGY ◆';
        logoSubtitle.textContent = '~ ancient wisdom archives ~';
    } else {
        logoText.textContent = '◆ EREBUS DREAM REALM ◆';
        logoSubtitle.textContent = '~ welcome to the abyss ~';
    }
    
    // Update welcome header
    const welcomeHeader = document.querySelector('.welcome-header h1');
    if (isLightTheme) {
        welcomeHeader.textContent = '◆ Welcome to the Archives... ◆';
    } else {
        welcomeHeader.textContent = '⛧ Welcome to the Void... ⛧';
    }
    
    // Update intro text
    const introText = document.querySelector('.intro-text');
    if (isLightTheme) {
        introText.innerHTML = '◆ welcome to my scholarly corner on the web! ◆ this is a KNOWLEDGE zone! just browse around and discover ancient wisdom... 📜';
    } else {
        introText.innerHTML = '☠ welcome to my dark corner on the web! ☠ this is an ETERNAL zone! just wander around and embrace the darkness... 🖤';
    }
    
    // Update decorative line
    const decorativeLine = document.querySelector('.decorative-line');
    if (isLightTheme) {
        decorativeLine.textContent = '◆ ─────────────── ◇ ─────────────── ◆';
    } else {
        decorativeLine.textContent = '✦ ─────────────── ⛤ ─────────────── ✦';
    }
    
    // Update main image placeholder
    const mainImage = document.querySelector('.main-image img');
    if (isLightTheme) {
        mainImage.src = 'https://via.placeholder.com/400x300/e6dcc9/8b4513?text=ANCIENT+WISDOM';
        mainImage.alt = 'Ancient manuscript';
    } else {
        mainImage.src = 'https://via.placeholder.com/400x300/000000/ff0000?text=DARK+REALM';
        mainImage.alt = 'Dark artwork';
    }
    
    // Update image caption
    const imageCaption = document.querySelector('.image-caption');
    if (isLightTheme) {
        imageCaption.textContent = '~ illuminated manuscript detail ~';
    } else {
        imageCaption.textContent = '~ eternal winter landscape ~';
    }
    
    // Update page title
    document.title = isLightTheme ? '◆ Bardo Methodology ◆' : '◆ Erebus Dream Realm ◆';
}

// Load saved theme preference on page load
function loadThemePreference() {
    try {
        const savedTheme = localStorage.getItem('preferred-theme');
        if (savedTheme && (savedTheme === 'theme-dark-metal' || savedTheme === 'theme-light-bardo')) {
            const body = document.getElementById('mainBody');
            body.classList.remove(currentTheme);
            body.classList.add(savedTheme);
            currentTheme = savedTheme;
            updateThemeContent();
        }
    } catch (e) {
        // localStorage not available, use default theme
        console.log('Could not load theme preference - localStorage unavailable');
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    loadThemePreference();
});

// =============================================================================
// OPTIONAL: AUTO THEME BASED ON TIME OF DAY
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
        updateThemeContent();
        
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 500);
    }
}

// Uncomment the next line if you want auto theme switching based on time
// setInterval(autoThemeByTime, 60000); // Check every minute

// =============================================================================
// KEYBOARD SHORTCUTS (BONUS)
// =============================================================================
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Shift + T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        toggleTheme();
    }
});

// =============================================================================
// ADDITIONAL UTILITIES
// =============================================================================

// Get current theme
function getCurrentTheme() {
    return currentTheme;
}

// Set specific theme
function setTheme(themeName) {
    if (themeName === 'theme-dark-metal' || themeName === 'theme-light-bardo') {
        const body = document.getElementById('mainBody');
        body.classList.add('theme-transition');
        body.classList.remove(currentTheme);
        body.classList.add(themeName);
        currentTheme = themeName;
        updateThemeContent();
        
        try {
            localStorage.setItem('preferred-theme', currentTheme);
        } catch (e) {
            console.log('Theme preference not stored - localStorage unavailable');
        }
        
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 500);
    }
}

// Export functions for potential use in other scripts
window.themeManager = {
    toggle: toggleTheme,
    getCurrent: getCurrentTheme,
    set: setTheme,
    autoByTime: autoThemeByTime
};