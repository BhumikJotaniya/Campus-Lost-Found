import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import * as itemService from '../services/itemService';
import { getErrorMessage } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
};

const ItemDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
      setLoading(true);
      setError('');
      try {
        const { item: fetchedItem } = await itemService.getItemById(id);
        setItem(fetchedItem);
      } catch (err) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id]);

  const isOwner =
    isAuthenticated && (item?.postedBy?._id === user?.id || item?.postedBy === user?.id);

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post? This cannot be undone.')) {
      return;
    }
    setDeleting(true);
    try {
      await itemService.deleteItem(id);
      notifySuccess('Item deleted');
      navigate('/my-posts');
    } catch (err) {
      notifyError(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const handleToggleResolved = async () => {
    try {
      const nextStatus = item.status === 'Resolved' ? 'Active' : 'Resolved';
      const { item: updated } = await itemService.updateItem(id, { status: nextStatus });
      setItem(updated);
      notifySuccess(`Marked as ${nextStatus.toLowerCase()}`);
    } catch (err) {
      notifyError(getErrorMessage(err));
    }
  };

  if (loading) return <LoadingSpinner label="Loading item details..." />;

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
        <Link to="/browse" className="mt-4 inline-block text-sm font-semibold text-navy-700 hover:underline">
          ← Back to browse
        </Link>
      </div>
    );
  }

  if (!item) return null;

  const isLost = item.type === 'Lost';

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to="/browse" className="text-sm font-semibold text-navy-700 hover:underline">
        ← Back to browse
      </Link>

      <div className="card mt-4 overflow-hidden">
        <div className="h-64 w-full bg-slate-100 sm:h-80">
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
            <div className="flex h-full w-full items-center justify-center text-slate-400">
              No image provided
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                isLost ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {item.type}
            </span>
            <span className="rounded-full bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700">
              {item.category}
            </span>
            {item.status === 'Resolved' && (
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-semibold text-white">
                Resolved
              </span>
            )}
          </div>

          <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{item.title}</h1>

          <p className="mt-3 whitespace-pre-line text-navy-700">{item.description}</p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-400">
                Location
              </dt>
              <dd className="mt-1 text-navy-800">{item.location}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-400">Date</dt>
              <dd className="mt-1 text-navy-800">{formatDate(item.date)}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-400">
                Posted by
              </dt>
              <dd className="mt-1 text-navy-800">{item.postedBy?.name || 'A student'}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wide text-navy-400">
                Contact
              </dt>
              <dd className="mt-1 font-medium text-navy-800">{item.contactInfo}</dd>
            </div>
          </dl>

          {isOwner && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
              <button onClick={handleToggleResolved} className="btn-secondary text-sm">
                Mark as {item.status === 'Resolved' ? 'active' : 'resolved'}
              </button>
              <Link to={`/edit/${item._id}`} className="btn-secondary text-sm">
                Edit
              </Link>
              <button onClick={handleDelete} disabled={deleting} className="btn-danger text-sm">
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
