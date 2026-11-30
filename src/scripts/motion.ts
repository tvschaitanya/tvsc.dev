import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Home page motion: hero entrance, About note arrow, and the contact illustration. */
export function initMotion() {
  const media = gsap.matchMedia();
  let heroPlayed = false;
  let notePlayed = false;
  let artPlayed = false;

  media.add('(prefers-reduced-motion: no-preference)', () => {
    // Lead with the name; support arrives together, with no delayed interactive controls.
    if (!heroPlayed && window.scrollY <= 100) {
      heroPlayed = true;
      gsap.timeline({defaults:{ease:'power3.out'}})
        .addLabel('introduce',0)
        .from('[data-hero-line]',{y:18,opacity:0,duration:.75,stagger:{amount:.06,ease:'power2.out'},clearProps:'transform,opacity'},'introduce')
        .from('[data-hero-item]',{opacity:0,duration:.55,clearProps:'opacity'},'introduce+=.08');
    }

    const arrow = document.querySelector('[data-about-note-arrow]');
    if (arrow && !notePlayed) {
      gsap.from(arrow, {
        y: 8,
        opacity: 0,
        duration: .45,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {trigger:arrow,start:'top 85%',once:true,onEnter:() => { notePlayed = true; }},
      });
    }

    // Only the bubbles move; the envelope and orbit stay fixed as a stable base.
    const art = document.querySelector<HTMLElement>('[data-contact-art]');
    if (art && !artPlayed) {
      const select = (selector: string) => art.querySelectorAll<SVGElement>(selector);
      gsap.timeline({
        defaults:{duration:.5,ease:'power3.out'},
        scrollTrigger:{trigger:art,start:'top 85%',once:true,onEnter:() => { artPlayed = true; }},
      })
        .addLabel('hello',0)
        .from(select('.hello-bubble'),{y:14,opacity:0,duration:.55},'hello')
        .from(select('.reply-bubble'),{y:8,opacity:0,duration:.4},'hello+=.18')
        .to(select('.reply-dot'),{y:-4,duration:.16,stagger:.065,ease:'sine.out'},.45)
        .to(select('.reply-dot'),{y:0,duration:.2,stagger:.065,ease:'sine.inOut'},.65);
    }
  });

  const cleanup = () => media.revert();
  window.addEventListener('pagehide',cleanup,{once:true});
  if (import.meta.hot) import.meta.hot.dispose(cleanup);
}
