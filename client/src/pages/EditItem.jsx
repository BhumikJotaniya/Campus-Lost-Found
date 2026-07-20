import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import LoadingSpinner from '../components/LoadingSpinner';
import * as itemService from '../services/itemService';
import { getErrorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

const EditItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { notifySuccess, notifyError } = useNotification();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadItem = async () => {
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

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await itemService.updateItem(id, values);
      notifySuccess('Item updated successfully');
      navigate('/my-posts');
    } catch (err) {
      notifyError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Loading item..." />;
  }

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      </div>
    );
  }

  const isOwner = item?.postedBy === user?.id || item?.postedBy?._id === user?.id;

  if (!isOwner) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          You are not authorized to edit this item.
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Edit item</h1>
      <p className="mt-1 text-navy-600">Update the details of your reported item.</p>

      <div className="card mt-6 p-6">
        <ItemForm
          initialValues={item}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
};

export default EditItem;
