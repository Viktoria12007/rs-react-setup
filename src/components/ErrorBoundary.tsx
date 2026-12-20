import { isRouteErrorResponse, useRouteError } from 'react-router';

export default function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case 404:
        return <h2>Page not found</h2>;

      case 500:
        return <h2>Server error</h2>;

      default:
        return <h2>Error: {error.status}</h2>;
    }
  }

  if (error instanceof Error) {
    console.error(error);

    return (
      <div>
        <h2>Something went wrong. Please try again.</h2>
        <p>{error.message}</p>
      </div>
    );
  }

  return <h2>An unexpected error occurred</h2>;
}
