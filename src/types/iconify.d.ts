import type React from 'react';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      // Iconify is a web component; React's attribute typing differs from DOM attributes
      // (e.g. it prefers `className` but the element often uses `class`).
      // Keep it permissive so we can use it ergonomically across the app.
      'iconify-icon': any;
    }
  }
}

export {};

