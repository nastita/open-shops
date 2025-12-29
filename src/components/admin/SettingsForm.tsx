'use client'

import { createClient } from '@/lib/supabase/client'
import { StoreSettings } from '@/types/database'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface SettingsFormProps {
  settings: StoreSettings | null
}

const themeOptions = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'cupcake', label: 'Cupcake' },
  { value: 'bumblebee', label: 'Bumblebee' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'corporate', label: 'Corporate' },
  { value: 'synthwave', label: 'Synthwave' },
  { value: 'retro', label: 'Retro' },
  { value: 'cyberpunk', label: 'Cyberpunk' },
  { value: 'valentine', label: 'Valentine' },
  { value: 'halloween', label: 'Halloween' },
  { value: 'garden', label: 'Garden' },
  { value: 'forest', label: 'Forest' },
  { value: 'aqua', label: 'Aqua' },
  { value: 'lofi', label: 'Lo-Fi' },
  { value: 'pastel', label: 'Pastel' },
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'wireframe', label: 'Wireframe' },
  { value: 'black', label: 'Black' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'dracula', label: 'Dracula' },
  { value: 'cmyk', label: 'CMYK' },
  { value: 'autumn', label: 'Autumn' },
  { value: 'business', label: 'Business' },
  { value: 'acid', label: 'Acid' },
  { value: 'lemonade', label: 'Lemonade' },
  { value: 'night', label: 'Night' },
  { value: 'coffee', label: 'Coffee' },
  { value: 'winter', label: 'Winter' },
  { value: 'dim', label: 'Dim' },
  { value: 'nord', label: 'Nord' },
  { value: 'sunset', label: 'Sunset' }
]

export function SettingsForm({ settings }: SettingsFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [formData, setFormData] = useState({
    store_name: settings?.store_name || 'My Store',
    store_description: settings?.store_description || '',
    logo_url: settings?.logo_url || '',
    theme: settings?.theme || 'light',
    contact_email: settings?.contact_email || '',
    contact_phone: settings?.contact_phone || '',
    address: settings?.address || '',
    shipping_flat_rate: settings?.shipping_flat_rate
      ? (settings.shipping_flat_rate / 100).toFixed(2)
      : '5.00',
    currency: settings?.currency || 'USD'
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()

    const settingsData = {
      store_name: formData.store_name,
      store_description: formData.store_description || null,
      logo_url: formData.logo_url || null,
      theme: formData.theme,
      contact_email: formData.contact_email || null,
      contact_phone: formData.contact_phone || null,
      address: formData.address || null,
      shipping_flat_rate: Math.round(parseFloat(formData.shipping_flat_rate) * 100),
      currency: formData.currency,
      updated_at: new Date().toISOString()
    }

    if (settings) {
      // Update existing settings
      const { error } = await supabase
        .from('store_settings')
        .update(settingsData)
        .eq('id', settings.id)

      if (error) {
        alert('Error updating settings: ' + error.message)
      } else {
        // Notify theme change
        if (formData.theme !== settings.theme) {
          // Dispatch custom event for same-tab updates
          window.dispatchEvent(new CustomEvent('theme-updated', {
            detail: { theme: formData.theme }
          }))
          // Store in localStorage for cross-tab updates
          localStorage.setItem('theme-update', formData.theme)
          // Clear it immediately to allow future updates with the same theme
          setTimeout(() => localStorage.removeItem('theme-update'), 100)
        }

        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
        router.refresh()
      }
    } else {
      // Create new settings
      const { error } = await supabase
        .from('store_settings')
        .insert(settingsData)

      if (error) {
        alert('Error creating settings: ' + error.message)
      } else {
        // Notify theme change for new settings
        window.dispatchEvent(new CustomEvent('theme-updated', {
          detail: { theme: formData.theme }
        }))
        localStorage.setItem('theme-update', formData.theme)
        setTimeout(() => localStorage.removeItem('theme-update'), 100)

        setSaved(true)
        setTimeout(() => setSaved(false), 3000)
        router.refresh()
      }
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Store Information</h3>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Store Name *</span>
            </label>
            <input
              type="text"
              value={formData.store_name}
              onChange={(e) =>
                setFormData({ ...formData, store_name: e.target.value })
              }
              className="input input-bordered"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Store Description</span>
            </label>
            <textarea
              value={formData.store_description}
              onChange={(e) =>
                setFormData({ ...formData, store_description: e.target.value })
              }
              className="textarea textarea-bordered h-24"
              placeholder="Describe your store..."
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Logo URL</span>
            </label>
            <input
              type="url"
              value={formData.logo_url}
              onChange={(e) =>
                setFormData({ ...formData, logo_url: e.target.value })
              }
              className="input input-bordered"
              placeholder="https://example.com/logo.png"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Contact Information</h3>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Contact Email</span>
            </label>
            <input
              type="email"
              value={formData.contact_email}
              onChange={(e) =>
                setFormData({ ...formData, contact_email: e.target.value })
              }
              className="input input-bordered"
              placeholder="contact@store.com"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Contact Phone</span>
            </label>
            <input
              type="tel"
              value={formData.contact_phone}
              onChange={(e) =>
                setFormData({ ...formData, contact_phone: e.target.value })
              }
              className="input input-bordered"
              placeholder="+1 234 567 8900"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Store Address</span>
            </label>
            <textarea
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="textarea textarea-bordered"
              placeholder="123 Main St, City, State"
            />
          </div>
        </div>
      </div>

      <div className="divider"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Appearance</h3>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Theme</span>
            </label>
            <select
              value={formData.theme}
              onChange={(e) =>
                setFormData({ ...formData, theme: e.target.value })
              }
              className="select select-bordered"
            >
              {themeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <label className="label">
              <span className="label-text-alt">Choose from 32+ DaisyUI themes with built-in color schemes</span>
            </label>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Shipping & Currency</h3>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Flat Shipping Rate</span>
            </label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={formData.shipping_flat_rate}
              onChange={(e) =>
                setFormData({ ...formData, shipping_flat_rate: e.target.value })
              }
              className="input input-bordered"
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text">Currency</span>
            </label>
            <select
              value={formData.currency}
              onChange={(e) =>
                setFormData({ ...formData, currency: e.target.value })
              }
              className="select select-bordered"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="ARS">ARS - Argentine Peso</option>
              <option value="MXN">MXN - Mexican Peso</option>
              <option value="BRL">BRL - Brazilian Real</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className={`btn ${saved ? 'btn-success' : 'btn-primary'}`}
        >
          {loading ? (
            <span className="loading loading-spinner"></span>
          ) : saved ? (
            'Saved!'
          ) : (
            'Save Settings'
          )}
        </button>
      </div>
    </form>
  )
}
