/* =========================================
   SCHOOL 022
   STATUS INDICATOR DOT
   INTERACTIVE JAVASCRIPT
========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
    /* =====================================
       01. CONFIGURATION
    ===================================== */

    const CONFIG = {
        defaultColor: "#35d39a",
        defaultSize: 12,
        defaultPosition: "top-right",
        defaultBorder: true,

        colors: ["#35d39a", "#f5b94c", "#ff6b6b", "#a78bfa", "#58a6ff"],
    };

    /* =====================================
       02. DOM ELEMENTS
    ===================================== */

    const elements = {
        // Navigation
        sidebar: document.querySelector("#sidebar"),
        menuToggle: document.querySelector("#menuToggle"),
        navLinks: document.querySelectorAll(".nav-link"),

        // Progress
        sidebarProgress: document.querySelector("#sidebarProgress"),
        sidebarProgressFill: document.querySelector("#sidebarProgressFill"),

        // Color controls
        colorOptions: document.querySelector("#dotColorOptions"),

        // Size controls
        dotSize: document.querySelector("#dotSize"),
        dotSizeValue: document.querySelector("#dotSizeValue"),

        // Position controls
        dotPosition: document.querySelector("#dotPosition"),

        // Border control
        dotBorder: document.querySelector("#dotBorder"),

        // Preview
        previewAvatar: document.querySelector("#previewAvatar"),
        previewDot: document.querySelector("#previewDot"),

        previewColorValue: document.querySelector("#previewColorValue"),
        previewSizeValue: document.querySelector("#previewSizeValue"),
        previewPositionValue: document.querySelector("#previewPositionValue"),

        // Generated CSS
        generatedCSS: document.querySelector("#generatedCSS"),
        copyDotCode: document.querySelector("#copyDotCode"),

        // Reset
        resetDot: document.querySelector("#resetDot"),
    };

    /* =====================================
       03. APPLICATION STATE
    ===================================== */

    const state = {
        color: CONFIG.defaultColor,
        size: CONFIG.defaultSize,
        position: CONFIG.defaultPosition,
        border: CONFIG.defaultBorder,
    };

    /* =====================================
       04. HELPERS
    ===================================== */

    const getPositionLabel = (position) => {
        return position
            .split("-")
            .map((word) => word.toUpperCase())
            .join(" ");
    };

    const getBorderValue = () => {
        return state.border ? "2px solid #ffffff" : "none";
    };

    const getPositionCSS = () => {
        const positions = {
            "top-right": {
                top: "2px",
                right: "2px",
            },

            "top-left": {
                top: "2px",
                left: "2px",
            },

            "bottom-right": {
                bottom: "2px",
                right: "2px",
            },

            "bottom-left": {
                bottom: "2px",
                left: "2px",
            },
        };

        return positions[state.position];
    };

    /* =====================================
       05. UPDATE COLOR
    ===================================== */

    function updateColor(color) {
        if (!CONFIG.colors.includes(color)) {
            return;
        }

        state.color = color;

        // Update selected color button
        const buttons = elements.colorOptions.querySelectorAll(".color-option");

        buttons.forEach((button) => {
            const isActive = button.dataset.color === color;

            button.classList.toggle("active", isActive);

            button.setAttribute("aria-pressed", String(isActive));
        });

        renderPreview();
    }

    /* =====================================
       06. UPDATE SIZE
    ===================================== */

    function updateSize(size) {
        const parsedSize = Number(size);

        if (!Number.isFinite(parsedSize) || parsedSize < 4 || parsedSize > 28) {
            return;
        }

        state.size = parsedSize;

        elements.dotSize.value = parsedSize;
        elements.dotSizeValue.textContent = `${parsedSize} px`;

        renderPreview();
    }

    /* =====================================
       07. UPDATE POSITION
    ===================================== */

    function updatePosition(position) {
        const validPositions = [
            "top-right",
            "top-left",
            "bottom-right",
            "bottom-left",
        ];

        if (!validPositions.includes(position)) {
            return;
        }

        state.position = position;

        elements.dotPosition.value = position;

        renderPreview();
    }

    /* =====================================
       08. UPDATE BORDER
    ===================================== */

    function updateBorder(enabled) {
        state.border = Boolean(enabled);

        elements.dotBorder.checked = state.border;

        renderPreview();
    }

    /* =====================================
       09. RENDER PREVIEW
    ===================================== */

    function renderPreview() {
        const positionCSS = getPositionCSS();

        const dot = elements.previewDot;

        // Remove all old positioning classes
        dot.classList.remove(
            "position-top-right",
            "position-top-left",
            "position-bottom-right",
            "position-bottom-left",
        );

        // Apply the selected position
        dot.classList.add(`position-${state.position}`);

        // Apply dot appearance
        dot.style.width = `${state.size}px`;
        dot.style.height = `${state.size}px`;

        dot.style.backgroundColor = state.color;
        dot.style.border = getBorderValue();

        // Keep position values explicit
        dot.style.top = positionCSS.top || "auto";
        dot.style.right = positionCSS.right || "auto";
        dot.style.bottom = positionCSS.bottom || "auto";
        dot.style.left = positionCSS.left || "auto";

        // Update information labels
        elements.previewColorValue.textContent = state.color.toUpperCase();

        elements.previewSizeValue.textContent = `${state.size} PX`;

        elements.previewPositionValue.textContent = getPositionLabel(
            state.position,
        );

        // Generate CSS
        generateCSS();
    }

    /* =====================================
       10. GENERATE CSS
    ===================================== */

    function generateCSS() {
        const positionCSS = getPositionCSS();

        const positionLines = Object.entries(positionCSS)
            .map(([property, value]) => {
                return `    ${property}: ${value};`;
            })
            .join("\n");

        const css = `.status-dot {
    position: absolute;

    width: ${state.size}px;
    height: ${state.size}px;

    background: ${state.color};
    border: ${getBorderValue()};
    border-radius: 50%;

${positionLines}
}`;

        elements.generatedCSS.textContent = css;
    }

    /* =====================================
       11. COLOR BUTTON EVENTS
    ===================================== */

    function initColorControls() {
        elements.colorOptions.addEventListener("click", (event) => {
            const button = event.target.closest(".color-option");

            if (!button) return;

            updateColor(button.dataset.color);
        });
    }

    /* =====================================
       12. SIZE CONTROL EVENTS
    ===================================== */

    function initSizeControl() {
        elements.dotSize.addEventListener("input", (event) => {
            updateSize(event.target.value);
        });
    }

    /* =====================================
       13. POSITION CONTROL EVENTS
    ===================================== */

    function initPositionControl() {
        elements.dotPosition.addEventListener("change", (event) => {
            updatePosition(event.target.value);
        });
    }

    /* =====================================
       14. BORDER CONTROL EVENTS
    ===================================== */

    function initBorderControl() {
        elements.dotBorder.addEventListener("change", (event) => {
            updateBorder(event.target.checked);
        });
    }

    /* =====================================
       15. RESET CONTROLS
    ===================================== */

    function resetControls() {
        state.color = CONFIG.defaultColor;
        state.size = CONFIG.defaultSize;
        state.position = CONFIG.defaultPosition;
        state.border = CONFIG.defaultBorder;

        elements.dotSize.value = CONFIG.defaultSize;
        elements.dotPosition.value = CONFIG.defaultPosition;
        elements.dotBorder.checked = CONFIG.defaultBorder;

        renderPreview();

        updateColor(CONFIG.defaultColor);
    }

    /* =====================================
       16. COPY GENERATED CSS
    ===================================== */

    async function copyCSS() {
        const css = elements.generatedCSS.textContent;

        if (!css) return;

        const button = elements.copyDotCode;
        const originalText = "COPY CSS ↗";

        try {
            await copyToClipboard(css);

            button.textContent = "COPIED ✓";
            button.classList.add("copied");
        } catch (error) {
            console.error("Unable to copy CSS:", error);

            button.textContent = "COPY FAILED";
        }

        window.setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove("copied");
        }, 1800);
    }

    async function copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        // Fallback for environments without Clipboard API
        const textarea = document.createElement("textarea");

        textarea.value = text;
        textarea.setAttribute("readonly", "");

        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        textarea.style.pointerEvents = "none";

        document.body.appendChild(textarea);

        textarea.select();
        textarea.setSelectionRange(0, textarea.value.length);

        const successful = document.execCommand("copy");

        textarea.remove();

        if (!successful) {
            throw new Error("Clipboard copy command failed.");
        }
    }

    /* =====================================
       17. MOBILE NAVIGATION
    ===================================== */

    function initMobileNavigation() {
        const closeSidebar = () => {
            elements.sidebar.classList.remove("is-open");

            elements.menuToggle.setAttribute("aria-expanded", "false");
        };

        elements.menuToggle.addEventListener("click", () => {
            const isOpen = elements.sidebar.classList.toggle("is-open");

            elements.menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        // Close after selecting a navigation link
        elements.navLinks.forEach((link) => {
            link.addEventListener("click", closeSidebar);
        });

        // Close with Escape
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeSidebar();
            }
        });

        // Close when clicking outside the sidebar
        document.addEventListener("click", (event) => {
            const clickedInsideSidebar = elements.sidebar.contains(
                event.target,
            );

            const clickedMenuButton = elements.menuToggle.contains(
                event.target,
            );

            if (!clickedInsideSidebar && !clickedMenuButton) {
                closeSidebar();
            }
        });

        // Close sidebar when returning to desktop
        window.addEventListener("resize", () => {
            if (window.innerWidth > 900) {
                closeSidebar();
            }
        });
    }

    /* =====================================
       18. ACTIVE NAVIGATION
    ===================================== */

    function initScrollNavigation() {
        const sections = [...elements.navLinks]
            .map((link) => document.querySelector(link.getAttribute("href")))
            .filter(Boolean);

        if (!sections.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;

                    const activeId = entry.target.id;

                    elements.navLinks.forEach((link) => {
                        const isActive =
                            link.getAttribute("href") === `#${activeId}`;

                        link.classList.toggle("active", isActive);
                    });
                });
            },
            {
                root: null,
                rootMargin: "-25% 0px -60% 0px",
                threshold: 0,
            },
        );

        sections.forEach((section) => {
            observer.observe(section);
        });
    }

    /* =====================================
       19. SCROLL PROGRESS
    ===================================== */

    function initScrollProgress() {
        let ticking = false;

        function updateProgress() {
            const scrollableHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            const scrollTop =
                window.scrollY || document.documentElement.scrollTop;

            const progress =
                scrollableHeight > 0
                    ? Math.min(
                          100,
                          Math.max(0, (scrollTop / scrollableHeight) * 100),
                      )
                    : 0;

            const roundedProgress = Math.round(progress);

            elements.sidebarProgress.textContent = `${roundedProgress}%`;

            elements.sidebarProgressFill.style.width = `${progress}%`;

            ticking = false;
        }

        window.addEventListener(
            "scroll",
            () => {
                if (ticking) return;

                ticking = true;

                window.requestAnimationFrame(updateProgress);
            },
            { passive: true },
        );

        window.addEventListener("resize", updateProgress);

        updateProgress();
    }

    /* =====================================
       20. INITIALIZE APPLICATION
    ===================================== */

    function init() {
        // Initialize all interactive controls
        initColorControls();
        initSizeControl();
        initPositionControl();
        initBorderControl();

        // Reset button
        elements.resetDot.addEventListener("click", resetControls);

        // Copy button
        elements.copyDotCode.addEventListener("click", copyCSS);

        // Navigation
        initMobileNavigation();
        initScrollNavigation();

        // Progress
        initScrollProgress();

        // Initial preview
        renderPreview();

        console.log(
            "%c SCHOOL 022 ",
            "background:#35d39a;color:#08140f;padding:5px 10px;font-weight:bold;",
            "Status Indicator Dot initialized.",
        );
    }

    /* =====================================
       21. START
    ===================================== */

    init();
});
