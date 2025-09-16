// ... (keep the initThreeJS, animate, cleanScene, and themes.network/matrix logic) ...

// --- New Theme: Constellation ---
themes.constellation = {
    // ... (This can be the same as the 'network' theme, but with different colors)
    config: { count: 300, color: 0x00e5ff, lineColor: 0x444444, distance: 100 },
    init: themes.network.init, // Reuse init logic
    animate: themes.network.animate // Reuse animate logic
};

// --- Main Three.js Functions (Updated Control) ---
function initThreeJS() { /* ... same as before ... */ }
function animate() { /* ... same as before ... */ }

function switchScene(themeName) {
    if (themes[themeName]) {
        cleanScene();
        currentTheme = themes[themeName];
        currentTheme.init();
        return `Scene theme switched to: ${themeName}`;
    }
    return `Error: Theme "${themeName}" not found. Available: network, matrix, constellation`;
}

function updateConfig(args) {
    if (!currentTheme) return "No active scene to configure.";
    if (args.length < 1) return "Usage: scene --config [property] [value]";

    const [prop, value] = args;
    const props = prop.split('.'); // e.g., particles.count

    if (props.length === 2) {
        // Simple nested property update, e.g., config.count
        const [obj, key] = props;
        if (currentTheme[obj] && typeof currentTheme[obj][key] !== 'undefined') {
            const numValue = parseFloat(value);
            if (!isNaN(numValue)) {
                currentTheme[obj][key] = numValue;
                switchScene(Object.keys(themes).find(k => themes[k] === currentTheme)); // Reload scene
                return `Set ${prop} to ${numValue}`;
            }
            return `Error: Invalid value '${value}'. Must be a number.`;
        }
    }
    return `Error: Config property '${prop}' not found or is not configurable.`;
}

window.threeJSControl = {
    switchScene,
    updateConfig
};

window.addEventListener('load', initThreeJS);