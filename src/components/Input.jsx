const Input = ({ label, name, value, onChange, type = 'text', placeholder, error, required }) => (
  <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
    <span>
      {label}
      {required ? <span className="ml-1 text-rose-500">*</span> : null}
    </span>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${error ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-red-500'}`}
    />
    {error ? <span className="text-xs text-rose-500">{error}</span> : null}
  </label>
)

export default Input
