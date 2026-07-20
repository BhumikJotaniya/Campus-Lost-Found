import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import * as itemService from '../services/itemService';
import { getErrorMessage } from '../services/api';
import { useNotification } from '../context/NotificationContext';

const ReportItem = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { notifySuccess, notifyError } = useNotification();
  const [submitting, setSubmitting] = useState(false);

  // Home page CTAs can pre-select Lost or Found via router state
  const initialValues = location.state?.type ? { type: location.state.type } : undefined;

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      const { item } = await itemService.createItem(values);
      notifySuccess('Item reported successfully');
      navigate(`/items/${item._id}`);
    } catch (err) {
      notifyError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Report an item</h1>
      <p className="mt-1 text-navy-600">
        Fill in as much detail as you can to help others recognize the item.
      </p>

      <div className="card mt-6 p-6">
        <ItemForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Submit report"
        />
      </div>
    </div>
  );
};

export default ReportItem;
