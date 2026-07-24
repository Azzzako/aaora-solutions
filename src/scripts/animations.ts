import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion) {
  const fadeEls = document.querySelectorAll<HTMLElement>("[data-animate='fade']");
  fadeEls.forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  const staggerGroups = document.querySelectorAll<HTMLElement>("[data-animate='stagger']");
  staggerGroups.forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>(':scope > *');
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: { trigger: group, start: 'top 80%' },
    });
  });

  const splitLines = document.querySelectorAll<HTMLElement>("[data-animate='split']");
  splitLines.forEach((el) => {
    const wrapTextNodes = (root: HTMLElement) => {
      const nodes = Array.from(root.childNodes);
      for (const node of nodes) {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent ?? '';
          const fragment = document.createDocumentFragment();
          for (const char of text) {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.setAttribute('data-animate', 'char');
            fragment.appendChild(span);
          }
          node.parentNode?.replaceChild(fragment, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          wrapTextNodes(node as HTMLElement);
        }
      }
    };

    wrapTextNodes(el);

    gsap.to(el.querySelectorAll('[data-animate="char"]'), {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.025,
    });
  });

  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero) {
    const blobs = hero.querySelectorAll<HTMLElement>('[data-blob]');
    blobs.forEach((blob, i) => {
      gsap.to(blob, {
        yPercent: i % 2 === 0 ? -20 : 20,
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
  }

  const pin = document.querySelector<HTMLElement>('[data-pin]');
  if (pin) {
    ScrollTrigger.create({
      trigger: pin,
      start: 'top top+=80',
      end: '+=400',
      pin: true,
      scrub: 0.8,
    });
  }

  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (nav) {
    ScrollTrigger.create({
      start: 80,
      end: 99999,
      onEnter: () => nav.classList.add('nav-shrunk'),
      onLeaveBack: () => nav.classList.remove('nav-shrunk'),
    });
  }
}

document.fonts.ready.then(() => ScrollTrigger.refresh());
