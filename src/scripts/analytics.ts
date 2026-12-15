declare global {
  interface Window {
    dataLayer: (IArguments | Record<string, unknown>)[];
    [key: `ga-disable-${string}`]: boolean;
  }
}

function gtag(..._args: unknown[]) {
  window.dataLayer.push(arguments);
}

export function initAnalytics(panel: HTMLElement) {
  if (navigator.doNotTrack === '1' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return;
  const id = panel.dataset.id!;
  const useGtm = id.startsWith('GTM-');
  const settings = document.getElementById('analytics-settings')!;
  const preference = 'frani.analytics';
  let enabled = false;
  let initialized = false;

  function updateConsent() {
    gtag('consent', 'update', { analytics_storage: enabled ? 'granted' : 'denied' });
  }

  function track(name: string, el?: HTMLElement) {
    if (!enabled) return;
    // GTM retains previous values. Clear missing fields and never read link text or form inputs.
    const params = {
      site_language: document.documentElement.lang,
      ui_section: el?.closest<HTMLElement>('[data-location]')?.dataset.location,
      ui_label: el?.dataset.label,
      ui_state: el?.getAttribute('aria-pressed') ?? el?.getAttribute('aria-expanded') ?? undefined,
      method: name === 'generate_lead' ? 'contact_form' : undefined,
    };
    if (useGtm) window.dataLayer.push({ event: name, ...params });
    else gtag('event', name, params);
  }

  function start() {
    // GA4 extracts search terms from the raw URL even when page_location is sanitized.
    const query = new URLSearchParams(location.search);
    if (['q', 's', 'search', 'query', 'keyword'].some(key => query.has(key))) return;

    initialized = true;
    window.dataLayer ??= [];
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    updateConsent();
    // The Google tag can send the first page view as soon as it processes 'js'.
    gtag('set', {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });
    const script = document.createElement('script');
    if (useGtm) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
    } else {
      gtag('js', new Date());
      gtag('config', id);
      script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    }
    script.async = true;
    document.head.append(script);

    function onClick(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const el = event.target.closest<HTMLElement>('[data-event]');
      if (!el?.dataset.event) return;
      // Keep the native link action but hide the email or phone URL from GA4's document listener.
      if (el.dataset.event === 'contact_channel') event.stopPropagation();
      if (event.type === 'click' || (event.button === 1 && el instanceof HTMLAnchorElement)) {
        track(el.dataset.event, el);
      }
    }
    document.body.addEventListener('click', onClick);
    document.body.addEventListener('auxclick', onClick);
    document.addEventListener('contact:success', () => track('generate_lead'));
  }

  function setPanel(open: boolean) {
    settings.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  }

  function applyPreference(value: string | null) {
    enabled = value === 'granted';
    if (!useGtm) window[`ga-disable-${id}`] = !enabled;
    setPanel(!enabled && value !== 'denied');
    if (initialized) updateConsent();
    else if (enabled) start();
    if (!enabled && (initialized || value === 'denied')) {
      // A container ID does not identify the GA4 cookie suffix.
      for (const entry of document.cookie.split(';')) {
        const name = entry.trim().split('=')[0];
        if (!/^_ga(?:_[A-Z0-9]+)?$/i.test(name)) continue;
        document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
        document.cookie = `${name}=; Path=/; Max-Age=0; Domain=${location.hostname}; SameSite=Lax`;
      }
    }
  }

  settings.hidden = false;
  settings.addEventListener('click', () => {
    setPanel(panel.hidden);
    if (!panel.hidden) panel.querySelector('button')?.focus();
  });
  panel.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      try { localStorage.setItem(preference, button.value); } catch {}
      applyPreference(button.value);
    });
  });
  window.addEventListener('storage', e => {
    if (e.key === preference || e.key === null) applyPreference(e.newValue);
  });
  let stored: string | null = null;
  try { stored = localStorage.getItem(preference); } catch {}
  applyPreference(stored);
}
