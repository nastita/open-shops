'use client'

import { useCartStore } from '@/store/cart'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [mounted, setMounted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    customer_name: '',
    email: '',
    shipping_address: ''
  })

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
        <h1 className="text-4xl font-bold mb-4">Checkout</h1>
        <p className="text-lg text-base-content/60 mb-6">Your cart is empty</p>
        <Link href="/products" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    )
  }

  const totalPrice = getTotalPrice()
  const shippingCost = 500 // $5.00 flat rate in cents

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    const supabase = createClient()

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        email: formData.email,
        customer_name: formData.customer_name,
        shipping_address: formData.shipping_address,
        total: totalPrice + shippingCost,
        status: 'pending'
      })
      .select()
      .single()

    if (orderError || !order) {
      alert('Error creating order: ' + (orderError?.message || 'Unknown error'))
      setLoading(false)
      return
    }

    // Create order items
    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.product.id,
      quantity: item.quantity,
      price: item.product.price
    }))

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems)

    if (itemsError) {
      alert('Error creating order items: ' + itemsError.message)
      setLoading(false)
      return
    }

    // Update product stock
    for (const item of items) {
      await supabase
        .from('products')
        .update({ stock: item.product.stock - item.quantity })
        .eq('id', item.product.id)
    }

    // Clear cart and redirect to order confirmation
    clearCart()
    router.push(`/order/${order.id}`)
  }

  return (
    <div>
      <div className="mb-8">
        <Link href="/cart" className="btn btn-ghost btn-sm">
          &larr; Back to Cart
        </Link>
      </div>

      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Checkout Form */}
        <div>
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title mb-4">Shipping Information</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Full Name *</span>
                  </label>
                  <input
                    type="text"
                    value={formData.customer_name}
                    onChange={(e) =>
                      setFormData({ ...formData, customer_name: e.target.value })
                    }
                    className="input input-bordered"
                    required
                    placeholder="John Doe"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email *</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="input input-bordered"
                    required
                    placeholder="john@example.com"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Shipping Address *</span>
                  </label>
                  <textarea
                    value={formData.shipping_address}
                    onChange={(e) =>
                      setFormData({ ...formData, shipping_address: e.target.value })
                    }
                    className="textarea textarea-bordered h-24"
                    required
                    placeholder="123 Main St, City, State, ZIP"
                  />
                </div>

                <div className="divider"></div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Payment Method</span>
                  </label>
                  <div className="bg-base-200 p-4 rounded-lg">
                    <div className="form-control">
                      <label className="label cursor-pointer justify-start gap-2">
                        <input
                          type="radio"
                          name="payment"
                          className="radio radio-primary"
                          defaultChecked
                        />
                        <span className="label-text">Cash on Delivery</span>
                      </label>
                    </div>
                    <p className="text-sm text-base-content/60 mt-2">
                      Pay when you receive your order. More payment options coming soon!
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-block btn-lg mt-6"
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Processing...
                    </>
                  ) : (
                    `Place Order - $${((totalPrice + shippingCost) / 100).toFixed(2)}`
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card bg-base-100 shadow-xl sticky top-24">
            <div className="card-body">
              <h2 className="card-title mb-4">Order Summary</h2>

              <div className="space-y-4 max-h-[400px] overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-4">
                    <div className="w-16 h-16 flex-shrink-0">
                      {item.product.image_url ? (
                        <img
                          src={item.product.image_url}
                          alt={item.product.title}
                          className="w-full h-full object-cover rounded"
                        />
                      ) : (
                        <div className="bg-base-200 w-full h-full rounded flex items-center justify-center">
                          <span className="text-xs text-base-content/40">No img</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{item.product.title}</p>
                      <p className="text-sm text-base-content/60">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">
                        ${((item.product.price * item.quantity) / 100).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="divider"></div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${(totalPrice / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>${(shippingCost / 100).toFixed(2)}</span>
                </div>
                <div className="divider my-2"></div>
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>${((totalPrice + shippingCost) / 100).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
