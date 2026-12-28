import type { DetailedHTMLProps, HTMLAttributes } from 'react';

declare global {
  interface Window {
    fbq?: (
      action: string,
      eventName: string,
      params?: Record<string, string | number>,
    ) => void;
    _plt?: number;
  }
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'vturb-smartplayer': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

export {};
