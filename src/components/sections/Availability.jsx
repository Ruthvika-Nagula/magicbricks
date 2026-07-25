import SectionTitle from '../SectionTitle'
import RadioGroup from '../RadioGroup'
import Dropdown from '../Dropdown'
import Input from '../Input'

const Availability = ({ formData, onFieldChange, errors }) => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <SectionTitle title="Availability" subtitle="Share the listing timeline and possession status." />
    <div className="grid gap-4 md:grid-cols-2">
      <div className="md:col-span-2">
        <RadioGroup
          label="Status"
          name="availabilityStatus"
          value={formData.availability?.status || ''}
          onChange={(value) => onFieldChange('availability', { ...formData.availability, status: value })}
          options={['Ready to Move', 'Under Construction']}
          error={errors.availability?.status}
          required
        />
      </div>
      <Dropdown label="Timeline" name="timeline" value={formData.availability?.timeline || ''} onChange={(event) => onFieldChange('availability', { ...formData.availability, timeline: event.target.value })} options={['Immediately', 'Within 3 Months', 'Within 6 Months']} placeholder="Select timeline" error={errors.availability?.timeline} required />
      <Input label="Month" name="month" value={formData.availability?.month || ''} onChange={(event) => onFieldChange('availability', { ...formData.availability, month: event.target.value })} placeholder="Enter month" error={errors.availability?.month} />
      <Input label="Year" name="year" value={formData.availability?.year || ''} onChange={(event) => onFieldChange('availability', { ...formData.availability, year: event.target.value })} placeholder="Enter year" error={errors.availability?.year} />
    </div>
  </section>
)

export default Availability
