import type { Product } from '../data/products'

type ProductCardProps = {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} loading="lazy" />
      <div className="product-copy">
        <span className="product-category">{product.category}</span>
        <h2>{product.name}</h2>
        <p>{product.description}</p>
      </div>
      <div className="product-footer">
        <span className="product-price">{product.price}</span>
        <button type="button">Add to cart</button>
      </div>
    </article>
  )
}

export default ProductCard
