import SectionTitle from '../SectionTitle'
import Input from '../Input'
import RadioGroup from '../RadioGroup'

const PriceDetails = ({ formData, onFieldChange, errors }) => (
  <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <SectionTitle title="Price Details" subtitle="Set the expected pricing and negotiability for the listing." />
    <div className="grid gap-4 md:grid-cols-2">
      <Input label="Expected Price" name="expectedPrice" value={formData.price?.expectedPrice || ''} onChange={(event) => onFieldChange('price', { ...formData.price, expectedPrice: event.target.value })} placeholder="Enter expected price" error={errors.price?.expectedPrice} required />
      <Input label="Booking Amount" name="bookingAmount" value={formData.price?.bookingAmount || ''} onChange={(event) => onFieldChange('price', { ...formData.price, bookingAmount: event.target.value })} placeholder="Enter booking amount" error={errors.price?.bookingAmount} />
      <Input label="Maintenance" name="maintenance" value={formData.price?.maintenance || ''} onChange={(event) => onFieldChange('price', { ...formData.price, maintenance: event.target.value })} placeholder="Enter maintenance" error={errors.price?.maintenance} />
      <Input label="Token Amount" name="tokenAmount" value={formData.price?.tokenAmount || ''} onChange={(event) => onFieldChange('price', { ...formData.price, tokenAmount: event.target.value })} placeholder="Enter token amount" error={errors.price?.tokenAmount} />
      <div className="md:col-span-2">
        <RadioGroup
          label="Price Negotiable"
          name="priceNegotiable"
          value={formData.price?.negotiable || ''}
          onChange={(value) => onFieldChange('price', { ...formData.price, negotiable: value })}
          options={['Yes', 'No']}
          error={errors.price?.negotiable}
          required
        />
      </div>
    </div>
  </section>
)

export default PriceDetails
