const { ipcRenderer } = require('electron');
import { addItem } from './items.js';

const showModal = document.querySelector('#header-show-modal');
const headerSearch = document.querySelector('#header-search');
const mainNoItems = document.querySelector('#main-no-items');
const mainItems = document.querySelector('#main-items');
const modal = document.querySelector('.modal');
const modalURL = document.querySelector('#modal-url');
const modalAdd = document.querySelector('#modal-add');
const closeModalBtn = document.querySelector('#modal-cancel');

headerSearch.addEventListener('keyup', e => {
  Array.from(document.getElementsByClassName('main-items-item')).forEach(item => {
    if (item.innerText.toLowerCase().includes(headerSearch.value)) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
});

showModal.addEventListener('click', () => {
  modal.style.display = 'flex';
  modalURL.focus();
});

closeModalBtn.addEventListener('click', () => {
  closeModal();
});

modalAdd.addEventListener('click', () => {
  handleURLAdd();
});

modalURL.addEventListener('keyup', e => {
  if (e.key === 'Enter') {
    handleURLAdd();
  }
});

function closeModal() {
  modal.style.display = 'none';
  modalURL.value = '';
}

function handleURLAdd() {
  const url = modalURL.value;
  ipcRenderer.send('new-item', url);
  toggleButtons();
}

function toggleButtons() {
  if (modalAdd.disabled === true) {
    modalAdd.disabled = false;
    modalAdd.style.opacity = 1;
    modalAdd.innerText = 'Add';
    closeModalBtn.style.display = 'inline';
  } else {
    modalAdd.disabled = true;
    modalAdd.style.opacity = 0.5;
    modalAdd.innerText = 'Adding...';
    closeModalBtn.style.display = 'none';
  }
}

ipcRenderer.on('new-item-success', (e, item) => {
  console.log('🚀 ~ item:', item);
  addItem(item, true);
  toggleButtons();
  closeModal();
});

ipcRenderer.on('menu-show-modal', e => {
  showModal.click();
});
