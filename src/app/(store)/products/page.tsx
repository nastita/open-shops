import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { AddToCartButton } from '@/components/store/AddToCartButton'

export const dynamic = 'force-dynamic'

export default async function ProductsPage() {
  const supabase = await createClient()

  const { data: products } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">All Products</h1>
        <p className="text-base-content/60">
          Browse our complete collection of products
        </p>
      </div>

      {!products || products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-base-content/60">No products available yet.</p>
          <p className="text-sm text-base-content/40 mt-2">Check back soon!</p>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <p className="text-base-content/60">
              Showing {products.length} products
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div key={product.id} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow">
                <figure className="px-4 pt-4">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={product.title}
                      className="rounded-xl h-48 w-full object-cover"
                    />
                  ) : (
                    <div className="bg-base-200 rounded-xl h-48 w-full flex items-center justify-center">
                      <span className="text-base-content/40">No image</span>
                    </div>
                  )}
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-lg">
                    {product.title}
                    {product.stock === 0 && (
                      <div className="badge badge-error">Out of stock</div>
                    )}
                    {product.stock > 0 && product.stock <= 5 && (
                      <div className="badge badge-warning">Low stock</div>
                    )}
                  </h3>
                  <p className="text-base-content/60 line-clamp-2">
                    {product.description || 'No description available'}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-2xl font-bold text-primary">
                      ${(product.price / 100).toFixed(2)}
                    </span>
                    <span className="text-sm text-base-content/60">
                      {product.stock} in stock
                    </span>
                  </div>
                  <div className="card-actions justify-end mt-4">
                    <Link href={`/products/${product.id}`} className="btn btn-sm btn-outline">
                      Details
                    </Link>
                    <AddToCartButton product={product} size="sm" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
