import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, series, totals } from '../data/catalog.js';
import CatalogBar from '../components/products/CatalogBar.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import CtaBand from '../components/common/CtaBand.jsx';

const PAGE_SIZE = 24;

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const groupParam = searchParams.get('group') || 'all';
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);

  const activeGroup = series.find((item) => item.slug === groupParam) || null;
  const activeSlug = activeGroup ? activeGroup.slug : 'all';

  useEffect(() => {
    setShown(PAGE_SIZE);
  }, [activeSlug, query]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return products.filter((product) => {
      const inGroup = activeSlug === 'all' || product.series === activeSlug;
      if (!inGroup) return false;
      if (!term) return true;
      return (
        product.title.toLowerCase().includes(term) ||
        product.group.toLowerCase().includes(term) ||
        product.price.toLowerCase().includes(term)
      );
    });
  }, [activeSlug, query]);

  const visible = filtered.slice(0, shown);
  const seriesNameFor = (slug) => series.find((item) => item.slug === slug)?.name || 'Display';

  const handleGroupChange = (slug) => {
    if (slug === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ group: slug });
    }
  };

  return (
    <div data-component="products-page">
      <section className="masthead masthead--paper masthead--catalog">
        <div className="container">
          <p className="masthead__eyebrow label-caps">Catalogue</p>
          <h1 className="masthead__title">
            {activeGroup ? activeGroup.name : 'Commercial displays, quoted from the factory'}
          </h1>
          <p className="masthead__lede">
            {activeGroup
              ? activeGroup.blurb
              : 'Every product below is a live listing on the VETO Alibaba store: price range, minimum order and specification are maintained on the platform. Open any card to request a quotation.'}
          </p>
          <div className="masthead__facts">
            <div className="masthead__fact">
              <strong>{totals.products}</strong>
              products listed
            </div>
            <div className="masthead__fact">
              <strong>{series.length}</strong>
              product groups
            </div>
            <div className="masthead__fact">
              <strong>5 – 100 in</strong>
              custom size range
            </div>
            <div className="masthead__fact">
              <strong>1 pc</strong>
              lowest listed MOQ
            </div>
          </div>
        </div>
      </section>

      <CatalogBar
        activeGroup={activeSlug}
        onGroupChange={handleGroupChange}
        query={query}
        onQueryChange={setQuery}
      />

      <section className="section section--white section--catalog" data-component="products-grid">
        <div className="container">
          <div className="catalog-meta">
            <span>
              <strong>{filtered.length}</strong> {filtered.length === 1 ? 'product' : 'products'}
              {activeGroup ? ` in ${activeGroup.name}` : ' across all groups'}
              {query ? ` matching “${query}”` : ''}
            </span>
            <span className="caption">Prices, MOQ and certification as published on Alibaba.</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <h2 className="headline-sm">No products match that search</h2>
              <p>Try a size (55 inch), a function (touch, outdoor) or clear the group filter.</p>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => {
                  setQuery('');
                  handleGroupChange('all');
                }}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} seriesName={seriesNameFor(product.series)} />
              ))}
            </div>
          )}

          {shown < filtered.length ? (
            <div className="load-more">
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setShown((current) => current + PAGE_SIZE)}
              >
                Load {Math.min(PAGE_SIZE, filtered.length - shown)} more
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <CtaBand
        eyebrow="Sourcing"
        title="Cannot find the exact configuration?"
        copy="Send the specification and the factory will confirm panel availability, housing option and price through the Alibaba store."
        primaryLabel="Ask on Alibaba"
        secondaryLabel="Company profile"
        secondaryTo="/about"
      />
    </div>
  );
}


