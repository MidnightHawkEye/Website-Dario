(() => {
    'use strict';

    const measurementId = 'G-KGV5P072PP';
    const consentKey = 'analytics-consent-v1';
    const cookieLifetimeSeconds = 180 * 24 * 60 * 60;
    const consentLifetimeMs = cookieLifetimeSeconds * 1000;
    const privacyDe = '/de/privacy.html#google-analytics';
    const privacyEn = '/privacy.html#google-analytics';
    // Enable only after automatic events, enhanced measurement and user-provided
    // data capabilities are disabled in this site's Google tag and GA4 web stream.
    const analyticsReady = true;
    const deny = Object.freeze({
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });
    const disableKey = 'ga-disable-' + measurementId;
    window[disableKey] = true;

    const settings = document.querySelector('[data-cookie-settings]');
    if (!settings || !/^G-[A-Z0-9]+$/.test(measurementId)) return;

    const copy = {
        de: {
            title: 'Datenschutz & Cookies',
            description: 'Mit Einwilligung misst Google Analytics, welche Seiten besucht werden. So lässt sich die Website verbessern.',
            unavailable: 'Google Analytics ist auf dieser Website derzeit deaktiviert.',
            privacy: 'Datenschutzerklärung',
            settings: 'Cookie-Einstellungen',
            accept: 'Akzeptieren',
            reject: 'Ablehnen',
            close: 'Schliessen',
            states: {
                unset: 'Aktuell: Keine Entscheidung. Google Analytics ist aus.',
                granted: 'Aktuell: Google Analytics ist erlaubt.',
                denied: 'Aktuell: Google Analytics ist abgelehnt.'
            }
        },
        en: {
            title: 'Privacy & Cookies',
            description: 'With your consent, Google Analytics measures which pages are visited to help improve this website.',
            unavailable: 'Google Analytics is currently disabled on this website.',
            privacy: 'Privacy notice',
            settings: 'Cookie settings',
            accept: 'Accept',
            reject: 'Reject',
            close: 'Close',
            states: {
                unset: 'Current choice: No decision. Google Analytics is off.',
                granted: 'Current choice: Google Analytics is allowed.',
                denied: 'Current choice: Google Analytics is rejected.'
            }
        }
    };
    const panel = document.createElement('aside');
    panel.id = 'cookie-consent-panel';
    panel.className = 'cookie-panel';
    panel.setAttribute('aria-labelledby', 'cookie-consent-title');
    panel.innerHTML = `
        <h2 id="cookie-consent-title" tabindex="-1"></h2>
        <p class="cookie-panel-description"></p>
        <p class="cookie-panel-status" role="status" hidden></p>
        <div class="cookie-panel-actions">
            <button type="button" data-consent="granted"></button>
            <button type="button" data-consent="denied"></button>
        </div>
        <div class="cookie-panel-links">
            <a class="cookie-panel-privacy"></a>
            <button type="button" class="cookie-panel-close" hidden></button>
        </div>
    `;
    const title = panel.querySelector('h2');
    const description = panel.querySelector('.cookie-panel-description');
    const status = panel.querySelector('.cookie-panel-status');
    const accept = panel.querySelector('[data-consent="granted"]');
    const reject = panel.querySelector('[data-consent="denied"]');
    const privacy = panel.querySelector('.cookie-panel-privacy');
    const close = panel.querySelector('.cookie-panel-close');
    let choice = readChoice();
    let tag;
    let openedFromSettings = false;

    function readChoice() {
        try {
            const receipt = JSON.parse(localStorage.getItem(consentKey));
            if (!receipt) return 'unset';
            const { value, savedAt } = receipt;
            const age = Date.now() - savedAt;
            if (!Number.isSafeInteger(savedAt) || savedAt <= 0 || age < 0) return 'unset';
            if (value === 'denied') return 'denied';
            if (value === 'granted' && age < consentLifetimeMs) return 'granted';
        } catch {
            // With storage blocked, consent must be given again on a new page.
        }
        return 'unset';
    }

    function render() {
        const german = document.documentElement.lang.toLowerCase().startsWith('de');
        const strings = german ? copy.de : copy.en;
        title.textContent = strings.title;
        description.textContent = analyticsReady ? strings.description : strings.unavailable;
        status.textContent = strings.states[choice];
        accept.textContent = strings.accept;
        reject.textContent = strings.reject;
        close.textContent = strings.close;
        privacy.textContent = strings.privacy;
        privacy.href = german ? privacyDe : privacyEn;
        settings.textContent = strings.settings;
        settings.href = privacy.href;
    }

    function setPanel(open, fromSettings = false) {
        openedFromSettings = open && fromSettings;
        panel.hidden = !open;
        status.hidden = !openedFromSettings || !analyticsReady;
        close.hidden = !openedFromSettings;
        settings.setAttribute('aria-expanded', String(open));
    }

    function clearAnalyticsCookies() {
        const names = document.cookie.split(';').map(cookie => cookie.trim().split('=')[0]);
        names.push('_ga', '_ga_' + measurementId.slice(2));
        const domains = new Set([location.hostname]);
        if (location.hostname.startsWith('www.')) domains.add(location.hostname.slice(4));
        for (const name of new Set(names)) {
            if (!/^_ga(?:_[A-Za-z0-9_]+)?$/.test(name)) continue;
            const expired = name + '=; Path=/; Max-Age=0';
            document.cookie = expired;
            for (const domain of domains) document.cookie = expired + '; Domain=' + domain;
        }
    }

    function startAnalytics() {
        // The vendor tag may inspect raw URLs. Skip inputs that can carry
        // arbitrary parameters or the full path of an external referrer.
        if (tag || location.search || document.body.hasAttribute('data-cookie-error-page')) return;
        if (location.hash && !document.getElementById(location.hash.slice(1))) return;
        const referrer = document.referrer ? new URL(document.referrer) : null;
        if (referrer && (referrer.search || referrer.hash || referrer.username || referrer.password ||
            (referrer.origin !== location.origin && referrer.pathname !== '/'))) return;
        window[disableKey] = false;
        const dataLayer = window.dataLayer = [];
        function gtag() { dataLayer.push(arguments); }
        window.gtag = gtag;

        // Basic Consent Mode sends nothing until the site loads the tag.
        gtag('consent', 'default', { ...deny });
        gtag('consent', 'update', { ...deny, analytics_storage: 'granted' });
        gtag('js', new Date());
        const page = {
            page_location: location.origin + location.pathname,
            page_referrer: referrer?.origin ?? '',
            ignore_referrer: true
        };
        gtag('set', page);
        gtag('config', measurementId, {
            ...page,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            send_page_view: false,
            cookie_expires: cookieLifetimeSeconds,
            cookie_update: false
        });
        gtag('event', 'page_view', { ...page, send_to: measurementId });

        tag = document.createElement('script');
        tag.async = true;
        tag.referrerPolicy = 'no-referrer';
        tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
        document.head.append(tag);
    }

    function applyChoice(next, canReload) {
        choice = next;
        render();
        if (analyticsReady && choice === 'granted') {
            // After a failed write we may have a disabled tag in this document.
            if (tag && window[disableKey] && canReload) location.reload();
            else if (tag) window[disableKey] = false;
            else startAnalytics();
            return;
        }
        window[disableKey] = true;
        if (tag) tag.remove();
        clearAnalyticsCookies();
        // Reset the loaded tag without issuing a consent update that could send a ping.
        if (tag && canReload) location.reload();
    }

    function saveChoice(next, button) {
        if (next === 'denied') window[disableKey] = true;
        let saved = false;
        try {
            localStorage.setItem(consentKey, JSON.stringify({ value: next, savedAt: Date.now() }));
            saved = readChoice() === next;
        } catch {
            // Still apply the choice to the current page when storage is blocked.
        }
        if (openedFromSettings || document.activeElement === button) settings.focus({ preventScroll: true });
        setPanel(false);
        applyChoice(next, saved);
    }

    function syncChoice() {
        const next = readChoice();
        if (next === choice) return;
        setPanel(openedFromSettings || (analyticsReady && next === 'unset'), openedFromSettings);
        applyChoice(next, true);
    }

    document.body.append(panel);
    settings.setAttribute('aria-controls', panel.id);
    panel.querySelector('.cookie-panel-actions').hidden = !analyticsReady;
    setPanel(analyticsReady && choice === 'unset');
    applyChoice(choice, false);

    settings.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        setPanel(true, true);
        title.focus({ preventScroll: true });
    });
    function closeSettings() {
        setPanel(false);
        settings.focus({ preventScroll: true });
    }
    close.addEventListener('click', closeSettings);
    panel.addEventListener('keydown', event => {
        if (openedFromSettings && event.key === 'Escape') closeSettings();
    });
    accept.addEventListener('click', () => saveChoice('granted', accept));
    reject.addEventListener('click', () => saveChoice('denied', reject));
    window.addEventListener('storage', event => {
        if (event.key === consentKey || event.key === null) syncChoice();
    });
    window.addEventListener('pageshow', event => {
        if (event.persisted) syncChoice();
    });
    new MutationObserver(render).observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['lang']
    });
})();
