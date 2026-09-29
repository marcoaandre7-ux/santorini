import { useEffect, useState } from 'react';

export default function usePresentation(isGarden, setScrolled, setFloatingHidden) {
  const [state, setState] = useState('playing');
  useEffect(() => {
    const hero = document.querySelector('.hero');
    const video = hero.querySelector('video');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let finished = false;
    let frame;
    const finish = () => {
      if (finished) return;
      finished = true;
      video.pause();
      hero.style.setProperty('--hero-media-progress', '1');
      document.documentElement.style.setProperty('--intro-progress', '1');
      document.body.classList.add('is-past-intro');
      hero.classList.add('presentation-complete');
      setState('done');
      cancelAnimationFrame(frame);
    };
    const play = () => {
      if (finished) return;
      video.muted = true;
      video.play().then(() => setState('playing')).catch(() => setState('blocked'));
    };
    const tick = () => {
      if (finished) return;
      const duration = video.duration || 1;
      const progress = video.currentTime / duration;
      hero.style.setProperty('--hero-media-progress', String(progress));
      const intro = Math.min(1, Math.max(0, (video.currentTime - 0.8) / 1.2));
      document.documentElement.style.setProperty('--intro-progress', String(intro));
      document.body.classList.toggle('is-past-intro', intro >= 1);
      frame = requestAnimationFrame(tick);
    };
    const navigateHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const target = id && document.getElementById(id);
      if (target) {
        finish();
        requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
      }
    };
    const update = () => {
      const y = scrollY;
      setScrolled(y > 36);
      const rect = hero.getBoundingClientRect();
      const budget = document.querySelector('.budget').getBoundingClientRect();
      setFloatingHidden(rect.bottom > 0 || (budget.top < innerHeight && budget.bottom > 0));
      document.documentElement.style.setProperty('--page-progress', String(y / Math.max(1, document.documentElement.scrollHeight - innerHeight)));
      // A visitor can scroll past the presentation at any time; never pull them back.
      if (y > 80) finish();
      const sections = [...document.querySelectorAll('main > section[id]')];
      const current = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * 0.4).at(-1);
      document.querySelectorAll('.main-nav a[href^="#"]').forEach(link => {
        if (link.hash === `#${current?.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const visibility = () => { if (document.hidden) video.pause(); else if (!finished) play(); };
    const skip = () => { finish(); document.getElementById('hero-title')?.focus({ preventScroll: true }); };
    hero.addEventListener('presentation-skip', skip);
    hero.addEventListener('presentation-play', play);
    video.addEventListener('ended', finish);
    video.addEventListener('error', finish);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', navigateHash);
    document.addEventListener('visibilitychange', visibility);
    const timeout = setTimeout(finish, 18000);
    if (reduced || location.hash) { finish(); navigateHash(); }
    else { play(); frame = requestAnimationFrame(tick); }
    update();
    return () => {
      clearTimeout(timeout); cancelAnimationFrame(frame); video.pause();
      hero.removeEventListener('presentation-skip', skip);
      hero.removeEventListener('presentation-play', play);
      video.removeEventListener('ended', finish); video.removeEventListener('error', finish);
      window.removeEventListener('scroll', update); window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', navigateHash);
      document.removeEventListener('visibilitychange', visibility);
      document.body.classList.remove('is-past-intro');
      document.documentElement.style.removeProperty('--intro-progress');
    };
  }, [isGarden, setScrolled, setFloatingHidden]);
  return state;
}
