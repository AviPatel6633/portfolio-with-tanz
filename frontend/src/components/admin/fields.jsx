// Brutalist form controls shared by every admin page.

const base =
  'w-full border-4 border-black bg-[#e5e5e5] p-3 font-bold outline-none focus:bg-white focus:shadow-[4px_4px_0px_0px_#ff00ff] transition-all disabled:opacity-50';

export const Field = ({ label, hint, error, children, className = '' }) => (
  <div className={className}>
    {label && <label className="block font-bold uppercase mb-2">{label}</label>}
    {children}
    {hint && !error && <p className="mt-1 text-xs font-bold text-gray-500">{hint}</p>}
    {error && <p className="mt-1 text-sm font-bold text-red-600 uppercase">{error}</p>}
  </div>
);

export const TextInput = ({ label, hint, error, className, ...props }) => (
  <Field label={label} hint={hint} error={error} className={className}>
    <input className={base} aria-invalid={Boolean(error)} {...props} />
  </Field>
);

export const TextArea = ({ label, hint, error, className, rows = 4, ...props }) => (
  <Field label={label} hint={hint} error={error} className={className}>
    <textarea rows={rows} className={base} aria-invalid={Boolean(error)} {...props} />
  </Field>
);

export const Select = ({ label, hint, error, className, options, ...props }) => (
  <Field label={label} hint={hint} error={error} className={className}>
    <select className={base} {...props}>
      {options.map((o) => (
        <option key={o.value ?? o} value={o.value ?? o}>
          {o.label ?? o}
        </option>
      ))}
    </select>
  </Field>
);

export const Checkbox = ({ label, className = '', ...props }) => (
  <label className={`flex items-center gap-3 cursor-pointer p-3 border-4 border-black bg-[#e5e5e5] hover:bg-black hover:text-white transition-colors w-fit ${className}`}>
    <input type="checkbox" className="w-6 h-6 accent-[#00ff00]" {...props} />
    <span className="font-black uppercase">{label}</span>
  </label>
);

export const PrimaryButton = ({ children, className = '', ...props }) => (
  <button
    className={`border-4 border-black bg-[#00ff00] px-8 py-3 font-black uppercase hover:bg-black hover:text-[#00ff00] shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all disabled:opacity-50 disabled:pointer-events-none ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const SecondaryButton = ({ children, className = '', ...props }) => (
  <button
    type="button"
    className={`border-4 border-black bg-white hover:bg-red-500 hover:text-white px-8 py-3 font-black uppercase shadow-[4px_4px_0px_0px_#000000] hover:-translate-y-1 transition-all ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const PageHeader = ({ title, subtitle, action, accent = '#ff00ff' }) => (
  <div
    className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10 pl-6 py-2 bg-white border-y-4 border-r-4 border-black"
    style={{ borderLeft: `8px solid ${accent}` }}
  >
    <div>
      <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">{title}</h1>
      {subtitle && <p className="font-bold text-gray-500 text-sm uppercase">{subtitle}</p>}
    </div>
    {action}
  </div>
);

export const Loading = () => <div className="font-mono font-black text-2xl uppercase animate-pulse">Loading_Data...</div>;

export const EmptyState = ({ children }) => (
  <div className="bg-white border-4 border-black p-10 text-center font-black text-xl uppercase shadow-[8px_8px_0px_0px_#000000]">
    {children}
  </div>
);
