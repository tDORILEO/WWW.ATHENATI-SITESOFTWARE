const WHATSAPP_NUMBER = '5565981294974';

export function buildWhatsAppUrl({ name = '', interest = '', message = '' } = {}) {
  const normalizedName = String(name).trim();
  if (!normalizedName) return null;

  const normalizedInterest = String(interest).trim() || 'Quero melhorar um processo';
  const normalizedMessage = String(message).trim();
  const introduction = [
    `Olá, Athena TI! Me chamo ${normalizedName}.`,
    `Tenho interesse em: ${normalizedInterest}.`
  ].join('\n');
  const text = normalizedMessage ? `${introduction}\n\n${normalizedMessage}` : introduction;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function initSite(documentRef, openWindow) {
  if (!documentRef) return;

  const menuToggle = documentRef.getElementById('menuToggle');
  const menu = documentRef.getElementById('mobileMenu');
  const dialog = documentRef.getElementById('contactDialog');
  const form = documentRef.getElementById('contactForm');
  const closeDialog = documentRef.getElementById('closeDialog');
  const nameField = documentRef.getElementById('name');
  const interestField = documentRef.getElementById('interest');
  const messageField = documentRef.getElementById('message');
  let dialogTrigger = null;

  const setMenuOpen = (open) => {
    if (!menuToggle || !menu) return;
    menu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  menuToggle?.addEventListener('click', () => {
    setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  menu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  documentRef.querySelectorAll('[data-interest]').forEach((button) => {
    button.addEventListener('click', () => {
      if (!dialog || typeof dialog.showModal !== 'function') return;
      dialogTrigger = button;
      if (interestField) interestField.value = button.dataset.interest || interestField.value;
      dialog.showModal();
      nameField?.focus();
    });
  });

  const restoreDialogFocus = () => {
    dialogTrigger?.focus();
    dialogTrigger = null;
  };

  closeDialog?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('close', restoreDialogFocus);
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    const url = buildWhatsAppUrl({
      name: nameField?.value,
      interest: interestField?.value,
      message: messageField?.value
    });

    if (!url) {
      nameField?.focus();
      nameField?.reportValidity();
      return;
    }

    openWindow?.(url, '_blank', 'noopener,noreferrer');
    dialog?.close();
  });
}

if (typeof document !== 'undefined') {
  initSite(document, window.open.bind(window));
}
