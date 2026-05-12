/* =========================================
   LOADER + ENTRADA CINEMÁTICA
========================================= */
document.body.classList.add("loading");

window.addEventListener("load", function () {
  const loader = document.getElementById("loader");
  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
  }, 2500);
});

/* =========================================
   DROPDOWNS
========================================= */
function toggleDropdown(element) {
  element.parentElement.classList.toggle("open");
}

/* =========================================
   PARTICULAS ESTABLES
========================================= */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particlesArray = [];

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speedX = Math.random() * 0.4 - 0.2;
    this.speedY = Math.random() * 0.4 - 0.2;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width ||
        this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }

  draw() {
    ctx.fillStyle = "rgba(0,240,255,0.4)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  for (let i = 0; i < 80; i++) {
    particlesArray.push(new Particle());
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particlesArray.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

/* =========================================
   TOGGLE TEMA CLARO / OSCURO
========================================= */
function toggleTheme() {
  document.body.classList.toggle("light");
  const btn = document.querySelector(".theme-toggle");

  if (document.body.classList.contains("light")) {
    btn.innerText = "Modo Oscuro";
  } else {
    btn.innerText = "Modo Claro";
  }
}

/* =========================================
   CARRUSEL PRO
========================================= */
let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-slide");
const dots = document.querySelectorAll(".dot");
const track = document.querySelector(".carousel-track");

let autoplayInterval;
let startX = 0;
let isDragging = false;

function updateCarousel() {
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  slides.forEach((slide, index) => {
    slide.classList.remove("active", "prev", "next");

    if (index === currentSlide) {
      slide.classList.add("active");
    }
    else if (index === currentSlide - 1 ||
      (currentSlide === 0 && index === slides.length - 1)) {
      slide.classList.add("prev");
    }
    else if (index === currentSlide + 1 ||
      (currentSlide === slides.length - 1 && index === 0)) {
      slide.classList.add("next");
    }
  });

  dots.forEach((dot, index) => {
    dot.classList.toggle("active", index === currentSlide);
  });
}

function moveSlide(direction) {
  currentSlide += direction;
  if (currentSlide < 0) currentSlide = slides.length - 1;
  if (currentSlide >= slides.length) currentSlide = 0;
  updateCarousel();
  resetAutoplay();
}

function goToSlide(index) {
  currentSlide = index;
  updateCarousel();
  resetAutoplay();
}

function startAutoplay() {
  autoplayInterval = setInterval(() => {
    moveSlide(1);
  }, 5000);
}

function resetAutoplay() {
  clearInterval(autoplayInterval);
  startAutoplay();
}

startAutoplay();

/* SWIPE MÓVIL */
if (track) {
  track.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  });

  track.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    let diff = e.touches[0].clientX - startX;

    if (diff > 60) {
      moveSlide(-1);
      isDragging = false;
    }

    if (diff < -60) {
      moveSlide(1);
      isDragging = false;
    }
  });

  track.addEventListener("touchend", () => {
    isDragging = false;
  });
}

updateCarousel();

/* =========================================
   SCROLL REVEAL
========================================= */
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.2
});

revealElements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.08}s`;
  revealObserver.observe(el);
});

/* =========================================
   CAMBIO DE TEMA HOBBIES (AHORA BILINGÜE)
========================================= */
let currentHobbyTab = null;

function cambiarTema(tema) {
    currentHobbyTab = tema;
    let hobbies = document.querySelector(".hobbies");
    let contenido = document.getElementById("contenido");

    // Obtenemos el idioma actual (si no hay ninguno, usa 'es')
    const currentLang = document.documentElement.lang || localStorage.getItem("portfolioLanguage") || "es";
    
    // Cargamos el diccionario correcto
    const t = translations[currentLang];

    hobbies.className = "hobbies " + tema;

    if (tema === "minecraft") {
        contenido.innerHTML = `
            <h3 data-i18n="hobby_mc_title">${t.hobby_mc_title}</h3>
            <p data-i18n="hobby_mc_desc">${t.hobby_mc_desc}</p>
            
            <div class="sub-hobbies">
                <button class="circle-btn" onclick="openDino()" title="Jugar Dino">🦖</button>
                <button class="circle-btn" onclick="openAdofai()" title="Jugar Fire & Ice">🔥</button>
                <button class="circle-btn" onclick="openMania()" title="Jugar Neon Beats">🎹</button>
            </div>
        `;
    }

    if (tema === "lakers") {
        contenido.innerHTML = `
            <h3 data-i18n="hobby_bb_title">${t.hobby_bb_title}</h3>
            <p data-i18n="hobby_bb_desc">${t.hobby_bb_desc}</p>
        `;
    }
    
    if (tema === "music") {
        contenido.innerHTML = `
            <h3 data-i18n="hobby_mu_title">${t.hobby_mu_title}</h3>
            <p data-i18n="hobby_mu_desc">${t.hobby_mu_desc}</p>
            
            <div class="piano-wrapper">
                <ul class="piano">
                    <li class="piano-key white" data-key="a"><span>A</span></li>
                    <li class="piano-key black" data-key="w"><span>W</span></li>
                    <li class="piano-key white" data-key="s"><span>S</span></li>
                    <li class="piano-key black" data-key="e"><span>E</span></li>
                    <li class="piano-key white" data-key="d"><span>D</span></li>
                    <li class="piano-key white" data-key="f"><span>F</span></li>
                    <li class="piano-key black" data-key="t"><span>T</span></li>
                    <li class="piano-key white" data-key="g"><span>G</span></li>
                    <li class="piano-key black" data-key="y"><span>Y</span></li>
                    <li class="piano-key white" data-key="h"><span>H</span></li>
                    <li class="piano-key black" data-key="u"><span>U</span></li>
                    <li class="piano-key white" data-key="j"><span>J</span></li>
                    <li class="piano-key white" data-key="k"><span>K</span></li>
                </ul>
            </div>
        `;
        // Inicializamos los eventos táctiles y de ratón al inyectar el piano
        setupPianoMouse();
    }
}

/* ==========================================================================
   8. MINIJUEGO: T-REX RUNNER PRO (AJUSTADO MÁS LENTO Y CON RATÓN)
   ========================================================================== */
let dinoCanvas, dinoCtx, gameLoop;

// Estado del juego (Valores reducidos para hacerlo más fácil)
let dino = { x: 50, y: 110, w: 20, h: 22, dy: 0, jumpPower: -7.5, grounded: true, ducking: false };
let gravity = 0.35; 
let obstacles = [];
let clouds = [];
let score = 0;
let gameActive = false;
let gameSpeed = 2.0; // Velocidad inicial mucho más baja
let frameCounter = 0;

let keys = {};

function openDino() {
    document.getElementById('dino-modal').classList.add('active');
    dinoCanvas = document.getElementById('dino-canvas');
    dinoCtx = dinoCanvas.getContext('2d');
    
    // Controles teclado
    window.addEventListener('keydown', handleDinoDown);
    window.addEventListener('keyup', handleDinoUp);
    
    // Control Ratón/Táctil
    dinoCanvas.addEventListener('mousedown', handleDinoClick);
    dinoCanvas.addEventListener('touchstart', handleDinoClick, {passive: false});
    
    resetDinoGame();
    gameActive = true;
    runDinoGame();
}

function closeDino() {
    document.getElementById('dino-modal').classList.remove('active');
    window.removeEventListener('keydown', handleDinoDown);
    window.removeEventListener('keyup', handleDinoUp);
    dinoCanvas.removeEventListener('mousedown', handleDinoClick);
    dinoCanvas.removeEventListener('touchstart', handleDinoClick);
    gameActive = false;
    cancelAnimationFrame(gameLoop);
}

// Función para salto con clic de ratón
function handleDinoClick(e) {
    if(e.type === 'touchstart') e.preventDefault(); // Evita scroll en móvil
    if (dino.grounded && gameActive && !dino.ducking) {
        dino.dy = dino.jumpPower;
        dino.grounded = false;
    }
}

function handleDinoDown(e) {
    keys[e.code] = true;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        if (dino.grounded && gameActive && !dino.ducking) {
            dino.dy = dino.jumpPower;
            dino.grounded = false;
        }
    }
    if (e.code === 'ArrowDown') {
        e.preventDefault();
        dino.ducking = true;
        if(!dino.grounded) dino.dy += 2; // Caída rápida
    }
}

function handleDinoUp(e) {
    keys[e.code] = false;
    if (e.code === 'ArrowDown') dino.ducking = false;
}

function resetDinoGame() {
    dino.y = 110; dino.dy = 0; dino.ducking = false;
    obstacles = []; clouds = [];
    score = 0; gameSpeed = 2.0; frameCounter = 0;
    
    for(let i=0; i<3; i++) {
        clouds.push({x: Math.random() * 600, y: Math.random() * 50 + 10, speed: Math.random() * 0.5 + 0.2});
    }
}

function drawPixelDino(x, y, isDucking, frame) {
    dinoCtx.fillStyle = '#00f0ff';
    if (isDucking) {
        dinoCtx.fillRect(x, y + 10, 28, 12); 
        dinoCtx.fillRect(x + 28, y + 12, 10, 8); 
        dinoCtx.fillRect(x - 6, y + 8, 8, 4); 
    } else {
        dinoCtx.fillRect(x, y, 16, 16); 
        dinoCtx.fillRect(x + 12, y - 8, 12, 10); 
        dinoCtx.fillRect(x + 14, y - 6, 2, 2); 
        dinoCtx.fillRect(x - 4, y + 4, 6, 8); 
        
        if (!dino.grounded || frame % 20 < 10) {
            dinoCtx.fillRect(x + 2, y + 16, 4, 6); 
            if(!dino.grounded) dinoCtx.fillRect(x + 10, y + 14, 4, 4); 
            else dinoCtx.fillRect(x + 10, y + 16, 4, 6); 
        } else {
            dinoCtx.fillRect(x + 2, y + 14, 4, 4); 
            dinoCtx.fillRect(x + 10, y + 16, 4, 6); 
        }
    }
}

function drawCactus(x, y, type) {
    dinoCtx.fillStyle = '#ff0055';
    if(type === 1) {
        dinoCtx.fillRect(x, y, 12, 24); 
        dinoCtx.fillRect(x - 6, y + 8, 6, 8); 
        dinoCtx.fillRect(x + 12, y + 4, 6, 8); 
    } else {
        dinoCtx.fillRect(x, y+6, 10, 18);
        dinoCtx.fillRect(x+12, y, 10, 24);
    }
}

function runDinoGame() {
    if (!gameActive) return;

    frameCounter++;
    gameSpeed += 0.0005; // Acelera a la mitad de rápido que antes
    score += (gameSpeed * 0.01);

    let isNight = Math.floor(score / 200) % 2 === 1;
    if (isNight) dinoCtx.filter = 'invert(1)';
    else dinoCtx.filter = 'none';

    dinoCtx.fillStyle = '#f2f2f2';
    dinoCtx.fillRect(0, 0, dinoCanvas.width, dinoCanvas.height);

    dinoCtx.fillStyle = '#dcdcdc';
    clouds.forEach(c => {
        c.x -= c.speed;
        if(c.x < -50) { c.x = 650; c.y = Math.random() * 50 + 10; }
        dinoCtx.fillRect(c.x, c.y, 30, 10);
        dinoCtx.fillRect(c.x + 10, c.y - 5, 15, 15);
    });

    dino.dy += gravity;
    dino.y += dino.dy;
    
    let floor = 130;
    let currentHeight = dino.ducking ? 12 : 22;
    
    if (dino.y + currentHeight >= floor) {
        dino.y = floor - currentHeight;
        dino.dy = 0;
        dino.grounded = true;
    }

    dinoCtx.fillStyle = '#555';
    dinoCtx.fillRect(0, floor, dinoCanvas.width, 2);

    if (Math.random() < 0.01 && (obstacles.length === 0 || obstacles[obstacles.length-1].x < 400)) {
        let isPtera = Math.random() > 0.7 && score > 50; 
        obstacles.push({
            x: dinoCanvas.width, 
            y: isPtera ? (Math.random() > 0.5 ? 90 : 110) : 106, 
            w: 20, h: 24, 
            type: isPtera ? 'ptera' : (Math.random() > 0.5 ? 1 : 2)
        });
    }

    for (let i = 0; i < obstacles.length; i++) {
        let obs = obstacles[i];
        obs.x -= gameSpeed; 
        
        if(obs.type === 'ptera') {
            dinoCtx.fillStyle = '#555'; 
            dinoCtx.fillRect(obs.x, obs.y, 15, 8); 
            if (frameCounter % 30 < 15) dinoCtx.fillRect(obs.x + 5, obs.y - 6, 10, 6); 
            else dinoCtx.fillRect(obs.x + 5, obs.y + 8, 10, 6); 
        } else {
            drawCactus(obs.x, obs.y, obs.type);
        }

        let margin = 5; 
        let dinoBox = {
            x: dino.x, y: dino.y, 
            w: dino.ducking ? 28 : 16, 
            h: currentHeight
        };
        
        if (dinoBox.x + margin < obs.x + obs.w && dinoBox.x + dinoBox.w - margin > obs.x && 
            dinoBox.y + margin < obs.y + obs.h && dinoBox.y + dinoBox.h - margin > obs.y) {
            
            dinoCtx.filter = 'none'; 
            gameActive = false;
            setTimeout(() => {
                alert("¡Te chocaste! Puntuación final: " + Math.floor(score));
                resetDinoGame();
                gameActive = true;
                runDinoGame();
            }, 50); 
            return;
        }
    }

    obstacles = obstacles.filter(obs => obs.x > -40);
    drawPixelDino(dino.x, dino.y, dino.ducking, frameCounter);

    dinoCtx.fillStyle = '#111';
    dinoCtx.font = "bold 16px Orbitron";
    dinoCtx.fillText(`Puntuación: ${Math.floor(score)}`, 450, 30);

    gameLoop = requestAnimationFrame(runDinoGame);
}

/* ==========================================================================
   9. MINIJUEGO: FIRE & ICE PRO (ADOFAI - AJUSTADO MÁS LENTO Y CON RATÓN)
   ========================================================================== */
let adofaiCanvas, adofaiCtx, adofaiLoop;
let adofaiActive = false;

const TILE_SIZE = 40;
let tiles = []; 
let currentTileIndex = 0;
let orbitAngle = Math.PI; 
let adofaiSpeed = 0.015; // Velocidad de giro inicial rebajada
let camera = { x: 0, y: 0 };
let adofaiScore = 0;
let shakeAmount = 0;

function openAdofai() {
    document.getElementById('adofai-modal').classList.add('active');
    adofaiCanvas = document.getElementById('adofai-canvas');
    adofaiCtx = adofaiCanvas.getContext('2d');
    
    // Controles teclado
    window.addEventListener('keydown', handleAdofaiInput);
    
    // Control Ratón/Táctil
    adofaiCanvas.addEventListener('mousedown', handleAdofaiClick);
    adofaiCanvas.addEventListener('touchstart', handleAdofaiClick, {passive: false});
    
    resetAdofaiGame();
    adofaiActive = true;
    runAdofaiGame();
}

function closeAdofai() {
    document.getElementById('adofai-modal').classList.remove('active');
    window.removeEventListener('keydown', handleAdofaiInput);
    adofaiCanvas.removeEventListener('mousedown', handleAdofaiClick);
    adofaiCanvas.removeEventListener('touchstart', handleAdofaiClick);
    adofaiActive = false;
    cancelAnimationFrame(adofaiLoop);
}

// Función para atrapar clics de ratón
function handleAdofaiClick(e) {
    if(e.type === 'touchstart') e.preventDefault();
    if(adofaiActive) {
        // Simulamos que ha pulsado la barra espaciadora
        handleAdofaiInput({code: 'Space', preventDefault: ()=>{}});
    }
}

function resetAdofaiGame() {
    adofaiScore = 0;
    adofaiSpeed = 0.015; // Reinicia a la velocidad lenta
    orbitAngle = Math.PI; 
    tiles = [{ x: 0, y: 0 }]; 
    currentTileIndex = 0;
    camera = { x: 0, y: 0 };
    shakeAmount = 0;
    
    for(let i=0; i<20; i++) generateTile();
    document.getElementById('adofai-score').innerText = "Puntuación: 0";
}

function generateTile() {
    const lastTile = tiles[tiles.length - 1];
    const dirs = [0, Math.PI/2, Math.PI, -Math.PI/2];
    
    let prevAngle = 0;
    if(tiles.length > 1) {
        let prevTile = tiles[tiles.length - 2];
        prevAngle = Math.atan2(lastTile.y - prevTile.y, lastTile.x - prevTile.x);
    }

    let nextDir;
    do {
        nextDir = dirs[Math.floor(Math.random() * dirs.length)];
    } while (Math.abs(nextDir - prevAngle) > 3); 

    tiles.push({
        x: lastTile.x + Math.cos(nextDir) * TILE_SIZE,
        y: lastTile.y + Math.sin(nextDir) * TILE_SIZE
    });
}

function handleAdofaiInput(e) {
    if (!adofaiActive) return;
    if (e.code === 'Space') {
        e.preventDefault();
        
        let curTile = tiles[currentTileIndex];
        let nextTile = tiles[currentTileIndex + 1];
        let targetAngle = Math.atan2(nextTile.y - curTile.y, nextTile.x - curTile.x);
        
        let t = (targetAngle + Math.PI*2) % (Math.PI*2);
        let o = (orbitAngle + Math.PI*2) % (Math.PI*2);
        
        let diff = Math.abs(t - o);
        if (diff > Math.PI) diff = (Math.PI * 2) - diff;

        if (diff < 0.45) {
            currentTileIndex++;
            adofaiScore++;
            document.getElementById('adofai-score').innerText = "Puntuación: " + adofaiScore;
            
            // Aumento de dificultad hiper minúsculo
            adofaiSpeed += 0.0003; 
            
            if(tiles.length - currentTileIndex < 10) generateTile();
            
            orbitAngle = targetAngle + Math.PI; 
            
        } else {
            shakeAmount = 15; 
            adofaiActive = false;
            setTimeout(() => {
                alert("¡Perdiste el ritmo! Puntuación: " + adofaiScore);
                resetAdofaiGame();
                adofaiActive = true;
                runAdofaiGame();
            }, 600);
        }
    }
}

function runAdofaiGame() {
    if (!adofaiActive && shakeAmount <= 0) return;

    if (adofaiActive) orbitAngle += adofaiSpeed;

    let targetCamera = tiles[currentTileIndex];
    camera.x += (targetCamera.x - camera.x) * 0.1;
    camera.y += (targetCamera.y - camera.y) * 0.1;

    adofaiCtx.fillStyle = '#1a1a2e';
    adofaiCtx.fillRect(0, 0, adofaiCanvas.width, adofaiCanvas.height);

    adofaiCtx.save();
    let shakeX = (Math.random() - 0.5) * shakeAmount;
    let shakeY = (Math.random() - 0.5) * shakeAmount;
    if(shakeAmount > 0) shakeAmount -= 0.5; 
    
    adofaiCtx.translate(adofaiCanvas.width/2 - camera.x + shakeX, adofaiCanvas.height/2 - camera.y + shakeY);

    adofaiCtx.fillStyle = "rgba(255, 255, 255, 0.1)";
    adofaiCtx.strokeStyle = "rgba(255, 255, 255, 0.5)";
    adofaiCtx.lineWidth = 2;

    for (let i = 0; i < tiles.length; i++) {
        if (Math.abs(tiles[i].x - camera.x) > 300 || Math.abs(tiles[i].y - camera.y) > 300) continue;
        
        if(i < currentTileIndex) adofaiCtx.fillStyle = "rgba(255, 255, 255, 0.05)";
        else adofaiCtx.fillStyle = "rgba(255, 255, 255, 0.2)";
        
        adofaiCtx.fillRect(tiles[i].x - 15, tiles[i].y - 15, 30, 30);
        adofaiCtx.strokeRect(tiles[i].x - 15, tiles[i].y - 15, 30, 30);
    }

    let curTile = tiles[currentTileIndex];
    let orbitX = curTile.x + Math.cos(orbitAngle) * TILE_SIZE;
    let orbitY = curTile.y + Math.sin(orbitAngle) * TILE_SIZE;

    let colorCenter = (currentTileIndex % 2 === 0) ? "#ff3300" : "#00ccff";
    let colorOrbit = (currentTileIndex % 2 === 0) ? "#00ccff" : "#ff3300";

    adofaiCtx.beginPath();
    adofaiCtx.arc(curTile.x, curTile.y, 10, 0, Math.PI*2);
    adofaiCtx.fillStyle = colorCenter;
    adofaiCtx.shadowBlur = 15; adofaiCtx.shadowColor = colorCenter;
    adofaiCtx.fill();

    adofaiCtx.beginPath();
    adofaiCtx.arc(orbitX, orbitY, 10, 0, Math.PI*2);
    adofaiCtx.fillStyle = colorOrbit;
    adofaiCtx.shadowBlur = 15; adofaiCtx.shadowColor = colorOrbit;
    adofaiCtx.fill();

    adofaiCtx.restore(); 

    adofaiLoop = requestAnimationFrame(runAdofaiGame);
}

/* ==========================================================================
   10. MINIJUEGO: NEON BEATS (OSU!MANIA / FNF CLONE)
   ========================================================================== */
let maniaCanvas, maniaCtx, maniaLoop;
let maniaActive = false;

// Configuración de los 4 carriles (D, F, J, K)
const MANIA_KEYS = ['KeyD', 'KeyF', 'KeyJ', 'KeyK'];
const MANIA_COLORS = ['#c24b99', '#00ffff', '#12fa05', '#f9393f']; 
let keysHeld = [false, false, false, false];

let notes = [];
let maniaScore = 0;
let maniaCombo = 0;
let noteSpeed = 4;
let spawnRate = 60; 
let frameCountMania = 0;

let feedbackText = "";
let feedbackTimer = 0;
let feedbackColor = "#fff";

const HIT_Y = 380; 
const HIT_WINDOW = 70; 

function openMania() {
    document.getElementById('mania-modal').classList.add('active');
    maniaCanvas = document.getElementById('mania-canvas');
    maniaCtx = maniaCanvas.getContext('2d');
    
    window.addEventListener('keydown', handleManiaDown);
    window.addEventListener('keyup', handleManiaUp);
    
    resetManiaGame();
    maniaActive = true;
    runManiaGame();
}

function closeMania() {
    document.getElementById('mania-modal').classList.remove('active');
    window.removeEventListener('keydown', handleManiaDown);
    window.removeEventListener('keyup', handleManiaUp);
    maniaActive = false;
    cancelAnimationFrame(maniaLoop);
}

function resetManiaGame() {
    notes = [];
    maniaScore = 0;
    maniaCombo = 0;
    noteSpeed = 2;
    spawnRate = 50;
    frameCountMania = 0;
    feedbackText = "";
    keysHeld = [false, false, false, false];
    updateManiaUI();
}

function updateManiaUI() {
    document.getElementById('mania-score').innerText = "Puntos: " + maniaScore;
    document.getElementById('mania-combo').innerText = "Combo: " + maniaCombo;
}

function showFeedback(text, color) {
    feedbackText = text;
    feedbackColor = color;
    feedbackTimer = 30; 
}

function handleManiaDown(e) {
    if (!maniaActive) return;
    
    let lane = MANIA_KEYS.indexOf(e.code);
    if (lane !== -1) {
        e.preventDefault(); 
        
        if (!keysHeld[lane]) {
            keysHeld[lane] = true;
            checkHit(lane);
        }
    }
}

function handleManiaUp(e) {
    if (!maniaActive) return;
    let lane = MANIA_KEYS.indexOf(e.code);
    if (lane !== -1) {
        keysHeld[lane] = false;
    }
}

function checkHit(lane) {
    let hitNoteIndex = -1;
    let minDistance = 9999;

    for (let i = 0; i < notes.length; i++) {
        if (notes[i].lane === lane) {
            let dist = Math.abs(notes[i].y - HIT_Y);
            if (dist < minDistance && dist <= HIT_WINDOW) {
                minDistance = dist;
                hitNoteIndex = i;
            }
        }
    }

    if (hitNoteIndex !== -1) {
        notes.splice(hitNoteIndex, 1); 
        maniaCombo++;
        
        if (minDistance <= 35) {
            maniaScore += 100;
            showFeedback("PERFECT!", "#00f0ff");
        } else {
            maniaScore += 50;
            showFeedback("GOOD", "#12fa05");
        }
        
        if(maniaCombo % 10 === 0) {
            noteSpeed += 0.2;
            spawnRate = Math.max(20, spawnRate - 2); 
        }
    } else {
        maniaCombo = 0;
        showFeedback("MISS", "#f9393f");
    }
    updateManiaUI();
}

function runManiaGame() {
    if (!maniaActive) return;

    maniaCtx.fillStyle = '#0b0f14';
    maniaCtx.fillRect(0, 0, maniaCanvas.width, maniaCanvas.height);

    const laneWidth = maniaCanvas.width / 4;

    frameCountMania++;
    if (frameCountMania >= spawnRate) {
        frameCountMania = 0;
        let randomLane = Math.floor(Math.random() * 4);
        notes.push({ lane: randomLane, y: -20 });
        
        if (Math.random() > 0.7) {
            let secondLane = Math.floor(Math.random() * 4);
            if (secondLane !== randomLane) {
                notes.push({ lane: secondLane, y: -20 });
            }
        }
    }

    maniaCtx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    maniaCtx.lineWidth = 2;
    for(let i=1; i<4; i++) {
        maniaCtx.beginPath();
        maniaCtx.moveTo(i * laneWidth, 0);
        maniaCtx.lineTo(i * laneWidth, maniaCanvas.height);
        maniaCtx.stroke();
    }

    for (let i = 0; i < 4; i++) {
        let x = i * laneWidth + 10;
        
        if (keysHeld[i]) {
            maniaCtx.fillStyle = MANIA_COLORS[i];
            maniaCtx.globalAlpha = 0.5;
            maniaCtx.fillRect(x, HIT_Y - 10, laneWidth - 20, 20);
            maniaCtx.globalAlpha = 1.0;
        }

        maniaCtx.strokeStyle = MANIA_COLORS[i];
        maniaCtx.lineWidth = 3;
        maniaCtx.strokeRect(x, HIT_Y - 10, laneWidth - 20, 20);
    }

    for (let i = notes.length - 1; i >= 0; i--) {
        let note = notes[i];
        note.y += noteSpeed;

        let x = note.lane * laneWidth + 10;
        
        maniaCtx.fillStyle = MANIA_COLORS[note.lane];
        maniaCtx.fillRect(x, note.y - 10, laneWidth - 20, 20);
        
        maniaCtx.shadowBlur = 10;
        maniaCtx.shadowColor = MANIA_COLORS[note.lane];
        maniaCtx.fillRect(x + 5, note.y - 5, laneWidth - 30, 10); 
        maniaCtx.shadowBlur = 0;

        if (note.y > maniaCanvas.height + 20) {
            notes.splice(i, 1);
            maniaCombo = 0;
            showFeedback("MISS", "#f9393f");
            updateManiaUI();
        }
    }

    if (feedbackTimer > 0) {
        maniaCtx.fillStyle = feedbackColor;
        maniaCtx.font = "bold 24px Orbitron";
        maniaCtx.textAlign = "center";
        maniaCtx.fillText(feedbackText, maniaCanvas.width / 2, HIT_Y - 50 - (30 - feedbackTimer));
        feedbackTimer--;
    }

    maniaLoop = requestAnimationFrame(runManiaGame);
}

/* ==========================================================================
   11. SINTETIZADOR / PIANO DIGITAL (WEB AUDIO API)
   ========================================================================== */
let audioCtx;
let activeNotes = {};

const keyMap = {
    'a': { freq: 261.63, el: null }, 
    'w': { freq: 277.18, el: null }, 
    's': { freq: 293.66, el: null }, 
    'e': { freq: 311.13, el: null }, 
    'd': { freq: 329.63, el: null }, 
    'f': { freq: 349.23, el: null }, 
    't': { freq: 369.99, el: null }, 
    'g': { freq: 392.00, el: null }, 
    'y': { freq: 415.30, el: null }, 
    'h': { freq: 440.00, el: null }, 
    'u': { freq: 466.16, el: null }, 
    'j': { freq: 493.88, el: null }, 
    'k': { freq: 523.25, el: null }  
};

function initAudio() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playTone(frequency) {
    initAudio();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.type = 'triangle'; 
    oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    
    gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.8, audioCtx.currentTime + 0.02); 
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2); 
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 1.2);
}

function triggerNoteOn(note) {
    if (keyMap[note] && !activeNotes[note]) {
        activeNotes[note] = true;
        playTone(keyMap[note].freq);
        
        const keyElement = document.querySelector(`.piano-key[data-key="${note}"]`);
        if (keyElement) keyElement.classList.add('active');
    }
}

function triggerNoteOff(note) {
    if (keyMap[note] && activeNotes[note]) {
        activeNotes[note] = false;
        const keyElement = document.querySelector(`.piano-key[data-key="${note}"]`);
        if (keyElement) keyElement.classList.remove('active');
    }
}

document.addEventListener('keydown', (e) => {
    if (!document.querySelector('.piano')) return; 
    
    const note = e.key.toLowerCase();
    if (keyMap[note]) {
        e.preventDefault(); 
        triggerNoteOn(note);
    }
});

document.addEventListener('keyup', (e) => {
    if (!document.querySelector('.piano')) return; 
    const note = e.key.toLowerCase();
    triggerNoteOff(note);
});

function setupPianoMouse() {
    const keys = document.querySelectorAll('.piano-key');
    keys.forEach(key => {
        const note = key.getAttribute('data-key');
        
        key.addEventListener('mousedown', () => triggerNoteOn(note));
        key.addEventListener('mouseup', () => triggerNoteOff(note));
        key.addEventListener('mouseleave', () => triggerNoteOff(note));
        
        key.addEventListener('touchstart', (e) => {
            e.preventDefault();
            triggerNoteOn(note);
        });
        key.addEventListener('touchend', (e) => {
            e.preventDefault();
            triggerNoteOff(note);
        });
    });
}

/* ==========================================================================
   12. SELECTOR DE IDIOMAS Y TRADUCTOR AVANZADO (i18n)
   ========================================================================== */
function toggleLanguageMenu() {
    const menu = document.getElementById("lang-menu");
    menu.classList.toggle("show");
}

document.addEventListener("click", function(event) {
    const langSelector = document.querySelector(".language-selector");
    const menu = document.getElementById("lang-menu");
    
    if (langSelector && !langSelector.contains(event.target) && menu.classList.contains("show")) {
        menu.classList.remove("show");
    }
});

const translations = {
    es: {
        subtitle: "Técnico en Sistemas Microinformáticos y Redes",
        theme_btn: "Modo Claro",
        
        prof_title: "Perfil Profesional",
        prof_sub: "Sobre mí",
        prof_desc: "Soy una persona responsable, constante y con gran interés por el aprendizaje continuo en el ámbito tecnológico. Me adapto bien a entornos de trabajo en equipo y me motiva resolver problemas técnicos de manera eficiente.",
        
        obj_title: "Objetivo Profesional",
        obj_sub: "Metas a futuro",
        obj_desc: "Seguir desarrollándome en el sector tecnológico, especializándome en redes y sistemas, ampliando conocimientos en desarrollo y administración de infraestructuras.",
        
        proj_title: "Proyectos Personales",
        proj_sub: "Laboratorio IT y Desarrollo",
        proj_1: "<strong>Desarrollo Web:</strong> Creación y maquetación de este portfolio interactivo (HTML, CSS, JS).",
        proj_2: "<strong>Resolución de Problemas:</strong> Investigación y aprendizaje autodidacta de nuevas tecnologías.",
        
        know_me: "¡Conóceme!",
        
        hobbies_title: "HOBBIES",
        hobby_sel_title: "Selecciona un hobby",
        hobby_sel_desc: "Haz clic en uno de los iconos para conocer más sobre mis intereses personales.",
        
        hobby_mc_title: "Videojuegos",
        hobby_mc_desc: "Desde pequeño los videojuegos han sido una parte importante de mi vida. No solo los veo como entretenimiento, sino como una herramienta de creatividad, lógica y resolución de problemas.",
        hobby_bb_title: "Baloncesto",
        hobby_bb_desc: "Los deportes siempre han sido parte de mi vida y son una de las cosas de las que puedo estar orgulloso de decir que se me dan muy bien.",
        hobby_mu_title: "Música",
        hobby_mu_desc: "La música es una fuente constante de inspiración. Aprendí piano por curiosidad y se convirtió en una pasión personal. La música de artistas japoneses me encanta.",
        
        car_main_title: "MÁS SOBRE MÍ",
        car_1_title: "Proyecto a Futuro",
        car_1_desc: "Mi objetivo principal es especializarme en programación orientada al desarrollo de videojuegos.",
        car_2_title: "Obsesión Productiva",
        car_2_desc: "Me gusta conservar y documentar todos mis proyectos importantes.",
        car_3_title: "Nuevo Hobby",
        car_3_desc: "Estoy trabajando en obtener el carnet de conducir.",
        car_4_title: "Mejoras Personales",
        car_4_desc: "Quiero perfeccionar mi nivel de piano.",
        
        contact_title: "Contacto",
        contact_phone: "Teléfono:",
        contact_link: "Pulsa aquí",
        contact_copy: "Portfolio Profesional",

        game_dino: "Pulsa ESPACIO o toca el lienzo para saltar",
        game_adofai: "Pulsa ESPACIO justo cuando la esfera pase sobre el cuadrado gris.",
        game_mania: "Pulsa <strong>D, F, J, K</strong> cuando las notas lleguen abajo."
    },
    en: {
        subtitle: "Microcomputer Systems and Networks Technician",
        theme_btn: "Light Mode",
        
        prof_title: "Professional Profile",
        prof_sub: "About me",
        prof_desc: "I am a responsible, consistent person with a great interest in continuous learning in the technological field. I adapt well to teamwork environments and am motivated to solve technical problems efficiently.",
        
        obj_title: "Professional Objective",
        obj_sub: "Future goals",
        obj_desc: "To continue developing in the tech sector, specializing in networks and systems, expanding my knowledge in infrastructure development and administration.",
        
        proj_title: "Personal Projects",
        proj_sub: "IT Lab & Development",
        proj_1: "<strong>Web Development:</strong> Creation and layout of this interactive portfolio (HTML, CSS, JS).",
        proj_2: "<strong>Problem Solving:</strong> Research and self-taught learning of new technologies.",
        
        know_me: "Get to know me!",
        
        hobbies_title: "HOBBIES",
        hobby_sel_title: "Select a hobby",
        hobby_sel_desc: "Click on one of the icons to learn more about my personal interests.",
        
        hobby_mc_title: "Video Games",
        hobby_mc_desc: "Since I was little, video games have been an important part of my life. I don't just see them as entertainment, but as a tool for creativity, logic, and problem-solving.",
        hobby_bb_title: "Basketball",
        hobby_bb_desc: "Sports have always been a part of my life, and they are one of the things I can proudly say I am very good at.",
        hobby_mu_title: "Music",
        hobby_mu_desc: "Music is a constant source of inspiration. I learned piano out of curiosity and it became a personal passion. I really love the music of Japanese artists.",
        
        car_main_title: "MORE ABOUT ME",
        car_1_title: "Future Project",
        car_1_desc: "My main goal is to specialize in programming oriented towards video game development.",
        car_2_title: "Productive Obsession",
        car_2_desc: "I like to preserve and document all my important projects.",
        car_3_title: "New Hobby",
        car_3_desc: "I am currently working on getting my driver's license.",
        car_4_title: "Personal Improvement",
        car_4_desc: "I want to perfect my piano playing skills.",
        
        contact_title: "Contact",
        contact_phone: "Phone:",
        contact_link: "Click here",
        contact_copy: "Professional Portfolio",

        game_dino: "Press SPACE or touch the canvas to jump",
        game_adofai: "Press SPACE exactly when the sphere passes over the gray square.",
        game_mania: "Press <strong>D, F, J, K</strong> when the notes reach the bottom."
    }
};

function changeLanguage(lang) {
    document.getElementById("lang-menu").classList.remove("show");
    
    document.documentElement.lang = lang;

    const elementsToTranslate = document.querySelectorAll("[data-i18n]");

    elementsToTranslate.forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    localStorage.setItem("portfolioLanguage", lang);
    
    // Si hay un hobby abierto, lo recarga para que se traduzca al instante
    if (currentHobbyTab !== null) {
        cambiarTema(currentHobbyTab);
    }
}

window.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("portfolioLanguage") || "es";
    if (savedLang !== "es") {
        changeLanguage(savedLang);
    }
});