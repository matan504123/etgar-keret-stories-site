// Robbie's eyes follow the pointer; the ball rolls and he hops when touched. No requests, nothing stored.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);
const boy = $('.boy'), eyes = $('.eyes'), ball = $('.ball');

addEventListener('pointermove', e => {
  const r = boy.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * .25);
  const d = Math.hypot(dx, dy) || 1, far = Math.min(1, d / 160);
  eyes.style.transform = `translate(${dx / d * 3.2 * far}px, ${dy / d * 2.2 * far}px)`;
});

let rolling = false;
ball.addEventListener('click', () => {
  if (rolling || calm) return;
  rolling = true;
  const way = ball.dataset.away ? 0 : 1, r = ball.firstElementChild.clientWidth / 2, far = r * 6.2;
  const how = { duration: 1300, easing: 'cubic-bezier(.15, .7, .3, 1)', fill: 'forwards' };
  ball.animate([{ translate: `${(1 - way) * far}px 0` }, { translate: `${way * far}px 0` }], how).finished.then(() => rolling = false);
  $('.turning').animate([{ rotate: `${(1 - way) * 6.2}rad` }, { rotate: `${way * 6.2}rad` }], how);
  way ? ball.dataset.away = 1 : delete ball.dataset.away;
});

boy.addEventListener('click', () => {
  if (!calm) boy.animate([{ translate: '0 0', scale: '1 .96' }, { translate: '0 -9%', scale: '1 1.02' }, { translate: '0 0', scale: '1 .97' }, { scale: '1' }], { duration: 460, easing: 'ease-in-out' });
});
