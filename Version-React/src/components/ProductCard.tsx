import React from 'react'

type Product = {
  id: number
  title: string
  description: string
  image?: string
  price?: number
}

type Props = {
  product: Product
  onAdd: (p: Product) => void
}

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <div className="card" style={{ width: '100%' }}>
      {product.image && (
        <img src={product.image} className="card-img-top" alt={product.title} />
      )}
      <div className="card-body">
        <h5 className="card-title">{product.title}</h5>
        <p className="card-text">{product.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong>{product.price ? `$${product.price}` : ''}</strong>
          <button className="btn btn-primary" onClick={() => onAdd(product)}>
            Agregar
          </button>
        </div>
      </div>
    </div>
  )
}