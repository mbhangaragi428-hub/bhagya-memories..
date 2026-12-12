const welcome = document.getElementById('welcome');
const book = document.getElementById('book');
function show(on, off){ off.classList.remove('active'); on.classList.add('active'); window.scrollTo(0,0); }
document.getElementById('openBtn').addEventListener('click', () => show(book, welcome));
['backBtn','backTop'].forEach(id => document.getElementById(id).addEventListener('click', () => show(welcome, book)));

// Floating hearts on the welcome page
const hearts = document.querySelector('.hearts');
for (let i = 0; i < 14; i++) {
  const s = document.createElement('span');
  s.textContent = '❤';
  s.style.left = Math.random() * 100 + '%';
  s.style.fontSize = (12 + Math.random() * 20) + 'px';
  s.style.animationDuration = (9 + Math.random() * 9) + 's';
  s.style.animationDelay = (-Math.random() * 14) + 's';
  hearts.appendChild(s);
}

// Larger photo view
const box = document.getElementById('lightbox');
const boxImg = box.querySelector('img');
document.querySelectorAll('.gallery img, .s-card img, .card-photo').forEach(img => {
  img.addEventListener('click', () => { boxImg.src = img.src; boxImg.alt = img.alt; box.classList.add('open'); box.setAttribute('aria-hidden','false'); });
});
const closeBox = () => { box.classList.remove('open'); box.setAttribute('aria-hidden','true'); };
box.addEventListener('click', closeBox);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeBox(); });

/* CUTE-FX */
(function () {
  var E = ['\u2764\uFE0F','\uD83D\uDC97','\uD83D\uDC95','\u2728','\uD83C\uDF38','\uD83E\uDD8B','\uD83C\uDF37','\uD83E\uDD0D','\uD83C\uDF80','\u2B50'];
  var fx = document.createElement('div');
  fx.id = 'fx';
  document.body.insertBefore(fx, document.body.firstChild);
  for (var i = 0; i < 26; i++) {
    var s = document.createElement('span');
    s.textContent = E[Math.floor(Math.random() * E.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = (14 + Math.random() * 22) + 'px';
    s.style.animationDuration = (12 + Math.random() * 14) + 's';
    s.style.animationDelay = (-Math.random() * 20) + 's';
    s.style.setProperty('--sway', (Math.random() * 60 - 30) + 'px');
    fx.appendChild(s);
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.lightbox')) return;
    var p = document.createElement('span');
    p.className = 'tap-pop';
    p.textContent = E[Math.floor(Math.random() * E.length)];
    p.style.left = (e.clientX - 12) + 'px';
    p.style.top = (e.clientY - 12) + 'px';
    document.body.appendChild(p);
    setTimeout(function () { p.remove(); }, 1100);
  });
})();
