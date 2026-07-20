import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as itemService from '../services/itemService';
import { getErrorMessage } from '../services/api';
import ItemCard from '../components/ItemCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadRecentItems = async () => {
      try {
        const { items } = await itemService.getItems();
        setRecentItems(items.slice(0, 6));
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    loadRecentItems();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = searchTerm.trim() ? `?search=${encodeURIComponent(searchTerm.trim())}` : '';
    navigate(`/browse${params}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-800">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <h1 className="font-display text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
            Lost something? Found something?
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-navy-100 sm:text-lg">
            Campus Lost &amp; Found connects students who&apos;ve misplaced their belongings with
            students who&apos;ve found them. Report an item in minutes.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/report" state={{ type: 'Lost' }} className="btn-gold w-full sm:w-auto">
              Report lost item
            </Link>
            <Link
              to="/report"
              state={{ type: 'Found' }}
              className="w-full rounded-lg border-2 border-white px-5 py-2.5 text-center font-semibold text-white transition-colors hover:bg-white hover:text-navy-800 sm:w-auto"
            >
              Report found item
            </Link>
          </div>

          <form onSubmit={handleSearchSubmit} className="mx-auto mt-10 flex max-w-xl gap-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by item name, e.g. 'blue backpack'"
              className="input-field flex-1"
              aria-label="Search items"
            />
            <button type="submit" className="btn-gold shrink-0">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Recent items */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold sm:text-2xl">Recently reported items</h2>
          <Link to="/browse" className="text-sm font-semibold text-navy-700 hover:underline">
            Browse all →
          </Link>
        </div>

        {loading && <LoadingSpinner label="Loading recent items..." />}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && recentItems.length === 0 && (
          <EmptyState
            title="No items reported yet"
            message="Be the first to report a lost or found item on campus."
            actionLabel="Report an item"
            onAction={() => navigate('/report')}
          />
        )}

        {!loading && !error && recentItems.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recentItems.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
