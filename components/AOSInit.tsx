"use client";

import { useEffect } from 'react';
import 'aos/dist/aos.css';

export default function AOSInit() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      import('aos').then((AOS) => {
        const aosInstance = (AOS && AOS.default) ? AOS.default : AOS;
        if (aosInstance && typeof aosInstance.init === 'function') {
          aosInstance.init({
            duration: 800,
            easing: 'ease-out-cubic',
            once: false,
            offset: 50,
            delay: 50,
          });
        }
      }).catch((err) => {
        console.warn('AOS initialization skipped on server', err);
      });
    }
  }, []);

  return null;
}
