declare global {
  interface Window {
    dataLayer: IArguments[];
    [key: `ga-disable-${string}`]: boolean;
  }
}

function gtag(..._args: unknown[]) {
  window.dataLayer.push(arguments);
}

export function initAnalytics(panel: HTMLElement) {
  if (navigator.doNotTrack === '1' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return;
  const id = panel.dataset.id!;
  const settings = document.getElementById('analytics-settings')!;
  const preference = 'frani.analytics';
  let enabled = false;
  let initialized = false;

  function start() {
    if (initialized) return;
    initialized = true;
    window.dataLayer ??= [];
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    gtag('js', new Date());
    gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      page_location: location.origin + location.pathname,
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    });
    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    script.async = true;
    document.head.append(script);

    // Send only identifiers supplied by the templates, never field values or link text.
    document.addEventListener('click', ({ target }) => {
      if (!enabled || !(target instanceof Element)) return;
      const el = target.closest<HTMLElement>('[data-event]');
      if (!el) return;
      gtag('event', el.dataset.event, {
        site_language: document.documentElement.lang,
        ui_section: el.closest<HTMLElement>('[data-location]')?.dataset.location,
        ui_label: el.dataset.label,
        ui_state: el.getAttribute('aria-pressed') ?? el.getAttribute('aria-expanded') ?? undefined,
      });
    });
    document.addEventListener('contact:success', () => {
      if (enabled) gtag('event', 'generate_lead', { method: 'contact_form', site_language: document.documentElement.lang });
    });
  }

  function setPanel(open: boolean) {
    settings.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  }

  function applyPreference(value: string | null) {
    enabled = value === 'granted';
    window[`ga-disable-${id}`] = !enabled;
    setPanel(!value);
    if (enabled) start();
    else if (value === 'denied') {
      for (const cookie of ['_ga', `_ga_${id.slice(2)}`]) {
        document.cookie = `${cookie}=; Path=/; Max-Age=0; SameSite=Lax`;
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
    if (e.key === preference) applyPreference(e.newValue);
  });
  let stored: string | null = null;
  try { stored = localStorage.getItem(preference); } catch {}
  applyPreference(stored);
}
