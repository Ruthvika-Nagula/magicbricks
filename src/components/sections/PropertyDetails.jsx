import SectionTitle from '../SectionTitle'
import RadioGroup from '../RadioGroup'
import Dropdown from '../Dropdown'
import Input from '../Input'
import { propertyTypeOptions, purposeOptions } from '../../data/propertyConfig'

const PropertyDetails = ({ formData, onFieldChange, errors }) => {
  const selectedPurpose = formData.purpose || 'Sale'
  const availableTypes = propertyTypeOptions[selectedPurpose] || propertyTypeOptions.Sale

  const handlePurposeChange = (value) => {
    onFieldChange('purpose', value)
    if (formData.propertyType && !propertyTypeOptions[value]?.includes(formData.propertyType)) {
      onFieldChange('propertyType', '')
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <SectionTitle title="Property Details" subtitle="Tell us more about the asset you are listing." />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <RadioGroup
            label="Purpose"
            name="purpose"
            value={selectedPurpose}
            onChange={handlePurposeChange}
            options={purposeOptions}
            error={errors.purpose}
            required
          />
        </div>
        <Dropdown
          label="Property Type"
          name="propertyType"
          value={formData.propertyType}
          onChange={(event) => onFieldChange('propertyType', event.target.value)}
          options={availableTypes}
          placeholder="Select property type"
          error={errors.propertyType}
          required
        />
        <Input
          label="Owner Name"
          name="ownerName"
          value={formData.ownerName || ''}
          onChange={(event) => onFieldChange('ownerName', event.target.value)}
          placeholder="Enter owner name"
          error={errors.ownerName}
          required
        />
        <Input
          label="Phone Number"
          name="phone"
          value={formData.phone || ''}
          onChange={(event) => onFieldChange('phone', event.target.value)}
          type="tel"
          placeholder="Enter phone number"
          error={errors.phone}
          required
        />
      </div>
    </section>
  )
}

export default PropertyDetails
