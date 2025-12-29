import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { content, t as translate } from '@/lib/i18n'

const t = content.store.order

interface OrderConfirmationPageProps {
  params: Promise<{ id: string }>
}

export const dynamic = 'force-dynamic'

export default async function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const { id } = await params
  const supabase = await createClient()

  const { data: order, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        id,
        quantity,
        price,
        product_id,
        products (
          title,
          image_url
        )
      )
    `)
    .eq('id', id)
    .single()

  if (error || !order) {
    notFound()
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-success/20 rounded-full mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold mb-2">{t.confirmation.title}</h1>
        <p className="text-base-content/60">
          {t.confirmation.subtitle}
        </p>
      </div>

      <div className="card bg-base-100 shadow-xl mb-8">
        <div className="card-body">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="card-title">{t.details.title}</h2>
              <p className="text-sm text-base-content/60">
                {translate('store.order.details.orderNumber', { id: order.id.slice(0, 8).toUpperCase() })}
              </p>
            </div>
            <span className={`badge badge-lg ${
              order.status === 'completed' ? 'badge-success' :
              order.status === 'pending' ? 'badge-warning' :
              'badge-info'
            }`}>
              {order.status}
            </span>
          </div>

          <div className="divider"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2">{t.details.customerInfo}</h3>
              <p><span className="font-medium">{t.details.name}</span> {order.customer_name}</p>
              <p><span className="font-medium">{t.details.email}</span> {order.email}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">{t.details.shippingAddress}</h3>
              <p className="whitespace-pre-line">{order.shipping_address}</p>
            </div>
          </div>

          <div className="divider"></div>

          <div>
            <h3 className="font-semibold mb-4">{t.details.itemsOrdered}</h3>
            <div className="space-y-4">
              {order.order_items?.map((item: {
                id: string
                quantity: number
                price: number
                product_id: string
                products: { title: string; image_url: string | null } | null
              }) => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-16 h-16 flex-shrink-0">
                    {item.products?.image_url ? (
                      <img
                        src={item.products.image_url}
                        alt={item.products.title}
                        className="w-full h-full object-cover rounded"
                      />
                    ) : (
                      <div className="bg-base-200 w-full h-full rounded flex items-center justify-center">
                        <span className="text-xs text-base-content/40">{t.details.noImage}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{item.products?.title || t.details.product}</p>
                    <p className="text-sm text-base-content/60">
                      {translate('store.checkout.summary.qty', { count: item.quantity })} x {content.common.currency}{(item.price / 100).toFixed(2)}
                    </p>
                  </div>
                  <div className="text-right font-medium">
                    {content.common.currency}{((item.price * item.quantity) / 100).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="divider"></div>

          <div className="text-right">
            <p className="text-2xl font-bold text-primary">
              {translate('store.order.details.total', { total: ((order.total || 0) / 100).toFixed(2) })}
            </p>
          </div>
        </div>
      </div>

      <div className="text-center space-y-4">
        <p className="text-base-content/60">
          {translate('store.order.confirmation.emailInfo', { email: order.email })}
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/products" className="btn btn-primary">
            {t.confirmation.continue}
          </Link>
          <Link href="/" className="btn btn-ghost">
            {t.confirmation.goHome}
          </Link>
        </div>
      </div>
    </div>
  )
}
