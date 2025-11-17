'use client'

import { Product } from '@/types/database'
import { useCartStore } from '@/store/cart'
import { useState } from 'react'

interface AddToCartButtonProps {
  product: Product
  size?: 'sm' | 'md' | 'lg'
  showQuantity?: boolean
}

export function AddToCartButton({ product, size = 'md', showQuantity = false }: AddToCartButtonProps) {
  const addItem = useCartStore((state) => state.addItem)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    if (product.stock <= 0) return

    addItem(product, quantity)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const sizeClass = size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : ''

  if (product.stock <= 0) {
    return (
      <button className={`btn btn-disabled ${sizeClass}`} disabled>
        Out of Stock
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {showQuantity && (
        <div className="flex items-center">
          <button
            className="btn btn-sm btn-square"
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
          >
            -
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, parseInt(e.target.value) || 1)))}
            className="input input-sm input-bordered w-16 text-center"
            min={1}
            max={product.stock}
          />
          <button
            className="btn btn-sm btn-square"
            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
          >
            +
          </button>
        </div>
      )}
      <button
        onClick={handleAddToCart}
        className={`btn btn-primary ${sizeClass} ${added ? 'btn-success' : ''}`}
      >
        {added ? 'Added!' : 'Add to Cart'}
      </button>
    </div>
  )
}
