const ProgressStepper = ({ steps, activeIndex }) => (
  <div className="mt-4 flex flex-wrap gap-2">
    {steps.map((step, index) => {
      const isActive = index === activeIndex
      const isDone = index < activeIndex

      return (
        <div
          key={step.label}
          className={`flex items-center gap-2 rounded-full border px-3 py-2 text-sm ${isActive ? 'border-red-500 bg-red-50 text-red-700' : isDone ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-slate-200 bg-white text-slate-600'}`}
        >
          <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold ${isActive ? 'bg-red-500 text-white' : isDone ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
            {index + 1}
          </span>
          <span>{step.label}</span>
        </div>
      )
    })}
  </div>
)

export default ProgressStepper
