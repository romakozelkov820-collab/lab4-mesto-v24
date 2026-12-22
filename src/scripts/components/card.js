export function likeCard(button) {
  const liked = button.classList.toggle('card__like-button_is-active');
  button.setAttribute('aria-pressed', String(liked));
}

export function deleteCard(card) {
  card.remove();
}

export function getTemplate() {
  return document.querySelector('#card-template').content.querySelector('.card').cloneNode(true);
}

export function createCard(data, { onPreview, onShare }) {
  const card = getTemplate();
  const image = card.querySelector('.card__image');
  const likeButton = card.querySelector('.card__like-button');
  card.dataset.slug = data.slug;
  image.src = data.link;
  image.alt = data.name;
  image.addEventListener('click', () => onPreview(data));
  card.querySelector('.card__title').textContent = data.name;
  likeButton.addEventListener('click', () => likeCard(likeButton));
  card.querySelector('.card__control-button_type_delete').addEventListener('click', () => deleteCard(card));
  card.querySelector('.card__share-button').addEventListener('click', () => onShare(data));
  return card;
}
