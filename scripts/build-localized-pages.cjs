const fs = require("fs");
const path = require("path");
const vm = require("vm");

const projectRoot = path.resolve(__dirname, "..");
const outputDirectory = path.join(projectRoot, "de");
const translationsPath = path.join(projectRoot, "js", "i18n.js");
const websiteVersion = "v1.6";

const pageConfigurations = [
    {
        source: "index.html",
        output: "index.html",
        germanUrl: "https://dario-exe.ch/de/",
        linkReplacements: [
            ['href="/legal-notice/"', 'href="/impressum/"'],
            ['href="./devlog.html"', 'href="/de/devlog.html"'],
            ['href="./privacy.html"', 'href="/de/privacy.html"']
        ]
    },
    {
        source: "devlog.html",
        output: "devlog.html",
        germanUrl: "https://dario-exe.ch/de/devlog.html",
        linkReplacements: [
            ['href="/legal-notice/"', 'href="/impressum/"'],
            ['href="./index.html#', 'href="/de/#'],
            ['href="./index.html"', 'href="/de/"'],
            ['href="./devlog.html"', 'href="/de/devlog.html"'],
            ['href="./privacy.html"', 'href="/de/privacy.html"']
        ]
    },
    {
        source: "privacy.html",
        output: "privacy.html",
        germanUrl: "https://dario-exe.ch/de/privacy.html",
        linkReplacements: [
            ['href="/legal-notice/"', 'href="/impressum/"'],
            ['href="./index.html"', 'href="/de/"'],
            ['href="./devlog.html"', 'href="/de/devlog.html"'],
            ['href="./privacy.html"', 'href="/de/privacy.html"']
        ]
    }
];

function loadGermanTranslations() {
    const source = fs.readFileSync(translationsPath, "utf8");
    const match = source.match(
        /const i18nMessages = Object\.freeze\((\{[\s\S]*?\})\);\s*let currentLanguage/
    );

    if (!match) {
        throw new Error("The translation object could not be read.");
    }

    const sandbox = {};
    vm.runInNewContext(
        `this.messages = Object.freeze(${match[1]});`,
        sandbox
    );

    return sandbox.messages.de;
}

function escapeText(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;");
}

function escapeAttribute(value) {
    return escapeText(value).replaceAll('"', "&quot;");
}

function translateElementContent(html, translations) {
    const translatedElementPattern =
        /<([a-z][\w:-]*)([^>]*\sdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/gi;

    return html.replace(
        translatedElementPattern,
        (element, tagName, attributes, key) => {
            const translation = translations[key];

            if (typeof translation !== "string") {
                throw new Error(`Missing German translation: ${key}`);
            }

            return `<${tagName}${attributes}>${escapeText(translation)}</${tagName}>`;
        }
    );
}

function translateAttributes(html, translations) {
    const attributeBindings = {
        "data-i18n-placeholder": "placeholder",
        "data-i18n-aria-label": "aria-label",
        "data-i18n-aria-valuetext": "aria-valuetext",
        "data-i18n-alt": "alt",
        "data-i18n-href": "href",
        "data-i18n-content": "content"
    };

    Object.entries(attributeBindings).forEach(([dataAttribute, targetAttribute]) => {
        const elementPattern = new RegExp(
            `<[^>]*\\b${dataAttribute}="([^"]+)"[^>]*>`,
            "gi"
        );

        html = html.replace(elementPattern, (element, key) => {
            const translation = translations[key];

            if (typeof translation !== "string") {
                throw new Error(`Missing German translation: ${key}`);
            }

            const targetPattern = new RegExp(
                `(?<=\\s)${targetAttribute}="[^"]*"`,
                "i"
            );

            if (!targetPattern.test(element)) {
                throw new Error(
                    `Missing ${targetAttribute} attribute for translation: ${key}`
                );
            }

            return element.replace(
                targetPattern,
                `${targetAttribute}="${escapeAttribute(translation)}"`
            );
        });

        return html;
    });

    return html;
}

function updateLanguageLinkState(html, activeLanguage) {
    const languageLinkPattern =
        /<a\b[^>]*class="[^"]*\blanguage-option\b[^"]*"[^>]*data-language="(de|en)"[^>]*>/gi;

    return html.replace(languageLinkPattern, (element, language) => {
        const isActive = language === activeLanguage;
        let updatedElement = element
            .replace(/\s+aria-current="[^"]*"/gi, "")
            .replace(/\s+aria-pressed="[^"]*"/gi, "")
            .replace(/class="([^"]*)"/i, (classAttribute, classNames) => {
                const classes = classNames
                    .split(/\s+/)
                    .filter(Boolean)
                    .filter((className) => className !== "is-active");

                if (isActive) {
                    classes.push("is-active");
                }

                return `class="${classes.join(" ")}"`;
            });

        if (isActive) {
            updatedElement = updatedElement.replace(
                />$/,
                ' aria-current="page">'
            );
        }

        return updatedElement;
    });
}

const credentials = JSON.parse(
    fs.readFileSync(path.join(projectRoot, "data/certificates.json"), "utf8")
);

function renderCertificates(page, language) {
    const dateFormat = new Intl.DateTimeFormat(language === "de" ? "de-CH" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
    });
    const openLabel = language === "de" ? "Zertifikat ansehen" : "View certificate";
    const newline = page.includes("\r\n") ? "\r\n" : "\n";
    const cards = credentials.map((record) => {
        const copy = record[language];
        const asset = (language === "de" ? "../" : "") + "assets/certificates/" + escapeAttribute(record.asset);
        const date = dateFormat.format(new Date(record.date));
        const title = escapeText(record.title);
        const duration = copy.duration ? " · " + escapeText(copy.duration) : "";
        return [
            '        <article class="skill-card credential-card reveal-zoom">',
            '            <div class="skill-card-header">',
            '                <span class="skill-number">' + escapeText(record.issuer) + '</span>',
            '                <span class="skill-status">' + escapeText(copy.kind) + '</span>',
            '            </div>',
            '            <img class="credential-preview" src="' + asset + '.webp" width="' + record.previewWidth + '" height="' + record.previewHeight + '" loading="lazy" decoding="async" alt="">',
            '            <h3>' + title + '</h3>',
            '            <p class="credential-meta">' + escapeText(copy.dateLabel) + ' <time datetime="' + escapeAttribute(record.date) + '">' + date + '</time>' + duration + '</p>',
            '            <p class="skill-description">' + escapeText(copy.description) + '</p>',
            '            <a class="skill-link" href="' + asset + '.pdf" target="_blank" rel="noopener noreferrer" aria-label="' +
                escapeAttribute(openLabel + " – " + record.title) + '">' + openLabel + '</a>',
            '        </article>'
        ].join(newline);
    });
    const marker = /(        <!-- certificates:start -->)[\s\S]*?(        <!-- certificates:end -->)/;
    if (!marker.test(page)) throw new Error("Missing certificate section markers.");
    const count = credentials.length;
    const evidenceLabel = language === "de"
        ? count + (count === 1 ? " Nachweis ansehen" : " Nachweise ansehen")
        : "View " + count + (count === 1 ? " credential" : " credentials");
    return page.replace(marker, (_, start, end) => [start, ...cards, end].join(newline))
        .replace(/( data-credentials-count>)[^<]+/, (_, start) => start + escapeText(evidenceLabel));
}

function renderDevlogSummary(page) {
    const markup = page.replace(/<!--[\s\S]*?-->/g, "");
    const entries = [...markup.matchAll(/<article\b[^>]*\sclass="([^"]*)"[^>]*>/g)]
        .filter(([, classes]) => classes.split(/\s+/).includes("devlog-entry"));
    const projects = new Set(entries
        .map(([tag]) => tag.match(/\sdata-devlog-project="([^"]+)"/)?.[1].trim())
        .filter(Boolean));

    return page
        .replace(/( data-devlog-project-count>)[^<]*/, (_, prefix) => prefix + String(projects.size).padStart(2, "0"))
        .replace(/( data-devlog-entry-count>)[^<]*/, (_, prefix) => prefix + String(entries.length).padStart(2, "0"));
}

function buildGermanPage(configuration, translations) {
    const sourcePath = path.join(projectRoot, configuration.source);
    let html = fs.readFileSync(sourcePath, "utf8");
    const htmlComments = [];

    html = html.replace(/<!--[\s\S]*?-->/g, (comment) => {
        const placeholder = `__HTML_COMMENT_${htmlComments.length}__`;
        htmlComments.push(comment);
        return placeholder;
    });

    html = translateElementContent(html, translations);
    html = translateAttributes(html, translations);
    html = html.replace(
        '<html lang="en" data-page-language="en">',
        '<html lang="de-CH" data-page-language="de">'
    );
    html = html.replace(
        /<link rel="canonical" href="[^"]+">/,
        `<link rel="canonical" href="${configuration.germanUrl}">`
    );
    html = html.replace(
        /<meta property="og:url" content="[^"]+">/,
        `<meta property="og:url" content="${configuration.germanUrl}">`
    );
    html = html.replace(
        '<meta property="og:locale" content="en_US">',
        '<meta property="og:locale" content="de_CH">'
    );
    html = html.replace(
        '<meta property="og:locale:alternate" content="de_CH">',
        '<meta property="og:locale:alternate" content="en_US">'
    );
    html = html.replace(
        /\b(href|src)="(css|js|assets)\//g,
        '$1="/$2/'
    );

    configuration.linkReplacements.forEach(([source, replacement]) => {
        html = html.replaceAll(source, replacement);
    });

    html = updateLanguageLinkState(html, "de");
    html = html.replace(/__HTML_COMMENT_(\d+)__/g, (placeholder, index) => {
        return htmlComments[Number(index)];
    });
    html = html.replace(
        "<!DOCTYPE html>",
        "<!DOCTYPE html>\n<!-- Generated by scripts/build-localized-pages.cjs. -->"
    );

    if (configuration.source === "index.html") {
        html = renderCertificates(html, "de");
    }

    const outputPath = path.join(outputDirectory, configuration.output);
    fs.writeFileSync(outputPath, html, "utf8");
}

// Keep the version labels on the source pages and legal notices in sync.
const versionedPages = [...pageConfigurations.map(({ source }) => source), "legal-notice/index.html", "impressum/index.html"];
for (const source of versionedPages) {
    const sourcePath = path.join(projectRoot, source);
    const html = fs.readFileSync(sourcePath, "utf8");
    const updated = html.replace(
        /( data-site-version>\s*(?:DARIO\.exe )?)v\d+\.\d+(?=\s*<)/g,
        (_, prefix) => prefix + websiteVersion
    );
    if (updated !== html) fs.writeFileSync(sourcePath, updated, "utf8");
}

const readmePath = path.join(projectRoot, "README.md");
const readme = fs.readFileSync(readmePath, "utf8");
const updatedReadme = readme.replace(
    /^(Current website version: \*\*)v\d+\.\d+(?=\*\*)/m,
    (_, prefix) => prefix + websiteVersion
);
if (updatedReadme !== readme) fs.writeFileSync(readmePath, updatedReadme, "utf8");

const homePath = path.join(projectRoot, "index.html");
const home = fs.readFileSync(homePath, "utf8");
const renderedHome = renderCertificates(home, "en");
if (renderedHome !== home) fs.writeFileSync(homePath, renderedHome, "utf8");

const devlogPath = path.join(projectRoot, "devlog.html");
const devlog = fs.readFileSync(devlogPath, "utf8");
const renderedDevlog = renderDevlogSummary(devlog);
if (renderedDevlog !== devlog) fs.writeFileSync(devlogPath, renderedDevlog, "utf8");

const germanTranslations = loadGermanTranslations();
fs.mkdirSync(outputDirectory, { recursive: true });

pageConfigurations.forEach((configuration) => {
    buildGermanPage(configuration, germanTranslations);
});

console.log("German pages generated in /de/.");
