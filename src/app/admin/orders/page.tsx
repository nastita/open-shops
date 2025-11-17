import { createClient } from '@/lib/supabase/server'
import { UpdateOrderStatus } from '@/components/admin/UpdateOrderStatus'

export const dynamic = 'force-dynamic'

export default async function OrdersPage() {
  const supabase = await createClient()

  const { data: orders, error } = await supabase
    .from('orders')
    .select(`
      *,
      order_items (
        id,
        quantity,
        price,
        product_id
      )
    `)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching orders:', error)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
        <div className="badge badge-lg">
          {orders?.length || 0} total orders
        </div>
      </div>

      {!orders || orders.length === 0 ? (
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body items-center text-center">
            <h2 className="card-title">No orders yet</h2>
            <p>Orders will appear here when customers make purchases.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <h2 className="card-title">
                      Order #{order.id.slice(0, 8)}
                    </h2>
                    <p className="text-sm text-base-content/60">
                      {new Date(order.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <UpdateOrderStatus orderId={order.id} currentStatus={order.status} />
                  </div>
                </div>

                <div className="divider"></div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Customer Information</h3>
                    <p><span className="font-medium">Name:</span> {order.customer_name || 'N/A'}</p>
                    <p><span className="font-medium">Email:</span> {order.email || 'N/A'}</p>
                    <p><span className="font-medium">Address:</span> {order.shipping_address || 'N/A'}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Order Details</h3>
                    <p><span className="font-medium">Items:</span> {order.order_items?.length || 0}</p>
                    <p><span className="font-medium">Total Quantity:</span> {order.order_items?.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0) || 0}</p>
                    <p className="text-lg font-bold text-primary">
                      Total: ${((order.total || 0) / 100).toFixed(2)}
                    </p>
                  </div>
                </div>

                {order.order_items && order.order_items.length > 0 && (
                  <>
                    <div className="divider"></div>
                    <div>
                      <h3 className="font-semibold mb-2">Order Items</h3>
                      <div className="overflow-x-auto">
                        <table className="table table-sm">
                          <thead>
                            <tr>
                              <th>Product ID</th>
                              <th>Quantity</th>
                              <th>Unit Price</th>
                              <th>Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {order.order_items.map((item: { id: string; product_id: string; quantity: number; price: number }) => (
                              <tr key={item.id}>
                                <td className="font-mono text-xs">{item.product_id.slice(0, 8)}...</td>
                                <td>{item.quantity}</td>
                                <td>${(item.price / 100).toFixed(2)}</td>
                                <td>${((item.price * item.quantity) / 100).toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
