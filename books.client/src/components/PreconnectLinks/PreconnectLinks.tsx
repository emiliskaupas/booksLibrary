import React, { useEffect } from 'react';
import { SERVER_URL, OPENLIBRARY_COVERS_URL } from '../../config/config';

const PreconnectLinks: React.FC = () => {
  useEffect(() => {
    // Create preconnect links dynamically
    const links = [
      { href: SERVER_URL, rel: 'preconnect' },
      { href: OPENLIBRARY_COVERS_URL, rel: 'preconnect' },
      { href: SERVER_URL, rel: 'dns-prefetch' },
      { href: OPENLIBRARY_COVERS_URL, rel: 'dns-prefetch' },
    ];

    const createdLinks: HTMLLinkElement[] = [];

    links.forEach(({ href, rel }) => {
      // Check if link already exists
      const existingLink = document.querySelector(`link[rel="${rel}"][href="${href}"]`);
      if (!existingLink) {
        const link = document.createElement('link');
        link.rel = rel;
        link.href = href;
        document.head.appendChild(link);
        createdLinks.push(link);
      }
    });

    // Cleanup function to remove links when component unmounts
    return () => {
      createdLinks.forEach(link => {
        if (link.parentNode) {
          link.parentNode.removeChild(link);
        }
      });
    };
  }, []);

  return null; // This component doesn't render anything visible
};

export default PreconnectLinks;
