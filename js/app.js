const wa = text => 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(text);
const make = (parent, tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  parent.appendChild(e);
  return e;
};
SHOP.designs.forEach(d => {
  const card = make(document.getElementById('cards'), 'article', 'card');
  const frame = make(card, 'a', 'frame');
  frame.href = d.demo;
  const img = make(frame, 'img');
  img.src = d.shot; img.alt = 'تصميم ' + d.name; img.loading = 'lazy';
  make(card, 'span', 'tag', d.tag);
  make(card, 'h3', '', d.name);
  make(card, 'p', '', d.text);
  if (d.price) make(card, 'strong', 'price', d.price);
  make(card, 'small', '', 'كود الدخول في التجربة: ' + d.code);
  const row = make(card, 'div', 'row');
  const demo = make(row, 'a', 'ghost', 'جرّبه');
  demo.href = d.demo;
  const order = make(row, 'a', 'main', 'اطلبه');
  order.href = 'order.html?design=' + encodeURIComponent(d.name);
});
document.getElementById('contact').href = wa('أهلًا، عايز أعرف أكتر عن مواقع ونس ❤️');
document.getElementById('year').textContent = new Date().getFullYear();
