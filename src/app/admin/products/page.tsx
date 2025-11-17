import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { DeleteProductButton } from '@/components/admin/DeleteProductButton'

export const dynamic = 'force-dynamic'

export default async function ProductsPage() {
  const supabase = await createClient()

  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching products:', error)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <Link href="/admin/products/new" className="btn btn-primary">
          Add Product
        </Link>
      </div>

      {!products || products.length === 0 ? (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body items-center text-center">
            <h2 className="card-title">No products yet</h2>
            <p>Start by adding your first product to the catalog.</p>
            <div className="card-actions">
              <Link href="/admin/products/new" className="btn btn-primary">
                Add Your First Product
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
          <table className="table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    {product.image_url ? (
                      <div className="avatar">
                        <div className="w-12 h-12 rounded">
                          <img src={product.image_url} alt={product.title} />
                        </div>
                      </div>
                    ) : (
                      <div className="avatar placeholder">
                        <div className="bg-neutral text-neutral-content rounded w-12 h-12">
                          <span className="text-xs">No img</span>
                        </div>
                      </div>
                    )}
                  </td>
                  <td>
                    <div className="font-bold">{product.title}</div>
                    <div className="text-sm opacity-50 truncate max-w-xs">
                      {product.description || 'No description'}
                    </div>
                  </td>
                  <td className="font-mono">${(product.price / 100).toFixed(2)}</td>
                  <td>
                    <span className={`badge ${product.stock > 10 ? 'badge-success' : product.stock > 0 ? 'badge-warning' : 'badge-error'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="text-sm">
                    {new Date(product.created_at).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="btn btn-sm btn-info"
                      >
                        Edit
                      </Link>
                      <DeleteProductButton productId={product.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
