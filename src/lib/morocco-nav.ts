import { getCollection } from 'astro:content';

export const prefix = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/morocco2027`;

export async function moroccoNavItems() {
  const pages = await getCollection('morocco2027');
  return [
    { id: 'home', label: 'Overview', stamp: '', href: `${prefix}/`, description: '' },
    ...pages.sort((a, b) => a.data.order - b.data.order).map(({ slug, data }) => ({
      id: slug,
      label: data.title,
      stamp: String(data.order).padStart(2, '0'),
      description: data.description,
      href: `${prefix}/${slug}/`,
    })),
  ];
}
