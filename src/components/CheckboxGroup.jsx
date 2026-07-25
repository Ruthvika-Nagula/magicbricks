const CheckboxGroup = ({ label, options, value, onChange, error }) => (
  <div className="flex flex-col gap-2">
    <span className="text-sm font-medium text-slate-700">{label}</span>
    <div className="flex flex-wrap gap-3">
      {options.map((option) => (
        <label key={option} className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={value.includes(option)}
            onChange={() => onChange(option)}
          />
          <span>{option}</span>
        </label>
      ))}
    </div>
    {error ? <span className="text-xs text-rose-500">{error}</span> : null}
  </div>
)

export default CheckboxGroup
