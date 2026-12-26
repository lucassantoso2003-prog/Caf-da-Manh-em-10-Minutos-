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

export {};
