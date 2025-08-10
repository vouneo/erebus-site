// =============================================================================
// EREBUS DREAM REALM - SECURITY MODULE
// =============================================================================

// Configuración de seguridad
const securityConfig = {
    enabled: true,
    newVisitorThreshold: 3,  // Después de 3 visitas, desactivar protecciones
    showDebugMessages: true,
    trackVisits: true
};

// Variables de estado
let isNewVisitor = true;
let visitCount = 0;
let devToolsAttempts = 0;

// =============================================================================
// GESTIÓN DE VISITAS
// =============================================================================

function initVisitTracking() {
    try {
        // Obtener contador de visitas
        visitCount = parseInt(localStorage.getItem('erebus-visits') || '0');
        
        // Incrementar contador
        visitCount++;
        localStorage.setItem('erebus-visits', visitCount.toString());
        
        // Determinar si es nuevo visitante
        isNewVisitor = visitCount <= securityConfig.newVisitorThreshold;
        
        if (securityConfig.showDebugMessages) {
            console.log(`🕯 Visit #${visitCount} ${isNewVisitor ? '(new visitor)' : '(returning visitor)'}`);
        }
        
        // Guardar timestamp de la visita
        localStorage.setItem('erebus-last-visit', Date.now().toString());
        
    } catch (e) {
        console.log('Could not track visits - localStorage unavailable');
        isNewVisitor = true; // Asumir nuevo visitante si no se puede guardar
    }
}

// =============================================================================
// PROTECCIÓN #1: TECLAS DE DESARROLLADOR 
// =============================================================================

function handleDevToolsKeys(e) {
    // Solo aplicar a nuevos visitantes
    if (!securityConfig.enabled || !isNewVisitor) {
        return true;
    }
    
    const isDeveloperKey = 
        e.key === 'F12' || 
        (e.ctrlKey && e.shiftKey && e.key === 'I') ||
        (e.ctrlKey && e.key === 'u') ||
        (e.ctrlKey && e.shiftKey && e.key === 'C');
    
    if (isDeveloperKey) {
        devToolsAttempts++;
        
        if (securityConfig.showDebugMessages) {
            if (devToolsAttempts === 1) {
                console.log('⚡ Developer tools disabled for new visitors');
                console.log('💀 Visit us a few more times to unlock developer access...');
            } else if (devToolsAttempts === 3) {
                console.log('🖤 Persistence noted... we appreciate curiosity');
            } else if (devToolsAttempts >= 5) {
                console.log('🕸 You seem determined. Return after a few visits!');
            }
        }
        
        e.preventDefault();
        return false;
    }
    
    return true;
}

// =============================================================================
// PROTECCIÓN #4: SOLO CONTENIDO PRINCIPAL
// =============================================================================

function handleRightClickOnMainContent(e) {
    // Solo aplicar a nuevos visitantes
    if (!securityConfig.enabled || !isNewVisitor) {
        return true;
    }
    
    // Verificar si el click fue dentro del contenido principal
    const isInMainContent = e.target.closest('.main-content');
    
    if (isInMainContent) {
        if (securityConfig.showDebugMessages) {
            console.log('⛤ Right-click disabled in main content for new visitors');
        }
        
        e.preventDefault();
        return false;
    }
    
    // Permitir en sidebars, header, footer
    return true;
}

// =============================================================================
// DETECCIÓN BÁSICA DE BOTS
// =============================================================================

function detectAutomation() {
    const botIndicators = [
        navigator.webdriver,
        window.callPhantom,
        window._phantom,
        navigator.userAgent.includes('HeadlessChrome'),
        navigator.userAgent.includes('PhantomJS'),
        navigator.userAgent.includes('Selenium')
    ];
    
    return botIndicators.some(indicator => indicator);
}

// =============================================================================
// RATE LIMITING SIMPLE
// =============================================================================

function checkRateLimit() {
    const now = Date.now();
    const actions = JSON.parse(sessionStorage.getItem('erebus-actions') || '[]');
    
    // Limpiar acciones antiguas (más de 1 minuto)
    const recentActions = actions.filter(action => now - action < 60000);
    
    // Si más de 20 acciones en 1 minuto, posible bot
    if (recentActions.length > 20) {
        if (securityConfig.showDebugMessages) {
            console.warn('🚫 Rate limit exceeded - suspicious activity detected');
        }
        return false;
    }
    
    recentActions.push(now);
    sessionStorage.setItem('erebus-actions', JSON.stringify(recentActions));
    return true;
}

// =============================================================================
// APLICAR PROTECCIONES
// =============================================================================

function applySecurityMeasures() {
    // Verificar si es un bot
    if (detectAutomation()) {
        if (securityConfig.showDebugMessages) {
            console.warn('🤖 Automated access detected');
        }
        return;
    }
    
    // Solo aplicar a nuevos visitantes
    if (!isNewVisitor) {
        if (securityConfig.showDebugMessages) {
            console.log('🔓 Security protections disabled for returning visitor');
            console.log('🖤 Welcome back to the abyss...');
        }
        return;
    }
    
    // Aplicar event listeners
    document.addEventListener('keydown', handleDevToolsKeys);
    document.addEventListener('contextmenu', handleRightClickOnMainContent);
    
    if (securityConfig.showDebugMessages) {
        console.log('🔒 Security protections active for new visitor');
        console.log(`🕯 Visit ${securityConfig.newVisitorThreshold - visitCount + 1} more times to unlock full access`);
    }
}

// =============================================================================
// INFORMACIÓN DE VISITANTE (PARA DEBUG)
// =============================================================================

function getVisitorInfo() {
    return {
        visitCount: visitCount,
        isNewVisitor: isNewVisitor,
        devToolsAttempts: devToolsAttempts,
        protectionsActive: securityConfig.enabled && isNewVisitor,
        lastVisit: localStorage.getItem('erebus-last-visit'),
        rateLimitOk: checkRateLimit()
    };
}

// =============================================================================
// API PÚBLICA PARA ADMINISTRACIÓN
// =============================================================================

window.erebusSecurity = {
    // Ver estado
    status: () => {
        console.table(getVisitorInfo());
        console.log('Security Config:', securityConfig);
    },
    
    // Reiniciar contador de visitas
    resetVisits: () => {
        localStorage.removeItem('erebus-visits');
        localStorage.removeItem('erebus-last-visit');
        visitCount = 0;
        isNewVisitor = true;
        console.log('🔄 Visit counter reset');
        location.reload();
    },
    
    // Simular visitante frecuente
    becomeRegular: () => {
        localStorage.setItem('erebus-visits', (securityConfig.newVisitorThreshold + 1).toString());
        console.log('🎭 Now simulating regular visitor');
        location.reload();
    },
    
    // Configurar umbral de visitas
    setVisitThreshold: (threshold) => {
        securityConfig.newVisitorThreshold = threshold;
        console.log(`🎯 Visit threshold set to: ${threshold}`);
    },
    
    // Desactivar completamente
    disable: () => {
        securityConfig.enabled = false;
        console.log('⚡ Security disabled');
        location.reload();
    },
    
    // Activar completamente
    enable: () => {
        securityConfig.enabled = true;
        console.log('🔒 Security enabled');
        location.reload();
    }
};

// =============================================================================
// INICIALIZACIÓN
// =============================================================================

function initSecurity() {
    // Inicializar tracking de visitas
    initVisitTracking();
    
    // Aplicar medidas de seguridad
    applySecurityMeasures();
    
    // Mensaje de bienvenida temático
    if (securityConfig.showDebugMessages) {
        console.log('%c⛧ EREBUS DREAM REALM ⛧', 'color: #ff4444; font-size: 18px; font-weight: bold;');
        
        if (isNewVisitor) {
            console.log('%c🕯 Welcome, new soul...', 'color: #cccccc; font-size: 14px;');
            console.log('%c💀 Some protections are active while you explore', 'color: #888888; font-size: 12px;');
        } else {
            console.log('%c🖤 Welcome back, familiar spirit...', 'color: #cccccc; font-size: 14px;');
            console.log('%c🕸 All protections lifted for your return', 'color: #888888; font-size: 12px;');
        }
        
        console.log('%cType "erebusSecurity.status()" for debug info', 'color: #666666; font-size: 11px;');
    }
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSecurity);
} else {
    initSecurity();
}

// =============================================================================
// EXPORT PARA OTROS MÓDULOS
// =============================================================================

window.erebusSecurityModule = {
    isNewVisitor: () => isNewVisitor,
    getVisitCount: () => visitCount,
    checkRateLimit: checkRateLimit,
    detectAutomation: detectAutomation
};