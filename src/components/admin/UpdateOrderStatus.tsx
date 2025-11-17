'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

interface UpdateOrderStatusProps {
  orderId: string
  currentStatus: string
}

const statusOptions = [
  { value: 'pending', label: 'Pending', color: 'badge-warning' },
  { value: 'processing', label: 'Processing', color: 'badge-info' },
  { value: 'shipped', label: 'Shipped', color: 'badge-primary' },
  { value: 'completed', label: 'Completed', color: 'badge-success' },
  { value: 'cancelled', label: 'Cancelled', color: 'badge-error' }
]

export function UpdateOrderStatus({ orderId, currentStatus }: UpdateOrderStatusProps) {
  const router = useRouter()
  const [status, setStatus] = useState(currentStatus)
  const [loading, setLoading] = useState(false)

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true)
    setStatus(newStatus)

    const supabase = createClient()
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus })
      .eq('id', orderId)

    if (error) {
      alert('Error updating status: ' + error.message)
      setStatus(currentStatus)
    } else {
      router.refresh()
    }
    setLoading(false)
  }

  const currentOption = statusOptions.find(opt => opt.value === status) || statusOptions[0]

  return (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className={`badge ${currentOption.color} gap-2 cursor-pointer`}>
        {loading && <span className="loading loading-spinner loading-xs"></span>}
        {currentOption.label}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52">
        {statusOptions.map((option) => (
          <li key={option.value}>
            <a
              onClick={() => handleStatusChange(option.value)}
              className={status === option.value ? 'active' : ''}
            >
              <span className={`badge badge-sm ${option.color}`}></span>
              {option.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
