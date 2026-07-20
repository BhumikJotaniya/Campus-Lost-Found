const EmptyState = ({ title, message, actionLabel, onAction }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-50 text-2xl">
        🔍
      </div>
      <h3 className="text-lg font-semibold text-navy-900">{title}</h3>
      {message && <p className="max-w-sm text-sm text-navy-600">{message}</p>}
      {actionLabel && onAction && (
        <button onClick={onAction} className="btn-primary mt-2">
          {actionLabel}
        </button>
      )}
    </div>
  );
};

export default EmptyState;
