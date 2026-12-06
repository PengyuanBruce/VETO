import { ArrowUpRight } from 'lucide-react';

/**
 * @typedef {Object} ProductCardProps
 * @property {{id: string, title: string, url: string, image: string, price: string, moq: string, group: string, cert: string[]|null}} product
 * @property {string} [seriesName]
 */

export default function ProductCard({ product, seriesName }) {
  return (
    <a
      className="product-card"
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      data-component="product-card"
    >
      <div className="product-card__media">
        <img src={product.image} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card__body">
        <span className="product-card__tag">{seriesName || product.group}</span>
        <span className="product-card__title">{product.title}</span>

        {product.cert ? (
          <span className="product-card__certs">
            {product.cert.map((cert) => (
              <span className="badge" key={cert}>
                {cert}
              </span>
            ))}
          </span>
        ) : null}

        <div className="product-card__row">
          <span className="product-card__price">{product.price}</span>
          <span className="product-card__moq">MOQ {product.moq}</span>
        </div>
      </div>
      <div className="product-card__foot">
        <span>View on Alibaba</span>
        <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
      </div>
    </a>
  );
}
