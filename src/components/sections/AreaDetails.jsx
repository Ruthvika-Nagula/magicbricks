import SectionTitle from '../SectionTitle'
import Input from '../Input'
import Dropdown from '../Dropdown'

const AreaDetails = ({ formData, onFieldChange, errors }) => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <SectionTitle title="Area Details" subtitle="Capture the area information with the correct unit." />
    <div className="grid gap-4 md:grid-cols-2">
      <Input label="Carpet Area" name="carpetArea" value={formData.area?.carpetArea || ''} onChange={(event) => onFieldChange('area', { ...formData.area, carpetArea: event.target.value })} placeholder="Enter carpet area" error={errors.area?.carpetArea} required />
      <Input label="Built-up Area" name="builtUpArea" value={formData.area?.builtUpArea || ''} onChange={(event) => onFieldChange('area', { ...formData.area, builtUpArea: event.target.value })} placeholder="Enter built-up area" error={errors.area?.builtUpArea} required />
      <Input label="Super Built-up Area" name="superBuiltUpArea" value={formData.area?.superBuiltUpArea || ''} onChange={(event) => onFieldChange('area', { ...formData.area, superBuiltUpArea: event.target.value })} placeholder="Enter super built-up area" error={errors.area?.superBuiltUpArea} />
      <Input label="Plot Area" name="plotArea" value={formData.area?.plotArea || ''} onChange={(event) => onFieldChange('area', { ...formData.area, plotArea: event.target.value })} placeholder="Enter plot area" error={errors.area?.plotArea} />
      <Dropdown label="Unit" name="areaUnit" value={formData.area?.areaUnit || ''} onChange={(event) => onFieldChange('area', { ...formData.area, areaUnit: event.target.value })} options={['Sq.ft', 'Sq.m', 'Acres', 'Hectares']} placeholder="Select unit" error={errors.area?.areaUnit} required />
    </div>
  </section>
)

export default AreaDetails
