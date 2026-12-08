import { Link } from 'react-router-dom';
import NeonBadge from './NeonBadge';
import ProductImage from './ProductImage';

export default function ProductCard({
  product,
  imageUrl,
  formattedPrice,
  aspectClass = 'aspect-[4/5]',
  className = '',
}) {
  return (
    <article className={`group ${className}`}>
      <Link to={`/products/${product.id}`} className="block">
        <div className={`relative overflow-hidden bg-ink ${aspectClass}`}>
          <NeonBadge label="Quick View" />
          <ProductImage src={imageUrl} alt={product.name} />
        </div>

        <div className="pt-3 pb-2.5 border-b border-ink transition-colors duration-200 group-hover:border-red flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-widest text-brown mb-1">
              {product.category}
            </p>
            <h3 className="font-display font-bold uppercase text-base md:text-lg tracking-[-0.04em] leading-tight text-ink truncate">
              {product.name}
            </h3>
          </div>
          <span className="font-mono text-xs md:text-sm text-ink shrink-0">
            {formattedPrice}
          </span>
        </div>
      </Link>
    </article>
  );
}
