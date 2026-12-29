// 外部リンクに流入元の印を付ける（商品ページのアクセス解析で見分けるため。同じサイト内のリンクには付けない）
document.querySelectorAll('a[data-out]').forEach(a => {
  const u = new URL(a.href);
  if (u.host !== 'www.aizu-syokubura.com') {
    u.searchParams.set('utm_source', 'nishiaizu-miso-lp');
    u.searchParams.set('utm_medium', 'referral');
  }
  a.href = u;
  a.target = '_blank';
  a.rel = 'noopener';
});

// どんぶりの中身
const box = document.querySelector('.ana-bowl');
const pic = box.querySelector('img');
const ring = box.querySelector('.ring');
const btns = [...document.querySelectorAll('.parts button')];
let current = btns[0];
function mark(b) {
  current = b;
  btns.forEach(x => x.setAttribute('aria-pressed', x === b));
  const { x, y, r } = b.dataset;
  ring.style.left = pic.offsetLeft + pic.offsetWidth * x / 100 + 'px';
  ring.style.top = pic.offsetTop + pic.offsetHeight * y / 100 + 'px';
  ring.style.width = pic.offsetWidth * r * 2 / 100 + 'px';
}
btns.forEach(b => b.addEventListener('click', () => mark(b)));
new ResizeObserver(() => mark(current)).observe(pic);

// ヘッダーと下部ボタン
const top_ = document.querySelector('.top'), dock = document.querySelector('.dock');
new IntersectionObserver(([e]) => {
  top_.classList.toggle('on', !e.isIntersecting);
  dock.classList.toggle('on', !e.isIntersecting);
}, { rootMargin: '-70px 0px 0px' }).observe(document.querySelector('.hero'));
