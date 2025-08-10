// =============================================================================
// SIMPLIFIED THEME SWITCHER WITH HEADER BUTTON
// =============================================================================

let currentTheme = 'theme-dark-metal';

function updateThemeIcon() {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        // Cambiar icono según el tema actual
        if (currentTheme === 'theme-dark-metal') {
            themeIcon.textContent = '🌙'; // Luna para tema oscuro
        } else {
            themeIcon.textContent = '☀️'; // Sol para tema claro
        }
    }
}

function toggleTheme() {
    const body = document.getElementById('mainBody');
    const newTheme = currentTheme === 'theme-dark-metal' ? 'theme-light-bardo' : 'theme-dark-metal';
    
    // Add transition class for smooth change
    body.classList.add('theme-transition');
    
    // Change theme classes (only visual changes)
    body.classList.remove(currentTheme);
    body.classList.add(newTheme);
    
    // Update current theme
    currentTheme = newTheme;
    
    // Update theme icon
    updateThemeIcon();
    
    // Store preference in localStorage
    try {
        localStorage.setItem('preferred-theme', currentTheme);
    } catch (e) {
        console.log('Theme preference not stored - localStorage unavailable');
    }
    
    // Remove transition class after animation
    setTimeout(() => {
        body.classList.remove('theme-transition');
    }, 500);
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
        }
    } catch (e) {
        console.log('Could not load theme preference - localStorage unavailable');
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', function() {
    loadThemePreference();
    updateThemeIcon(); // Asegurar que el icono esté correcto al cargar
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Shift + T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        toggleTheme();
    }
});

// Optional: Auto theme based on time of day
function autoThemeByTime() {
    const hour = new Date().getHours();
    const preferredTheme = (hour >= 6 && hour < 18) ? 'theme-light-bardo' : 'theme-dark-metal';
    
    if (currentTheme !== preferredTheme) {
        const body = document.getElementById('mainBody');
        body.classList.add('theme-transition');
        body.classList.remove(currentTheme);
        body.classList.add(preferredTheme);
        currentTheme = preferredTheme;
        updateThemeIcon();
        
        // Store the auto-selected theme
        try {
            localStorage.setItem('preferred-theme', currentTheme);
        } catch (e) {
            console.log('Theme preference not stored');
        }
        
        setTimeout(() => {
            body.classList.remove('theme-transition');
        }, 500);
    }
}

// Uncomment the next line if you want auto theme switching based on time
// setInterval(autoThemeByTime, 60000); // Check every minute

// =============================================================================
// UTILITY FUNCTIONS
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
        updateThemeIcon();
        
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
    autoByTime: autoThemeByTime,
    updateIcon: updateThemeIcon
};