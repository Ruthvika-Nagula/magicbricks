import Input from './Input'
import Dropdown from './Dropdown'
import RadioGroup from './RadioGroup'
import CheckboxGroup from './CheckboxGroup'

const DynamicRenderer = ({ fields, formData, onFieldChange, onCheckboxChange, errors }) => {
  const featureValues = formData || {}

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((field) => {
        const value = featureValues[field.id] ?? ''
        const error = errors?.[field.id]

        if (field.type === 'radio') {
          return (
            <div key={field.id} className="md:col-span-2">
              <RadioGroup
                label={field.label}
                name={field.id}
                value={value}
                onChange={(selected) => onFieldChange(field.id, selected)}
                options={field.options}
                error={error}
                required
              />
            </div>
          )
        }

        if (field.type === 'dropdown') {
          return (
            <Dropdown
              key={field.id}
              label={field.label}
              name={field.id}
              value={value}
              onChange={(event) => onFieldChange(field.id, event.target.value)}
              options={field.options}
              error={error}
              required
            />
          )
        }

        if (field.type === 'checkbox') {
          return (
            <div key={field.id} className="md:col-span-2">
              <CheckboxGroup
                label={field.label}
                options={[field.label]}
                value={value ? [field.label] : []}
                onChange={() => onCheckboxChange(field.id, field.id)}
                error={error}
              />
            </div>
          )
        }

        return (
          <Input
            key={field.id}
            label={field.label}
            name={field.id}
            value={value}
            onChange={(event) => onFieldChange(field.id, event.target.value)}
            type="text"
            placeholder={`Enter ${field.label.toLowerCase()}`}
            error={error}
            required
          />
        )
      })}
    </div>
  )
}

export default DynamicRenderer
