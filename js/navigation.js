
/* =====================================
   GHOSTCORPS CENTRAL NAVIGATION
   Version 1.0
   ===================================== */

(() => {

    "use strict";

    // Locate the website root

    const siteRoot = new URL(
        "../", document.currentScript.src
    );

    // Master navigation list


// Master navigation list


// Master navigation list


// Master navigation list


// Master navigation list

const pages = [
    { name: "Home", path: "index.html" },
    { name: "About", path: "pages/about.html" },
    { name: "Command", path: "pages/command.html" },
    { name: "Gaming", path: "pages/gaming.html" },
    { name: "Engineering", path: "pages/engineering.html" },
    { name: "R&D", path: "pages/research.html" },
    { name: "Community", path: "pages/community.html" },
    { name: "Support", path: "pages/support.html" }
];


    // Locate the navigation container

    const navigation = document.querySelector(
        'nav[aria-label="Main navigation"]'
    );

    if (!navigation) return;

    // Identify the current page

    const currentPage = window.location.pathname
        .replace(/\/index\.html$/, "/");

    // Build the navigation links

    const links = document.createDocumentFragment();

    pages.forEach(page => {

        const link = document.createElement("a");
        const pageURL = new URL(page.path, siteRoot);

        link.href = pageURL.href;
        link.textContent = page.name;

        const targetPage = pageURL.pathname
            .replace(/\/index\.html$/, "/");

        if (currentPage === targetPage) {
            link.setAttribute("aria-current", "page");
        }

        links.appendChild(link);

    });

    // Replace navigation with the master menu

    navigation.replaceChildren(links);

})();
