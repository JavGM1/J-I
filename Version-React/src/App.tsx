import React from 'react'
import ProductCard from './components/ProductCard'

const sampleProduct = {
  id: 1,
  title: 'Camiseta ejemplo',
  description: 'Camiseta de algodón',
  image: '/assets/sample-product.svg',
  price: 19.99
}

export default function App() {
  const handleAdd = (product: typeof sampleProduct) => {
    console.log('Agregar al carrito:', product)
    // Aquí irá la lógica del carrito (state / context) en la migración completa
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4">Mi Tienda - Versión React (TS)</h1>
      <div className="row">
        <div className="col-md-4">
          <ProductCard product={sampleProduct} onAdd={handleAdd} />
        </div>
      </div>
    </div>
  )
}