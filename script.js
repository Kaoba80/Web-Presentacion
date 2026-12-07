/* ==========================================================================
   PORTFOLIO · PETER MICHEL TAPIA SANTANA
   Lógica e interacciones (script.js)
   --------------------------------------------------------------------------
   ÍNDICE
     01. Utilidades generales
     02. Textos traducidos (español / inglés)
     03. Idioma
     04. Tema claro / oscuro
     05. Pantalla de carga
     06. Navegación (menú móvil, scroll y sección activa)
     07. Fondo animado del hero (red de partículas)
     08. Efecto de escritura del hero
     09. Animaciones de aparición al hacer scroll
     10. Efecto "foco de luz" en tarjetas
     11. Hobbies (pestañas y fondos)
     12. Carrusel "Más sobre mí"
     13. Contacto (copiar email) y avisos
     14. Ventanas modales
     15. Herramientas comunes de los minijuegos
     16. Minijuego: Dino Runner
     17. Minijuego: Fire & Ice
     18. Minijuego: Neon Beats
     19. Piano digital (Web Audio API)
     20. Arranque
   ========================================================================== */

(() => {
    "use strict";


    /* ==========================================================================
       01. UTILIDADES GENERALES
       ========================================================================== */

    /** Atajos para seleccionar elementos */
    const $ = (selector, context = document) => context.querySelector(selector);
    const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

    const root = document.documentElement;

    /** Preferencias del usuario */
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const prefersReducedMotion = () => reducedMotionQuery.matches;
    const isTouchDevice = () => window.matchMedia("(hover: none) and (pointer: coarse)").matches;

    /** Operaciones numéricas */
    const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
    const random = (min, max) => Math.random() * (max - min) + min;

    /** Claves de almacenamiento local (la del idioma es la misma que en la versión anterior) */
    const STORAGE = {
        lang: "portfolioLanguage",
        theme: "portfolioTheme",
        best: "portfolioBest_"
    };

    /** localStorage "seguro": si el navegador lo bloquea, la página sigue funcionando */
    const storage = {
        get(key) {
            try { return localStorage.getItem(key); } catch { return null; }
        },
        set(key, value) {
            try { localStorage.setItem(key, value); } catch { /* sin acceso: se ignora */ }
        }
    };

    /** Ejecuta una función como máximo una vez por fotograma (ideal para scroll y movimiento del ratón) */
    function throttleFrame(fn) {
        let frame = null;
        let lastArgs = [];
        return (...args) => {
            lastArgs = args;
            if (frame !== null) return;
            frame = requestAnimationFrame(() => {
                frame = null;
                fn(...lastArgs);
            });
        };
    }

    /** Eventos propios para avisar a los distintos módulos de cambios globales */
    const emit = (name, detail = {}) => document.dispatchEvent(new CustomEvent(name, { detail }));
    const on = (name, handler) => document.addEventListener(name, handler);


    /* ==========================================================================
       02. TEXTOS TRADUCIDOS
       Cada clave se usa en el HTML con data-i18n="clave" (contenido)
       o data-i18n-attr="atributo:clave" (por ejemplo, aria-label).
       ========================================================================== */
    const translations = {
        es: {
            // Navegación y controles
            skip: "Saltar al contenido",
            lang_label: "Idioma",
            nav_home: "Inicio",
            nav_about: "Sobre mí",
            nav_hobbies: "Hobbies",
            nav_more: "Más sobre mí",
            nav_contact: "Contacto",
            nav_open: "Abrir menú",
            nav_close: "Cerrar menú",
            theme_to_light: "Activar modo claro",
            theme_to_dark: "Activar modo oscuro",

            // Hero
            hero_hello: "Hola, soy",
            hero_role: "Técnico en Sistemas Microinformáticos y Redes",
            hero_typed_prefix: "Me apasiona",
            typed: ["crear proyectos", "resolver problemas", "configurar redes y sistemas", "programar videojuegos", "aprender cada día"],
            hero_typed_sr: "Me apasiona crear proyectos, resolver problemas, configurar redes y sistemas, programar videojuegos y aprender cada día.",
            hero_cta_contact: "Contactar",
            hero_cta_about: "Conóceme",
            hero_scroll: "Desliza",
            hero_photo_alt: "Foto de Peter Tapia",

            // 01 · Sobre mí
            about_kicker: "Sobre mí",
            about_title: "Quién soy",
            about_lead: "Un técnico en sistemas y redes con ganas de seguir aprendiendo y de convertir ideas en proyectos reales.",
            prof_title: "Perfil profesional",
            prof_sub: "Sobre mí",
            prof_desc: "Soy una persona responsable, constante y con gran interés por el aprendizaje continuo en el ámbito tecnológico. Me adapto bien a entornos de trabajo en equipo y me motiva resolver problemas técnicos de manera eficiente.",
            trait_1: "Responsable",
            trait_2: "Constante",
            trait_3: "Trabajo en equipo",
            trait_4: "Aprendizaje continuo",
            obj_title: "Objetivo profesional",
            obj_sub: "Metas a futuro",
            obj_desc: "Seguir desarrollándome en el sector tecnológico, especializándome en redes y sistemas, ampliando conocimientos en desarrollo y administración de infraestructuras.",
            proj_title: "Proyectos personales",
            proj_sub: "Laboratorio IT y desarrollo",
            proj_1: "<strong>Desarrollo web:</strong> creación y maquetación de este portfolio interactivo (HTML, CSS y JavaScript).",
            proj_2: "<strong>Resolución de problemas:</strong> investigación y aprendizaje autodidacta de nuevas tecnologías.",
            skills_title: "Competencias e intereses",
            skills_sub: "Lo que trabajo y lo que quiero dominar",
            skill_net: "Redes",
            skill_sys: "Sistemas",
            skill_infra: "Infraestructura IT",
            skill_games: "Desarrollo de videojuegos",
            skill_problems: "Resolución de problemas",
            skill_learning: "Autoaprendizaje",

            // 02 · Hobbies
            hobbies_kicker: "Hobbies",
            hobbies_title: "Lo que me mueve",
            hobbies_lead: "Elige un hobby para conocerme mejor. Algunos esconden sorpresas interactivas.",
            hobby_sel_title: "Selecciona un hobby",
            hobby_sel_desc: "Haz clic en una de las tarjetas para descubrir mis intereses personales.",
            badge_new: "Nuevo",
            hobby_mc_title: "Videojuegos",
            hobby_mc_desc: "Desde pequeño los videojuegos han sido una parte importante de mi vida. No solo los veo como entretenimiento, sino como una herramienta de creatividad, lógica y resolución de problemas.",
            hobby_bb_title: "Baloncesto",
            hobby_bb_desc: "Los deportes siempre han sido parte de mi vida y son una de las cosas de las que puedo estar orgulloso de decir que se me dan muy bien.",
            bb_chip_1: "Fan de Los Angeles Lakers",
            bb_chip_2: "Deporte de equipo",
            hobby_mu_title: "Música",
            hobby_mu_desc: "La música es una fuente constante de inspiración. Aprendí piano por curiosidad y se convirtió en una pasión personal. La música de artistas japoneses me encanta.",
            hobby_pr_title: "Crear proyectos",
            hobby_pr_desc: "Mi hobby favorito ahora mismo: coger una idea y convertirla en algo real. Disfruto diseñando, programando y documentando cada paso, y en cada proyecto aprendo algo nuevo. Esta web es uno de ellos.",
            games_title: "Prueba mis minijuegos",
            game_dino_short: "Salta cactus y esquiva pterodáctilos",
            game_adofai_short: "Sigue el ritmo entre fuego y hielo",
            game_mania_short: "Pulsa las notas a tiempo",
            piano_title: "Toca el piano",
            piano_label: "Piano digital",
            piano_hint: "Usa el ratón, el dedo o el teclado (teclas A – K)",
            note_c: "Do",
            note_d: "Re",
            note_e: "Mi",
            note_f: "Fa",
            note_g: "Sol",
            note_a: "La",
            note_b: "Si",
            note_cs: "Do sostenido",
            note_ds: "Re sostenido",
            note_fs: "Fa sostenido",
            note_gs: "Sol sostenido",
            note_as: "La sostenido",
            projects_title: "Algunos de mis proyectos",
            project_1_name: "Portfolio interactivo",
            project_1_desc: "Esta misma web: responsiva, bilingüe y con modo claro y oscuro.",
            project_2_name: "Minijuegos en Canvas",
            project_2_desc: "Dino Runner, Fire &amp; Ice y Neon Beats, jugables desde la pestaña de videojuegos.",
            project_3_name: "Piano digital",
            project_3_desc: "Un sintetizador que se toca con el ratón, el dedo o el teclado.",

            // 03 · Más sobre mí
            more_kicker: "Más sobre mí",
            car_main_title: "Metas y curiosidades",
            more_lead: "Retos personales, manías productivas y lo que está por venir.",
            car_1_title: "Proyecto a futuro",
            car_1_desc: "Mi objetivo principal es especializarme en programación orientada al desarrollo de videojuegos.",
            car_2_title: "Obsesión productiva",
            car_2_desc: "Me gusta conservar y documentar todos mis proyectos importantes.",
            car_3_title: "Nuevo hobby",
            car_3_desc: "Crear mis propios proyectos: webs, minijuegos y cualquier idea que se me ocurra. Disfruto llevándolos desde cero hasta verlos funcionar.",
            car_4_title: "Mejoras personales",
            car_4_desc: "Quiero perfeccionar mi nivel de piano.",
            car_prev: "Anterior",
            car_next: "Siguiente",
            car_goto: "Ir a la diapositiva {n}",
            car_label: "{n} de {total}",
            car_role: "carrusel",
            car_slide: "diapositiva",

            // 04 · Contacto y pie
            contact_kicker: "Contacto",
            contact_title: "¿Hablamos?",
            contact_lead: "¿Tienes una propuesta, una idea o simplemente quieres hablar de tecnología? Escríbeme por el medio que prefieras.",
            contact_email: "Email",
            contact_phone: "Teléfono",
            contact_link: "Ver perfil",
            contact_copy_btn: "Copiar email",
            toast_copied: "Email copiado al portapapeles",
            toast_error: "No se ha podido copiar el email",
            contact_copy: "Portfolio profesional",
            footer_made: "Hecho con HTML, CSS y JavaScript",
            to_top: "Volver arriba",

            // Minijuegos
            game_close: "Cerrar",
            game_score: "Puntuación",
            game_best: "Récord",
            game_combo: "Combo",
            game_dino: "Salta con ESPACIO o tocando la pantalla · Agáchate con ↓",
            game_adofai: "Pulsa ESPACIO o toca justo cuando la esfera llegue a la casilla iluminada",
            game_mania: "Pulsa <strong>D F J K</strong> (o toca los carriles) cuando las notas lleguen a la línea",
            game_start: "Pulsa ESPACIO o haz clic para empezar",
            game_start_touch: "Toca la pantalla para empezar",
            game_start_mania: "Pulsa D, F, J o K para empezar",
            game_start_mania_touch: "Toca un carril para empezar",
            game_retry: "Pulsa ESPACIO o haz clic para reintentar",
            game_retry_touch: "Toca para reintentar",
            game_over_dino: "¡Te chocaste!",
            game_over_adofai: "¡Perdiste el ritmo!",
            game_final: "Puntuación final: {n}",
            game_new_best: "¡Nuevo récord!"
        },

        en: {
            // Navigation & controls
            skip: "Skip to content",
            lang_label: "Language",
            nav_home: "Home",
            nav_about: "About",
            nav_hobbies: "Hobbies",
            nav_more: "More about me",
            nav_contact: "Contact",
            nav_open: "Open menu",
            nav_close: "Close menu",
            theme_to_light: "Switch to light mode",
            theme_to_dark: "Switch to dark mode",

            // Hero
            hero_hello: "Hi, I'm",
            hero_role: "Microcomputer Systems and Networks Technician",
            hero_typed_prefix: "I love",
            typed: ["building projects", "solving problems", "setting up networks and systems", "programming video games", "learning every day"],
            hero_typed_sr: "I love building projects, solving problems, setting up networks and systems, programming video games and learning every day.",
            hero_cta_contact: "Get in touch",
            hero_cta_about: "About me",
            hero_scroll: "Scroll",
            hero_photo_alt: "Photo of Peter Tapia",

            // 01 · About
            about_kicker: "About me",
            about_title: "Who I am",
            about_lead: "A systems and networks technician eager to keep learning and to turn ideas into real projects.",
            prof_title: "Professional profile",
            prof_sub: "About me",
            prof_desc: "I am a responsible, consistent person with a great interest in continuous learning in the technological field. I adapt well to teamwork environments and am motivated to solve technical problems efficiently.",
            trait_1: "Responsible",
            trait_2: "Consistent",
            trait_3: "Teamwork",
            trait_4: "Continuous learning",
            obj_title: "Professional objective",
            obj_sub: "Future goals",
            obj_desc: "To continue developing in the tech sector, specializing in networks and systems, expanding my knowledge in infrastructure development and administration.",
            proj_title: "Personal projects",
            proj_sub: "IT lab & development",
            proj_1: "<strong>Web development:</strong> creation and layout of this interactive portfolio (HTML, CSS and JavaScript).",
            proj_2: "<strong>Problem solving:</strong> research and self-taught learning of new technologies.",
            skills_title: "Skills & interests",
            skills_sub: "What I work on and what I want to master",
            skill_net: "Networking",
            skill_sys: "Systems",
            skill_infra: "IT infrastructure",
            skill_games: "Game development",
            skill_problems: "Problem solving",
            skill_learning: "Self-learning",

            // 02 · Hobbies
            hobbies_kicker: "Hobbies",
            hobbies_title: "What drives me",
            hobbies_lead: "Pick a hobby to get to know me better. Some of them hide interactive surprises.",
            hobby_sel_title: "Select a hobby",
            hobby_sel_desc: "Click one of the cards to discover my personal interests.",
            badge_new: "New",
            hobby_mc_title: "Video games",
            hobby_mc_desc: "Since I was little, video games have been an important part of my life. I don't just see them as entertainment, but as a tool for creativity, logic, and problem-solving.",
            hobby_bb_title: "Basketball",
            hobby_bb_desc: "Sports have always been a part of my life, and they are one of the things I can proudly say I am very good at.",
            bb_chip_1: "Los Angeles Lakers fan",
            bb_chip_2: "Team sport",
            hobby_mu_title: "Music",
            hobby_mu_desc: "Music is a constant source of inspiration. I learned piano out of curiosity and it became a personal passion. I really love the music of Japanese artists.",
            hobby_pr_title: "Building projects",
            hobby_pr_desc: "My favourite hobby right now: taking an idea and turning it into something real. I enjoy designing, coding and documenting every step, and I learn something new with every project. This website is one of them.",
            games_title: "Try my mini-games",
            game_dino_short: "Jump over cacti and dodge pterodactyls",
            game_adofai_short: "Keep the rhythm between fire and ice",
            game_mania_short: "Hit the notes on time",
            piano_title: "Play the piano",
            piano_label: "Digital piano",
            piano_hint: "Use your mouse, your finger or the keyboard (keys A – K)",
            note_c: "C",
            note_d: "D",
            note_e: "E",
            note_f: "F",
            note_g: "G",
            note_a: "A",
            note_b: "B",
            note_cs: "C sharp",
            note_ds: "D sharp",
            note_fs: "F sharp",
            note_gs: "G sharp",
            note_as: "A sharp",
            projects_title: "Some of my projects",
            project_1_name: "Interactive portfolio",
            project_1_desc: "This very website: responsive, bilingual and with light and dark mode.",
            project_2_name: "Canvas mini-games",
            project_2_desc: "Dino Runner, Fire &amp; Ice and Neon Beats, playable from the video games tab.",
            project_3_name: "Digital piano",
            project_3_desc: "A synthesizer you can play with your mouse, your finger or the keyboard.",

            // 03 · More about me
            more_kicker: "More about me",
            car_main_title: "Goals & curiosities",
            more_lead: "Personal challenges, productive habits and what's coming next.",
            car_1_title: "Future project",
            car_1_desc: "My main goal is to specialize in programming oriented towards video game development.",
            car_2_title: "Productive obsession",
            car_2_desc: "I like to preserve and document all my important projects.",
            car_3_title: "New hobby",
            car_3_desc: "Building my own projects: websites, mini-games and any idea that comes to mind. I enjoy taking them from scratch until I see them working.",
            car_4_title: "Personal improvement",
            car_4_desc: "I want to perfect my piano playing skills.",
            car_prev: "Previous",
            car_next: "Next",
            car_goto: "Go to slide {n}",
            car_label: "{n} of {total}",
            car_role: "carousel",
            car_slide: "slide",

            // 04 · Contact & footer
            contact_kicker: "Contact",
            contact_title: "Let's talk",
            contact_lead: "Do you have a proposal, an idea, or just want to talk tech? Reach out however you prefer.",
            contact_email: "Email",
            contact_phone: "Phone",
            contact_link: "View profile",
            contact_copy_btn: "Copy email",
            toast_copied: "Email copied to clipboard",
            toast_error: "The email could not be copied",
            contact_copy: "Professional portfolio",
            footer_made: "Built with HTML, CSS and JavaScript",
            to_top: "Back to top",

            // Mini-games
            game_close: "Close",
            game_score: "Score",
            game_best: "Best",
            game_combo: "Combo",
            game_dino: "Jump with SPACE or by tapping the screen · Duck with ↓",
            game_adofai: "Press SPACE or tap right when the sphere reaches the highlighted tile",
            game_mania: "Press <strong>D F J K</strong> (or tap the lanes) when the notes reach the line",
            game_start: "Press SPACE or click to start",
            game_start_touch: "Tap the screen to start",
            game_start_mania: "Press D, F, J or K to start",
            game_start_mania_touch: "Tap a lane to start",
            game_retry: "Press SPACE or click to try again",
            game_retry_touch: "Tap to try again",
            game_over_dino: "You crashed!",
            game_over_adofai: "You lost the rhythm!",
            game_final: "Final score: {n}",
            game_new_best: "New record!"
        }
    };


    /* ==========================================================================
       03. IDIOMA
       ========================================================================== */
    let currentLang = "es";

    /** Devuelve un texto traducido. Admite variables: t("car_goto", { n: 2 }) */
    function t(key, vars = {}) {
        let text = translations[currentLang][key] ?? translations.es[key] ?? key;
        if (typeof text === "string") {
            Object.entries(vars).forEach(([name, value]) => {
                text = text.split(`{${name}}`).join(value);
            });
        }
        return text;
    }

    /** Aplica un idioma a todos los elementos marcados con data-i18n / data-i18n-attr */
    function applyLanguage(lang, { initial = false } = {}) {
        currentLang = translations[lang] ? lang : "es";
        root.lang = currentLang;
        const dict = translations[currentLang];

        // El HTML ya viene escrito en español: en la primera carga no hace falta reescribirlo
        if (!(initial && currentLang === "es")) {
            $$("[data-i18n]").forEach((el) => {
                const value = dict[el.dataset.i18n];
                if (typeof value === "string") el.innerHTML = value;
            });
            $$("[data-i18n-attr]").forEach((el) => {
                el.dataset.i18nAttr.split(",").forEach((pair) => {
                    const [attr, key] = pair.split(":").map((part) => part.trim());
                    if (typeof dict[key] === "string") el.setAttribute(attr, dict[key]);
                });
            });
        }

        $$(".lang-switch__btn").forEach((btn) => {
            btn.setAttribute("aria-pressed", String(btn.dataset.lang === currentLang));
        });

        storage.set(STORAGE.lang, currentLang);
        emit("portfolio:lang", { lang: currentLang });
    }

    function initLanguage() {
        const saved = storage.get(STORAGE.lang);
        applyLanguage(saved === "en" ? "en" : "es", { initial: true });

        $$(".lang-switch__btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (btn.dataset.lang !== currentLang) applyLanguage(btn.dataset.lang);
            });
        });
    }


    /* ==========================================================================
       04. TEMA CLARO / OSCURO
       ========================================================================== */
    const THEME_COLORS = { dark: "#070b14", light: "#f5f7fb" };

    const getTheme = () => (root.dataset.theme === "light" ? "light" : "dark");

    /** Actualiza el texto accesible del botón según el tema actual */
    function updateThemeButton() {
        $("#theme-toggle")?.setAttribute("aria-label", t(getTheme() === "dark" ? "theme_to_light" : "theme_to_dark"));
    }

    function setTheme(theme) {
        root.dataset.theme = theme;
        storage.set(STORAGE.theme, theme);
        $('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
        updateThemeButton();
        emit("portfolio:theme", { theme });
    }

    /** Cambia de tema con un círculo que se expande desde el botón (si el navegador lo permite) */
    function toggleTheme(event) {
        const next = getTheme() === "dark" ? "light" : "dark";

        if (!document.startViewTransition || prefersReducedMotion()) {
            setTheme(next);
            return;
        }

        const rect = event.currentTarget.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

        const transition = document.startViewTransition(() => setTheme(next));
        transition.ready
            .then(() => {
                root.animate(
                    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
                    { duration: 650, easing: "cubic-bezier(.65, 0, .35, 1)", pseudoElement: "::view-transition-new(root)" }
                );
            })
            .catch(() => { /* si la animación falla, el tema ya se ha cambiado igualmente */ });
    }

    function initTheme() {
        $('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[getTheme()]);
        updateThemeButton();
        $("#theme-toggle")?.addEventListener("click", toggleTheme);
        on("portfolio:lang", updateThemeButton);
    }


    /* ==========================================================================
       05. PANTALLA DE CARGA
       ========================================================================== */
    function initLoader() {
        const loader = $("#loader");
        const MIN_VISIBLE = prefersReducedMotion() ? 0 : 1000; // ms mínimos para que se vea la animación
        let done = false;

        const reveal = () => {
            if (done) return;
            done = true;
            root.classList.add("is-ready"); // dispara la entrada animada del hero (CSS)
            emit("portfolio:ready");
            if (loader) setTimeout(() => loader.remove(), 900); // se elimina tras el fundido
        };

        const whenLoaded = () => setTimeout(reveal, Math.max(0, MIN_VISIBLE - performance.now()));

        if (document.readyState === "complete") whenLoaded();
        else window.addEventListener("load", whenLoaded, { once: true });

        setTimeout(reveal, 3500); // seguridad: nunca se queda bloqueada
    }


    /* ==========================================================================
       06. NAVEGACIÓN
       ========================================================================== */
    function initNav() {
        const nav = $("#nav");
        const menu = $("#nav-menu");
        const burger = $("#nav-burger");
        const links = $$(".nav__link");
        const progress = $("#scroll-progress");
        const toTop = $("#to-top");
        if (!nav || !menu || !burger) return;

        // --- Menú desplegable (móvil y tablet) ---
        const isMenuOpen = () => menu.classList.contains("is-open");

        function setMenu(open) {
            menu.classList.toggle("is-open", open);
            burger.setAttribute("aria-expanded", String(open));
            burger.setAttribute("aria-label", t(open ? "nav_close" : "nav_open"));
        }

        burger.addEventListener("click", () => setMenu(!isMenuOpen()));
        links.forEach((link) => link.addEventListener("click", () => setMenu(false)));

        // Se cierra al pulsar fuera, con Escape o al pasar a escritorio
        document.addEventListener("click", (e) => {
            if (isMenuOpen() && !nav.contains(e.target)) setMenu(false);
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && isMenuOpen()) {
                setMenu(false);
                burger.focus();
            }
        });
        window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => {
            if (e.matches) setMenu(false);
        });
        on("portfolio:lang", () => setMenu(isMenuOpen()));
        setMenu(false); // etiqueta accesible en el idioma guardado

        // --- Scroll: fondo de la barra, barra de progreso y botón "volver arriba" ---
        const onScroll = throttleFrame(() => {
            const y = window.scrollY;
            const max = root.scrollHeight - window.innerHeight;
            nav.classList.toggle("is-scrolled", y > 12);
            if (progress) progress.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
            toTop?.classList.toggle("is-visible", y > window.innerHeight * 0.8);
        });
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        onScroll();

        toTop?.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
        });

        // --- Resalta el enlace de la sección que está en el centro de la pantalla ---
        const sections = links.map((link) => $(link.getAttribute("href"))).filter(Boolean);
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => {
                    const active = link.getAttribute("href") === `#${entry.target.id}`;
                    link.classList.toggle("is-active", active);
                    if (active) link.setAttribute("aria-current", "true");
                    else link.removeAttribute("aria-current");
                });
            });
        }, { rootMargin: "-45% 0px -50% 0px" });
        sections.forEach((section) => spy.observe(section));
    }


    /* ==========================================================================
       07. FONDO ANIMADO DEL HERO
       Red de partículas conectadas (guiño a las redes). Solo se anima cuando
       el hero está en pantalla y la pestaña está activa, para ahorrar batería.
       ========================================================================== */
    function initHeroCanvas() {
        const canvas = $("#hero-canvas");
        if (!canvas) return;
        const hero = canvas.parentElement;
        const ctx = canvas.getContext("2d");

        const LINK_DISTANCE = 130;     // distancia máxima para unir dos partículas
        const POINTER_DISTANCE = 170;  // distancia máxima para unirlas con el cursor

        let width = 0;
        let height = 0;
        let particles = [];
        let rgb = "34, 211, 238";
        let rafId = null;
        let lastTime = 0;
        let isVisible = true;
        const pointer = { x: -9999, y: -9999 };

        /** Lee el color de acento del tema actual */
        function readColor() {
            rgb = getComputedStyle(root).getPropertyValue("--accent-rgb").trim() || rgb;
        }

        /** Ajusta el tamaño del lienzo y crea las partículas */
        function resize() {
            const rect = hero.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width;
            height = rect.height;
            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // Número de partículas proporcional al área: menos en móvil = más fluido
            const count = Math.round(clamp((width * height) / 15000, 24, 90));
            particles = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: random(-0.3, 0.3),
                vy: random(-0.3, 0.3),
                r: random(1, 2.2)
            }));
            draw();
        }

        /** Mueve las partículas (dt = fotogramas transcurridos, normalizado a 60 fps) */
        function step(dt) {
            for (const p of particles) {
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); }
                else if (p.x > width) { p.x = width; p.vx = -Math.abs(p.vx); }
                if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); }
                else if (p.y > height) { p.y = height; p.vy = -Math.abs(p.vy); }
            }
        }

        function draw() {
            ctx.clearRect(0, 0, width, height);
            const linkSq = LINK_DISTANCE * LINK_DISTANCE;
            const pointerSq = POINTER_DISTANCE * POINTER_DISTANCE;
            ctx.lineWidth = 1;

            for (let i = 0; i < particles.length; i++) {
                const a = particles[i];

                // Líneas entre partículas cercanas (más transparentes cuanto más lejos)
                for (let j = i + 1; j < particles.length; j++) {
                    const b = particles[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const distSq = dx * dx + dy * dy;
                    if (distSq > linkSq) continue;
                    ctx.strokeStyle = `rgba(${rgb}, ${(1 - Math.sqrt(distSq) / LINK_DISTANCE) * 0.28})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }

                // Líneas hacia el cursor
                const dx = a.x - pointer.x;
                const dy = a.y - pointer.y;
                const distSq = dx * dx + dy * dy;
                if (distSq < pointerSq) {
                    ctx.strokeStyle = `rgba(${rgb}, ${(1 - Math.sqrt(distSq) / POINTER_DISTANCE) * 0.55})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(pointer.x, pointer.y);
                    ctx.stroke();
                }
            }

            // Todos los puntos en un único trazado (más rápido que uno a uno)
            ctx.fillStyle = `rgba(${rgb}, .75)`;
            ctx.beginPath();
            for (const p of particles) {
                ctx.moveTo(p.x + p.r, p.y);
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            }
            ctx.fill();
        }

        function frame(now) {
            const dt = lastTime ? Math.min((now - lastTime) / 16.67, 3) : 1;
            lastTime = now;
            step(dt);
            draw();
            rafId = requestAnimationFrame(frame);
        }

        function start() {
            if (rafId !== null || prefersReducedMotion() || !isVisible || document.hidden) return;
            lastTime = 0;
            rafId = requestAnimationFrame(frame);
        }

        function stop() {
            if (rafId === null) return;
            cancelAnimationFrame(rafId);
            rafId = null;
        }

        // Pausa automática fuera de pantalla o con la pestaña oculta
        new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) start();
            else stop();
        }).observe(hero);
        document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
        reducedMotionQuery.addEventListener("change", () => (prefersReducedMotion() ? stop() : start()));

        // Se recalcula si cambia el tamaño del hero (girar el móvil, redimensionar...)
        new ResizeObserver(throttleFrame(resize)).observe(hero);

        // Interacción con el ratón
        hero.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            const rect = canvas.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
        });
        hero.addEventListener("pointerleave", () => {
            pointer.x = -9999;
            pointer.y = -9999;
        });

        on("portfolio:theme", () => {
            readColor();
            if (rafId === null) draw();
        });

        readColor();
        start();
    }


    /* ==========================================================================
       08. EFECTO DE ESCRITURA DEL HERO
       ========================================================================== */
    function initTyped() {
        const el = $("#typed");
        if (!el) return;

        let phrase = 0;
        let chars = 0;
        let deleting = false;
        let timer = null;

        function tick() {
            const phrases = t("typed");
            const text = phrases[phrase % phrases.length];

            if (!deleting) {
                chars++;
                el.textContent = text.slice(0, chars);
                if (chars >= text.length) {
                    deleting = true;
                    timer = setTimeout(tick, 1900); // pausa con la frase completa
                    return;
                }
                timer = setTimeout(tick, random(55, 95)); // velocidad de escritura "humana"
            } else {
                chars--;
                el.textContent = text.slice(0, chars);
                if (chars <= 0) {
                    deleting = false;
                    phrase++;
                    timer = setTimeout(tick, 380);
                    return;
                }
                timer = setTimeout(tick, 30);
            }
        }

        function restart() {
            clearTimeout(timer);
            phrase = 0;
            chars = 0;
            deleting = false;
            if (prefersReducedMotion()) {
                el.textContent = t("typed")[0];
                return;
            }
            el.textContent = "";
            timer = setTimeout(tick, 500);
        }

        on("portfolio:ready", restart);
        on("portfolio:lang", () => {
            if (root.classList.contains("is-ready")) restart();
        });
    }


    /* ==========================================================================
       09. ANIMACIONES DE APARICIÓN AL HACER SCROLL
       ========================================================================== */
    function initReveal() {
        const items = $$(".reveal");
        if (!items.length) return;

        // Al terminar se quitan las clases para que no interfieran con los efectos hover
        const finish = (el) => {
            el.classList.remove("reveal", "is-visible");
            el.style.removeProperty("--reveal-delay");
        };

        if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
            items.forEach(finish);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            let order = 0;
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                const delay = order++ * 90; // aparición escalonada de elementos que entran a la vez
                el.style.setProperty("--reveal-delay", `${delay}ms`);
                el.classList.add("is-visible");
                observer.unobserve(el);
                setTimeout(() => finish(el), delay + 900);
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

        items.forEach((el) => observer.observe(el));
    }


    /* ==========================================================================
       10. EFECTO "FOCO DE LUZ" EN TARJETAS
       Guarda la posición del ratón en --mx / --my; el CSS dibuja el halo.
       ========================================================================== */
    function initSpotlight() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        document.addEventListener("pointermove", throttleFrame((e) => {
            const card = e.target instanceof Element ? e.target.closest(".spotlight") : null;
            if (!card) return;
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
            card.style.setProperty("--my", `${e.clientY - rect.top}px`);
        }), { passive: true });
    }


    /* ==========================================================================
       11. HOBBIES
       Pestañas accesibles + fondos que se cargan solo cuando hacen falta.
       ========================================================================== */
    function initHobbies() {
        const tabs = $$(".hobby-tab");
        const panels = $$(".hobby-panel");
        const layers = $$(".hobbies__layer");
        const loading = new Map(); // fondos ya pedidos (para no descargarlos dos veces)
        let current = null;

        const layerFor = (name) => layers.find((layer) => layer.dataset.layer === name);

        /** Descarga el fondo de un hobby la primera vez que se necesita */
        function loadBackground(tab) {
            const name = tab.dataset.hobby;
            if (loading.has(name)) return loading.get(name);

            const src = tab.dataset.bg;
            const layer = layerFor(name);
            let promise = Promise.resolve();

            if (src && layer) {
                const img = new Image();
                img.src = src;
                promise = img.decode()
                    .catch(() => { /* si falla la decodificación previa, se aplica igualmente */ })
                    .then(() => { layer.style.backgroundImage = `url("${src}")`; });
            }

            loading.set(name, promise);
            return promise;
        }

        function select(tab) {
            const name = tab.dataset.hobby;
            if (name === current) return;
            current = name;

            tabs.forEach((item) => item.setAttribute("aria-selected", String(item === tab)));
            panels.forEach((panel) => { panel.hidden = panel.id !== `panel-${name}`; });

            // Se apaga el fondo anterior y se enciende el nuevo cuando su imagen está lista
            layers.forEach((layer) => {
                if (layer.dataset.layer !== name) layer.classList.remove("is-active");
            });
            loadBackground(tab).then(() => {
                if (current === name) layerFor(name)?.classList.add("is-active");
            });

            emit("portfolio:hobby", { hobby: name });
        }

        tabs.forEach((tab, i) => {
            tab.addEventListener("click", () => select(tab));

            // Precarga al pasar el ratón: así el clic se siente instantáneo
            tab.addEventListener("pointerenter", () => loadBackground(tab), { once: true });

            // Flechas izquierda/derecha para moverse entre pestañas con el teclado
            tab.addEventListener("keydown", (e) => {
                const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
                if (!step) return;
                e.preventDefault();
                const next = tabs[(i + step + tabs.length) % tabs.length];
                next.focus();
                select(next);
            });
        });
    }


    /* ==========================================================================
       12. CARRUSEL "MÁS SOBRE MÍ"
       - Autoplay sincronizado con la barrita del punto activo (animación CSS).
       - Se pausa con el ratón encima, con foco de teclado o fuera de pantalla.
       - Se puede arrastrar con el dedo o el ratón y usar las flechas del teclado.
       ========================================================================== */
    function initCarousel() {
        const carousel = $("#carousel");
        if (!carousel) return;
        const viewport = $(".carousel__viewport", carousel);
        const track = $(".carousel__track", carousel);
        const slides = $$(".carousel__slide", carousel);
        const dotsWrap = $(".carousel__dots", carousel);
        const autoplay = !prefersReducedMotion();
        const pauses = new Set();
        let index = 0;

        if (!autoplay) carousel.classList.add("no-autoplay");

        // --- Puntos de navegación (uno por diapositiva) ---
        const dots = slides.map((_, i) => {
            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "carousel__dot";
            dot.innerHTML = '<span class="carousel__dot-bar"><span class="carousel__dot-fill"></span></span>';
            dot.addEventListener("click", () => goTo(i));
            dotsWrap.appendChild(dot);
            return dot;
        });

        function goTo(i) {
            index = (i + slides.length) % slides.length;
            track.style.setProperty("--index", index);
            slides.forEach((slide, n) => {
                slide.classList.toggle("is-active", n === index);
                slide.setAttribute("aria-hidden", String(n !== index));
            });
            dots.forEach((dot, n) => {
                dot.classList.toggle("is-active", n === index);
                if (n === index) dot.setAttribute("aria-current", "true");
                else dot.removeAttribute("aria-current");
            });
        }

        function updateLabels() {
            carousel.setAttribute("aria-roledescription", t("car_role"));
            slides.forEach((slide, n) => {
                slide.setAttribute("role", "group");
                slide.setAttribute("aria-roledescription", t("car_slide"));
                slide.setAttribute("aria-label", t("car_label", { n: n + 1, total: slides.length }));
            });
            dots.forEach((dot, n) => dot.setAttribute("aria-label", t("car_goto", { n: n + 1 })));
        }

        /** Varias causas pueden pausar el autoplay a la vez; se reanuda cuando no queda ninguna */
        function setPaused(reason, paused) {
            if (paused) pauses.add(reason);
            else pauses.delete(reason);
            carousel.classList.toggle("is-paused", pauses.size > 0);
        }

        // --- Autoplay: cuando la barrita del punto activo se llena, pasa a la siguiente ---
        dotsWrap.addEventListener("animationend", (e) => {
            if (autoplay && e.target.classList.contains("carousel__dot-fill")) goTo(index + 1);
        });

        carousel.addEventListener("pointerenter", (e) => {
            if (e.pointerType === "mouse") setPaused("hover", true);
        });
        carousel.addEventListener("pointerleave", () => setPaused("hover", false));
        carousel.addEventListener("focusin", (e) => {
            if (e.target.matches(":focus-visible")) setPaused("focus", true);
        });
        carousel.addEventListener("focusout", (e) => {
            if (!carousel.contains(e.relatedTarget)) setPaused("focus", false);
        });
        // Fuera de pantalla = menos del 30 % visible
        new IntersectionObserver(([entry]) => {
            setPaused("offscreen", !entry.isIntersecting || entry.intersectionRatio < 0.3);
        }, { threshold: [0, 0.3] }).observe(carousel);
        document.addEventListener("visibilitychange", () => setPaused("hidden", document.hidden));

        // --- Flechas y teclado ---
        $$(".carousel__arrow", carousel).forEach((btn) => {
            btn.addEventListener("click", () => goTo(index + Number(btn.dataset.dir)));
        });
        carousel.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
            if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
        });

        // --- Arrastrar con el dedo o el ratón ---
        let startX = 0;
        let dragX = 0;
        let dragging = false;
        let activePointer = null;

        viewport.addEventListener("pointerdown", (e) => {
            if (e.pointerType === "mouse" && e.button !== 0) return;
            dragging = true;
            activePointer = e.pointerId;
            startX = e.clientX;
            dragX = 0;
            track.classList.add("is-dragging");
            setPaused("drag", true);
        });

        viewport.addEventListener("pointermove", (e) => {
            if (!dragging || e.pointerId !== activePointer) return;
            dragX = e.clientX - startX;
            if (Math.abs(dragX) > 8 && !viewport.hasPointerCapture(e.pointerId)) viewport.setPointerCapture(e.pointerId);
            track.style.setProperty("--drag", `${dragX}px`);
        });

        function endDrag(e, cancelled) {
            if (!dragging || e.pointerId !== activePointer) return;
            dragging = false;
            track.classList.remove("is-dragging");
            track.style.setProperty("--drag", "0px");
            setPaused("drag", false);

            const threshold = Math.min(80, viewport.clientWidth * 0.15);
            if (dragX <= -threshold) goTo(index + 1);
            else if (dragX >= threshold) goTo(index - 1);
            else if (!cancelled && Math.abs(dragX) < 8) {
                // Un clic sobre una diapositiva lateral la convierte en la activa
                const slide = e.target.closest(".carousel__slide");
                const n = slides.indexOf(slide);
                if (n !== -1 && n !== index) goTo(n);
            }
        }

        viewport.addEventListener("pointerup", (e) => endDrag(e, false));
        viewport.addEventListener("pointercancel", (e) => endDrag(e, true));

        on("portfolio:lang", updateLabels);
        updateLabels();
        goTo(0);
    }


    /* ==========================================================================
       13. CONTACTO (COPIAR EMAIL) Y AVISOS
       ========================================================================== */
    let toastTimer = null;

    /** Muestra un aviso breve en la parte inferior de la pantalla */
    function showToast(message, { icon = "check", error = false } = {}) {
        const toast = $("#toast");
        if (!toast) return;
        toast.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#i-${icon}"/></svg><span></span>`;
        toast.lastElementChild.textContent = message;
        toast.classList.toggle("is-error", error);
        toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
    }

    /** Copia texto en navegadores antiguos o sin permiso para el portapapeles moderno */
    function legacyCopy(text) {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        let ok = false;
        try { ok = document.execCommand("copy"); } catch { ok = false; }
        area.remove();
        return ok;
    }

    function initContact() {
        const copyBtn = $("#copy-email");
        copyBtn?.addEventListener("click", async () => {
            const text = copyBtn.dataset.copy;
            let ok = false;
            try {
                await navigator.clipboard.writeText(text);
                ok = true;
            } catch {
                ok = legacyCopy(text);
            }

            showToast(t(ok ? "toast_copied" : "toast_error"), { icon: ok ? "check" : "x", error: !ok });
            if (!ok) return;

            // El icono cambia a ✓ durante un momento
            const use = $("use", copyBtn);
            use.setAttribute("href", "#i-check");
            setTimeout(() => use.setAttribute("href", "#i-copy"), 1800);
        });

        // Año actual en el pie de página
        const year = $("#year");
        if (year) year.textContent = String(new Date().getFullYear());
    }


    /* ==========================================================================
       14. VENTANAS MODALES
       Gestiona apertura/cierre, foco del teclado, Escape y bloqueo del scroll.
       ========================================================================== */
    const modals = (() => {
        let active = null;
        let lastFocus = null;
        let onCloseCallback = null;

        const focusableSelector = 'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])';

        /** Abre un modal. Devuelve false si no se ha podido abrir (no existe o ya hay otro abierto) */
        function open(id, { onClose } = {}) {
            const modal = document.getElementById(id);
            if (!modal || active) return false;
            active = modal;
            lastFocus = document.activeElement;
            onCloseCallback = onClose || null;

            // Compensa la barra de scroll para que la página no "salte" al bloquearla
            document.body.style.setProperty("--scrollbar-w", `${window.innerWidth - root.clientWidth}px`);
            document.body.classList.add("no-scroll");

            modal.hidden = false;
            void modal.offsetWidth; // fuerza el cálculo de estilos para que la transición se vea
            modal.classList.add("is-open");
            $(".modal__dialog", modal)?.focus({ preventScroll: true });
            return true;
        }

        function close() {
            if (!active) return;
            const modal = active;
            active = null;

            modal.classList.remove("is-open");
            onCloseCallback?.();
            onCloseCallback = null;
            document.body.classList.remove("no-scroll");
            setTimeout(() => {
                if (!modal.classList.contains("is-open")) modal.hidden = true;
            }, 350);
            lastFocus?.focus?.({ preventScroll: true });
        }

        // Cerrar con el botón ✕ o haciendo clic fuera del cuadro
        document.addEventListener("click", (e) => {
            if (active && e.target instanceof Element && e.target.closest("[data-close]")) close();
        });

        document.addEventListener("keydown", (e) => {
            if (!active) return;
            if (e.key === "Escape") {
                e.preventDefault();
                close();
                return;
            }
            // Mantiene el foco del tabulador dentro del modal
            if (e.key === "Tab") {
                const items = $$(focusableSelector, active).filter((el) => el.offsetParent !== null);
                if (!items.length) return;
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && (document.activeElement === first || !active.contains(document.activeElement))) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        });

        return {
            open,
            close,
            get isOpen() { return active !== null; }
        };
    })();


    /* ==========================================================================
       15. HERRAMIENTAS COMUNES DE LOS MINIJUEGOS
       ========================================================================== */
    const FONT_MONO = '"JetBrains Mono", ui-monospace, monospace';
    const FONT_DISPLAY = '"Space Grotesk", system-ui, sans-serif';

    /**
     * Bucle de juego con paso fijo de 60 actualizaciones por segundo.
     * Así el juego va a la misma velocidad en pantallas de 60, 120 o 144 Hz.
     */
    function createLoop(update, render) {
        const STEP = 1000 / 60;
        let rafId = null;
        let last = 0;
        let accumulator = 0;

        function frame(now) {
            if (!last) last = now;
            accumulator += Math.min(now - last, 100); // evita saltos enormes tras cambiar de pestaña
            last = now;
            while (accumulator >= STEP) {
                update();
                accumulator -= STEP;
            }
            render();
            rafId = requestAnimationFrame(frame);
        }

        return {
            start() {
                if (rafId !== null) return;
                last = 0;
                accumulator = 0;
                rafId = requestAnimationFrame(frame);
            },
            stop() {
                if (rafId === null) return;
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        };
    }

    /** Prepara un lienzo nítido en pantallas de alta densidad (retina) */
    function setupCanvas(canvas, width, height) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return ctx;
    }

    /** Trazado de rectángulo con esquinas redondeadas (compatible con todos los navegadores) */
    function roundRect(ctx, x, y, w, h, r) {
        const radius = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + w, y, x + w, y + h, radius);
        ctx.arcTo(x + w, y + h, x, y + h, radius);
        ctx.arcTo(x, y + h, x, y, radius);
        ctx.arcTo(x, y, x + w, y, radius);
        ctx.closePath();
    }

    /** Récords guardados en el navegador */
    const bestScore = {
        get: (game) => Number(storage.get(STORAGE.best + game)) || 0,
        save: (game, score) => {
            if (score <= bestScore.get(game)) return false;
            storage.set(STORAGE.best + game, String(score));
            return true;
        }
    };

    /** Pantalla superpuesta (inicio o fin de partida) dibujada sobre el juego */
    function drawOverlay(ctx, width, height, { title, lines = [], accent = "#22d3ee", alpha = 0.72 }) {
        ctx.save();
        ctx.fillStyle = `rgba(7, 11, 20, ${alpha})`;
        ctx.fillRect(0, 0, width, height);
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const blockHeight = 30 + lines.length * 22;
        let y = height / 2 - blockHeight / 2 + 12;

        ctx.fillStyle = accent;
        ctx.font = `700 26px ${FONT_DISPLAY}`;
        ctx.fillText(title, width / 2, y, width - 24);

        ctx.font = `500 13px ${FONT_MONO}`;
        lines.forEach((line, i) => {
            y += i === 0 ? 32 : 22;
            ctx.fillStyle = i === lines.length - 1 ? "rgba(226, 232, 240, .7)" : "#e2e8f0";
            ctx.fillText(line, width / 2, y, width - 24);
        });
        ctx.restore();
    }


    /* ==========================================================================
       16. MINIJUEGO: DINO RUNNER
       Salta los cactus y agáchate para esquivar a los pterodáctilos.
       ========================================================================== */
    function createDinoGame() {
        const canvas = $("#dino-canvas");
        if (!canvas) return null;
        const scoreEl = $("#dino-score");
        const bestEl = $("#dino-best");

        // --- Configuración (física igual que la versión original) ---
        const W = 600;
        const H = 200;
        const FLOOR = 172;            // altura del suelo
        const GRAVITY = 0.35;
        const JUMP_FORCE = -7.5;
        const FAST_FALL = 0.9;        // gravedad extra si se pulsa ↓ en el aire
        const START_SPEED = 3.2;
        const ACCELERATION = 0.0006;  // aumento de velocidad por fotograma
        const MAX_SPEED = 8.5;
        const HITBOX_MARGIN = 3;      // margen para que las colisiones sean justas

        // Dos paletas que se alternan cada 200 puntos (efecto día / noche)
        const PALETTES = [
            { bg: "#0b1220", ground: "#334155", dino: "#22d3ee", cactus: "#f43f5e", bird: "#a78bfa", cloud: "rgba(148, 163, 184, .16)", text: "#e2e8f0" },
            { bg: "#e2e8f0", ground: "#94a3b8", dino: "#0e7490", cactus: "#be123c", bird: "#6d28d9", cloud: "rgba(71, 85, 105, .2)", text: "#0f172a" }
        ];

        // --- Sprites en pixel art: cada "X" es un píxel ---
        const DINO_BODY = [
            "..........XXXXXXXX..",
            ".........XX.XXXXXXX.",
            ".........XXXXXXXXXX.",
            ".........XXXXXXXXXX.",
            ".........XXXXX......",
            ".........XXXXXXXX...",
            "X.......XXXXX.......",
            "X......XXXXXX.......",
            "XX....XXXXXXXXXX....",
            "XXX..XXXXXXXX..X....",
            "XXXXXXXXXXXXX.......",
            "XXXXXXXXXXXXX.......",
            ".XXXXXXXXXXX........",
            "..XXXXXXXXX.........",
            "...XXXXXXX.........."
        ];
        const DINO_LEGS = {
            stand: ["....XXX.XX..........", "....XX...X..........", "....X....X..........", "....XX...XX........."],
            runA:  ["....XXX.XX..........", "....XX...XX.........", "....X...............", "....XX.............."],
            runB:  ["....XXX.XX..........", ".....XX..X..........", ".........X..........", ".........XX........."]
        };
        const DINO_DUCK = [
            "....................XXXXXXX.",
            "X.......XXXXXXXXXXXXXX.XXXXX",
            "XX....XXXXXXXXXXXXXXXXXXXXXX",
            "XXXXXXXXXXXXXXXXXXXXXXXXXXXX",
            ".XXXXXXXXXXXXXXXXXXXXXX.....",
            "..XXXXXXXXXXXXXXXXXXXXXXXX..",
            "...XXXXXXXXXXXXXXXX..X......",
            "....XXXXXXXXXXXXX...........",
            ".....XXX..XX................",
            ".....XX....X................",
            ".....XXX...XX..............."
        ];
        const CACTUS = [
            ".....XXXX.....",
            "....XXXXXX....",
            "....XXXXXX....",
            "....XXXXXX....",
            "....XXXXXX..XX",
            "XX..XXXXXX..XX",
            "XX..XXXXXX..XX",
            "XX..XXXXXX..XX",
            "XX..XXXXXX..XX",
            "XX..XXXXXXXXXX",
            "XXXXXXXXXXXXX.",
            ".XXXXXXXXX....",
            ...Array(14).fill("....XXXXXX....")
        ];

        /** Convierte un sprite de texto en tramos horizontales [x, y, ancho] (se calcula una sola vez) */
        function toRuns(rows, offsetY = 0) {
            const runs = [];
            rows.forEach((row, y) => {
                let x = 0;
                while (x < row.length) {
                    if (row[x] !== "X") { x++; continue; }
                    const start = x;
                    while (row[x] === "X") x++;
                    runs.push([start, y + offsetY, x - start]);
                }
            });
            return runs;
        }

        const body = toRuns(DINO_BODY);
        const SPRITES = {
            stand: [...body, ...toRuns(DINO_LEGS.stand, DINO_BODY.length)],
            runA: [...body, ...toRuns(DINO_LEGS.runA, DINO_BODY.length)],
            runB: [...body, ...toRuns(DINO_LEGS.runB, DINO_BODY.length)],
            duck: toRuns(DINO_DUCK),
            cactus: toRuns(CACTUS)
        };
        const SIZE = { stand: { w: 20, h: 19 }, duck: { w: 28, h: 11 } };

        // --- Estado ---
        let ctx = null;
        const loop = createLoop(update, render);
        const state = { mode: "idle", score: 0, shownScore: -1, best: 0, speed: START_SPEED, frame: 0, spawnIn: 0, overAt: 0, newBest: false, touch: false };
        const dino = { x: 48, y: 0, vy: 0, grounded: true, ducking: false };
        let obstacles = [];
        let clouds = [];
        let pebbles = [];

        function reset() {
            state.mode = "idle";
            state.score = 0;
            state.shownScore = -1;
            state.speed = START_SPEED;
            state.spawnIn = 320;
            state.newBest = false;
            dino.y = FLOOR - SIZE.stand.h;
            dino.vy = 0;
            dino.grounded = true;
            dino.ducking = false;
            obstacles = [];
            clouds = Array.from({ length: 4 }, (_, i) => ({ x: i * 160 + random(0, 80), y: random(18, 80), speed: random(0.3, 0.6) }));
            pebbles = Array.from({ length: 18 }, () => ({ x: random(0, W), y: FLOOR + random(5, 20), w: Math.round(random(2, 6)) }));
            updateScore();
        }

        function updateScore() {
            const value = Math.floor(state.score);
            if (value === state.shownScore) return;
            state.shownScore = value;
            scoreEl.textContent = value;
        }

        function jump() {
            if (!dino.grounded || dino.ducking) return;
            dino.vy = JUMP_FORCE;
            dino.grounded = false;
        }

        /** Acción principal (espacio / clic / toque): empezar, saltar o reintentar */
        function action() {
            if (state.mode === "idle") {
                state.mode = "running";
                jump();
            } else if (state.mode === "running") {
                jump();
            } else if (state.mode === "over" && performance.now() - state.overAt > 450) {
                reset();
                state.mode = "running";
            }
        }

        function spawnObstacle() {
            if (state.score > 60 && Math.random() < 0.28) {
                // Pterodáctilo: alto (hay que agacharse) o bajo (hay que saltar)
                const high = Math.random() < 0.5;
                obstacles.push({ type: "bird", x: W + 20, y: high ? FLOOR - 27 : FLOOR - 18, w: 22, h: 14 });
            } else {
                const count = Math.random() < 0.4 ? 2 : 1;
                obstacles.push({ type: "cactus", count, x: W + 20, y: FLOOR - 26, w: count === 2 ? 26 : 14, h: 26 });
            }
        }

        function collides(o) {
            const size = dino.ducking ? SIZE.duck : SIZE.stand;
            const m = HITBOX_MARGIN;
            const ax = dino.x + m;
            const ay = dino.y + m;
            const aw = size.w - m * 2;
            const ah = size.h - m * 2;
            const bx = o.x + 2;
            const bw = o.w - 4;
            return ax < bx + bw && ax + aw > bx && ay < o.y + o.h && ay + ah > o.y;
        }

        function gameOver() {
            state.mode = "over";
            state.overAt = performance.now();
            state.newBest = bestScore.save("dino", Math.floor(state.score));
            state.best = bestScore.get("dino");
            bestEl.textContent = state.best;
        }

        function update() {
            state.frame++;
            const running = state.mode === "running";

            // Nubes: se mueven siempre, más despacio que el suelo (sensación de profundidad)
            const pace = running ? state.speed / START_SPEED : 0.35;
            for (const c of clouds) {
                c.x -= c.speed * pace;
                if (c.x < -50) {
                    c.x = W + random(10, 120);
                    c.y = random(18, 80);
                }
            }
            if (!running) return;

            state.speed = Math.min(state.speed + ACCELERATION, MAX_SPEED);
            state.score += state.speed * 0.02;

            // Física del dinosaurio
            const size = dino.ducking ? SIZE.duck : SIZE.stand;
            if (dino.grounded) {
                dino.y = FLOOR - size.h;
            } else {
                dino.vy += GRAVITY + (dino.ducking ? FAST_FALL : 0);
                dino.y += dino.vy;
                if (dino.y + size.h >= FLOOR) {
                    dino.y = FLOOR - size.h;
                    dino.vy = 0;
                    dino.grounded = true;
                }
            }

            // Piedrecitas del suelo
            for (const p of pebbles) {
                p.x -= state.speed;
                if (p.x < -8) {
                    p.x = W + random(0, 40);
                    p.y = FLOOR + random(5, 20);
                    p.w = Math.round(random(2, 6));
                }
            }

            // Obstáculos: aparecen separados por una distancia aleatoria (en píxeles)
            state.spawnIn -= state.speed;
            if (state.spawnIn <= 0) {
                spawnObstacle();
                state.spawnIn = random(Math.max(250, state.speed * 52), 560);
            }
            for (const o of obstacles) {
                o.x -= o.type === "bird" ? state.speed * 1.1 : state.speed;
                if (collides(o)) {
                    gameOver();
                    break;
                }
            }
            obstacles = obstacles.filter((o) => o.x + o.w > -10);

            updateScore();
        }

        // --- Dibujo ---
        function drawRuns(runs, x, y, color) {
            ctx.fillStyle = color;
            const px = Math.round(x);
            const py = Math.round(y);
            for (const [rx, ry, rw] of runs) ctx.fillRect(px + rx, py + ry, rw, 1);
        }

        function drawBird(o, color) {
            const x = Math.round(o.x);
            const y = Math.round(o.y);
            ctx.fillStyle = color;
            ctx.fillRect(x + 4, y + 6, 14, 4);   // cuerpo
            ctx.fillRect(x, y + 5, 6, 3);        // cabeza
            ctx.fillRect(x - 3, y + 6, 3, 1);    // pico
            ctx.fillRect(x + 18, y + 7, 4, 2);   // cola
            if (Math.floor(state.frame / 12) % 2 === 0) {
                ctx.fillRect(x + 8, y, 4, 6);    // alas arriba
                ctx.fillRect(x + 12, y + 3, 3, 3);
            } else {
                ctx.fillRect(x + 8, y + 10, 4, 4); // alas abajo
                ctx.fillRect(x + 12, y + 10, 3, 2);
            }
        }

        function render() {
            const palette = PALETTES[Math.floor(state.score / 200) % 2];
            ctx.fillStyle = palette.bg;
            ctx.fillRect(0, 0, W, H);

            // Nubes
            ctx.fillStyle = palette.cloud;
            for (const c of clouds) {
                const x = Math.round(c.x);
                const y = Math.round(c.y);
                ctx.fillRect(x + 8, y, 18, 5);
                ctx.fillRect(x, y + 5, 36, 7);
            }

            // Suelo
            ctx.fillStyle = palette.ground;
            ctx.fillRect(0, FLOOR, W, 2);
            for (const p of pebbles) ctx.fillRect(Math.round(p.x), Math.round(p.y), p.w, 1);

            // Obstáculos
            for (const o of obstacles) {
                if (o.type === "bird") drawBird(o, palette.bird);
                else for (let i = 0; i < o.count; i++) drawRuns(SPRITES.cactus, o.x + i * 12, o.y, palette.cactus);
            }

            // Dinosaurio (alterna las patas al correr)
            let sprite = SPRITES.stand;
            if (dino.ducking) sprite = SPRITES.duck;
            else if (state.mode === "running" && dino.grounded) sprite = Math.floor(state.frame / 6) % 2 ? SPRITES.runA : SPRITES.runB;
            drawRuns(sprite, dino.x, dino.y, palette.dino);

            // Marcador estilo arcade
            ctx.fillStyle = palette.text;
            ctx.font = `500 14px ${FONT_MONO}`;
            ctx.textAlign = "right";
            ctx.textBaseline = "top";
            const pad = (n) => String(Math.floor(n)).padStart(5, "0");
            ctx.fillText(`HI ${pad(state.best)}   ${pad(state.score)}`, W - 16, 14);

            // Pantallas de inicio y de fin
            if (state.mode === "idle") {
                drawOverlay(ctx, W, H, {
                    title: "Dino Runner",
                    lines: [t(state.touch ? "game_start_touch" : "game_start")],
                    accent: "#22d3ee",
                    alpha: 0.5
                });
            } else if (state.mode === "over") {
                const lines = [t("game_final", { n: Math.floor(state.score) })];
                if (state.newBest) lines.push(t("game_new_best"));
                lines.push(t(state.touch ? "game_retry_touch" : "game_retry"));
                drawOverlay(ctx, W, H, { title: t("game_over_dino"), lines, accent: "#f43f5e" });
            }
        }

        // --- Controles ---
        function onKeyDown(e) {
            if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
                e.preventDefault();
                if (e.repeat && state.mode !== "running") return;
                action();
            } else if (e.code === "ArrowDown" || e.code === "KeyS") {
                e.preventDefault();
                if (state.mode === "running") dino.ducking = true;
            }
        }

        function onKeyUp(e) {
            if (e.code === "ArrowDown" || e.code === "KeyS") dino.ducking = false;
        }

        function onPointerDown(e) {
            e.preventDefault();
            action();
        }

        return {
            start() {
                ctx = setupCanvas(canvas, W, H);
                state.touch = isTouchDevice();
                state.best = bestScore.get("dino");
                bestEl.textContent = state.best;
                reset();
                window.addEventListener("keydown", onKeyDown);
                window.addEventListener("keyup", onKeyUp);
                canvas.addEventListener("pointerdown", onPointerDown);
                loop.start();
            },
            stop() {
                loop.stop();
                window.removeEventListener("keydown", onKeyDown);
                window.removeEventListener("keyup", onKeyUp);
                canvas.removeEventListener("pointerdown", onPointerDown);
            }
        };
    }


    /* ==========================================================================
       17. MINIJUEGO: FIRE & ICE
       Un planeta queda fijo y el otro gira a su alrededor: hay que pulsar
       justo cuando el que gira pasa por la siguiente casilla del camino.
       ========================================================================== */
    function createAdofaiGame() {
        const canvas = $("#adofai-canvas");
        if (!canvas) return null;
        const scoreEl = $("#adofai-score");
        const bestEl = $("#adofai-best");

        // --- Configuración ---
        const W = 400;
        const H = 300;
        const TILE = 46;               // distancia entre casillas
        const HIT_WINDOW = 0.45;       // margen de acierto en radianes (≈ 26°)
        const START_SPEED = 0.015;     // velocidad de giro inicial (radianes por fotograma), la misma que tenía el juego original
        const SPEED_STEP = 0.0003;     // aumento por cada acierto
        const MAX_SPEED = 0.06;
        const COLORS = { fire: "#ff6a3d", ice: "#38bdf8" };
        const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]]; // derecha, abajo, izquierda, arriba
        const TAU = Math.PI * 2;

        // --- Estado ---
        let ctx = null;
        const loop = createLoop(update, render);
        const state = { mode: "idle", score: 0, best: 0, newBest: false, overAt: 0, dying: 0, frame: 0, touch: false };
        let tiles = [];
        let occupied = new Set();
        let index = 0;
        let angle = Math.PI;
        let speed = START_SPEED;
        let camera = { x: 0, y: 0 };
        let shake = 0;
        let flash = 0;
        let trail = [];
        let sparks = [];
        const stars = Array.from({ length: 40 }, () => ({ x: random(0, W), y: random(0, H), size: random(0.6, 1.6), alpha: random(0.2, 0.7) }));

        const cellKey = (x, y) => `${x},${y}`;
        const centerColor = () => (index % 2 === 0 ? COLORS.fire : COLORS.ice);
        const orbitColor = () => (index % 2 === 0 ? COLORS.ice : COLORS.fire);

        /** Añade una casilla al camino sin dar media vuelta ni pisar casillas ya usadas */
        function addTile() {
            const last = tiles[tiles.length - 1];
            const back = (last.dir + 2) % 4;
            let options = [0, 1, 2, 3].filter((d) => d !== back);
            const free = options.filter((d) => !occupied.has(cellKey(last.x + DIRS[d][0], last.y + DIRS[d][1])));
            if (free.length) options = free;
            const dir = options[Math.floor(Math.random() * options.length)];
            const tile = { x: last.x + DIRS[dir][0], y: last.y + DIRS[dir][1], dir };
            tiles.push(tile);
            occupied.add(cellKey(tile.x, tile.y));
        }

        function reset() {
            tiles = [{ x: 0, y: 0, dir: 0 }];
            occupied = new Set([cellKey(0, 0)]);
            for (let i = 0; i < 24; i++) addTile();
            index = 0;
            angle = Math.PI;
            speed = START_SPEED;
            camera = { x: 0, y: 0 };
            shake = 0;
            flash = 0;
            trail = [];
            sparks = [];
            state.mode = "idle";
            state.score = 0;
            state.newBest = false;
            scoreEl.textContent = "0";
        }

        /** Diferencia mínima entre dos ángulos (siempre entre 0 y π) */
        function angleDiff(a, b) {
            let d = (a - b) % TAU;
            if (d < -Math.PI) d += TAU;
            if (d > Math.PI) d -= TAU;
            return Math.abs(d);
        }

        function orbitPosition() {
            const c = tiles[index];
            return { x: c.x * TILE + Math.cos(angle) * TILE, y: c.y * TILE + Math.sin(angle) * TILE };
        }

        function burst(x, y, color) {
            for (let i = 0; i < 14; i++) {
                const a = random(0, TAU);
                const v = random(1, 3.2);
                sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1, color });
            }
        }

        function press() {
            if (state.mode === "idle") {
                state.mode = "running";
                return;
            }
            if (state.mode === "over") {
                if (performance.now() - state.overAt > 500) {
                    reset();
                    state.mode = "running";
                }
                return;
            }
            if (state.mode !== "running") return;

            const current = tiles[index];
            const next = tiles[index + 1];
            const target = Math.atan2(next.y - current.y, next.x - current.x);

            if (angleDiff(angle, target) < HIT_WINDOW) {
                // ¡Acierto! El planeta que giraba pasa a ser el centro
                burst(next.x * TILE, next.y * TILE, orbitColor());
                index++;
                state.score++;
                scoreEl.textContent = state.score;
                speed = Math.min(speed + SPEED_STEP, MAX_SPEED);
                angle = target + Math.PI;
                trail = [];
                if (tiles.length - index < 14) for (let i = 0; i < 8; i++) addTile();
            } else {
                // Fallo: temblor de pantalla y, tras un momento, fin de la partida
                state.mode = "dying";
                state.dying = 36;
                shake = 14;
                flash = 1;
            }
        }

        function gameOver() {
            state.mode = "over";
            state.overAt = performance.now();
            state.newBest = bestScore.save("adofai", state.score);
            state.best = bestScore.get("adofai");
            bestEl.textContent = state.best;
        }

        function update() {
            state.frame++;
            if (state.mode === "running") angle += speed;

            // La cámara sigue suavemente a la casilla actual
            const current = tiles[index];
            camera.x += (current.x * TILE - camera.x) * 0.1;
            camera.y += (current.y * TILE - camera.y) * 0.1;

            shake = Math.max(0, shake - 0.5);
            flash = Math.max(0, flash - 0.04);

            // Estela del planeta que gira
            trail.push(orbitPosition());
            if (trail.length > 14) trail.shift();

            // Chispas de los aciertos
            for (const s of sparks) {
                s.x += s.vx;
                s.y += s.vy;
                s.vx *= 0.94;
                s.vy *= 0.94;
                s.life -= 0.03;
            }
            sparks = sparks.filter((s) => s.life > 0);

            if (state.mode === "dying" && --state.dying <= 0) gameOver();
        }

        function drawPlanet(x, y, color) {
            ctx.save();
            ctx.shadowColor = color;
            ctx.shadowBlur = 18;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, 10, 0, TAU);
            ctx.fill();
            ctx.restore();
            // Brillo interior
            ctx.fillStyle = "rgba(255, 255, 255, .55)";
            ctx.beginPath();
            ctx.arc(x - 3, y - 3, 3.5, 0, TAU);
            ctx.fill();
        }

        function render() {
            // Fondo con estrellas (se desplazan un poco con la cámara: efecto profundidad)
            ctx.fillStyle = "#0b1020";
            ctx.fillRect(0, 0, W, H);
            for (const s of stars) {
                ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
                const sx = (((s.x - camera.x * 0.15) % W) + W) % W;
                const sy = (((s.y - camera.y * 0.15) % H) + H) % H;
                ctx.fillRect(sx, sy, s.size, s.size);
            }

            ctx.save();
            const shakeX = (Math.random() - 0.5) * shake;
            const shakeY = (Math.random() - 0.5) * shake;
            ctx.translate(W / 2 - camera.x + shakeX, H / 2 - camera.y + shakeY);

            const from = Math.max(0, index - 6);
            const to = Math.min(tiles.length, index + 22);

            // Línea que une el camino
            ctx.strokeStyle = "rgba(255, 255, 255, .08)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let i = from; i < to; i++) {
                const tile = tiles[i];
                if (i === from) ctx.moveTo(tile.x * TILE, tile.y * TILE);
                else ctx.lineTo(tile.x * TILE, tile.y * TILE);
            }
            ctx.stroke();

            // Casillas (la siguiente parpadea en amarillo)
            const pulse = 0.5 + 0.5 * Math.sin(state.frame * 0.12);
            for (let i = from; i < to; i++) {
                const tile = tiles[i];
                const x = tile.x * TILE;
                const y = tile.y * TILE;
                const isNext = i === index + 1;
                roundRect(ctx, x - 16, y - 16, 32, 32, 8);
                if (i < index) ctx.fillStyle = "rgba(255, 255, 255, .03)";
                else if (isNext) ctx.fillStyle = `rgba(250, 204, 21, ${0.12 + pulse * 0.14})`;
                else ctx.fillStyle = "rgba(255, 255, 255, .08)";
                ctx.fill();
                ctx.lineWidth = isNext ? 2 : 1;
                ctx.strokeStyle = isNext ? `rgba(250, 204, 21, ${0.5 + pulse * 0.5})` : "rgba(255, 255, 255, .18)";
                ctx.stroke();
            }

            // Órbita discontinua
            const center = tiles[index];
            const cx = center.x * TILE;
            const cy = center.y * TILE;
            ctx.setLineDash([3, 6]);
            ctx.strokeStyle = "rgba(255, 255, 255, .14)";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(cx, cy, TILE, 0, TAU);
            ctx.stroke();
            ctx.setLineDash([]);

            // Estela
            const oColor = orbitColor();
            trail.forEach((p, i) => {
                const k = (i + 1) / trail.length;
                ctx.globalAlpha = k * 0.35;
                ctx.fillStyle = oColor;
                ctx.beginPath();
                ctx.arc(p.x, p.y, 9 * k, 0, TAU);
                ctx.fill();
            });
            ctx.globalAlpha = 1;

            // Planetas
            const orbit = orbitPosition();
            drawPlanet(cx, cy, centerColor());
            drawPlanet(orbit.x, orbit.y, oColor);

            // Chispas
            for (const s of sparks) {
                ctx.globalAlpha = Math.max(0, s.life);
                ctx.fillStyle = s.color;
                ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3);
            }
            ctx.globalAlpha = 1;
            ctx.restore();

            // Destello rojo al fallar
            if (flash > 0) {
                ctx.fillStyle = `rgba(244, 63, 94, ${flash * 0.22})`;
                ctx.fillRect(0, 0, W, H);
            }

            // Marcador
            ctx.fillStyle = "rgba(226, 232, 240, .85)";
            ctx.font = `500 13px ${FONT_MONO}`;
            ctx.textAlign = "left";
            ctx.textBaseline = "top";
            ctx.fillText(`${t("game_score")}: ${state.score}`, 14, 12);

            // Pantallas de inicio y de fin
            if (state.mode === "idle") {
                drawOverlay(ctx, W, H, {
                    title: "Fire & Ice",
                    lines: [t(state.touch ? "game_start_touch" : "game_start")],
                    accent: COLORS.fire,
                    alpha: 0.5
                });
            } else if (state.mode === "over") {
                const lines = [t("game_final", { n: state.score })];
                if (state.newBest) lines.push(t("game_new_best"));
                lines.push(t(state.touch ? "game_retry_touch" : "game_retry"));
                drawOverlay(ctx, W, H, { title: t("game_over_adofai"), lines, accent: COLORS.ice });
            }
        }

        // --- Controles ---
        function onKeyDown(e) {
            if (e.code !== "Space") return;
            e.preventDefault();
            if (!e.repeat) press();
        }

        function onPointerDown(e) {
            e.preventDefault();
            press();
        }

        return {
            start() {
                ctx = setupCanvas(canvas, W, H);
                state.touch = isTouchDevice();
                state.best = bestScore.get("adofai");
                bestEl.textContent = state.best;
                reset();
                window.addEventListener("keydown", onKeyDown);
                canvas.addEventListener("pointerdown", onPointerDown);
                loop.start();
            },
            stop() {
                loop.stop();
                window.removeEventListener("keydown", onKeyDown);
                canvas.removeEventListener("pointerdown", onPointerDown);
            }
        };
    }


    /* ==========================================================================
       18. MINIJUEGO: NEON BEATS
       Juego de ritmo de 4 carriles (D, F, J, K): pulsa cuando la nota toque la línea.
       En móvil se juega tocando directamente los carriles.
       ========================================================================== */
    function createManiaGame() {
        const canvas = $("#mania-canvas");
        if (!canvas) return null;
        const scoreEl = $("#mania-score");
        const comboEl = $("#mania-combo");
        const bestEl = $("#mania-best");

        // --- Configuración ---
        const W = 360;
        const H = 480;
        const LANES = 4;
        const LANE_W = W / LANES;
        const HIT_Y = 404;             // altura de la línea de acierto
        const HIT_WINDOW = 70;         // distancia máxima (px) para que cuente
        const PERFECT_WINDOW = 30;     // distancia para un "PERFECT"
        const NOTE_H = 18;
        const KEYS = ["KeyD", "KeyF", "KeyJ", "KeyK"];
        const LABELS = ["D", "F", "J", "K"];
        const COLORS = [[232, 121, 249], [34, 211, 238], [74, 222, 128], [251, 113, 133]];
        const color = (lane, alpha = 1) => `rgba(${COLORS[lane].join(", ")}, ${alpha})`;

        // --- Estado ---
        let ctx = null;
        let background = null;
        const loop = createLoop(update, render);
        const state = { mode: "idle", score: 0, combo: 0, best: 0, speed: 2.4, spawnEvery: 50, spawnTimer: 0, touch: false };
        let notes = [];
        const held = [false, false, false, false];
        const glow = [0, 0, 0, 0];
        let feedback = null;   // texto PERFECT / GOOD / MISS
        let bursts = [];       // destellos al acertar
        const pointerLanes = new Map();

        function reset() {
            notes = [];
            bursts = [];
            feedback = null;
            held.fill(false);
            glow.fill(0);
            state.mode = "idle";
            state.score = 0;
            state.combo = 0;
            state.speed = 2.4;
            state.spawnEvery = 50;
            state.spawnTimer = 0;
            updateHud();
        }

        function updateHud() {
            scoreEl.textContent = state.score;
            comboEl.textContent = state.combo;
            bestEl.textContent = state.best;
        }

        function showFeedback(text, fill) {
            feedback = { text, fill, life: 30 };
        }

        function press(lane) {
            held[lane] = true;
            glow[lane] = 1;
            if (state.mode === "idle") {
                state.mode = "running"; // la primera pulsación solo arranca el juego
                return;
            }
            judge(lane);
        }

        function release(lane) {
            held[lane] = false;
        }

        /** Busca la nota más cercana a la línea en ese carril y la puntúa */
        function judge(lane) {
            let target = -1;
            let distance = Infinity;
            notes.forEach((note, i) => {
                if (note.lane !== lane) return;
                const d = Math.abs(note.y - HIT_Y);
                if (d <= HIT_WINDOW && d < distance) {
                    distance = d;
                    target = i;
                }
            });

            if (target === -1) {
                miss();
                return;
            }

            notes.splice(target, 1);
            state.combo++;
            const perfect = distance <= PERFECT_WINDOW;
            state.score += perfect ? 100 : 50;
            showFeedback(perfect ? "PERFECT!" : "GOOD", perfect ? "#22d3ee" : "#4ade80");
            bursts.push({ lane, life: 1 });

            // Cada 10 aciertos seguidos: notas más rápidas y más frecuentes
            if (state.combo % 10 === 0) {
                state.speed += 0.2;
                state.spawnEvery = Math.max(20, state.spawnEvery - 2);
            }
            if (state.score > state.best) {
                state.best = state.score;
                bestScore.save("mania", state.score);
            }
            updateHud();
        }

        function miss() {
            state.combo = 0;
            showFeedback("MISS", "#fb7185");
            updateHud();
        }

        function spawn() {
            const lane = Math.floor(Math.random() * LANES);
            notes.push({ lane, y: -NOTE_H });
            // A veces aparece un acorde (dos notas a la vez)
            if (Math.random() > 0.7) {
                const second = Math.floor(Math.random() * LANES);
                if (second !== lane) notes.push({ lane: second, y: -NOTE_H });
            }
        }

        function update() {
            for (let i = 0; i < LANES; i++) glow[i] = held[i] ? 1 : Math.max(0, glow[i] - 0.08);
            if (feedback && --feedback.life <= 0) feedback = null;
            bursts.forEach((b) => { b.life -= 0.06; });
            bursts = bursts.filter((b) => b.life > 0);
            if (state.mode !== "running") return;

            if (++state.spawnTimer >= state.spawnEvery) {
                state.spawnTimer = 0;
                spawn();
            }
            for (let i = notes.length - 1; i >= 0; i--) {
                notes[i].y += state.speed;
                if (notes[i].y > HIT_Y + HIT_WINDOW) {
                    notes.splice(i, 1);
                    miss();
                }
            }
        }

        function render() {
            ctx.fillStyle = background;
            ctx.fillRect(0, 0, W, H);

            // Carriles: brillo al pulsar y separadores
            for (let i = 0; i < LANES; i++) {
                const x = i * LANE_W;
                if (glow[i] > 0) {
                    const gradient = ctx.createLinearGradient(0, HIT_Y, 0, 0);
                    gradient.addColorStop(0, color(i, 0.32 * glow[i]));
                    gradient.addColorStop(1, color(i, 0));
                    ctx.fillStyle = gradient;
                    ctx.fillRect(x, 0, LANE_W, HIT_Y);
                }
                if (i > 0) {
                    ctx.fillStyle = "rgba(255, 255, 255, .06)";
                    ctx.fillRect(x - 1, 0, 2, H);
                }
            }

            // Combo grande de fondo
            if (state.combo >= 5) {
                ctx.fillStyle = "rgba(255, 255, 255, .07)";
                ctx.font = `700 72px ${FONT_DISPLAY}`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(String(state.combo), W / 2, H / 2 - 50);
            }

            // Línea de acierto
            ctx.fillStyle = "rgba(255, 255, 255, .12)";
            ctx.fillRect(0, HIT_Y - 1, W, 2);

            // Receptores y letras de cada carril
            ctx.font = `500 14px ${FONT_MONO}`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            for (let i = 0; i < LANES; i++) {
                const x = i * LANE_W + 10;
                roundRect(ctx, x, HIT_Y - NOTE_H / 2, LANE_W - 20, NOTE_H, 6);
                if (held[i]) {
                    ctx.fillStyle = color(i, 0.35);
                    ctx.fill();
                }
                ctx.lineWidth = 2;
                ctx.strokeStyle = color(i, held[i] ? 1 : 0.55);
                ctx.stroke();
                ctx.fillStyle = color(i, held[i] ? 1 : 0.6);
                ctx.fillText(LABELS[i], i * LANE_W + LANE_W / 2, HIT_Y + 40);
            }

            // Notas con halo y reflejo
            for (const note of notes) {
                const x = note.lane * LANE_W + 10;
                const w = LANE_W - 20;
                const y = note.y - NOTE_H / 2;
                ctx.fillStyle = color(note.lane, 0.18);
                roundRect(ctx, x - 4, y - 4, w + 8, NOTE_H + 8, 9);
                ctx.fill();
                ctx.fillStyle = color(note.lane);
                roundRect(ctx, x, y, w, NOTE_H, 6);
                ctx.fill();
                ctx.fillStyle = "rgba(255, 255, 255, .45)";
                roundRect(ctx, x + 6, y + 3, w - 12, 4, 2);
                ctx.fill();
            }

            // Destellos de acierto
            ctx.lineWidth = 2;
            for (const b of bursts) {
                const r = (1 - b.life) * 40 + 10;
                ctx.strokeStyle = color(b.lane, b.life);
                ctx.beginPath();
                ctx.ellipse(b.lane * LANE_W + LANE_W / 2, HIT_Y, r * 1.3, r * 0.55, 0, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Valoración (PERFECT / GOOD / MISS)
            if (feedback) {
                const k = feedback.life / 30;
                ctx.globalAlpha = Math.min(1, k * 2);
                ctx.fillStyle = feedback.fill;
                ctx.font = `700 26px ${FONT_DISPLAY}`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(feedback.text, W / 2, HIT_Y - 70 - (1 - k) * 24);
                ctx.globalAlpha = 1;
            }

            if (state.mode === "idle") {
                drawOverlay(ctx, W, H, {
                    title: "Neon Beats",
                    lines: [t(state.touch ? "game_start_mania_touch" : "game_start_mania")],
                    accent: "#e879f9",
                    alpha: 0.55
                });
            }
        }

        // --- Controles: teclado y toques en los carriles (admite varios dedos) ---
        function onKeyDown(e) {
            const lane = KEYS.indexOf(e.code);
            if (lane === -1) return;
            e.preventDefault();
            if (!e.repeat) press(lane);
        }

        function onKeyUp(e) {
            const lane = KEYS.indexOf(e.code);
            if (lane !== -1) release(lane);
        }

        function onPointerDown(e) {
            e.preventDefault();
            const rect = canvas.getBoundingClientRect();
            const lane = clamp(Math.floor(((e.clientX - rect.left) / rect.width) * LANES), 0, LANES - 1);
            pointerLanes.set(e.pointerId, lane);
            press(lane);
        }

        function onPointerUp(e) {
            if (!pointerLanes.has(e.pointerId)) return;
            release(pointerLanes.get(e.pointerId));
            pointerLanes.delete(e.pointerId);
        }

        return {
            start() {
                ctx = setupCanvas(canvas, W, H);
                background = ctx.createLinearGradient(0, 0, 0, H);
                background.addColorStop(0, "#090d18");
                background.addColorStop(1, "#111a2e");
                state.touch = isTouchDevice();
                state.best = bestScore.get("mania");
                reset();
                window.addEventListener("keydown", onKeyDown);
                window.addEventListener("keyup", onKeyUp);
                canvas.addEventListener("pointerdown", onPointerDown);
                window.addEventListener("pointerup", onPointerUp);
                window.addEventListener("pointercancel", onPointerUp);
                loop.start();
            },
            stop() {
                loop.stop();
                window.removeEventListener("keydown", onKeyDown);
                window.removeEventListener("keyup", onKeyUp);
                canvas.removeEventListener("pointerdown", onPointerDown);
                window.removeEventListener("pointerup", onPointerUp);
                window.removeEventListener("pointercancel", onPointerUp);
                pointerLanes.clear();
            }
        };
    }

    /** Conecta las tarjetas de minijuegos con sus modales */
    function initGames() {
        const games = {
            dino: createDinoGame(),
            adofai: createAdofaiGame(),
            mania: createManiaGame()
        };

        $$("[data-game]").forEach((card) => {
            card.addEventListener("click", () => {
                const name = card.dataset.game;
                const game = games[name];
                if (game && modals.open(`modal-${name}`, { onClose: game.stop })) game.start();
            });
        });
    }


    /* ==========================================================================
       19. PIANO DIGITAL (WEB AUDIO API)
       Se toca con el ratón, con uno o varios dedos (deslizando por las teclas)
       o con el teclado del ordenador (A W S E D F T G Y H U J K).
       ========================================================================== */
    function initPiano() {
        const piano = $("#piano");
        if (!piano) return;
        const panel = piano.closest(".hobby-panel");

        // Frecuencias en Hz desde Do4 hasta Do5
        const NOTES = {
            a: 261.63, w: 277.18, s: 293.66, e: 311.13, d: 329.63, f: 349.23, t: 369.99,
            g: 392.0, y: 415.3, h: 440.0, u: 466.16, j: 493.88, k: 523.25
        };
        const FX_COLORS = ["#22d3ee", "#8b5cf6", "#f43f5e", "#22c55e", "#3b82f6"];
        const keyElements = new Map($$(".piano__key", piano).map((key) => [key.dataset.note, key]));
        const voices = new Map();        // notas que están sonando
        const pointerNotes = new Map();  // nota que toca cada dedo o puntero
        let audio = null;
        let master = null;
        let inView = false;
        let fxIndex = 0;

        /** Crea el contexto de audio la primera vez (los navegadores exigen un gesto del usuario) */
        function getAudio() {
            if (!audio) {
                const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                if (!AudioContextClass) return null;
                audio = new AudioContextClass();
                const compressor = audio.createDynamicsCompressor(); // evita saturación con acordes
                master = audio.createGain();
                master.gain.value = 0.7;
                master.connect(compressor);
                compressor.connect(audio.destination);
            }
            if (audio.state === "suspended") audio.resume();
            return audio;
        }

        /** Nota musical animada que sale de la tecla pulsada */
        function spawnFx(key) {
            if (!key || prefersReducedMotion()) return;
            const fx = document.createElement("span");
            fx.className = "piano__fx";
            fx.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-music"/></svg>';
            fx.style.left = `${key.offsetLeft + key.offsetWidth / 2}px`;
            fx.style.setProperty("--fx-color", FX_COLORS[fxIndex++ % FX_COLORS.length]);
            piano.appendChild(fx);
            fx.addEventListener("animationend", () => fx.remove(), { once: true });
        }

        /** Empieza a sonar una nota: dos osciladores + filtro para un timbre más cálido */
        function noteOn(note) {
            if (!NOTES[note] || voices.has(note)) return;
            const key = keyElements.get(note);
            key?.classList.add("is-active");
            spawnFx(key);

            const ctx = getAudio();
            if (!ctx) return;
            const now = ctx.currentTime;
            const freq = NOTES[note];

            const main = ctx.createOscillator();
            const harmonic = ctx.createOscillator();
            const harmonicGain = ctx.createGain();
            const filter = ctx.createBiquadFilter();
            const gain = ctx.createGain();

            main.type = "triangle";
            main.frequency.value = freq;
            harmonic.type = "sine";
            harmonic.frequency.value = freq * 2; // armónico una octava por encima
            harmonicGain.gain.value = 0.22;

            filter.type = "lowpass";
            filter.frequency.setValueAtTime(freq * 8, now);
            filter.frequency.exponentialRampToValueAtTime(freq * 2.5, now + 1.2);

            // Envolvente: ataque rápido y caída natural, como una tecla de piano
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(0.5, now + 0.015);
            gain.gain.setTargetAtTime(0.0001, now + 0.015, 0.8);

            main.connect(filter);
            harmonic.connect(harmonicGain);
            harmonicGain.connect(filter);
            filter.connect(gain);
            gain.connect(master);
            main.start(now);
            harmonic.start(now);

            voices.set(note, { gain, oscillators: [main, harmonic] });
        }

        /** Suelta una nota: se apaga suavemente en unas décimas de segundo */
        function noteOff(note) {
            keyElements.get(note)?.classList.remove("is-active");
            const voice = voices.get(note);
            if (!voice) return;
            voices.delete(note);
            const now = audio.currentTime;
            voice.gain.gain.cancelScheduledValues(now);
            voice.gain.gain.setValueAtTime(Math.max(voice.gain.gain.value, 0.0001), now);
            voice.gain.gain.setTargetAtTime(0.0001, now, 0.12);
            voice.oscillators.forEach((osc) => osc.stop(now + 0.6));
        }

        function releaseAll() {
            [...voices.keys()].forEach(noteOff);
            pointerNotes.clear();
            keyElements.forEach((key) => key.classList.remove("is-active"));
        }

        // --- Ratón y pantallas táctiles ---
        piano.addEventListener("pointerdown", (e) => {
            const key = e.target.closest(".piano__key");
            if (!key) return;
            e.preventDefault();
            // Se libera la captura implícita para detectar cuándo el dedo pasa a otra tecla
            if (key.hasPointerCapture(e.pointerId)) key.releasePointerCapture(e.pointerId);
            pointerNotes.set(e.pointerId, key.dataset.note);
            noteOn(key.dataset.note);
        });

        // Glissando: deslizar el dedo/ratón pulsado de una tecla a otra
        piano.addEventListener("pointerover", (e) => {
            if (!pointerNotes.has(e.pointerId)) return;
            const key = e.target.closest(".piano__key");
            const previous = pointerNotes.get(e.pointerId);
            if (!key || key.dataset.note === previous) return;
            noteOff(previous);
            pointerNotes.set(e.pointerId, key.dataset.note);
            noteOn(key.dataset.note);
        });

        const endPointer = (e) => {
            const note = pointerNotes.get(e.pointerId);
            if (note === undefined) return;
            pointerNotes.delete(e.pointerId);
            noteOff(note);
        };
        window.addEventListener("pointerup", endPointer);
        window.addEventListener("pointercancel", endPointer);
        piano.addEventListener("pointerleave", endPointer);

        // Activación con Enter/Espacio sobre una tecla enfocada (accesibilidad)
        piano.addEventListener("click", (e) => {
            if (e.detail !== 0) return; // solo clics generados por teclado
            const key = e.target.closest(".piano__key");
            if (!key) return;
            noteOn(key.dataset.note);
            setTimeout(() => noteOff(key.dataset.note), 300);
        });

        // --- Teclado físico ---
        const canUseKeyboard = (e) =>
            !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey &&
            !panel.hidden && inView && !modals.isOpen &&
            !(e.target instanceof Element && e.target.closest("input, textarea, select, [contenteditable]"));

        document.addEventListener("keydown", (e) => {
            const note = e.key.toLowerCase();
            if (!NOTES[note] || !canUseKeyboard(e)) return;
            e.preventDefault();
            noteOn(note);
        });

        document.addEventListener("keyup", (e) => {
            const note = e.key.toLowerCase();
            if (NOTES[note]) noteOff(note);
        });

        // Solo responde al teclado si el piano se ve en pantalla
        new IntersectionObserver(([entry]) => {
            inView = entry.isIntersecting;
            if (!inView) releaseAll();
        }).observe(piano);

        on("portfolio:hobby", releaseAll);
        window.addEventListener("blur", releaseAll);
    }


    /* ==========================================================================
       20. ARRANQUE
       ========================================================================== */
    initLanguage();
    initTheme();
    initTyped();      // se registra antes que el loader para escuchar "portfolio:ready"
    initLoader();
    initNav();
    initHeroCanvas();
    initReveal();
    initSpotlight();
    initHobbies();
    initCarousel();
    initContact();
    initGames();
    initPiano();
})();
