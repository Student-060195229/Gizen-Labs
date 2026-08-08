import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  path?: string;
  image?: string;
  type?: string;
  schema?: Record<string, any>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = 'Jasa Website, Jasa Website Murah, Jasa Website Terbaik, jasa website untuk bisnis, jasa website portofolio, jasa pembuatan website, jasa buat website, software house indonesia, Gizen Labs',
  path = '',
  image = 'https://lh3.googleusercontent.com/d/1t-6fwei0TZvq0F0tyNO39y1vmXpeLIb_',
  type = 'website',
  schema,
}) => {
  const schemaString = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    // 1. Update Title
    const fullTitle = title.includes('Gizen Labs') ? title : `${title} | Gizen Labs`;
    document.title = fullTitle;

    // Helper to set or create meta tag
    const setMetaTag = (attr: 'name' | 'property', key: string, value: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    const imageUrl = image.startsWith('http') ? image : `https://gizen.web.id${image.startsWith('/') ? '' : '/'}${image}`;

    // 2. Meta Description & Keywords
    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);

    // 3. Canonical URL
    const canonicalUrl = `https://gizen.web.id${path}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // 4. OpenGraph Meta Tags
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', imageUrl);
    setMetaTag('property', 'og:image:secure_url', imageUrl);
    setMetaTag('property', 'og:image:width', '1200');
    setMetaTag('property', 'og:image:height', '630');
    setMetaTag('property', 'og:image:type', 'image/png');
    setMetaTag('property', 'og:image:alt', 'Gizen Labs - Enterprise Software Engineering & Digital Transformation');
    setMetaTag('property', 'og:type', type);
    setMetaTag('property', 'og:site_name', 'Gizen Labs');
    setMetaTag('property', 'og:locale', 'id_ID');

    // 5. Twitter Card Meta Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);
    setMetaTag('name', 'twitter:image', imageUrl);
    setMetaTag('name', 'twitter:site', '@gizenlabs');
    setMetaTag('name', 'twitter:creator', '@gizenlabs');

    // 6. JSON-LD Dynamic Schema Injection
    let scriptTag = document.getElementById('dynamic-json-ld');
    if (schemaString) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'dynamic-json-ld';
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = schemaString;
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, keywords, path, image, type, schemaString]);

  return null;
};
