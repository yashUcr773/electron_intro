const items = document.querySelector('#main-items');
const storage = JSON.parse(localStorage.getItem('items')) || [];

function save() {
  localStorage.setItem('items', JSON.stringify(storage));
}

export function select(e) {
  document.querySelector('.selected')?.classList.remove('selected');
  e.currentTarget.classList.add('selected');
}

function open(url) {
  console.log(url);
  let win = window.open(
    url,
    '',
    `
    maxWidth=2000,
    maxHeight=2000,
    width=1200,
    height=800,
    backgroundColor=#DEDEDE
    nodeIntegration=0
    contextIsolation=1
    `
  );
}

export function addItem(item, isNew = false) {
  let itemNode = document.createElement('div');
  itemNode.setAttribute('class', 'main-items-item');
  itemNode.innerHTML = `<img src="${item.ss}" alt="${item.title}" id="main-items-item-img" />
  <h2 id="main-items-item-title">${item.title}</h2>`;

  itemNode.setAttribute('data-url', item.url);

  itemNode.addEventListener('click', e => {
    select(e);
  });

  itemNode.addEventListener('dblclick', () => {
    open(item.url);
  });

  items.appendChild(itemNode);
  if (isNew) {
    storage.push(item);
    save();
  }
}

storage.forEach(item => {
  addItem(item);
});
