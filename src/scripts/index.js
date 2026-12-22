import { initialCards } from './cards.js';
import { createCard } from './components/card.js';
import { openModalWindow, closeModalWindow, setCloseModalWindowEventListeners } from './components/modal.js';
import { enableValidation, clearValidation } from './components/validation.js';
import { shareCard, readSharedCard } from './components/shareCard.js';

const settings = {
  formSelector: '.popup__form',
  inputSelector: '.popup__input',
  submitButtonSelector: '.popup__button',
  inactiveButtonClass: 'popup__button_disabled',
  inputErrorClass: 'popup__input_type_error',
  errorClass: 'popup__error_visible',
};
const list = document.querySelector('.places__list');
const profileName = document.querySelector('.profile__title');
const profileDescription = document.querySelector('.profile__description');
const profileImage = document.querySelector('.profile__image');
const editPopup = document.querySelector('.popup_type_edit');
const newPopup = document.querySelector('.popup_type_new-card');
const avatarPopup = document.querySelector('.popup_type_edit-avatar');
const imagePopup = document.querySelector('.popup_type_image');
const previewImage = imagePopup.querySelector('.popup__image');
const caption = imagePopup.querySelector('.popup__caption');
const editForm = document.forms['edit-profile'];
const newForm = document.forms['new-place'];
const avatarForm = document.forms['edit-avatar'];
const status = document.querySelector('.share-status');

function preview(data) {
  previewImage.src = data.link;
  previewImage.alt = data.name;
  caption.textContent = data.name;
  openModalWindow(imagePopup);
}

function makeCard(data) {
  return createCard(data, { onPreview: preview, onShare: card => shareCard(card, status) });
}

function openForm(popup, form) {
  clearValidation(form, settings);
  openModalWindow(popup);
}

initialCards.forEach(data => list.append(makeCard(data)));
document.querySelectorAll('.popup').forEach(setCloseModalWindowEventListeners);
enableValidation(settings);

document.querySelector('.profile__edit-button').addEventListener('click', () => {
  editForm.elements['user-name'].value = profileName.textContent;
  editForm.elements['user-description'].value = profileDescription.textContent;
  openForm(editPopup, editForm);
});
document.querySelector('.profile__add-button').addEventListener('click', () => openForm(newPopup, newForm));
profileImage.addEventListener('click', () => openForm(avatarPopup, avatarForm));
profileImage.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    openForm(avatarPopup, avatarForm);
  }
});

editForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!editForm.checkValidity()) return;
  profileName.textContent = editForm.elements['user-name'].value;
  profileDescription.textContent = editForm.elements['user-description'].value;
  closeModalWindow(editPopup);
});

newForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!newForm.checkValidity()) return;
  const data = {
    name: newForm.elements['place-name'].value,
    link: newForm.elements['place-link'].value,
    slug: newForm.elements['place-slug'].value,
  };
  list.prepend(makeCard(data));
  newForm.reset();
  clearValidation(newForm, settings);
  closeModalWindow(newPopup);
});

avatarForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!avatarForm.checkValidity()) return;
  profileImage.style.backgroundImage = `url(${JSON.stringify(avatarForm.elements['user-avatar'].value)})`;
  avatarForm.reset();
  clearValidation(avatarForm, settings);
  closeModalWindow(avatarPopup);
});

const shared = readSharedCard();
if (shared) {
  const existing = initialCards.find(card => card.slug === shared.slug && card.name === shared.name &&
    new URL(card.link, document.baseURI).href === shared.link);
  if (!existing) list.prepend(makeCard(shared));
  preview(existing || shared);
}
