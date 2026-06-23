(() => {
  const header = document.querySelector('[data-header]');
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  const year = document.querySelector('[data-year]');

  if (year) year.textContent = new Date().getFullYear();

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (navToggle && header) {
    navToggle.addEventListener('click', () => {
      header.classList.toggle('is-open');
      const isOpen = header.classList.contains('is-open');
      navToggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });
  }

  if (nav && header) {
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) header.classList.remove('is-open');
    });
  }

  const cards = Array.from(document.querySelectorAll('[data-gallery]'));
  const modal = document.querySelector('[data-modal]');
  const modalImage = document.querySelector('[data-modal-image]');
  const modalCaption = document.querySelector('[data-modal-caption]');
  const closeButton = document.querySelector('[data-modal-close]');
  const prevButton = document.querySelector('[data-modal-prev]');
  const nextButton = document.querySelector('[data-modal-next]');
  let currentIndex = 0;

  const items = cards.map((card) => {
    const img = card.querySelector('img');
    const caption = card.querySelector('span');
    return {
      src: img?.dataset.full || img?.src,
      alt: img?.alt || '',
      caption: caption?.textContent || img?.alt || ''
    };
  });

  const showItem = (index) => {
    if (!modal || !modalImage || !modalCaption || !items.length) return;
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    modalImage.src = item.src;
    modalImage.alt = item.alt;
    modalCaption.textContent = item.caption;
  };

  const openModal = (index) => {
    if (!modal) return;
    showItem(index);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    closeButton?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    if (modalImage) modalImage.src = '';
  };

  cards.forEach((card, index) => card.addEventListener('click', () => openModal(index)));
  closeButton?.addEventListener('click', closeModal);
  prevButton?.addEventListener('click', () => showItem(currentIndex - 1));
  nextButton?.addEventListener('click', () => showItem(currentIndex + 1));
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (!modal?.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') showItem(currentIndex - 1);
    if (event.key === 'ArrowRight') showItem(currentIndex + 1);
  });
})();
