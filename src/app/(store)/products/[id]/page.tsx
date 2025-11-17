import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { AddToCartButton } from '@/components/store/AddToCartButton'

export const dynamic = 'force-dynamic'

interface ProductDetailPageProps {
  params: Promise<{ id: string }>
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !product) {
    notFound()
  }

  return (
    <div>
      <div className="mb-6">
        <Link href="/products" className="btn btn-ghost btn-sm">
          &larr; Back to Products
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="flex justify-center">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.title}
              className="rounded-xl max-h-[500px] w-full object-cover"
            />
          ) : (
            <div className="bg-base-200 rounded-xl h-96 w-full flex items-center justify-center">
              <span className="text-base-content/40 text-lg">No image available</span>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-4">{product.title}</h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-primary">
              ${(product.price / 100).toFixed(2)}
            </span>
            {product.stock > 0 ? (
              <span className={`badge badge-lg ${product.stock <= 5 ? 'badge-warning' : 'badge-success'}`}>
                {product.stock} in stock
              </span>
            ) : (
              <span className="badge badge-lg badge-error">Out of stock</span>
            )}
          </div>

          <div className="divider"></div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-base-content/80 leading-relaxed">
              {product.description || 'No description available for this product.'}
            </p>
          </div>

          <div className="divider"></div>

          <div className="space-y-4">
            <AddToCartButton product={product} size="lg" showQuantity />
          </div>

          <div className="mt-8 p-4 bg-base-200 rounded-lg">
            <h3 className="font-semibold mb-2">Product Information</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <span className="font-medium">SKU:</span> {product.id.slice(0, 8).toUpperCase()}
              </li>
              <li>
                <span className="font-medium">Added:</span> {new Date(product.created_at).toLocaleDateString()}
              </li>
              <li>
                <span className="font-medium">Availability:</span> {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
