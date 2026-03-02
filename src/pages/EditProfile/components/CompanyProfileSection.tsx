import React, { useState } from 'react'
import { Inputs } from '@/components'
import { DefaultButton } from '@/components/Buttons'
import { UserProfile } from '@/types'
import { api } from '@/services/apiService'
import { toast } from 'sonner'
import { isSuccessStatusCode } from '@/utils/apiUtils'
import useAuth from '@/hooks/useAuth'
import UploadImage from './UploadImage'
import ChipMultiSelect from './ChipMultiSelect'
import SeparatorLine from '@/components/Separator/SeparatorLine'
import type { TalentHunterCatalogs, CatalogOption } from '@/pages/EditProfile/store/useTalentHunterCatalogsStore'

// ============ INTERFACES ============

interface LocationData {
  country: string
  state_province: string
  city: string
  municipality: string
  address: string
  location_type: string
  other_type?: string
}

interface CompanyProfileFormValues {
  talent_hunter: {
    brand_name: string
    commercial_name: string
    logo: string | null
    background: string | null
    bio: string

    industry_l1: string
    industry_l2: string
    industry_l3: string

    org_size: string
    headquarters: string
    operating_countries: string[]
    website: string
    foundation_date: string
    products_services: string[]

    has_physical_locations: boolean
    locations: LocationData[]

    dna_tags: Array<{ tag: string }>
    high_season_start: string
    high_season_end: string
    avoid_dates_start: string
    avoid_dates_end: string
    recurring_events: string[]
    formality_level: string
    personality_traits: string[]
    avoid_topics: string[]
    target_emotions: string[]
    brandbook_url: string

    positioning_statements: string[]
  }
}

interface CompanyProfileSectionProps {
  user: UserProfile | null
  catalogs: TalentHunterCatalogs | null
  loadingCatalogs: boolean
}

// ============ COMPONENT ============

const CompanyProfileSection: React.FC<CompanyProfileSectionProps> = ({ user, catalogs, loadingCatalogs }) => {
  const { refreshProfile } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [editingLocationIdx, setEditingLocationIdx] = useState<number | null>(null)
  const [editingPositioningIdx, setEditingPositioningIdx] = useState<number | null>(null)

  const thProfile = (user as any)?.talent_hunter

  const [formValues, setFormValues] = useState<CompanyProfileFormValues>({
    talent_hunter: {
      brand_name: thProfile?.brand_name || '',
      commercial_name: thProfile?.commercial_name || '',
      logo: thProfile?.logo || null,
      background: thProfile?.background || null,
      bio: thProfile?.bio || '',

      industry_l1: thProfile?.industry_l1 || '',
      industry_l2: thProfile?.industry_l2 || '',
      industry_l3: thProfile?.industry_l3 || '',

      org_size: thProfile?.org_size || '',
      headquarters: thProfile?.headquarters || '',
      operating_countries: thProfile?.operating_countries || [],
      website: thProfile?.website || '',
      foundation_date: thProfile?.foundation_date || '',
      products_services: thProfile?.products_services || [],

      has_physical_locations: thProfile?.has_physical_locations || false,
      locations: thProfile?.locations || [],

      dna_tags: thProfile?.dna_tags || [],
      high_season_start: thProfile?.high_season_months?.split(',')[0] || '',
      high_season_end: thProfile?.high_season_months?.split(',')[1] || '',
      avoid_dates_start: '',
      avoid_dates_end: '',
      recurring_events: [],
      formality_level: '',
      personality_traits: [],
      avoid_topics: (thProfile?.hard_constraints || []).map((hc: any) => typeof hc === 'string' ? hc : hc.code || hc.value || ''),
      target_emotions: [],
      brandbook_url: '',

      positioning_statements: []
    }
  })



  const handleChange = (field: keyof CompanyProfileFormValues['talent_hunter'], value: any) => {
    setFormValues(prev => ({
      ...prev,
      talent_hunter: {
        ...prev.talent_hunter,
        [field]: value
      }
    }))
  }

  // Industry helpers
  const handleIndustryL1Change = (value: string | number) => {
    handleChange('industry_l1', String(value || ''))
    handleChange('industry_l2', '')
    handleChange('industry_l3', '')
  }

  const handleIndustryL2Change = (value: string | number) => {
    handleChange('industry_l2', String(value || ''))
    handleChange('industry_l3', '')
  }

  const getIndustryL2Options = (): CatalogOption[] => {
    if (!catalogs) return []
    const l1 = catalogs.industries.find(ind => ind.value === formValues.talent_hunter.industry_l1)
    return l1?.types.map(t => ({ value: t.value, label: t.label })) || []
  }

  const getIndustryL3Options = (): CatalogOption[] => {
    if (!catalogs) return []
    const l1 = catalogs.industries.find(ind => ind.value === formValues.talent_hunter.industry_l1)
    const l2 = l1?.types.find(t => t.value === formValues.talent_hunter.industry_l2)
    return l2?.subtypes || []
  }

  // Industry tag display
  const getIndustryTags = () => {
    if (!catalogs) return []
    const tags: { label: string; key: string }[] = []
    const l1 = catalogs.industries.find(i => i.value === formValues.talent_hunter.industry_l1)
    if (l1) tags.push({ label: `Industria: ${l1.label}`, key: 'l1' })
    const l2 = l1?.types.find(t => t.value === formValues.talent_hunter.industry_l2)
    if (l2) tags.push({ label: `Tipo: ${l2.label}`, key: 'l2' })
    const l3 = l2?.subtypes.find(s => s.value === formValues.talent_hunter.industry_l3)
    if (l3) tags.push({ label: `Subtipo: ${l3.label}`, key: 'l3' })
    return tags
  }

  const removeIndustryTag = (key: string) => {
    if (key === 'l1') {
      handleChange('industry_l1', '')
      handleChange('industry_l2', '')
      handleChange('industry_l3', '')
    } else if (key === 'l2') {
      handleChange('industry_l2', '')
      handleChange('industry_l3', '')
    } else if (key === 'l3') {
      handleChange('industry_l3', '')
    }
  }

  // Location helpers
  const addLocation = () => {
    const newLocations = [
      ...formValues.talent_hunter.locations,
      { country: '', state_province: '', city: '', municipality: '', address: '', location_type: '', other_type: undefined }
    ]
    handleChange('locations', newLocations)
    setEditingLocationIdx(newLocations.length - 1)
  }

  const removeLocation = (index: number) => {
    handleChange('locations', formValues.talent_hunter.locations.filter((_, i) => i !== index))
    if (editingLocationIdx === index) setEditingLocationIdx(null)
    else if (editingLocationIdx !== null && editingLocationIdx > index) setEditingLocationIdx(editingLocationIdx - 1)
  }

  const updateLocationField = (index: number, field: keyof LocationData, value: string) => {
    const updated = formValues.talent_hunter.locations.map((loc, i) =>
      i === index ? { ...loc, [field]: value } : loc
    )
    handleChange('locations', updated)
  }

  // Positioning helpers
  const addPositioning = () => {
    const newStatements = [...formValues.talent_hunter.positioning_statements, '']
    handleChange('positioning_statements', newStatements)
    setEditingPositioningIdx(newStatements.length - 1)
  }

  const removePositioning = (index: number) => {
    handleChange('positioning_statements', formValues.talent_hunter.positioning_statements.filter((_, i) => i !== index))
    if (editingPositioningIdx === index) setEditingPositioningIdx(null)
    else if (
      editingPositioningIdx !== null && editingPositioningIdx > index
    ) setEditingPositioningIdx(editingPositioningIdx - 1)
  }

  const updatePositioning = (index: number, value: string) => {
    const updated = formValues.talent_hunter.positioning_statements.map((s, i) =>
      i === index ? value : s
    )
    handleChange('positioning_statements', updated)
  }

  // Submit
  const handleSubmit = async () => {
    if (!user) return
    try {
      setIsLoading(true)
      const payload = { talent_hunter: formValues.talent_hunter }
      const response = await api.put('/api/auth/profile', payload)
      if (isSuccessStatusCode(response.status)) {
        toast.success('Perfil empresarial actualizado correctamente')
        await refreshProfile()
      }
    } catch (error: any) {
      const message = error?.response?.data?.detail || error?.message || 'Error al guardar'
      toast.error(message)
    } finally {
      setIsLoading(false)
    }
  }

  if (loadingCatalogs || !catalogs) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-violet-600" />
        <span className="ml-2 text-gray-500">Cargando...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* ── Información de la marca ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">Información de la marca</p>
          <p className="text-sm text-gray-500">Actualiza como te verán y se presentará tu marca</p>
        </div>
        <div className="flex flex-col gap-4 col-span-4 p-4">
          <UploadImage
            type="profile"
            currentImageUrl={formValues.talent_hunter.logo || undefined}
            onImageUpdate={(url) => handleChange('logo', url)}
          />
          <UploadImage
            type="cover"
            currentImageUrl={formValues.talent_hunter.background || undefined}
            onImageUpdate={(url) => handleChange('background', url)}
          />
          <Inputs.TextArea
            label="Biografía"
            name="bio"
            value={formValues.talent_hunter.bio}
            onValueChange={(value) => handleChange('bio', value)}
            placeholder="Escribe una biografía de tu marca..."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Inputs.Text
              label="Nombre de la empresa / marca"
              name="brand_name"
              value={formValues.talent_hunter.brand_name}
              onChange={(e) => handleChange('brand_name', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
            />
            <Inputs.Text
              label="Nombre comercial"
              name="commercial_name"
              value={formValues.talent_hunter.commercial_name}
              onChange={(e) => handleChange('commercial_name', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
            />
          </div>
        </div>
      </div>

      <SeparatorLine />

      {/* ── Imágenes de referencia ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-7 p-4">
          <p className="text-sm mb-2 font-medium">Imágenes de referencia de la marca que reflejen tus operaciones</p>
          <div className="flex gap-3 mt-4 flex-wrap">
            {/* Mock gallery thumbnails */}
            {[1, 2, 3, 4, 5].map((_, idx) => (
              <div key={idx} className="h-20 w-28 bg-gray-100 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400 text-xs">
                Imagen
              </div>
            ))}
            <button className="h-20 w-28 bg-gray-50 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-main-500 text-sm hover:bg-gray-100 transition-colors">
              + Añadir
            </button>
          </div>
        </div>
      </div>

      <SeparatorLine />

      {/* ── Industria principal y niveles ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">Industria principal y niveles en los que trabajas</p>
          <p className="text-sm text-gray-500">
            Ayúdanos a entender mejor tu contexto seleccionando el sector
            y subsectores que mejor describen tu industria.
            Esto nos permitirá adaptar la experiencia, el lenguaje
            y las soluciones a tu realidad de negocio.
          </p>
        </div>
        <div className="col-span-4 p-4">
          {/* Industry tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {getIndustryTags().map(tag => (
              <span key={tag.key} className="inline-flex items-center gap-1 px-3 py-1.5 bg-gray-100 rounded-full text-sm border border-gray-200">
                {tag.label}
                <button onClick={() => removeIndustryTag(tag.key)} className="ml-1 text-gray-500 hover:text-gray-700">&times;</button>
              </span>
            ))}
          </div>

          {/* Industry selects (shown when not all levels selected) */}
          {!formValues.talent_hunter.industry_l1 && (
            <Inputs.Select
              label="Industria"
              name="industry_l1"
              options={catalogs.industries.map(i => ({ value: i.value, label: i.label }))}
              onSelectChange={(option) => handleIndustryL1Change(option?.value || '')}
            />
          )}
          {formValues.talent_hunter.industry_l1 && !formValues.talent_hunter.industry_l2 && (
            <Inputs.Select
              label="Tipo"
              name="industry_l2"
              options={getIndustryL2Options().map(o => ({ value: o.value || '', label: o.label }))}
              onSelectChange={(option) => handleIndustryL2Change(option?.value || '')}
            />
          )}
          {formValues.talent_hunter.industry_l2 && !formValues.talent_hunter.industry_l3 && (
            <Inputs.Select
              label="Subtipo"
              name="industry_l3"
              options={getIndustryL3Options().map(o => ({ value: o.value || '', label: o.label }))}
              onSelectChange={(option) => handleChange('industry_l3', option?.value || '')}
            />
          )}

          {formValues.talent_hunter.industry_l1
            && formValues.talent_hunter.industry_l2
            && formValues.talent_hunter.industry_l3 && (
              <button
                className="mt-3 text-sm text-main-500 hover:text-main-700 font-medium flex items-center gap-1"
                onClick={() => {
                  handleChange('industry_l1', '')
                  handleChange('industry_l2', '')
                  handleChange('industry_l3', '')
                }}
              >
                Cambiar sector
              </button>
            )}
        </div>
      </div>

      <SeparatorLine />

      {/* ── Información general de la organización ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">Información general de la organización</p>
          <p className="text-sm text-gray-500">Datos básicos para entender el contexto y alcance de tu marca.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 col-span-4 p-4">
          <Inputs.Select
            label="Tamaño de organización"
            name="org_size"
            selectedValue={
              formValues.talent_hunter.org_size
                ? { value: formValues.talent_hunter.org_size, label: catalogs.org_size.find(o => o.value === formValues.talent_hunter.org_size)?.label || '' }
                : undefined
            }
            options={catalogs.org_size.map(o => ({ value: o.value || '', label: o.label }))}
            onSelectChange={(option) => handleChange('org_size', option?.value || '')}
          />
          <Inputs.Text
            label="Headquarters"
            name="headquarters"
            value={formValues.talent_hunter.headquarters}
            onChange={(e) => handleChange('headquarters', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
          />
          <Inputs.Text
            label="Países de operaciones"
            name="operating_countries"
            value={formValues.talent_hunter.operating_countries.join(', ')}
            onChange={(e) => handleChange('operating_countries', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value.split(',').map(s => s.trim()))}
          />
          <Inputs.Text
            label="Website"
            name="website"
            value={formValues.talent_hunter.website}
            onChange={(e) => handleChange('website', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
            placeholder="https://www.example.com"
          />
          <Inputs.Date
            label="Fecha de fundación"
            value={
              formValues.talent_hunter.foundation_date
                ? new Date(formValues.talent_hunter.foundation_date)
                : undefined
            }
            onChange={(value) => handleChange(
              'foundation_date',
              value ? value.toISOString().substring(0, 10) : ''
            )}
          />
          <Inputs.Text
            label="Bienes o servicios comercializados"
            name="products_services"
            value={formValues.talent_hunter.products_services.join(', ')}
            onChange={(e) => handleChange('products_services', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value.split(',').map(s => s.trim()))}
          />
        </div>
      </div>

      <SeparatorLine />

      {/* ── Ubicaciones y presencia geográfica ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">Ayúdanos a entender dónde tiene presencia tu marca.</p>
          <p className="text-sm text-gray-500">
            Esta información nos permite contextualizar mejor la experiencia, adaptar mensajes a realidades locales y
            considerar aspectos culturales, logísticos y operativos.
          </p>
        </div>
        <div className="col-span-4 p-4">
          <p className="text-sm font-medium mb-3">Ubicaciones y presencia geográfica</p>
          <div className="space-y-2">
            {formValues.talent_hunter.locations.map((location, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-700">
                    {[location.city, location.state_province, location.country].filter(Boolean).join(', ') || `Ubicación ${idx + 1}`}
                  </span>
                  <div className="flex gap-3">
                    <button
                      className="text-sm text-main-500 hover:text-main-700 font-medium"
                      onClick={() => setEditingLocationIdx(editingLocationIdx === idx ? null : idx)}
                    >
                      {editingLocationIdx === idx ? 'Cerrar' : 'Editar'}
                    </button>
                    <button
                      className="text-sm text-red-500 hover:text-red-700 font-medium"
                      onClick={() => removeLocation(idx)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
                {editingLocationIdx === idx && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 py-4 px-2 bg-gray-50 rounded-lg mt-2">
                    <Inputs.Text
                      label="País"
                      name={`location_country_${idx}`}
                      value={location.country}
                      onChange={(e) => updateLocationField(idx, 'country', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                    />
                    <Inputs.Text
                      label="Departamento / Estado"
                      name={`location_state_${idx}`}
                      value={location.state_province}
                      onChange={(e) => updateLocationField(idx, 'state_province', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                    />
                    <Inputs.Text
                      label="Ciudad"
                      name={`location_city_${idx}`}
                      value={location.city}
                      onChange={(e) => updateLocationField(idx, 'city', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                    />
                    <Inputs.Text
                      label="Municipio"
                      name={`location_municipality_${idx}`}
                      value={location.municipality}
                      onChange={(e) => updateLocationField(idx, 'municipality', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                    />
                    <Inputs.Text
                      label="Dirección"
                      name={`location_address_${idx}`}
                      value={location.address}
                      onChange={(e) => updateLocationField(idx, 'address', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                      className="md:col-span-2"
                    />
                    <Inputs.Select
                      label="Tipo de ubicación"
                      name={`location_type_${idx}`}
                      selectedValue={
                        catalogs.location_type.find(
                          lt => (lt.code || lt.value) === location.location_type
                        )
                          ? {
                            value: location.location_type,
                            label: catalogs.location_type.find(
                              lt => (lt.code || lt.value) === location.location_type
                            )!.label
                          }
                          : undefined
                      }
                      options={catalogs.location_type.map(
                        lt => ({ value: lt.code || lt.value || '', label: lt.label })
                      )}
                      onSelectChange={(option) => updateLocationField(
                        idx, 'location_type', String(option?.value || '')
                      )}
                    />
                    {location.location_type === 'other' && (
                      <Inputs.Text
                        label="Especifique tipo"
                        name={`location_other_type_${idx}`}
                        value={location.other_type || ''}
                        onChange={(e) => updateLocationField(idx, 'other_type', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
                      />
                    )}
                    <div className="md:col-span-2 flex justify-end">
                      <button
                        className="text-sm text-main-500 hover:text-main-700 font-medium"
                        onClick={() => setEditingLocationIdx(null)}
                      >
                        Listo
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={addLocation}
            className="mt-3 text-sm text-main-500 hover:text-main-700 font-medium flex items-center gap-1"
          >
            + Añadir ubicación
          </button>
        </div>
      </div>

      <SeparatorLine />

      {/* ── ADN de Marca + Temporadas clave ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">ADN de Marca</p>
          <p className="text-sm text-gray-500">
            Define los principios esenciales que guían cómo tu marca se expresa, decide y se relaciona con su entorno.
            Esta información nos permite diseñar experiencias coherentes, relevantes y alineadas con tu identidad.
          </p>
        </div>
        <div className="col-span-4 p-4">
          <p className="text-sm font-medium mb-4">Temporadas clave de la marca</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Inputs.Date
              label="Temporadas altas / medias / bajas"
              value={
                formValues.talent_hunter.high_season_start
                  ? new Date(formValues.talent_hunter.high_season_start)
                  : undefined
              }
              onChange={(value) => handleChange(
                'high_season_start',
                value ? value.toISOString().substring(0, 10) : ''
              )}
            />
            <Inputs.Date
              label="Fechas que deben evitarse"
              value={
                formValues.talent_hunter.avoid_dates_start
                  ? new Date(formValues.talent_hunter.avoid_dates_start)
                  : undefined
              }
              onChange={(value) => handleChange(
                'avoid_dates_start',
                value ? value.toISOString().substring(0, 10) : ''
              )}
            />
            <Inputs.Text
              label="Eventos o periodos recurrentes relevantes"
              name="recurring_events"
              value={formValues.talent_hunter.recurring_events.join(', ')}
              onChange={(e) => handleChange('recurring_events', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value.split(',').map(s => s.trim()))}
              placeholder="Navidad, Black Friday..."
            />
            <Inputs.Text
              label="Nivel de formalidad"
              name="formality_level"
              value={formValues.talent_hunter.formality_level}
              onChange={(e) => handleChange('formality_level', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
              placeholder="Semiformal"
            />
            <ChipMultiSelect
              label="Rasgos de personalidad"
              selectedValues={formValues.talent_hunter.personality_traits}
              options={catalogs.dna_tags.map(d => ({ value: d.code || d.value || '', label: d.label }))}
              onChange={(values) => handleChange('personality_traits', values as string[])}
            />
            <ChipMultiSelect
              label="Temas o territorios que deben evitarse"
              selectedValues={formValues.talent_hunter.avoid_topics}
              options={catalogs.hard_constraints.map((h: CatalogOption) => ({ value: h.code || h.value || '', label: h.label }))}
              onChange={(values) => handleChange('avoid_topics', values as string[])}
            />
            <Inputs.Text
              label="Emociones que busca provocar"
              name="target_emotions"
              value={formValues.talent_hunter.target_emotions.join(', ')}
              onChange={(e) => handleChange('target_emotions', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value.split(',').map(s => s.trim()))}
              placeholder="Satisfacción, Ambición..."
            />
            <Inputs.Text
              label="Brandbook de la marca"
              name="brandbook_url"
              value={formValues.talent_hunter.brandbook_url}
              onChange={(e) => handleChange('brandbook_url', (e as React.ChangeEvent<HTMLInputElement>).currentTarget.value)}
              placeholder="https://www.example.com/brandbook"
            />
          </div>
        </div>
      </div>

      <SeparatorLine />

      {/* ── Posicionamiento de marca ── */}
      <div className="grid md:grid-cols-7 gap-6">
        <div className="col-span-3 p-4">
          <p className="text-sm mb-2 font-medium">Posicionamiento de marca</p>
          <p className="text-sm text-gray-500">
            Describe cómo quieres que tu marca sea percibida
            en su categoría, sin entrar en productos o campañas específicas.
          </p>
        </div>
        <div className="col-span-4 p-4">
          <div className="space-y-2">
            {formValues.talent_hunter.positioning_statements.map((statement, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-700">{statement || `Posicionamiento ${idx + 1}`}</span>
                  <div className="flex gap-3">
                    <button
                      className="text-sm text-main-500 hover:text-main-700 font-medium"
                      onClick={() => setEditingPositioningIdx(editingPositioningIdx === idx ? null : idx)}
                    >
                      {editingPositioningIdx === idx ? 'Cerrar' : 'Editar'}
                    </button>
                    <button
                      className="text-sm text-red-500 hover:text-red-700 font-medium"
                      onClick={() => removePositioning(idx)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
                {editingPositioningIdx === idx && (
                  <div className="py-4 px-2 bg-gray-50 rounded-lg mt-2">
                    <Inputs.TextArea
                      label="Declaración de posicionamiento"
                      name={`positioning_${idx}`}
                      value={statement}
                      onValueChange={(value) => updatePositioning(idx, value)}
                      placeholder="Describe cómo quieres que tu marca sea percibida..."
                    />
                    <div className="flex justify-end mt-2">
                      <button
                        className="text-sm text-main-500 hover:text-main-700 font-medium"
                        onClick={() => setEditingPositioningIdx(null)}
                      >
                        Listo
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={addPositioning}
            className="mt-3 text-sm text-main-500 hover:text-main-700 font-medium flex items-center gap-1"
          >
            + Añadir posicionamiento
          </button>
        </div>
      </div>

      <SeparatorLine />

      {/* ── Footer: Save Button ── */}
      <div className="flex justify-end p-4">
        <DefaultButton
          type="button"
          onClick={handleSubmit}
          isLoading={isLoading}
          disabled={isLoading}
          className="!bg-main-500 hover:!bg-main-600 !px-8 !py-3 !text-white"
        >
          <span>Guardar Cambios</span>
        </DefaultButton>
      </div>
    </div>
  )
}

export default CompanyProfileSection
