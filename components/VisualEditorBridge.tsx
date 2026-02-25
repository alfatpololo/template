'use client';

import { useEffect } from 'react';
import { apply } from '@directus/visual-editing';
import { getDirectusEditorUrl, isInVisualEditor } from '@/lib/visual-editor';

/**
 * Nyambungin halaman ini ke Directus Visual Editor.
 * Jalan pas: di-load di iframe Visual Editor, atau URL punya ?visual-editing=true.
 * Element dengan data-directus jadi bisa diklik & diedit di Directus.
 */
export function VisualEditorBridge() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = getDirectusEditorUrl();
    if (!url) return;
    if (!isInVisualEditor()) return;

    let cleanup: (() => void) | undefined;
    apply({ directusUrl: url }).then((api) => {
      if (api?.remove) {
        cleanup = api.remove;
      }
    });

    return () => {
      cleanup?.();
    };
  }, []);

  return null;
}
