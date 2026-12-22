const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const namePattern = /^[a-zA-Zа-яА-ЯёЁ\s-]+$/;

export function getShareLink(card) {
  const url = new URL(window.location.href);
  const image = new URL(card.link, document.baseURI);
  // Data in the fragment lets another browser open a newly created card.
  url.hash = new URLSearchParams({ place: card.slug, name: card.name, image: image.href }).toString();
  return url.href;
}

export async function shareCard(card, status) {
  const link = getShareLink(card);
  try {
    await navigator.clipboard.writeText(link);
    status.textContent = 'Ссылка скопирована';
  } catch {
    status.textContent = `Ссылка для копирования: ${link}`;
  }
}

export function readSharedCard() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const slug = params.get('place');
  const name = params.get('name');
  const link = params.get('image');
  if (!slug || slug.length > 60 || !slugPattern.test(slug) || !name ||
      name.length < 2 || name.length > 30 || !namePattern.test(name) || !link) return null;
  try {
    const url = new URL(link);
    if (!['http:', 'https:'].includes(url.protocol)) return null;
    return { slug, name, link: url.href };
  } catch {
    return null;
  }
}
