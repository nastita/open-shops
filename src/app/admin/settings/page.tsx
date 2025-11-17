import { createClient } from '@/lib/supabase/server'
import { SettingsForm } from '@/components/admin/SettingsForm'

export const dynamic = 'force-dynamic'

export default async function SettingsPage() {
  const supabase = await createClient()

  const { data: settings } = await supabase
    .from('store_settings')
    .select('*')
    .single()

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Store Settings</h1>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <SettingsForm settings={settings} />
        </div>
      </div>
    </div>
  )
}
