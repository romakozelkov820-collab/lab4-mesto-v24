export function handleEscUp(event) {
  if (event.key === 'Escape') {
    const popup = document.querySelector('.popup_is-opened');
    if (popup) closeModalWindow(popup);
  }
}

export function openModalWindow(popup) {
  popup.classList.add('popup_is-opened');
  document.addEventListener('keyup', handleEscUp);
}

export function closeModalWindow(popup) {
  popup.classList.remove('popup_is-opened');
  document.removeEventListener('keyup', handleEscUp);
}

export function setCloseModalWindowEventListeners(popup) {
  popup.querySelector('.popup__close').addEventListener('click', () => closeModalWindow(popup));
  popup.addEventListener('click', event => {
    if (event.target === popup) closeModalWindow(popup);
  });
}
