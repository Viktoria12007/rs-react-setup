import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout.tsx';
import About from '../pages/About.tsx';
import NotFoundPage from '../pages/NotFoundPage.tsx';
import CharacterCatalog from '../pages/CharacterCatalog.tsx';
import DetailView from '../pages/DetailView.tsx';
import { charactersLoader, characterURL, getDetail } from '../api/api.ts';
import ErrorBoundary from '../components/ErrorBoundary.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        path: '/about',
        Component: About,
      },
      {
        index: true,
        loader: ({ request }) => charactersLoader(request),
        Component: CharacterCatalog,
        ErrorBoundary,
      },
      {
        path: '/characters',
        loader: ({ request }) => charactersLoader(request),
        Component: CharacterCatalog,
        ErrorBoundary,
      },
      {
        path: '/characters/:characterId',
        loader: ({ request, params }) =>
          getDetail(characterURL(Number(params.characterId)), request.signal),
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
