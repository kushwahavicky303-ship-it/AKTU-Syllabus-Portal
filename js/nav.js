const menu = document.getElementById("hubMenu");
const nav = document.getElementById("hubNav");

function setMenu(open) {
    if (!menu || !nav) return;
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
}

if (menu && nav) {
    menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
    nav.addEventListener("click", event => {
        if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") setMenu(false);
    });
}

function addPortalTopbar() {
    const header = document.getElementById("hub-header");
    if (!header || document.querySelector(".portal-topbar")) return;

    const path = window.location.pathname.toLowerCase();
    const nested = /\/(contact|semesters|subjects|years)\//.test(path);
    const base = nested ? "../" : "";
    const topbar = document.createElement("div");
    topbar.className = "portal-topbar";
    topbar.innerHTML = [
        '<div class="portal-topbar-context">',
        '<strong>AKTU Academic Hub</strong>',
        '<span>Student Resource Center</span>',
        '</div>',
        '<div class="portal-topbar-actions">',
        '<label class="portal-search" for="portalQuickSearch">',
        '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>',
        '<input id="portalQuickSearch" type="search" placeholder="Search subjects, units, papers..." autocomplete="off" aria-label="Search items on this page">',
        '<kbd>Ctrl K</kbd>',
        '</label>',
        '<a class="portal-account-link" href="' + base + 'login.html" aria-label="Account">A</a>',
        '</div>',
        '<span class="portal-search-status" id="portalSearchStatus" aria-live="polite"></span>'
    ].join("");
    header.insertAdjacentElement("afterend", topbar);

    const search = topbar.querySelector("#portalQuickSearch");
    const status = topbar.querySelector("#portalSearchStatus");
    const selectors = [
        ".subject-card", ".semester-card", ".resource-card", ".year-card",
        ".unit-card", ".pyqs-container > div"
    ].join(",");

    function filterCurrentPage() {
        const query = search.value.trim().toLocaleLowerCase();
        const cards = [...document.querySelectorAll(selectors)];
        let visible = 0;
        let searchable = 0;

        cards.forEach(card => {
            const inHiddenPanel = card.parentElement && card.parentElement.closest("[hidden]");
            if (inHiddenPanel) {
                if (!query) card.hidden = false;
                return;
            }
            searchable++;
            const match = !query || card.textContent.toLocaleLowerCase().includes(query);
            card.hidden = !match;
            if (match) visible++;
        });

        status.textContent = query && searchable && visible === 0
            ? "No matching items on this page"
            : query ? visible + " of " + searchable + " items shown" : "";
    }

    search.addEventListener("input", filterCurrentPage);

    document.addEventListener("keydown", event => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            search.focus();
        }
        if (event.key === "Escape" && document.activeElement === search) {
            search.value = "";
            filterCurrentPage();
            search.blur();
        }
    });

    document.addEventListener("click", event => {
        if (event.target.closest(".year-tab") && search.value.trim()) {
            requestAnimationFrame(filterCurrentPage);
        }
    });
}

addPortalTopbar();
