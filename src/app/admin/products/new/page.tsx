import { ProductForm } from '@/components/admin/ProductForm'

export default function NewProductPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Add New Product</h1>
      <div className="card bg-base-100 shadow-xl">
        <div className="card-body">
          <ProductForm />
        </div>
      </div>
    </div>
  )
}
