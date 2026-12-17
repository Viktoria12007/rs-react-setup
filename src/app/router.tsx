import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout.tsx';
import About from '../components/About.tsx';
import NotFoundPage from '../pages/NotFoundPage.tsx';
import CharacterCatalog from '../pages/CharacterCatalog.tsx';
import DetailView from '../pages/DetailView.tsx';
import { API_URL, getCharacters } from '../api/api.ts';

const router = createBrowserRouter([
  {
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: About,
      },
      {
        path: '/characters',
        loader: async () => {
          return await getCharacters(API_URL, { page: String(1) });
        },
        Component: CharacterCatalog,
      },
      {
        path: '/characters/:characterId',
        Component: DetailView,
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]);

export default router;
