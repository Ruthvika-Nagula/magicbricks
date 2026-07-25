import { useMemo, useState } from 'react'
import { FiCheckCircle } from 'react-icons/fi'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import PropertyDetails from './components/sections/PropertyDetails'
import PropertyLocation from './components/sections/PropertyLocation'
import PropertyFeatures from './components/sections/PropertyFeatures'
import AreaDetails from './components/sections/AreaDetails'
import Availability from './components/sections/Availability'
import PriceDetails from './components/sections/PriceDetails'
import PhotoUpload from './components/sections/PhotoUpload'
import Button from './components/Button'
import ProgressStepper from './components/ProgressStepper'
import { propertyTypeOptions } from './data/propertyConfig'

const emptyForm = {
  purpose: 'Sale',
  propertyType: '',
  city: '',
  locality: '',
  landZone: '',
  pincode: '',
  features: {},
  area: {},
  availability: {},
  price: {},
  photos: [],
  ownerName: '',
  phone: '',
}

const validate = (formData) => {
  const errors = {}

  if (!formData.purpose) errors.purpose = 'Please select a purpose.'
  if (!formData.propertyType) errors.propertyType = 'Please select a property type.'
  if (!formData.ownerName?.trim()) errors.ownerName = 'Owner name is required.'
  if (!/^\d{10}$/.test(formData.phone || '')) errors.phone = 'Phone number must be 10 digits.'
  if (!formData.city?.trim()) errors.city = 'City is required.'
  if (!formData.locality?.trim()) errors.locality = 'Locality is required.'
  if (!formData.landZone) errors.landZone = 'Land zone is required.'
  if (!/^\d{6}$/.test(formData.pincode || '')) errors.pincode = 'Pin code must be 6 digits.'
  if (!formData.area?.carpetArea) errors.area = { ...(errors.area || {}), carpetArea: 'Carpet area is required.' }
  if (!formData.area?.builtUpArea) errors.area = { ...(errors.area || {}), builtUpArea: 'Built-up area is required.' }
  if (!formData.area?.areaUnit) errors.area = { ...(errors.area || {}), areaUnit: 'Area unit is required.' }
  if (!formData.availability?.status) errors.availability = { ...(errors.availability || {}), status: 'Availability status is required.' }
  if (!formData.availability?.timeline) errors.availability = { ...(errors.availability || {}), timeline: 'Availability timeline is required.' }
  if (!formData.price?.expectedPrice) errors.price = { ...(errors.price || {}), expectedPrice: 'Expected price is required.' }
  if (!formData.price?.negotiable) errors.price = { ...(errors.price || {}), negotiable: 'Please mark price negotiability.' }
  if (!formData.photos?.length) errors.photos = 'Please upload at least one property photo.'

  return errors
}

function App() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleFieldChange = (key, value) => {
    setFormData((prev) => {
      if (key === 'purpose') {
        const validTypes = propertyTypeOptions[value] || propertyTypeOptions.Sale
        const nextType = prev.propertyType && validTypes.includes(prev.propertyType) ? prev.propertyType : ''
        return { ...prev, purpose: value, propertyType: nextType, features: {} }
      }

      if (key === 'propertyType') {
        return { ...prev, propertyType: value, features: {} }
      }

      return { ...prev, [key]: value }
    })

    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const handleCheckboxChange = (key, fieldName) => {
    setFormData((prev) => {
      const currentValues = prev[key] || {}
      const existing = currentValues[fieldName] || false
      return {
        ...prev,
        [key]: { ...currentValues, [fieldName]: !existing },
      }
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(formData)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setSubmitted(false)
      return
    }
    setSubmitted(true)
  }

  const summary = useMemo(() => {
    const listingType = formData.purpose || 'Sale'
    const type = formData.propertyType || 'Property'
    return `${listingType} • ${type || 'Property'} • ${formData.city || 'City pending'}`
  }, [formData.city, formData.propertyType, formData.purpose])

  const progressSteps = [
    { label: 'Property basics' },
    { label: 'Location & area' },
    { label: 'Features & pricing' },
    { label: 'Photos & publish' },
  ]

  const activeStep = formData.photos?.length ? 3 : formData.price?.expectedPrice ? 2 : formData.area?.carpetArea ? 1 : 0

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-500">Post your property</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-800">List your home, office, or commercial space with a guided flow.</h1>
            <p className="mt-2 text-sm text-slate-500">Capture the right details for buyers and tenants, from property type to pricing and photos.</p>
            <ProgressStepper steps={progressSteps} activeIndex={activeStep} />
          </div>
          <Button type="button" onClick={() => setFormData(emptyForm)} className="w-fit">Reset Form</Button>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.7fr_0.7fr]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <PropertyDetails formData={formData} onFieldChange={handleFieldChange} onCheckboxChange={handleCheckboxChange} errors={errors} />
            <PropertyLocation formData={formData} onFieldChange={handleFieldChange} errors={errors} />
            <PropertyFeatures formData={formData} onFieldChange={handleFieldChange} onCheckboxChange={handleCheckboxChange} errors={errors} />
            <AreaDetails formData={formData} onFieldChange={handleFieldChange} errors={errors} />
            <Availability formData={formData} onFieldChange={handleFieldChange} errors={errors} />
            <PriceDetails formData={formData} onFieldChange={handleFieldChange} errors={errors} />
            <PhotoUpload formData={formData} onFieldChange={handleFieldChange} errors={errors} />
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <p className="text-sm font-semibold text-slate-700">Ready to publish your listing?</p>
                <p className="text-sm text-slate-500">{summary}</p>
              </div>
              <Button type="submit">Submit Property</Button>
            </div>
          </form>

          <Sidebar />
        </div>

        {submitted ? (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-700">
            <FiCheckCircle className="text-xl" />
            <p className="text-sm font-medium">Your property draft is ready. The form collected all required details for the listing experience.</p>
          </div>
        ) : null}
      </main>
    </div>
  )
}

export default App
