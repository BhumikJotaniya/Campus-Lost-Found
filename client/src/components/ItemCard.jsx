import { Link } from 'react-router-dom';

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
};

const truncate = (text, max = 90) => {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max).trim()}…` : text;
};

const ItemCard = ({ item }) => {
  const isLost = item.type === 'Lost';

  return (
    <div className="card flex flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative h-44 w-full bg-slate-100">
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
            <span className="text-sm">No image provided</span>
          </div>
        )}

        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
            isLost ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
          }`}
        >
          {item.type}
        </span>

        {item.status === 'Resolved' && (
          <span className="absolute right-3 top-3 rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold text-white">
            Resolved
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="line-clamp-1 text-base font-semibold text-navy-900">{item.title}</h3>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-navy-500">
          <span className="rounded bg-navy-50 px-2 py-0.5 font-medium text-navy-700">
            {item.category}
          </span>
          <span>📍 {item.location}</span>
          <span>🗓 {formatDate(item.date)}</span>
        </div>

        <p className="text-sm text-navy-600">{truncate(item.description)}</p>

        <Link to={`/items/${item._id}`} className="btn-secondary mt-auto w-full text-sm">
          View details
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;
