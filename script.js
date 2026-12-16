
// ИНТЕРАКТИВНОЕ СТРОЕНИЕ КЛЕТКИ

const structureData = {
    membrane: {
        title: "Клеточная мембрана",
        text: "Мембрана отделяет содержимое клетки от внешней среды. Она защищает клетку и регулирует поступление веществ внутрь и их выход наружу."
    },

    cytoplasm: {
        title: "Цитоплазма",
        text: "Цитоплазма — внутренняя среда клетки. В ней расположены клеточные структуры и происходят многие важные процессы жизнедеятельности."
    },

    nucleus: {
        title: "Ядро",
        text: "Ядро содержит основную часть наследственной информации клетки и участвует в управлении её жизненными процессами."
    },

    vacuole: {
        title: "Вакуоли",
        text: "Вакуоли — полости внутри клетки. Пищеварительные вакуоли участвуют в переваривании пищи, а сократительные помогают удалять избыток воды."
    }
};

const structureTitle = document.querySelector("#structure-info-title");
const structureText = document.querySelector("#structure-info-text");

const structureParts = document.querySelectorAll(".structure-part");
const structureItems = document.querySelectorAll(".structure-item");

function selectStructurePart(part) {
    const data = structureData[part];

    if (!data) return;

    structureTitle.textContent = data.title;
    structureText.textContent = data.text;

    structureParts.forEach(element => {
        element.classList.toggle(
            "active",
            element.dataset.part === part
        );
    });

    structureItems.forEach(element => {
        element.classList.toggle(
            "active",
            element.dataset.part === part
        );
    });
}

// Клик по элементам самой клетки

structureParts.forEach(element => {
    element.addEventListener("click", () => {
        selectStructurePart(element.dataset.part);
    });
});

// Клик по названиям частей клетки

structureItems.forEach(element => {
    element.addEventListener("click", () => {
        selectStructurePart(element.dataset.part);
    });

    element.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            selectStructurePart(element.dataset.part);
        }
    });
});


// РАСКРЫВАЮЩИЕСЯ КАРТОЧКИ ОРГАНИЗМОВ

const detailButtons = document.querySelectorAll(".details-button");

detailButtons.forEach(button => {
    button.addEventListener("click", () => {
        const detailsId = button.getAttribute("aria-controls");
        const details = document.getElementById(detailsId);

        if (!details) return;

        const isExpanded = button.getAttribute("aria-expanded") === "true";

        button.setAttribute("aria-expanded", String(!isExpanded));
        details.hidden = isExpanded;

        button.firstChild.textContent = isExpanded
            ? "Подробнее "
            : "Свернуть ";
    });
});

// ИНТЕРАКТИВНЫЕ МОДЕЛИ ПРОСТЕЙШИХ

const organismData = {
    "amoeba:pseudopodia": {
        title: "Ложноножки",
        text: "Временные выросты цитоплазмы. С их помощью амёба передвигается и захватывает пищу."
    },
    "amoeba:cytoplasm": {
        title: "Цитоплазма",
        text: "Внутренняя среда клетки, в которой расположены органоиды и происходят важные процессы жизнедеятельности."
    },
    "amoeba:nucleus": {
        title: "Ядро",
        text: "Содержит наследственную информацию и участвует в управлении работой клетки."
    },
    "amoeba:contractile": {
        title: "Сократительная вакуоль",
        text: "Собирает и удаляет избыток воды, поступающей в клетку."
    },
    "amoeba:food": {
        title: "Пищеварительная вакуоль",
        text: "В ней происходит переваривание захваченных частиц пищи."
    },

    "euglena:body": {
        title: "Тело клетки",
        text: "Эвглена имеет вытянутую форму. Её тело покрыто оболочкой, которая поддерживает форму клетки."
    },
    "euglena:flagellum": {
        title: "Жгутик",
        text: "Служит для передвижения эвглены в воде."
    },
    "euglena:chloroplasts": {
        title: "Хлоропласты",
        text: "Содержат хлорофилл. На свету в них происходит фотосинтез."
    },
    "euglena:nucleus": {
        title: "Ядро",
        text: "Содержит наследственную информацию и регулирует процессы жизнедеятельности."
    },
    "euglena:eyespot": {
        title: "Светочувствительный глазок",
        text: "Помогает эвглене воспринимать направление света и двигаться к освещённым участкам."
    },

    "paramecium:body": {
        title: "Тело клетки",
        text: "Инфузория имеет постоянную форму, напоминающую подошву туфли."
    },
    "paramecium:cilia": {
        title: "Реснички",
        text: "Многочисленные короткие реснички обеспечивают движение инфузории и помогают направлять пищу к клеточному рту."
    },
    "paramecium:macronucleus": {
        title: "Большое ядро",
        text: "Макронуклеус управляет основными процессами жизнедеятельности клетки."
    },
    "paramecium:micronucleus": {
        title: "Малое ядро",
        text: "Микронуклеус участвует в передаче наследственной информации при половом процессе."
    },
    "paramecium:food": {
        title: "Пищеварительная вакуоль",
        text: "Внутри неё происходит переваривание поступившей пищи."
    },
    "paramecium:contractile": {
        title: "Сократительная вакуоль",
        text: "Удаляет из клетки избыток воды."
    },
    "paramecium:oral": {
        title: "Клеточный рот",
        text: "Через клеточный рот пищевые частицы поступают внутрь клетки."
    }
};

document.querySelectorAll(".cell-model").forEach(model => {
    const organism = model.closest(".organism-model");
    const info = organism.querySelector(".model-info");

    function selectPart(element) {
        const part = element.dataset.organismPart;
        const data = organismData[part];

        if (!data) return;

        model.querySelectorAll(".model-part").forEach(item => {
            item.classList.toggle("active", item === element);
        });

        info.querySelector("strong").textContent = data.title;
        info.querySelector("p").textContent = data.text;
    }

    model.addEventListener("click", event => {
        const element = event.target.closest("[data-organism-part]");

        if (element) {
            selectPart(element);
        }
    });

    model.addEventListener("keydown", event => {
        if (event.key !== "Enter" && event.key !== " ") return;

        const element = event.target.closest("[data-organism-part]");

        if (element) {
            event.preventDefault();
            selectPart(element);
        }
    });
});

// ==========================================================
// REVEAL ON SCROLL
// ==========================================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.1,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
} else {
    // Fallback для старых браузеров
    revealElements.forEach((el) => el.classList.add("in-view"));
}

// ==========================================================
// ABOUT — 3D TILT, СЧЁТЧИКИ, ПАРАЛЛАКС БЛОБОВ
// ==========================================================

// --- 3D tilt на карточках фич ---

document.querySelectorAll(".feature-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotateX = ((y - cy) / cy) * -6;
        const rotateY = ((x - cx) / cx) * 6;

        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});


// --- Анимированные счётчики ---

const statNumbers = document.querySelectorAll(".stat-number");

if (statNumbers.length) {
    const statObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const suffix = el.dataset.suffix || "";
                const duration = 1800;
                const startTime = performance.now();

                function tick(now) {
                    const progress = Math.min((now - startTime) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const value = Math.floor(eased * target);
                    el.textContent = value.toLocaleString("ru-RU") + suffix;
                    if (progress < 1) {
                        requestAnimationFrame(tick);
                    } else {
                        el.textContent = target.toLocaleString("ru-RU") + suffix;
                    }
                }

                requestAnimationFrame(tick);
                statObserver.unobserve(el);
            });
        },
        { threshold: 0.4 }
    );

    statNumbers.forEach((el) => statObserver.observe(el));
}


// --- Параллакс блобов при скролле ---

(function aboutBlobParallax() {
    const about = document.getElementById("about");
    if (!about) return;

    const blobs = about.querySelectorAll(".decor-blob");
    if (!blobs.length) return;

    let rafId = null;

    function update() {
        const rect = about.getBoundingClientRect();
        const viewportH = window.innerHeight;

        // Насколько секция уже в зоне видимости (0 → 1)
        const progress = Math.max(
            0,
            Math.min(1, 1 - rect.top / viewportH)
        );

        blobs.forEach((blob, i) => {
            const depth = (i + 1) * 40;
            blob.style.setProperty(
                "--parallax",
                `${(progress - 0.5) * depth}px`
            );
        });

        rafId = null;
    }

    window.addEventListener(
        "scroll",
        () => {
            if (rafId) return;
            rafId = requestAnimationFrame(update);
        },
        { passive: true }
    );

    update();
})();
