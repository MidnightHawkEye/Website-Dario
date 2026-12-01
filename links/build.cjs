const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");

const pagePath = join(__dirname, "index.html");
const pageUrl = new URL("https://dario-exe.ch/links/");
const projects = JSON.parse(readFileSync(join(__dirname, "projects.json"), "utf8"));
const page = readFileSync(pagePath, "utf8");
const newline = page.includes("\r\n") ? "\r\n" : "\n";
const markers = /( {20}<!-- projects:start -->)[\s\S]*?( {20}<!-- projects:end -->)/;

function escapeHtml(value) {
    return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderProject(project) {
    const { title, description, url, accent = "neutral", icon = "hub-mark.svg" } = project;
    if (![title, description, url, icon].every(value => typeof value === "string" && value.trim())) {
        throw new Error("Each project needs a title, description and URL. The optional icon must be a local path.");
    }
    if (!["green", "blue", "neutral"].includes(accent)) {
        throw new Error("Unsupported accent for " + title + ". Use green, blue or neutral.");
    }

    const target = new URL(url);
    if (target.protocol !== "https:" || target.username || target.password) {
        throw new Error("Expected a public HTTPS URL for " + title + ".");
    }
    if (!/^(?!\/)[a-z0-9_.\/-]+$/i.test(icon) || new URL(icon, pageUrl).origin !== pageUrl.origin) {
        throw new Error("Use a same-site relative icon path for " + title + ".");
    }
    const href = target.origin === pageUrl.origin
        ? ".." + target.pathname + target.search + target.hash
        : target.href;

    return [
        '                    <li>',
        '                        <a class="project" data-accent="' + accent + '" href="' + escapeHtml(href) + '">',
        '                            <span class="project-icon"><img src="' + escapeHtml(icon) + '" width="32" height="32" alt=""></span>',
        '                            <div class="project-text">',
        '                                <h2>' + escapeHtml(title) + '</h2>',
        '                                <p>' + escapeHtml(description) + '</p>',
        '                            </div>',
        '                            <span class="project-arrow" aria-hidden="true">',
        '                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M6 18 18 6M8 6h10v10"/></svg>',
        '                            </span>',
        '                        </a>',
        '                    </li>',
    ].join(newline);
}

if (!markers.test(page) || !Array.isArray(projects) || projects.length === 0) {
    throw new Error("Expected project markers in index.html and a non-empty list in projects.json.");
}

const cards = projects.map(renderProject);
const output = page.replace(markers, (_, start, end) => [start, ...cards, end].join(newline));
if (output !== page) writeFileSync(pagePath, output, "utf8");
console.log("Rendered " + cards.length + " projects in links/index.html.");
