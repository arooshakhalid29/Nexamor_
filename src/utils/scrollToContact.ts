export function getStickyHeaderOffset(): number {
  if (typeof document === 'undefined') return 80;
  const header = document.querySelector('header');
  const headerHeight = header ? header.getBoundingClientRect().height : 64;
  return headerHeight + 16;
}

export function focusContactHeading(): void {
  if (typeof document === 'undefined') return;
  const heading = document.getElementById('contact-heading');
  if (!heading) return;
  if (!heading.hasAttribute('tabindex')) {
    heading.setAttribute('tabindex', '-1');
  }
  heading.focus({ preventScroll: true });
}

export function scrollToContactSection(): boolean {
  if (typeof document === 'undefined') return false;
  const target = document.getElementById('contact');
  if (!target) return false;

  const offset = getStickyHeaderOffset();
  const top = Math.max(
    0,
    target.getBoundingClientRect().top + window.scrollY - offset
  );
  const prefersReducedMotion = Boolean(
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );

  if (window.location.hash !== '#contact') {
    window.history.pushState(
      window.history.state,
      '',
      `${window.location.pathname}${window.location.search}#contact`
    );
  }

  window.scrollTo({
    top,
    left: 0,
    behavior: prefersReducedMotion ? 'instant' : 'smooth',
  });

  focusContactHeading();
  return true;
}

export function getDocumentTop(element: HTMLElement): number {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

export function focusBriefNameAfterScroll(
  targetTop: number,
  instant: boolean
): () => void {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {};
  }

  const focusField = () => {
    const input = document.getElementById('brief-name') as HTMLInputElement | null;
    if (input) {
      input.focus({ preventScroll: true });
    }
  };

  if (instant || Math.abs(window.scrollY - targetTop) < 2) {
    const rafId = window.requestAnimationFrame(focusField);
    return () => window.cancelAnimationFrame(rafId);
  }

  let done = false;
  let idleTimer: number | undefined;
  let maxTimer: number | undefined;

  const finish = () => {
    if (done) return;
    done = true;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('scrollend', finish);
    if (idleTimer !== undefined) window.clearTimeout(idleTimer);
    if (maxTimer !== undefined) window.clearTimeout(maxTimer);
    focusField();
  };

  const onScroll = () => {
    if (idleTimer !== undefined) window.clearTimeout(idleTimer);
    idleTimer = window.setTimeout(finish, 120);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('scrollend', finish, { once: true });
  idleTimer = window.setTimeout(finish, 180);
  maxTimer = window.setTimeout(finish, 1100);

  return () => {
    done = true;
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('scrollend', finish);
    if (idleTimer !== undefined) window.clearTimeout(idleTimer);
    if (maxTimer !== undefined) window.clearTimeout(maxTimer);
  };
}

