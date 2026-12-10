(() => {
  const config = window.A34L_SITE || {};
  const embeds = config.music || {};
  const embedMap = {
    soundcloud: embeds.soundcloudEmbed,
    spotify: embeds.spotifyEmbed,
    youtube: embeds.youtubeEmbed
  };

  // Add a provider embed only when its URL has been configured.
  document.querySelectorAll('[data-embed]').forEach((slot) => {
    const src = embedMap[slot.dataset.embed];
    if (!src) return;

    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = `${slot.dataset.embed} music player`;
    iframe.loading = 'lazy';
    iframe.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allowFullscreen = true;
    slot.replaceChildren(iframe);
    slot.classList.add('is-embed');
  });

  // Decorative waveform: generated locally, no audio or fabricated track data.
  const waveform = document.querySelector('.waveform');
  if (waveform) {
    const heights = [20, 34, 24, 47, 31, 56, 38, 68, 42, 59, 29, 48, 73, 42, 62, 33, 54, 80, 46, 67, 37, 57, 27, 44, 71, 35, 61, 43, 76, 52, 31, 66, 39, 58, 24, 48, 72, 34, 56, 28, 63, 40, 78, 50, 33, 60, 25, 45, 70, 38, 55, 30, 66, 43, 77, 51, 36, 61, 26, 47, 72, 39, 57, 31, 69, 46, 80, 54, 34, 62, 27, 49, 74, 40, 59, 33, 67, 44, 78, 52, 30, 63, 37, 56, 25, 47, 72, 41, 60, 35, 68, 45, 79, 53];
    heights.forEach((height, index) => {
      const bar = document.createElement('span');
      bar.style.setProperty('--h', `${height}%`);
      bar.style.setProperty('--o', `${0.36 + ((index * 7) % 60) / 100}`);
      bar.style.setProperty('--duration', `${0.55 + (index % 7) * 0.1}s`);
      bar.style.setProperty('--delay', `${(index % 11) * -0.13}s`);
      waveform.appendChild(bar);
    });
  }

  // Responsive navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const expanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!expanded));
      menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
      mobileNav.hidden = expanded;
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation');
        mobileNav.hidden = true;
      });
    });
  }

  // Reveal sections as they enter the viewport; show content immediately when reduced motion is requested.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Small pointer parallax on desktop only.
  const hero = document.querySelector('.hero');
  const heroImage = document.querySelector('.hero-image');
  if (hero && heroImage && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    hero.addEventListener('pointermove', (event) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      heroImage.style.backgroundPosition = `calc(50% + ${x * -12}px) calc(45% + ${y * -9}px)`;
    });
    hero.addEventListener('pointerleave', () => {
      heroImage.style.backgroundPosition = '';
    });
  }

  // Booking form uses the visitor's email client; no details are sent to a third-party service.
  const bookingForm = document.querySelector('#booking-form');
  const formNote = document.querySelector('#form-note');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!bookingForm.reportValidity()) return;

      const formData = new FormData(bookingForm);
      const value = (key) => String(formData.get(key) || '').trim();
      const name = value('name');
      const email = value('email');
      const subject = `A34L booking enquiry — ${name}`;
      const body = [
        'A34L BOOKING ENQUIRY',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Event date: ${value('date') || 'Not specified'}`,
        `Venue / location: ${value('venue') || 'Not specified'}`,
        `Event type: ${value('eventType') || 'Not specified'}`,
        '',
        'Message:',
        value('message')
      ].join('\n');
      const recipient = (config.artist && config.artist.email) || 'a34lmusic@gmail.com';
      const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (formNote) formNote.textContent = 'YOUR EMAIL APP IS OPENING WITH THE ENQUIRY DETAILS.';
      window.location.href = mailto;
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
