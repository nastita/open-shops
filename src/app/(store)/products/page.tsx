import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { AddToCartButton } from '@/components/store/AddToCartButton'
import { content, t as translate } from '@/lib/i18n'

const t = content.store.products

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
        <h1 className="text-4xl font-bold mb-2">{t.title}</h1>
        <p className="text-base-content/60">
          {t.subtitle}
        </p>
      </div>

      {!products || products.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-lg text-base-content/60">{t.empty.title}</p>
          <p className="text-sm text-base-content/40 mt-2">{t.empty.subtitle}</p>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <p className="text-base-content/60">
              {translate('store.products.showingCount', { count: products.length })}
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
                      <span className="text-base-content/40">{t.card.noImage}</span>
                    </div>
                  )}
                </figure>
                <div className="card-body">
                  <h3 className="card-title text-lg">
                    {product.title}
                    {product.stock === 0 && (
                      <div className="badge badge-error">{t.card.outOfStock}</div>
                    )}
                    {product.stock > 0 && product.stock <= 5 && (
                      <div className="badge badge-warning">{t.card.lowStock}</div>
                    )}
                  </h3>
                  <p className="text-base-content/60 line-clamp-2">
                    {product.description || t.card.noDescription}
                  </p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-2xl font-bold text-primary">
                      {content.common.currency}{(product.price / 100).toFixed(2)}
                    </span>
                    <span className="text-sm text-base-content/60">
                      {translate('store.products.card.inStock', { count: product.stock })}
                    </span>
                  </div>
                  <div className="card-actions justify-end mt-4">
                    <Link href={`/products/${product.id}`} className="btn btn-sm btn-outline">
                      {t.card.details}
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
