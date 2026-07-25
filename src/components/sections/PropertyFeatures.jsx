import SectionTitle from '../SectionTitle'
import DynamicRenderer from '../DynamicRenderer'
import { propertyConfig } from '../../data/propertyConfig'

const PropertyFeatures = ({ formData, onFieldChange, onCheckboxChange, errors }) => {
  const normalizedPurpose = formData.purpose === 'Rent / Lease' ? 'Rent' : formData.purpose || 'Sale'
  const propertyType = formData.propertyType || 'Apartment'
  const fields = propertyConfig[normalizedPurpose]?.[propertyType] || []

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <SectionTitle title="Property Features" subtitle="Customize the key attributes based on your selected property type." />
      <div className="mb-5 rounded-2xl border border-red-100 bg-gradient-to-r from-red-50 to-rose-50 px-4 py-3 text-sm text-red-700 shadow-sm">
        <span className="font-semibold">Current selection:</span> {propertyType} • {normalizedPurpose}
      </div>
      {fields.length ? (
        <DynamicRenderer
          fields={fields}
          formData={formData.features || {}}
          onFieldChange={(key, value) => onFieldChange('features', { ...(formData.features || {}), [key]: value })}
          onCheckboxChange={(key, fieldId) => onCheckboxChange('features', fieldId)}
          errors={errors.features || {}}
        />
      ) : (
        <p className="text-sm text-slate-500">Select a property type to reveal more feature fields.</p>
      )}
    </section>
  )
}

export default PropertyFeatures
