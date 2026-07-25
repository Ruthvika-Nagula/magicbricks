import SectionTitle from '../SectionTitle'
import Input from '../Input'
import Dropdown from '../Dropdown'

const PropertyLocation = ({ formData, onFieldChange, errors }) => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <SectionTitle title="Location" subtitle="Share the address and locality details for the property." />
    <div className="grid gap-4 md:grid-cols-2">
      <Input label="City" name="city" value={formData.city || ''} onChange={(event) => onFieldChange('city', event.target.value)} placeholder="Enter city" error={errors.city} required />
      <Input label="Locality" name="locality" value={formData.locality || ''} onChange={(event) => onFieldChange('locality', event.target.value)} placeholder="Enter locality" error={errors.locality} required />
      <Dropdown label="Land Zone" name="landZone" value={formData.landZone || ''} onChange={(event) => onFieldChange('landZone', event.target.value)} options={['Residential', 'Commercial', 'Industrial', 'Mixed Use']} placeholder="Select land zone" error={errors.landZone} required />
      <Input label="Pin Code" name="pincode" value={formData.pincode || ''} onChange={(event) => onFieldChange('pincode', event.target.value)} placeholder="Enter pin code" error={errors.pincode} required />
      <div className="md:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
        Google Maps placeholder for {formData.city || 'selected city'}
      </div>
    </div>
  </section>
)

export default PropertyLocation
