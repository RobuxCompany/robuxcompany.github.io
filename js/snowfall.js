const canvas = document.getElementById('snowfall');
const ctx = canvas.getContext('2d');
let flakes = [];

function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
}

function createFlake() {
    return {
        x: Math.random() * window.innerWidth,
        y: -10,
        radius: Math.random() * 3 + 1,       /* Velikost vločky (1px až 4px) */
        speed: Math.random() * 1 + 0.5,      /* Rychlost pádu */
        opacity: Math.random() * 0.6 + 0.4,  /* Průhlednost pro pocit hloubky */
        swing: Math.random() * 2,            /* Pohupování do stran */
        swingSpeed: Math.random() * 0.02     /* Rychlost pohupování */
    };
}

function update() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    
    // Udržuje na obrazovce max 80 vloček
    if (flakes.length < 80 && Math.random() > 0.93) {
        flakes.push(createFlake());
    }
    
    flakes = flakes.filter(f => {
        f.y += f.speed;
        f.swing += f.swingSpeed;
        f.x += Math.sin(f.swing) * 0.4; // Vytváří jemný vítr do stran
        
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();
        
        // Pokud vločka spadne pod obrazovku, smaže se
        return f.y < window.innerHeight + 10;
    });
    
    requestAnimationFrame(update);
}

resize();
window.addEventListener('resize', resize);
update();