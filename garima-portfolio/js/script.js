// Short helpers for selecting elements
const $ = s => document.querySelector(s),
      all = s => document.querySelectorAll(s);

/* ========== Custom cursor ========== */
onmousemove = e => {
  $('#cursor').style.left = e.clientX + 'px';
  $('#cursor').style.top = e.clientY + 'px';
};

/* ========== Scroll progress bar ========== */
onscroll = () =>
  $('#progress').style.width =
    scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%';

/* ========== Scroll-in animation ========== */
const io = new IntersectionObserver(entries =>
  entries.forEach(e => e.isIntersecting && e.target.classList.add('in'))
);
all('.an').forEach(e => io.observe(e));

/* ========== Mobile menu ========== */
$('#menu').onclick = () => $('.links').classList.toggle('open');
all('.links a').forEach(a =>
  a.onclick = () => $('.links').classList.remove('open')
);

/* ========== Publication search and year filter ========== */
function f() {
  let n = 0;
  all('.pub').forEach(p => {
    // Ignore the HTML indentation, so search sees only the content
    const text = p.textContent.replace(/\n\s*/g, '').toLowerCase();
    p.hidden = !(
      text.includes($('#q').value.toLowerCase()) &&
      (!$('#y').value || p.dataset.y == $('#y').value)
    );
    n += !p.hidden;
  });
  $('#n').textContent = n + ' of ' + all('.pub').length + ' listed publications';
}
$('#q').oninput = $('#y').onchange = f;
f();
