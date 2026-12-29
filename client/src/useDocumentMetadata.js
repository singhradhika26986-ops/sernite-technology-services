import { useEffect } from 'react';

export function useDocumentMetadata(title, description) {
  useEffect(() => {
    if (!title) return;
    document.title = title + ' | Sernite';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  }, [title, description]);
}
