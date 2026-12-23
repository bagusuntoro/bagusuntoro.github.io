'use strict';

const memories = [...document.querySelectorAll('.memory')];
const filters = [...document.querySelectorAll('.filter')];
const grid = document.querySelector('.photo-grid');
const galleryStatus = document.querySelector('.gallery-status');
let currentPhoto = 0;
let previousFocus = null;

filters.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    let count = 0;
    memories.forEach(memory => {
        memory.hidden = category !== 'all' && memory.dataset.category !== category;
        if (!memory.hidden) count++;
    });
    filters.forEach(filter => {
        const selected = filter === button;
        filter.classList.toggle('active', selected);
        filter.setAttribute('aria-pressed', String(selected));
    });
    grid.classList.toggle('is-filtered', category !== 'all');
    galleryStatus.textContent = `${count} cerita kecil untuk dikenang.`;
}));

const photoDialog = document.querySelector('#photo-dialog');
const letterDialog = document.querySelector('#letter-dialog');
const lightboxImage = document.querySelector('#lightbox-image');

function openDialog(dialog, trigger) {
    previousFocus = trigger;
    dialog.showModal();
    document.body.classList.add('dialog-open');
}

function visiblePhotos() {
    return memories.filter(memory => !memory.hidden);
}

function showPhoto(index) {
    const photos = visiblePhotos();
    currentPhoto = (index + photos.length) % photos.length;
    const photo = photos[currentPhoto];
    lightboxImage.src = photo.dataset.photo;
    lightboxImage.alt = photo.querySelector('img').alt;
    document.querySelector('#lightbox-caption').textContent = photo.dataset.caption;
    document.querySelector('#photo-counter').textContent = `${currentPhoto + 1} / ${photos.length}`;
    document.querySelector('#previous-photo').disabled = photos.length === 1;
    document.querySelector('#next-photo').disabled = photos.length === 1;
}

memories.forEach(memory => memory.addEventListener('click', () => {
    showPhoto(visiblePhotos().indexOf(memory));
    openDialog(photoDialog, memory);
}));
document.querySelector('#previous-photo').addEventListener('click', () => showPhoto(currentPhoto - 1));
document.querySelector('#next-photo').addEventListener('click', () => showPhoto(currentPhoto + 1));
photoDialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') { event.preventDefault(); showPhoto(currentPhoto + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPhoto(currentPhoto - 1); }
});
document.querySelector('#open-letter').addEventListener('click', event => openDialog(letterDialog, event.currentTarget));
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => {
    document.getElementById(button.dataset.close).close();
}));
[photoDialog, letterDialog].forEach(dialog => {
    dialog.addEventListener('close', () => {
        document.body.classList.remove('dialog-open');
        previousFocus?.focus({ preventScroll: true });
    });
    dialog.addEventListener('click', event => {
        const bounds = dialog.getBoundingClientRect();
        if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
    });
});

const messages = [
    'Pelan-pelan juga tetap sampai. Kamu tidak perlu terburu-buru.',
    'Kamu boleh mengambil jeda. Mimpimu tetap ada di sana.',
    'Ada banyak hal baik yang belum kamu temui. Terus berjalan, ya.',
    'Kamu lebih dari daftar tugas yang berhasil kamu selesaikan hari ini.',
    'Semoga hari ini menyisakan satu hal sederhana yang membuatmu tersenyum.',
    'Belajar merawat orang lain itu indah. Dirimu juga pantas mendapat perhatian yang sama.',
    'Tidak perlu menjadi sempurna untuk tetap layak disayangi.'
];
let messageIndex = 0;
document.querySelector('#another-message').addEventListener('click', () => {
    messageIndex = (messageIndex + 1) % messages.length;
    document.querySelector('#kind-message').textContent = messages[messageIndex];
});
