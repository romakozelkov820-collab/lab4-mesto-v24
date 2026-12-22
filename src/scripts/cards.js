const base = import.meta.env.BASE_URL;
export const initialCards = [
  ['Архыз', 'arkhyz'],
  ['Челябинская область', 'chelyabinsk-oblast'],
  ['Иваново', 'ivanovo'],
  ['Камчатка', 'kamchatka'],
  ['Холмогорский район', 'kholmogorsky-rayon'],
  ['Байкал', 'baikal'],
].map(([name, slug]) => ({ name, slug, link: `${base}photos/${slug}.jpg` }));
