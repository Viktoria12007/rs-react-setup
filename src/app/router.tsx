import { createBrowserRouter } from 'react-router';
import RootLayout from '../layouts/RootLayout.tsx';
import About from '../pages/About.tsx';
import NotFoundPage from '../pages/NotFoundPage.tsx';
import CharacterCatalog from '../pages/CharacterCatalog.tsx';
import DetailView from '../pages/DetailView.tsx';
import { charactersLoader, detailLoader } from '../api/api.ts';
import ErrorBoundary from '../components/ErrorBoundary.tsx';

const router = createBrowserRouter(
  [
    {
      path: '/',
      Component: RootLayout,
      children: [
        {
          path: '/about',
          Component: About,
        },
        {
          Component: CharacterCatalog,
          loader: ({ request }) => charactersLoader(request),
          ErrorBoundary,
          children: [
            {
              index: true,
            },
            {
              path: '/characters',
            },
            {
              path: '/characters/:characterId',
              loader: ({ request, params }) => detailLoader(request, params),
              Component: DetailView,
              ErrorBoundary,
            },
          ],
        },
        {
          path: '*',
          Component: NotFoundPage,
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);

export default router;
