import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import * as itemService from '../services/itemService';
import { getErrorMessage } from '../services/api';
import ItemCard from '../components/ItemCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const BrowseItems = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || '');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || '');

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = async (filters) => {
    setLoading(true);
    setError('');
    try {
      const { items: fetchedItems } = await itemService.getItems(filters);
      setItems(fetchedItems);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Refetch whenever the URL query params change
  useEffect(() => {
    const filters = {
      search: searchParams.get('search') || '',
      type: searchParams.get('type') || '',
      category: searchParams.get('category') || '',
    };
    setSearchInput(filters.search);
    setTypeFilter(filters.type);
    setCategoryFilter(filters.category);
    fetchItems(filters);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const applyFilters = (overrides = {}) => {
    const next = {
      search: searchInput,
      type: typeFilter,
      category: categoryFilter,
      ...overrides,
    };
    const params = {};
    Object.entries(next).forEach(([key, value]) => {
      if (value) params[key] = value;
    });
    setSearchParams(params);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    applyFilters({ search: searchInput });
  };

  const handleTypeChange = (value) => {
    setTypeFilter(value);
    applyFilters({ type: value });
  };

  const handleCategoryChange = (value) => {
    setCategoryFilter(value);
    applyFilters({ category: value });
  };

  const clearFilters = () => {
    setSearchInput('');
    setTypeFilter('');
    setCategoryFilter('');
    setSearchParams({});
  };

  const hasActiveFilters = searchInput || typeFilter || categoryFilter;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold sm:text-3xl">Browse lost &amp; found items</h1>
      <p className="mt-1 text-navy-600">Search and filter to find what you&apos;re looking for.</p>

      <div className="card mt-6 flex flex-col gap-4 p-4 sm:flex-row sm:items-end">
        <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by item title..."
            className="input-field flex-1"
            aria-label="Search items"
          />
          <button type="submit" className="btn-primary shrink-0">
            Search
          </button>
        </form>

        <div className="flex gap-3">
          <select
            value={typeFilter}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="input-field"
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="input-field"
            aria-label="Filter by category"
          >
            <option value="">All categories</option>
            {itemService.CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <button onClick={clearFilters} className="mt-3 text-sm font-medium text-navy-600 hover:underline">
          Clear all filters
        </button>
      )}

      <div className="mt-8">
        {loading && <LoadingSpinner label="Loading items..." />}

        {!loading && error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <EmptyState
            title="No items match your search"
            message="Try a different keyword or clear your filters."
            actionLabel={hasActiveFilters ? 'Clear filters' : undefined}
            onAction={hasActiveFilters ? clearFilters : undefined}
          />
        )}

        {!loading && !error && items.length > 0 && (
          <>
            <p className="mb-4 text-sm text-navy-500">{items.length} item(s) found</p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <ItemCard key={item._id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default BrowseItems;
