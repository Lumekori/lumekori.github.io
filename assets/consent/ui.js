import { KEY, OPTIONAL, choices, read, save, serviceGate } from './state.js';
import { services } from './services.js';

const translations = {
  es: {
    title: 'Tus preferencias de cookies',
    intro: 'Lo necesario está siempre activo. Tú decides si permites las categorías opcionales.',
    manage: 'Preferencias de cookies', settings: 'Configurar', policy: 'Política de privacidad',
    accept: 'Aceptar todas', reject: 'Rechazar opcionales', save: 'Guardar preferencias', close: 'Cerrar',
    saved: 'Preferencias de cookies guardadas.', temporary: 'Tus preferencias se aplicaron en esta página, pero el navegador no permitió guardarlas.',
    categories: {
      necessary: ['Necesarias', 'Permiten que el sitio funcione y protegen funciones como el inicio de sesión.'],
      preferences: ['Preferencias', 'Recuerdan configuraciones opcionales para personalizar tu experiencia.'],
      analytics: ['Analítica', 'Permite medir cómo se usa el sitio.'],
      advertising: ['Publicidad', 'Permite personalizar anuncios o medir campañas.'],
    },
  },
  en: {
    title: 'Your cookie preferences',
    intro: 'Essential features are always on. You decide whether to allow optional categories.',
    manage: 'Cookie preferences', settings: 'Customize', policy: 'Privacy policy',
    accept: 'Accept all', reject: 'Reject optional', save: 'Save preferences', close: 'Close',
    saved: 'Cookie preferences saved.', temporary: 'Your choices apply on this page, but your browser did not let us save them.',
    categories: {
      necessary: ['Necessary', 'Keep the site working and protect features such as sign-in.'],
      preferences: ['Preferences', 'Remember optional settings to personalize your experience.'],
      analytics: ['Analytics', 'Measure how people use the site.'],
      advertising: ['Advertising', 'Personalize ads or measure campaigns.'],
    },
  },
};

const footer = document.querySelector('.preview-meta');
if (footer) init(footer);

function init(footer) {
  const es = document.documentElement.lang.toLowerCase().startsWith('es');
  const t = translations[es ? 'es' : 'en'];
  const apply = serviceGate(services);
  let selection = read();
  let restoreFocus;
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const btn = (text, click, kind = 'quiet') => {
    const node = el('button', 'lmk-consent-button ' + kind, text);
    node.type = 'button';
    node.addEventListener('click', click);
    return node;
  };
  const policyLink = () => {
    const node = el('a', 'lmk-consent-policy', t.policy);
    node.href = es ? '/es/privacy/' : '/privacy/';
    return node;
  };
  const title = (id) => {
    const node = el('h2', 'lmk-consent-title', t.title);
    node.id = id;
    return node;
  };
  const notice = el('aside', 'lmk-consent-notice');
  notice.setAttribute('aria-labelledby', 'lmk-consent-notice-title');
  const dialog = el('dialog', 'lmk-consent-dialog');
  dialog.setAttribute('aria-labelledby', 'lmk-consent-dialog-title');
  const status = el('span', 'lmk-consent-status');
  status.setAttribute('role', 'status');
  const manage = btn(t.manage, open);
  manage.setAttribute('aria-haspopup', 'dialog');
  const checks = {};

  function render() { notice.hidden = selection !== null; }
  function open(event) {
    if (!dialog.showModal || dialog.open) return;
    restoreFocus = event.currentTarget;
    for (const category of OPTIONAL) checks[category].checked = selection?.[category] === true;
    dialog.showModal();
  }
  function choose(next) {
    selection = choices(next);
    const persisted = save(selection);
    apply(selection);
    render();
    if (dialog.open) dialog.close();
    else manage.focus({preventScroll: true});
    status.textContent = persisted ? t.saved : t.temporary;
  }
  function decisions() {
    const actions = el('div', 'lmk-consent-actions');
    actions.append(
      btn(t.reject, () => choose(), 'decision'),
      btn(t.accept, () => choose(Object.fromEntries(OPTIONAL.map(key => [key, true]))), 'decision'),
    );
    return actions;
  }

  const noticeActions = decisions();
  noticeActions.append(btn(t.settings, open));
  notice.append(title('lmk-consent-notice-title'), el('p', 'lmk-consent-intro', t.intro),
    noticeActions, policyLink());
  const close = btn(t.close, () => dialog.close());
  close.autofocus = true;
  const header = el('div', 'lmk-consent-heading');
  header.append(title('lmk-consent-dialog-title'), close);
  const rows = el('div', 'lmk-consent-options');
  for (const [category, [name, description]] of Object.entries(t.categories)) {
    const row = el('label', 'lmk-consent-row');
    const words = el('span', 'lmk-consent-words');
    const info = el('small', '', description);
    info.id = 'lmk-consent-description-' + category;
    words.append(el('strong', '', name), info);
    const input = el('input', '');
    input.type = 'checkbox';
    input.disabled = input.checked = category === 'necessary';
    input.setAttribute('aria-label', name);
    input.setAttribute('aria-describedby', info.id);
    if (category !== 'necessary') checks[category] = input;
    row.append(words, input);
    rows.append(row);
  }
  const dialogActions = decisions();
  dialogActions.append(btn(t.save, () => choose(Object.fromEntries(
    OPTIONAL.map(category => [category, checks[category].checked]),
  ))));
  dialog.append(header, el('p', 'lmk-consent-intro', t.intro), rows, dialogActions, policyLink());
  dialog.addEventListener('close', () => {
    (restoreFocus?.closest('[hidden]') ? manage : restoreFocus)?.focus({preventScroll: true});
  });

  footer.append(manage);
  document.body.append(notice, dialog, status);
  function refresh() {
    selection = read();
    apply(selection);
    render();
  }
  render();
  apply(selection);
  window.addEventListener('storage', event => {
    if (event.key === KEY || event.key === null) refresh();
  });
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
}
