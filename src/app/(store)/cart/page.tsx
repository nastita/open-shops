'use client'

import { useCartStore } from '@/store/cart'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { content, t as translate } from '@/lib/i18n'

const t = content.store.cart

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">{t.title}</h1>
        <div className="max-w-md mx-auto">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-base-content/30 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <p className="text-lg text-base-content/60 mb-6">{t.empty}</p>
          <Link href="/products" className="btn btn-primary">
            {t.summary.continue}
          </Link>
        </div>
      </div>
    )
  }

  const totalPrice = getTotalPrice()
  const shippingCost = 500 // $5.00 flat rate in cents

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">{t.title}</h1>
        <button
          onClick={clearCart}
          className="btn btn-ghost btn-sm text-error"
        >
          {t.clear}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="card card-side bg-base-100 shadow-xl">
                <figure className="w-32 flex-shrink-0">
                  {item.product.image_url ? (
                    <img
                      src={item.product.image_url}
                      alt={item.product.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="bg-base-200 h-full w-full flex items-center justify-center">
                      <span className="text-xs text-base-content/40">{t.item.noImage}</span>
                    </div>
                  )}
                </figure>
                <div className="card-body">
                  <h2 className="card-title">{item.product.title}</h2>
                  <p className="text-primary font-bold">
                    {translate('store.cart.item.priceEach', { price: (item.product.price / 100).toFixed(2) })}
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center">
                      <button
                        className="btn btn-sm btn-square"
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <input
                        type="number"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(
                            item.product.id,
                            Math.max(1, parseInt(e.target.value) || 1)
                          )
                        }
                        className="input input-sm input-bordered w-16 text-center"
                        min={1}
                      />
                      <button
                        className="btn btn-sm btn-square"
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="btn btn-ghost btn-sm text-error"
                    >
                      {t.item.remove}
                    </button>
                  </div>
                  <div className="text-right">
                    <span className="font-bold">
                      {translate('store.cart.item.subtotal', { price: ((item.product.price * item.quantity) / 100).toFixed(2) })}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card bg-base-100 shadow-xl sticky top-24">
            <div className="card-body">
              <h2 className="card-title">{t.summary.title}</h2>

              <div className="space-y-2 my-4">
                <div className="flex justify-between">
                  <span>{t.summary.subtotal}</span>
                  <span>{content.common.currency}{(totalPrice / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.summary.shipping}</span>
                  <span>{content.common.currency}{(shippingCost / 100).toFixed(2)}</span>
                </div>
                <div className="divider my-2"></div>
                <div className="flex justify-between text-lg font-bold">
                  <span>{t.summary.total}</span>
                  <span>{content.common.currency}{((totalPrice + shippingCost) / 100).toFixed(2)}</span>
                </div>
              </div>

              <div className="card-actions">
                <Link href="/checkout" className="btn btn-primary btn-block">
                  {t.summary.checkout}
                </Link>
                <Link href="/products" className="btn btn-ghost btn-block">
                  {t.summary.continue}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
