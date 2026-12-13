import { useEffect } from 'react';
import { assetUrl } from '../api/axiosClient';

const setMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/** Sets title, description, Open Graph and favicon from site settings + About. */
export const useSeo = (data) => {
  useEffect(() => {
    if (!data?.about) return;
    const { about, settings = {} } = data;
    const title = settings.siteTitle || `${about.name} | ${about.title}`;
    const description = settings.seoDescription || about.bio?.slice(0, 160);
    const image = assetUrl(settings.ogImage || about.avatar);

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:card', image ? 'summary_large_image' : 'summary');

    if (settings.favicon) {
      const link = document.head.querySelector('link[rel="icon"]');
      if (link) link.href = assetUrl(settings.favicon);
    }
  }, [data]);
};
