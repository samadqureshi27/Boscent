// ─── Mobile Nav Hamburger ─────────────────────────────
(function() {
  const hamburger = document.querySelector('.nav-hamburger');
  const drawer = document.getElementById('navDrawer');
  const overlay = document.getElementById('navOverlay');
  if (!hamburger || !drawer) return;

  function openNav() {
    drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeNav() {
    drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', function() {
    drawer.classList.contains('open') ? closeNav() : openNav();
  });
  if (overlay) overlay.addEventListener('click', closeNav);
  drawer.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
})();

// ─── Subscription Toggle ───────────────────────────────
document.querySelectorAll('.sub-toggle-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    this.closest('.sub-toggle').querySelectorAll('.sub-toggle-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    this.classList.add('active');
    this.setAttribute('aria-pressed', 'true');
  });
});

// ─── Filter Pills ─────────────────────────────────────
document.querySelectorAll('.filter-pill').forEach(pill => {
  pill.addEventListener('click', function() {
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.product-card[data-category]').forEach(card => {
      card.style.opacity = '1';
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
        card.style.opacity = '1';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ─── FAQ Accordion ────────────────────────────────────
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', function() {
    const item = this.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    item.classList.toggle('open');
    const icon = this.querySelector('.faq-icon');
    const answer = item.querySelector('.faq-a');
    const expanded = !isOpen;
    this.setAttribute('aria-expanded', expanded);
    if (expanded) {
      icon.textContent = '−';
      answer.style.display = 'block';
    } else {
      icon.textContent = '+';
      answer.style.display = 'none';
    }
  });

  q.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
  });
});

// ─── Ingredient Tabs ─────────────────────────────────
document.querySelectorAll('.ing-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.ing-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    this.classList.add('active');
    this.setAttribute('aria-selected', 'true');
    // Switch panels
    const panelId = this.getAttribute('aria-controls');
    document.querySelectorAll('.ing-tab-content').forEach(panel => {
      panel.classList.remove('active');
      panel.hidden = true;
    });
    const target = document.getElementById(panelId);
    if (target) {
      target.classList.add('active');
      target.hidden = false;
    }
  });
});

// ─── Scroll Reveal ────────────────────────────────────
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => {
  if (!el.classList.contains('visible')) {
    observer.observe(el);
  }
});

// ─── Staggered card animation (per section) ──────────
['.product-card', '.benefit-tile', '.how-step', '.review-card', '.bundle-card'].forEach(selector => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });
});
// ─── Email Capture Popup ─────────────────────────────
(function() {
  const popup = document.getElementById('emailPopup');
  if (!popup || sessionStorage.getItem('emailPopupDismissed')) return;
  const closeBtn = popup.querySelector('.email-popup-close');

  function showPopup() {
    popup.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closePopup() {
    popup.classList.remove('open');
    document.body.style.overflow = '';
    sessionStorage.setItem('emailPopupDismissed', '1');
  }

  setTimeout(showPopup, 8000);
  closeBtn.addEventListener('click', closePopup);
  popup.addEventListener('click', function(e) {
    if (e.target === popup) closePopup();
  });
})();

// ─── Cart Drawer ─────────────────────────────────────
(function() {
  const cartBtn = document.querySelector('.nav-cart');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartClose = cartDrawer?.querySelector('.cart-drawer-close');
  if (!cartBtn || !cartDrawer) return;

  function openCart() {
    cartDrawer.classList.add('open');
    if (cartOverlay) cartOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  window.closeCart = function() {
    cartDrawer.classList.remove('open');
    if (cartOverlay) cartOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  cartBtn.addEventListener('click', openCart);
  if (cartClose) cartClose.addEventListener('click', window.closeCart);
  if (cartOverlay) cartOverlay.addEventListener('click', window.closeCart);
})();

// ─── UGC Lightbox ────────────────────────────────────
(function() {
  const lightbox = document.getElementById('ugcLightbox');
  if (!lightbox) return;
  const lbPhoto = lightbox.querySelector('.ugc-lightbox-photo');
  const lbHandle = lightbox.querySelector('.ugc-lightbox-handle');
  const lbStars = lightbox.querySelector('.ugc-lightbox-stars');
  const lbQuote = lightbox.querySelector('.ugc-lightbox-quote');

  document.querySelectorAll('.ugc-card').forEach(card => {
    card.addEventListener('click', function() {
      const emoji = this.querySelector('.ugc-photo')?.textContent.trim() || '📷';
      const handle = this.querySelector('.ugc-handle')?.textContent || '';
      const stars = this.querySelector('.ugc-stars')?.textContent || '';
      const quote = this.querySelector('.ugc-quote')?.textContent || '';
      lbPhoto.textContent = emoji;
      lbHandle.textContent = handle;
      lbStars.textContent = stars;
      lbQuote.textContent = quote;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  lightbox.querySelector('.ugc-lightbox-close').addEventListener('click', closeLb);
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) closeLb();
  });
  function closeLb() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }
})();

// ─── Mobile Sticky CTA Bar ───────────────────────────
(function() {
  const stickyBar = document.getElementById('stickyCta');
  if (!stickyBar) return;
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const obs = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      stickyBar.classList.add('visible');
    } else {
      stickyBar.classList.remove('visible');
    }
  }, { threshold: 0 });
  obs.observe(hero);
})();
