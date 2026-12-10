import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let cleanups: Array<() => void> = [];
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || location.search.includes('still');
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel) as NodeListOf<T>);

/* ink writes itself on, left to right, like a pen */
function writeOn(els: Element[], { delay = 0, stagger = 0.14, duration = 0.9 } = {}) {
  if (reduce() || !els.length) return;
  return gsap.fromTo(
    els,
    { clipPath: 'inset(-20% 100% -20% 0)', opacity: 1 },
    { clipPath: 'inset(-20% 0% -20% 0)', duration, stagger, delay, ease: 'power2.out', clearProps: 'clipPath' },
  );
}

/* wrap each word in a span so the headline can arrive word by word */
function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return $$('.w', el);
  const walk = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else {
            const outer = document.createElement('span');
            outer.className = 'w';
            outer.style.display = 'inline-block';
            outer.textContent = part;
            frag.appendChild(outer);
          }
        });
        child.replaceWith(frag);
      } else walk(child);
    });
  };
  walk(el);
  el.dataset.splitDone = '1';
  return $$('.w', el);
}

/* accessible tabs with arrow keys; onChange runs after the switch */
function tabs(tabEls: HTMLElement[], panelFor: (t: HTMLElement) => HTMLElement | null, onChange?: (t: HTMLElement, panel: HTMLElement) => void) {
  const select = (tab: HTMLElement, focus = false) => {
    tabEls.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panelFor(t);
      if (p) p.hidden = !on;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const panel = panelFor(tab);
    if (panel && onChange) onChange(tab, panel);
  };
  tabEls.forEach((t, i) => {
    const click = () => t.getAttribute('aria-selected') !== 'true' && select(t);
    const key = (e: KeyboardEvent) => {
      const dir = ['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : ['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 0;
      if (e.key === 'Home') { e.preventDefault(); select(tabEls[0], true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabEls[tabEls.length - 1], true); }
      else if (dir) { e.preventDefault(); select(tabEls[(i + dir + tabEls.length) % tabEls.length], true); }
    };
    t.addEventListener('click', click);
    t.addEventListener('keydown', key);
    cleanups.push(() => { t.removeEventListener('click', click); t.removeEventListener('keydown', key); });
  });
}

function smoothScroll() {
  if (reduce()) return;
  lenis = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: { offset: -88 } });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  cleanups.push(() => { gsap.ticker.remove(raf); lenis?.destroy(); lenis = null; });
}

function chrome() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const bar = document.querySelector<HTMLElement>('[data-mobile-bar]');
  const onScroll = () => {
    const y = window.scrollY;
    if (nav) nav.toggleAttribute('data-scrolled', y > 24);
    if (bar) {
      const nearContact = document.querySelector('#contact')?.getBoundingClientRect().top ?? 9999;
      bar.toggleAttribute('data-show', nearContact > window.innerHeight * 0.6);
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  cleanups.push(() => window.removeEventListener('scroll', onScroll));

  // mobile menu
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const toggle = document.querySelector<HTMLElement>('[data-menu-toggle]');
  if (menu && toggle) {
    const open = () => {
      menu.hidden = false; toggle.setAttribute('aria-expanded', 'true'); lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
      menu.querySelector<HTMLElement>('[data-menu-close]')?.focus();
      if (!reduce()) gsap.from(menu.querySelectorAll('li'), { y: 24, opacity: 0, stagger: 0.06, duration: 0.6, ease: 'expo.out' });
    };
    const close = () => {
      menu.hidden = true; toggle.setAttribute('aria-expanded', 'false'); lenis?.start();
      document.documentElement.style.overflow = '';
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && !menu.hidden && (close(), toggle.focus());
    toggle.addEventListener('click', open);
    menu.querySelector('[data-menu-close]')?.addEventListener('click', close);
    $$('[data-menu-link]', menu).forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', esc);
    cleanups.push(() => { document.removeEventListener('keydown', esc); close(); });
  }
}

function hero() {
  const root = document.querySelector<HTMLElement>('[data-hero]');
  if (!root) return;
  const forEl = root.querySelector<HTMLElement>('[data-chart-for]');
  const cta = root.querySelector<HTMLAnchorElement>('[data-chart-cta]');
  const chips = $$('[data-chip]', root);

  // the action carries the chosen concern and meeting mode into WhatsApp
  const updateCta = () => {
    if (!cta) return;
    const label = root.querySelector<HTMLElement>('[data-chip][aria-selected="true"]')?.dataset.label || '';
    const mode = root.querySelector<HTMLInputElement>('[data-mode]:checked')?.value || 'online';
    const msg = `Hello Dr. Anjana, I would like my own diet chart (${label}), ${mode}. Could we book a consultation?`;
    cta.href = `https://wa.me/${cta.dataset.waNumber}?text=${encodeURIComponent(msg)}`;
  };
  $$<HTMLInputElement>('[data-mode]', root).forEach((r) => r.addEventListener('change', updateCta));
  updateCta();

  tabs(chips, (t) => root.querySelector(`[data-panel="${t.dataset.chip}"]`), (t, panel) => {
    if (forEl) { forEl.textContent = t.dataset.label || ''; writeOn([forEl], { duration: 0.6 }); }
    updateCta();
    writeOn($$('[data-ink]', panel), { delay: 0.25, stagger: 0.1, duration: 0.7 });
  });

  if (reduce()) return;
  const words = splitWords(root.querySelector<HTMLElement>('[data-split]')!);
  if (!chips.length) {
    // inner pages: the letterhead sheet arrives and its headline is set word by word
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(root.querySelector('[data-sheet]'), { y: 60, rotate: -2.5, opacity: 0, duration: 1.2 })
      .from(words, { yPercent: 70, opacity: 0, filter: 'blur(6px)', duration: 1, stagger: 0.07 }, 0.2)
      .from(root.querySelectorAll('.byline, .lede, [data-head-extra]'), { opacity: 0, y: 14, duration: 0.8, stagger: 0.08 }, 0.6);
    cleanups.push(() => tl.kill());
    return;
  }
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('[data-sheet]', { y: 70, rotate: -3, opacity: 0, duration: 1.3 })
    .from(words, { yPercent: 70, opacity: 0, filter: 'blur(6px)', duration: 1, stagger: 0.07 }, 0.25)
    .from(root.querySelectorAll('.lh-name, .lh-place, .for, .chip'), { opacity: 0, y: 12, duration: 0.8, stagger: 0.04 }, 0.7)
    .from(root.querySelector('.margin-photo'), { y: -40, rotate: 9, opacity: 0, duration: 1.2 }, 0.5)
    .from(root.querySelectorAll('.cred, .action > *'), { opacity: 0, y: 16, duration: 0.9, stagger: 0.1 }, 1.0)
    .from(root.querySelector('.stamp'), { scale: 1.8, opacity: 0, duration: 0.5, ease: 'back.out(2)' }, 2.2);
  const first = root.querySelector<HTMLElement>('[data-panel]:not([hidden])');
  const inkTween = first ? writeOn([forEl!, ...$$('[data-ink]', first)], { delay: 1.1, stagger: 0.16 }) : undefined;
  cleanups.push(() => { tl.kill(); inkTween?.kill(); });
}

function scrollMotion() {
  if (reduce()) return;
  $$('[data-parallax]').forEach((el) => {
    const f = parseFloat(el.dataset.parallax || '0.06');
    gsap.to(el, { yPercent: -f * 100, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, { y: 60, rotate: 1.5, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });

  $$('section h2').forEach((h) => {
    if (h.closest('[data-hero]')) return;
    gsap.from(h, { clipPath: 'inset(0 0 100% 0)', y: 30, duration: 1.1, ease: 'expo.out', clearProps: 'clipPath', scrollTrigger: { trigger: h, start: 'top 88%' } });
  });

  // the consultation: each question is written as it reaches the reading line
  $$('[data-ink-scroll]').forEach((q) => {
    gsap.fromTo(q, { clipPath: 'inset(-20% 100% -20% 0)' }, {
      clipPath: 'inset(-20% 0% -20% 0)', duration: 1.2, ease: 'power2.out', clearProps: 'clipPath',
      scrollTrigger: { trigger: q, start: 'top 75%' },
    });
  });
  $$('[data-turn]').forEach((turn) => {
    gsap.from(turn.querySelector('.a'), { opacity: 0, x: 24, duration: 1, ease: 'expo.out', delay: 0.4, scrollTrigger: { trigger: turn, start: 'top 75%' } });
  });

  // helix draws as you read the gene section
  $$<SVGPathElement>('[data-draw] .strand').forEach((p) => {
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, {
      strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '#gene-test', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
    });
  });
  $$('[data-draw] .rung').forEach((r, i, all) => {
    gsap.from(r, { opacity: 0, scaleX: 0, transformOrigin: '50% 50%', ease: 'none', scrollTrigger: {
      trigger: '#gene-test', start: `top+=${(i / all.length) * 60}% 70%`, end: `+=80`, scrub: true } });
  });
  $$('.finding').forEach((f, i) => {
    gsap.from(f, { opacity: 0, y: 24, duration: 0.9, delay: (i % 2) * 0.12, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 88%' } });
  });
}

function counters() {
  $$('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count || '0', 10);
    if (reduce()) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 2.2, ease: 'expo.out',
      onUpdate: () => { el.textContent = Math.round(obj.v).toLocaleString('en-IN'); },
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
}

function programmes() {
  const root = document.querySelector<HTMLElement>('[data-tabs]');
  if (!root) return;
  tabs($$('[data-tab]', root), (t) => document.getElementById(t.getAttribute('aria-controls') || ''), (_t, panel) => {
    if (reduce()) return;
    gsap.from(panel.children, { opacity: 0, y: 18, duration: 0.7, stagger: 0.07, ease: 'expo.out' });
  });
}

function carousel() {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;
  const slides = $$('[data-slide]', root);
  const current = root.querySelector('[data-current]');
  let i = 0;
  let busy = false;
  const go = (dir: 1 | -1) => {
    if (busy || slides.length < 2) return;
    const from = slides[i];
    i = (i + dir + slides.length) % slides.length;
    const to = slides[i];
    if (current) current.textContent = String(i + 1);
    if (reduce()) { from.hidden = true; to.hidden = false; return; }
    busy = true;
    to.hidden = false;
    gsap.timeline({ onComplete: () => { from.hidden = true; gsap.set([from, to], { clearProps: 'x,y,opacity,rotate,zIndex' }); busy = false; } })
      .set(to, { zIndex: 1 }).set(from, { zIndex: 2 })
      .to(from, { x: -dir * 140, y: -20, rotate: -dir * 6, opacity: 0, duration: 0.7, ease: 'power3.in' }, 0)
      .from(to, { x: dir * 80, y: 30, rotate: dir * 4, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.35);
  };
  const next = () => go(1);
  const prev = () => go(-1);
  root.querySelector('[data-next]')?.addEventListener('click', next);
  root.querySelector('[data-prev]')?.addEventListener('click', prev);

  let timer: number | undefined;
  const stop = () => window.clearInterval(timer);
  const start = () => { stop(); if (!reduce()) timer = window.setInterval(next, 7000); };
  root.addEventListener('pointerenter', stop);
  root.addEventListener('pointerleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);
  start();
  cleanups.push(stop);
}

function slip() {
  const form = document.querySelector<HTMLFormElement>('[data-slip]');
  if (!form) return;
  const submit = (e: Event) => {
    e.preventDefault();
    const d = new FormData(form);
    const name = String(d.get('name') || '').trim();
    const concern = String(d.get('concern') || '');
    const mode = String(d.get('mode') || '');
    const msg = `Hello Dr. Anjana,${name ? ` this is ${name}.` : ''} I would like to book a consultation (${mode}) for ${concern === 'Something else' ? 'my health goals' : concern}.`;
    window.open(`https://wa.me/${d.get('wa')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };
  form.addEventListener('submit', submit);
  cleanups.push(() => form.removeEventListener('submit', submit));
}

function magnetic() {
  if (reduce() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('[data-magnetic]').forEach((el) => {
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.18, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.5, ease: 'power3.out' });
    };
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    cleanups.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
  });
}

export function initSite() {
  smoothScroll();
  chrome();
  hero();
  scrollMotion();
  counters();
  programmes();
  carousel();
  slip();
  magnetic();
}

document.addEventListener('astro:before-swap', () => {
  cleanups.forEach((fn) => fn());
  cleanups = [];
  ScrollTrigger.getAll().forEach((t) => t.kill());
});
