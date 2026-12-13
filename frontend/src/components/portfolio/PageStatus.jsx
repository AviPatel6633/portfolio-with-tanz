import { Link } from 'react-router-dom';

/** Loading / error / not-set-up screens shared by every theme. */
const PageStatus = ({ status, onRetry }) => {
  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950" role="status" aria-live="polite">
        <div className="h-12 w-12 rounded-full border-4 border-neutral-700 border-t-white animate-spin" />
        <span className="sr-only">Loading portfolio…</span>
      </div>
    );
  }

  const isEmpty = status === 'empty';
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-100 p-6">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-bold mb-3">{isEmpty ? 'Portfolio coming soon' : 'Something went wrong'}</h1>
        <p className="text-neutral-400 mb-8">
          {isEmpty
            ? 'This portfolio has not been set up yet. If it is yours, log in to the admin panel and fill in your About section.'
            : 'We could not load this page. Please check your connection and try again.'}
        </p>
        {isEmpty ? (
          <Link to="/admin/login" className="inline-block rounded-lg bg-white text-black px-6 py-3 font-semibold hover:bg-neutral-200">
            Go to admin
          </Link>
        ) : (
          <button onClick={onRetry} className="rounded-lg bg-white text-black px-6 py-3 font-semibold hover:bg-neutral-200">
            Try again
          </button>
        )}
      </div>
    </div>
  );
};

export default PageStatus;
