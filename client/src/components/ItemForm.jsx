import { useState } from 'react';
import { CATEGORIES } from '../services/itemService';

const emptyErrors = {};

const ItemForm = ({ initialValues, onSubmit, submitLabel = 'Submit', submitting = false }) => {
  const [values, setValues] = useState({
    title: '',
    type: 'Lost',
    category: CATEGORIES[0],
    description: '',
    location: '',
    date: new Date().toISOString().slice(0, 10),
    contactInfo: '',
    imageUrl: '',
    ...initialValues,
  });
  const [errors, setErrors] = useState(emptyErrors);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!values.title.trim()) newErrors.title = 'Please enter a title for the item';
    if (!values.description.trim()) newErrors.description = 'Please add a short description';
    if (!values.location.trim()) newErrors.location = 'Please enter where it was lost or found';
    if (!values.date) newErrors.date = 'Please select a date';
    if (!values.contactInfo.trim()) newErrors.contactInfo = 'Please provide a way to be contacted';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label className="label-text" htmlFor="title">
          Item title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          placeholder="e.g. Blue Jansport backpack"
          className="input-field"
        />
        {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <span className="label-text">Status</span>
          <div className="flex gap-3">
            {['Lost', 'Found'].map((option) => (
              <label
                key={option}
                className={`flex-1 cursor-pointer rounded-lg border-2 px-4 py-2.5 text-center text-sm font-semibold transition-colors ${
                  values.type === option
                    ? 'border-navy-800 bg-navy-800 text-white'
                    : 'border-slate-300 text-navy-700 hover:border-navy-400'
                }`}
              >
                <input
                  type="radio"
                  name="type"
                  value={option}
                  checked={values.type === option}
                  onChange={handleChange}
                  className="sr-only"
                />
                {option}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="label-text" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            name="category"
            value={values.category}
            onChange={handleChange}
            className="input-field"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="label-text" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={values.description}
          onChange={handleChange}
          placeholder="Include distinguishing details like color, brand, or contents"
          className="input-field"
        />
        {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-text" htmlFor="location">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={values.location}
            onChange={handleChange}
            placeholder="e.g. Library, 2nd floor"
            className="input-field"
          />
          {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location}</p>}
        </div>

        <div>
          <label className="label-text" htmlFor="date">
            Date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            value={values.date ? String(values.date).slice(0, 10) : ''}
            onChange={handleChange}
            className="input-field"
          />
          {errors.date && <p className="mt-1 text-sm text-red-600">{errors.date}</p>}
        </div>
      </div>

      <div>
        <label className="label-text" htmlFor="contactInfo">
          Contact information
        </label>
        <input
          id="contactInfo"
          name="contactInfo"
          type="text"
          value={values.contactInfo}
          onChange={handleChange}
          placeholder="Email or phone number where you can be reached"
          className="input-field"
        />
        {errors.contactInfo && <p className="mt-1 text-sm text-red-600">{errors.contactInfo}</p>}
      </div>

      <div>
        <label className="label-text" htmlFor="imageUrl">
          Image URL <span className="font-normal text-navy-400">(optional)</span>
        </label>
        <input
          id="imageUrl"
          name="imageUrl"
          type="url"
          value={values.imageUrl}
          onChange={handleChange}
          placeholder="https://example.com/photo.jpg"
          className="input-field"
        />
      </div>

      <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
        {submitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

export default ItemForm;
