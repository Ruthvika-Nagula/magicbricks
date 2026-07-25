const RadioGroup = ({ label, name, value, onChange, options, error, required }) => (
  <div className="flex flex-col gap-2">
    <span className="text-sm font-medium text-slate-700">
      {label}
      {required ? <span className="ml-1 text-rose-500">*</span> : null}
    </span>
    <div className="flex flex-wrap gap-3">
      {options.map((option) => {
        const isSelected = value === option
        return (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-sm transition ${isSelected ? 'border-red-500 bg-red-50 text-red-700' : 'border-slate-200 bg-white text-slate-600 hover:border-red-200'}`}
          >
            <input type="radio" name={name} checked={isSelected} onChange={() => onChange(option)} className="accent-red-500" />
            <span>{option}</span>
          </label>
        )
      })}
    </div>
    {error ? <span className="text-xs text-rose-500">{error}</span> : null}
  </div>
)

export default RadioGroup
