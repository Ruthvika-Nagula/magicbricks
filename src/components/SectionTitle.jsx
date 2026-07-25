const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-5">
    <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
  </div>
)

export default SectionTitle
