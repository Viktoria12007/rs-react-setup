import { useLocation } from 'react-router';

export default function useIsCharacterCatalogActive() {
  const { pathname } = useLocation();
  return pathname === '/' || pathname === '/characters' || pathname === '/characters/';
}
