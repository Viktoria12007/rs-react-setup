import { isRouteErrorResponse, useRouteError } from 'react-router';

export default function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    switch (error.status) {
      case 404:
        return <h1>Page not found</h1>;

      case 500:
        return <h1>Server error</h1>;

      default:
        return <h1>Error: {error.status}</h1>;
    }
  }

  if (error instanceof Error) {
    console.error(error);

    return (
      <div>
        <h1>Something went wrong. Please try again.</h1>
        <p>{error.message}</p>
      </div>
    );
  }

  return <h1>An unexpected error occurred</h1>;
}
