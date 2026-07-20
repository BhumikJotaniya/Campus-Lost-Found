const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-6 text-sm text-navy-600 sm:flex-row sm:justify-between sm:px-6">
        <p>© {year} Campus Lost &amp; Found. Built for students, by students.</p>
        <p className="text-navy-400">Reconnecting people with their belongings, one post at a time.</p>
      </div>
    </footer>
  );
};

export default Footer;
