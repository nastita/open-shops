'use client'

import { createClient } from '@/lib/supabase/client'
import { Product } from '@/types/database'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface ProductFormProps {
  product?: Product
}

export function ProductForm({ product }: ProductFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [formData, setFormData] = useState({
    title: product?.title || '',
    description: product?.description || '',
    price: product ? (product.price / 100).toFixed(2) : '',
    stock: product?.stock?.toString() || '0',
    image_url: product?.image_url || ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()
    let imageUrl = formData.image_url

    // Upload image if new file selected
    if (imageFile) {
      const fileExt = imageFile.name.split('.').pop()
      const fileName = `${Date.now()}.${fileExt}`
      const filePath = `products/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, imageFile)

      if (uploadError) {
        alert('Error uploading image: ' + uploadError.message)
        setLoading(false)
        return
      }

      const { data: { publicUrl } } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      imageUrl = publicUrl
    }

    const productData = {
      title: formData.title,
      description: formData.description || null,
      price: Math.round(parseFloat(formData.price) * 100), // Convert to cents
      stock: parseInt(formData.stock),
      image_url: imageUrl || null
    }

    if (product) {
      // Update existing product
      const { error } = await supabase
        .from('products')
        .update(productData)
        .eq('id', product.id)

      if (error) {
        alert('Error updating product: ' + error.message)
      } else {
        router.push('/admin/products')
        router.refresh()
      }
    } else {
      // Create new product
      const { error } = await supabase
        .from('products')
        .insert(productData)

      if (error) {
        alert('Error creating product: ' + error.message)
      } else {
        router.push('/admin/products')
        router.refresh()
      }
    }

    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="form-control">
        <label className="label">
          <span className="label-text">Product Title *</span>
        </label>
        <input
          type="text"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          className="input input-bordered"
          required
          placeholder="Enter product title"
        />
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Description</span>
        </label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="textarea textarea-bordered h-32"
          placeholder="Describe your product..."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="form-control">
          <label className="label">
            <span className="label-text">Price (USD) *</span>
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            className="input input-bordered"
            required
            placeholder="0.00"
          />
        </div>

        <div className="form-control">
          <label className="label">
            <span className="label-text">Stock Quantity *</span>
          </label>
          <input
            type="number"
            min="0"
            value={formData.stock}
            onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
            className="input input-bordered"
            required
            placeholder="0"
          />
        </div>
      </div>

      <div className="form-control">
        <label className="label">
          <span className="label-text">Product Image</span>
        </label>
        {formData.image_url && (
          <div className="mb-4">
            <img
              src={formData.image_url}
              alt="Current product image"
              className="w-32 h-32 object-cover rounded-lg"
            />
          </div>
        )}
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
          className="file-input file-input-bordered"
        />
        <label className="label">
          <span className="label-text-alt">Or enter image URL directly:</span>
        </label>
        <input
          type="url"
          value={formData.image_url}
          onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
          className="input input-bordered"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? (
            <span className="loading loading-spinner"></span>
          ) : product ? (
            'Update Product'
          ) : (
            'Create Product'
          )}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="btn btn-ghost"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
