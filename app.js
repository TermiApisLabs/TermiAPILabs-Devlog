(() => {
    "use strict";

    const timeline = document.querySelector("#timeline");
    const emptyState = document.querySelector("#empty-state");
    const searchInput = document.querySelector("#search");
    const phaseFilter = document.querySelector("#phase-filter");
    const categoryFilter = document.querySelector("#category-filter");
    const postCount = document.querySelector("#post-count");
    const themeToggle = document.querySelector("#theme-toggle");
    const themeIcon = document.querySelector("#theme-icon");

    const posts = [...DEVLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

    function formatDate(dateString) {
        const [year, month, day] = dateString.split("-");
        return `${day}/${month}/${year}`;
    }

    function el(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function populateCategories() {
        const categories = [...new Set(posts.map(post => post.category))].sort((a, b) => a.localeCompare(b, "pt-BR"));
        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            categoryFilter.append(option);
        });
    }

    function createPostCard(post) {
        const article = el("article", "post-card");
        article.dataset.postId = post.id;

        const timelineMarker = el("div", "timeline-marker");
        const markerDot = el("span", "marker-dot");
        timelineMarker.append(markerDot);

        const card = el("div", "post-body");
        const meta = el("div", "post-meta");
        meta.append(el("time", "post-date", formatDate(post.date)));
        meta.append(el("span", "phase-tag", post.phase));
        meta.append(el("span", "category-tag", post.category));

        const title = el("h2", "post-title", post.title);
        const summary = el("p", "post-summary", post.summary);

        const details = el("div", "post-details");
        details.hidden = true;

        post.content.forEach(paragraphText => {
            details.append(el("p", "post-paragraph", paragraphText));
        });

        if (Array.isArray(post.links) && post.links.length) {
            const links = el("div", "post-links");
            post.links.forEach(link => {
                const anchor = el("a", "post-link", `${link.label} ↗`);
                anchor.href = link.url;
                anchor.target = "_blank";
                anchor.rel = "noopener noreferrer";
                links.append(anchor);
            });
            details.append(links);
        }

        const button = el("button", "read-button", "Ler atualização completa");
        button.type = "button";
        button.setAttribute("aria-expanded", "false");
        button.addEventListener("click", () => {
            const expanded = button.getAttribute("aria-expanded") === "true";
            button.setAttribute("aria-expanded", String(!expanded));
            details.hidden = expanded;
            button.textContent = expanded ? "Ler atualização completa" : "Recolher atualização";
        });

        card.append(meta, title, summary, details, button);
        article.append(timelineMarker, card);
        return article;
    }

    function render() {
        const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
        const phase = phaseFilter.value;
        const category = categoryFilter.value;

        const filtered = posts.filter(post => {
            const searchable = [post.title, post.summary, ...(post.content || [])].join(" ").toLocaleLowerCase("pt-BR");
            return (phase === "Todas" || post.phase === phase)
                && (category === "Todas" || post.category === category)
                && (!query || searchable.includes(query));
        });

        timeline.replaceChildren();
        filtered.forEach(post => timeline.append(createPostCard(post)));
        postCount.textContent = String(filtered.length);
        emptyState.hidden = filtered.length !== 0;
    }

    function applyTheme(theme) {
        document.documentElement.dataset.theme = theme;
        themeIcon.textContent = theme === "dark" ? "☀" : "☾";
        themeToggle.setAttribute("aria-label", theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro");
    }

    const savedTheme = localStorage.getItem("termiapilabs-theme");
    const preferredTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    applyTheme(savedTheme || preferredTheme);

    themeToggle.addEventListener("click", () => {
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("termiapilabs-theme", next);
        applyTheme(next);
    });

    searchInput.addEventListener("input", render);
    phaseFilter.addEventListener("change", render);
    categoryFilter.addEventListener("change", render);

    function initStarfield() {
        const canvas = document.getElementById("stars");
        if (!canvas) return;

        const context = canvas.getContext("2d");
        if (!context) return;

        const header = document.querySelector(".site-header");
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
        let stars = [];
        let width = 0;
        let height = 0;
        let animationId = 0;

        function resizeCanvas() {
            const rect = header.getBoundingClientRect();
            width = rect.width;
            height = rect.height;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            context.setTransform(dpr, 0, 0, dpr, 0, 0);

            const starCount = Math.max(50, Math.min(150, Math.round((width * height) / 6200)));
            stars = Array.from({ length: starCount }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                r: Math.random() * 1.15 + 0.25,
                alpha: Math.random() * 0.55 + 0.25,
                speed: Math.random() * 0.18 + 0.04
            }));

            if (reduceMotion.matches) drawStars();
        }

        function drawStars() {
            context.clearRect(0, 0, width, height);
            const isLight = document.documentElement.dataset.theme === "light";

            stars.forEach(star => {
                if (!reduceMotion.matches) {
                    star.y += star.speed;
                    if (star.y > height) {
                        star.y = -2;
                        star.x = Math.random() * width;
                    }
                }

                context.beginPath();
                context.arc(star.x, star.y, star.r, 0, Math.PI * 2);
                context.fillStyle = isLight
                    ? `rgba(17, 24, 39, ${star.alpha * 0.55})`
                    : `rgba(255, 255, 255, ${star.alpha})`;
                context.fill();
            });

            if (!reduceMotion.matches) animationId = requestAnimationFrame(drawStars);
        }

        let resizeFrame = 0;
        window.addEventListener("resize", () => {
            cancelAnimationFrame(resizeFrame);
            resizeFrame = requestAnimationFrame(resizeCanvas);
        });

        reduceMotion.addEventListener("change", () => {
            cancelAnimationFrame(animationId);
            if (reduceMotion.matches) {
                drawStars();
            } else {
                animationId = requestAnimationFrame(drawStars);
            }
        });

        resizeCanvas();
        if (!reduceMotion.matches) animationId = requestAnimationFrame(drawStars);
    }

    populateCategories();
    render();
    initStarfield();
})();
