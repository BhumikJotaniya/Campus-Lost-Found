import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import * as itemService from '../services/itemService';
import { getErrorMessage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { useNotification } from '../context/NotificationContext';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const MyPosts = () => {
  const navigate = useNavigate();
  const { notifySuccess, notifyError } = useNotification();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busyId, setBusyId] = useState(null);

  const loadMyPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const { items: myItems } = await itemService.getMyPosts();
      setItems(myItems);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyPosts();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this post? This cannot be undone.')) return;
    setBusyId(id);
    try {
      await itemService.deleteItem(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      notifySuccess('Item deleted');
    } catch (err) {
      notifyError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleResolved = async (item) => {
    setBusyId(item._id);
    try {
      const nextStatus = item.status === 'Resolved' ? 'Active' : 'Resolved';
      const { item: updated } = await itemService.updateItem(item._id, { status: nextStatus });
      setItems((prev) => prev.map((i) => (i._id === updated._id ? updated : i)));
      notifySuccess(`Marked as ${nextStatus.toLowerCase()}`);
    } catch (err) {
      notifyError(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">My posts</h1>
          <p className="mt-1 text-navy-600">Manage the items you&apos;ve reported.</p>
        </div>
        <Link to="/report" className="btn-primary">
          Report new item
        </Link>
      </div>

      <div className="mt-8">
        {loading && <LoadingSpinner label="Loading your posts..." />}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <EmptyState
            title="You haven't reported any items yet"
            message="Report a lost or found item to see it listed here."
            actionLabel="Report an item"
            onAction={() => navigate('/report')}
          />
        )}

        {!loading && !error && items.length > 0 && (
          <div className="space-y-4">
            {items.map((item) => {
              const isLost = item.type === 'Lost';
              const isBusy = busyId === item._id;

              return (
                <div key={item._id} className="card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                  <div className="h-20 w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:w-28">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          isLost ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-xs font-semibold text-navy-700">
                        {item.category}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          item.status === 'Resolved'
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-gold-100 text-gold-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <Link to={`/items/${item._id}`} className="mt-1 block truncate font-semibold text-navy-900 hover:underline">
                      {item.title}
                    </Link>
                    <p className="text-sm text-navy-500">
                      📍 {item.location} · 🗓 {formatDate(item.date)}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2">
                    <button
                      onClick={() => handleToggleResolved(item)}
                      disabled={isBusy}
                      className="btn-secondary px-3 py-1.5 text-sm"
                    >
                      {item.status === 'Resolved' ? 'Mark active' : 'Mark resolved'}
                    </button>
                    <Link to={`/edit/${item._id}`} className="btn-secondary px-3 py-1.5 text-sm">
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(item._id)}
                      disabled={isBusy}
                      className="btn-danger px-3 py-1.5 text-sm"
                    >
                      {isBusy ? '...' : 'Delete'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyPosts;
