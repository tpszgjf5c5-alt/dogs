// 应用逻辑
let currentCat = 'all';

function renderTabs() {
  const nav = document.getElementById('tabs');
  nav.innerHTML = CATEGORIES.map(c =>
    `<button data-k="${c.key}" class="${c.key === currentCat ? 'active' : ''}">${c.icon} ${c.name}</button>`
  ).join('');
  nav.querySelectorAll('button').forEach(b => {
    b.onclick = () => {
      currentCat = b.dataset.k;
      renderTabs();
      renderList();
    };
  });
}

function matchItem(b, kw, size) {
  if (currentCat !== 'all' && b.cat !== currentCat) return false;
  if (size && b.size.indexOf(size) === -1) return false;
  if (!kw) return true;
  const hay = [b.name, b.en, b.size, b.origin, (b.tags || []).join(','), b.desc].join('|').toLowerCase();
  return hay.indexOf(kw.toLowerCase()) !== -1;
}

function renderList() {
  const kw = document.getElementById('q').value.trim();
  const size = document.getElementById('size').value;
  const list = BREEDS.filter(b => matchItem(b, kw, size));
  const main = document.getElementById('list');
  if (!list.length) {
    main.innerHTML = '<div class="empty">🐾 没找到匹配的小可爱，换个关键词试试～</div>';
    return;
  }
  main.innerHTML = list.map((b, i) => `
    <div class="card" data-i="${BREEDS.indexOf(b)}">
      <div class="face">${b.face}</div>
      <h3>${b.name}</h3>
      <div class="en">${b.en}</div>
      <div class="tags">${(b.tags || []).map(t => `<span class="tag">${t}</span>`).join('')}</div>
      <p class="desc">${b.desc}</p>
    </div>
  `).join('');
  main.querySelectorAll('.card').forEach(c => {
    c.onclick = () => openModal(BREEDS[+c.dataset.i]);
  });
}

function openModal(b) {
  const mask = document.getElementById('mask');
  document.getElementById('m-face').textContent = b.face;
  document.getElementById('m-name').textContent = b.name;
  document.getElementById('m-en').textContent = b.en;
  document.getElementById('m-cat').textContent =
    (CATEGORIES.find(c => c.key === b.cat) || {}).name || '-';
  document.getElementById('m-size').textContent = b.size;
  document.getElementById('m-life').textContent = b.life || '-';
  document.getElementById('m-origin').textContent = b.origin || '-';
  document.getElementById('m-desc').textContent = b.desc;
  mask.classList.add('show');
}

function initModal() {
  const mask = document.createElement('div');
  mask.className = 'modal-mask';
  mask.id = 'mask';
  mask.innerHTML = `
    <div class="modal">
      <button class="close" id="m-close">&times;</button>
      <div class="face" id="m-face"></div>
      <h2 id="m-name"></h2>
      <div class="en" id="m-en"></div>
      <div class="row"><b>分类</b><span id="m-cat"></span></div>
      <div class="row"><b>体型</b><span id="m-size"></span></div>
      <div class="row"><b>寿命</b><span id="m-life"></span></div>
      <div class="row"><b>原产地</b><span id="m-origin"></span></div>
      <p class="full" id="m-desc"></p>
    </div>`;
  document.body.appendChild(mask);
  mask.onclick = (e) => {
    if (e.target === mask || e.target.id === 'm-close') mask.classList.remove('show');
  };
}

document.getElementById('ad-left').href = AD_LINK;
document.getElementById('ad-right').href = AD_LINK;
document.getElementById('q').oninput = renderList;
document.getElementById('size').onchange = renderList;
initModal();
renderTabs();
renderList();
