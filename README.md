<div align="center">

<a href="https://kaoba80.github.io/Web-Presentacion/">
  <img src="img/favicon.svg" width="80" alt="Logotipo PT">
</a>

# Portfolio · Peter Michel Tapia Santana

**Técnico en Sistemas Microinformáticos y Redes**

Mi web personal: interactiva, bilingüe y totalmente responsiva.<br>
Hecha a mano con HTML, CSS y JavaScript, sin frameworks ni dependencias.

[![Ver la web](https://img.shields.io/badge/Ver_la_web-en_directo-22d3ee?style=for-the-badge&logo=githubpages&logoColor=white)](https://kaoba80.github.io/Web-Presentacion/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Conectemos-0A66C2?style=for-the-badge&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iI2ZmZiI%2BPHBhdGggZD0iTTE2IDhhNiA2IDAgMCAxIDYgNnY3aC00di03YTIgMiAwIDAgMC00IDB2N2gtNHYtN2E2IDYgMCAwIDEgNi02eiIvPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjEyIiB4PSIyIiB5PSI5Ii8%2BPGNpcmNsZSBjeD0iNCIgY3k9IjQiIHI9IjIiLz48L3N2Zz4%3D)](https://www.linkedin.com/in/peter-michel-tapia-santana-6b2285349)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Canvas](https://img.shields.io/badge/Canvas_2D-8b5cf6?style=flat-square)
![Web Audio API](https://img.shields.io/badge/Web_Audio_API-e879f9?style=flat-square)
![Dependencias](https://img.shields.io/badge/dependencias-0-22c55e?style=flat-square)

</div>

<br>

<p align="center">
  <img src="img/capturas/escritorio.jpg" width="76%" alt="Portada del portfolio en un ordenador">
  <img src="img/capturas/movil.jpg" width="22%" alt="Portada del portfolio en un móvil">
</p>

## Índice

1. [Características](#-características)
2. [Secciones de la web](#-secciones-de-la-web)
3. [Minijuegos y piano](#-minijuegos-y-piano)
4. [Tecnologías](#-tecnologías)
5. [Estructura del proyecto](#-estructura-del-proyecto)
6. [Verla en local](#-verla-en-local)
7. [Contacto](#-contacto)

## ✨ Características

- **Diseño moderno y cuidado**: portada con una red de partículas animada, efecto de escritura, tarjetas con un foco de luz que sigue al cursor y secciones que aparecen suavemente al hacer scroll.
- **Totalmente responsiva**: se adapta desde móviles pequeños hasta pantallas grandes, con menú desplegable y controles táctiles.
- **Modo claro y oscuro**: con una transición animada al cambiar, y la web recuerda tu elección.
- **Bilingüe (español / inglés)**: todo el contenido cambia al instante, también dentro de los juegos.
- **Accesible**: navegable con teclado, enlace para saltar al contenido, roles ARIA en pestañas, carrusel y ventanas, y respeta la opción del sistema de reducir el movimiento.
- **Optimizada**: imágenes comprimidas y con carga diferida, y las animaciones se pausan cuando no se ven, también al cambiar de pestaña del navegador.

## 🧭 Secciones de la web

| Sección | Qué encontrarás |
| --- | --- |
| **Inicio** | Presentación, rol profesional y accesos directos de contacto. |
| **Sobre mí** | Perfil profesional, metas, proyectos personales y competencias. |
| **Hobbies** | Videojuegos, baloncesto, música y crear proyectos, cada uno con su propio fondo y contenido. |
| **Más sobre mí** | Carrusel con mis objetivos, curiosidades y retos personales. |
| **Contacto** | Email (se copia con un clic), teléfono y LinkedIn. |

## 🎮 Minijuegos y piano

En la sección de hobbies hay sorpresas interactivas, programadas desde cero con Canvas y la Web Audio API. Cada juego guarda tu récord en el navegador.

| Juego | Cómo se juega | Controles |
| --- | --- | --- |
| 🦖 **Dino Runner** | Salta cactus y esquiva pterodáctilos. | <kbd>Espacio</kbd> / <kbd>↑</kbd> para saltar, <kbd>↓</kbd> para agacharse, o toca la pantalla |
| 🔥 **Fire & Ice** | Una esfera queda fija y la otra gira a su alrededor: pulsa justo cuando llegue a la casilla iluminada. | <kbd>Espacio</kbd> o toca la pantalla |
| 🎵 **Neon Beats** | Juego de ritmo de cuatro carriles: pulsa las notas cuando lleguen a la línea. | <kbd>D</kbd> <kbd>F</kbd> <kbd>J</kbd> <kbd>K</kbd> o toca los carriles |
| 🎹 **Piano digital** | Un sintetizador para tocar melodías. | Ratón, dedo o teclas <kbd>A</kbd> – <kbd>K</kbd> |

<p align="center">
  <img src="img/capturas/hobbies.jpg" width="49%" alt="Sección de hobbies con el panel Crear proyectos">
  <img src="img/capturas/juegos.jpg" width="49%" alt="Minijuego Dino Runner abierto en la web">
</p>

## 🛠 Tecnologías

- **HTML5 semántico**, con un sprite de iconos SVG propio dentro de la página (sin librerías de iconos).
- **CSS moderno**: variables para los temas, Grid, Flexbox, `clamp()` para tamaños fluidos, máscaras y animaciones.
- **JavaScript sin dependencias**: `IntersectionObserver`, View Transitions API, `localStorage` y un sistema de traducciones propio.
- **Canvas 2D** para el fondo animado y los minijuegos, que se actualizan a un ritmo fijo para ir igual de rápido en cualquier pantalla.
- **Web Audio API** para el piano, que genera cada nota en tiempo real con osciladores (sin archivos de audio).

## 📁 Estructura del proyecto

```text
Web-Presentacion/
├── index.html        → Estructura y contenido de la página (incluye los iconos SVG)
├── style.css         → Estilos: variables, temas, componentes y diseño responsivo
├── script.js         → Interacciones, traducciones, minijuegos y piano
├── README.md         → Este documento
└── img/
    ├── favicon.svg   → Icono de la pestaña
    ├── optimizadas/  → Imágenes comprimidas que usa la web
    ├── capturas/     → Capturas de pantalla de este README
    └── *.jpg, *.png  → Imágenes originales
```

Los tres archivos de código están comentados en español y organizados en secciones numeradas con un índice al principio.

## 🚀 Verla en local

No hace falta instalar nada: basta con abrir `index.html` en el navegador. Si prefieres usar un servidor local:

```bash
git clone https://github.com/Kaoba80/Web-Presentacion.git
cd Web-Presentacion
python -m http.server 5500
```

Y después abre <http://localhost:5500> en el navegador.

## 📬 Contacto

- 🌐 **Web**: [kaoba80.github.io/Web-Presentacion](https://kaoba80.github.io/Web-Presentacion/)
- 💼 **LinkedIn**: [Peter Michel Tapia Santana](https://www.linkedin.com/in/peter-michel-tapia-santana-6b2285349)
- ✉️ **Email**: [petertapia255@gmail.com](mailto:petertapia255@gmail.com)

<div align="center">
<br>
<sub>Diseñado y programado por <b>Peter Michel Tapia Santana</b></sub>
</div>
