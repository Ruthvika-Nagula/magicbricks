import { useRef } from 'react'
import { FiUploadCloud, FiX } from 'react-icons/fi'
import SectionTitle from '../SectionTitle'
import Button from '../Button'

const PhotoUpload = ({ formData, onFieldChange, errors }) => {
  const inputRef = useRef(null)

  const handleFiles = (files) => {
    const nextPhotos = Array.from(files).map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      name: file.name,
    }))
    onFieldChange('photos', [...(formData.photos || []), ...nextPhotos])
  }

  const removePhoto = (index) => {
    const updated = [...(formData.photos || [])]
    updated.splice(index, 1)
    onFieldChange('photos', updated)
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <SectionTitle title="Photos" subtitle="Upload multiple property images and preview them instantly." />
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault()
          handleFiles(event.dataTransfer.files)
        }}
        className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center"
      >
        <FiUploadCloud className="mx-auto mb-3 text-3xl text-red-500" />
        <p className="mb-3 text-sm font-medium text-slate-700">Drag and drop images here</p>
        <p className="mb-4 text-sm text-slate-500">PNG, JPG, WEBP up to a few MB</p>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={(event) => handleFiles(event.target.files)}
          className="hidden"
        />
        <Button type="button" variant="secondary" onClick={() => inputRef.current?.click()}>
          Browse Files
        </Button>
      </div>
      {errors.photos ? <p className="mt-2 text-xs text-rose-500">{errors.photos}</p> : null}
      {formData.photos?.length ? (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {formData.photos.map((photo, index) => (
            <div key={`${photo.name}-${index}`} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <img src={photo.preview} alt={photo.name} className="mb-3 h-36 w-full rounded-xl object-cover" />
              <div className="flex items-center justify-between">
                <p className="truncate text-sm text-slate-600">{photo.name}</p>
                <button type="button" onClick={() => removePhoto(index)} className="rounded-full bg-slate-100 p-2 text-slate-600">
                  <FiX />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  )
}

export default PhotoUpload
