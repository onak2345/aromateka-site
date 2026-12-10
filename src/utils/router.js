import { useEffect, useState } from 'react';

// Простой маршрутизатор на hash (#/catalog), работает на GitHub Pages без настроек сервера.
function parse() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const parts = raw.split('/').filter(Boolean);
  return { name: parts[0] || 'home', param: parts[1] || null };
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const onChange = () => setRoute(parse());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
