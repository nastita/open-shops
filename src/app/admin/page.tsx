import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { content } from '@/lib/i18n'

const t = content.admin.dashboard

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch stats
  const [productsResult, ordersResult, recentOrdersResult] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*', { count: 'exact', head: true }),
    supabase.from('orders').select('*').order('created_at', { ascending: false }).limit(5)
  ])

  const totalProducts = productsResult.count || 0
  const totalOrders = ordersResult.count || 0
  const recentOrders = recentOrdersResult.data || []

  // Calculate revenue
  const pendingOrders = recentOrders.filter(o => o.status === 'pending').length
  const totalRevenue = recentOrders.reduce((sum, order) => sum + (order.total || 0), 0)

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{t.title}</h1>
        <div className="text-sm text-base-content/60">
          {t.welcome}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-figure text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <div className="stat-title">{t.stats.totalProducts.title}</div>
          <div className="stat-value text-primary">{totalProducts}</div>
          <div className="stat-desc">{t.stats.totalProducts.desc}</div>
        </div>

        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-figure text-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div className="stat-title">{t.stats.totalOrders.title}</div>
          <div className="stat-value text-secondary">{totalOrders}</div>
          <div className="stat-desc">{t.stats.totalOrders.desc}</div>
        </div>

        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-figure text-warning">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="stat-title">{t.stats.pendingOrders.title}</div>
          <div className="stat-value text-warning">{pendingOrders}</div>
          <div className="stat-desc">{t.stats.pendingOrders.desc}</div>
        </div>

        <div className="stat bg-base-100 rounded-lg shadow">
          <div className="stat-figure text-success">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="stat-title">{t.stats.recentRevenue.title}</div>
          <div className="stat-value text-success">${(totalRevenue / 100).toFixed(2)}</div>
          <div className="stat-desc">{t.stats.recentRevenue.desc}</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">{t.quickActions.title}</h2>
            <div className="flex flex-wrap gap-3">
              <Link href="/admin/products/new" className="btn btn-primary">
                {t.quickActions.addProduct}
              </Link>
              <Link href="/admin/orders" className="btn btn-secondary">
                {t.quickActions.viewOrders}
              </Link>
              <Link href="/admin/settings" className="btn btn-accent">
                {t.quickActions.settings}
              </Link>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">{t.recentOrders.title}</h2>
            {recentOrders.length === 0 ? (
              <p className="text-base-content/60">{t.recentOrders.noOrders}</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>{t.recentOrders.table.id}</th>
                      <th>{t.recentOrders.table.status}</th>
                      <th>{t.recentOrders.table.total}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr key={order.id}>
                        <td className="font-mono text-xs">{order.id.slice(0, 8)}...</td>
                        <td>
                          <span className={`badge badge-sm ${
                            order.status === 'completed' ? 'badge-success' :
                            order.status === 'pending' ? 'badge-warning' :
                            order.status === 'cancelled' ? 'badge-error' :
                            'badge-info'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                        <td>${((order.total || 0) / 100).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
