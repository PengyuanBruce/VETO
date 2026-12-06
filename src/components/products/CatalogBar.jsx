import { Search } from 'lucide-react';
import { series } from '../../data/catalog.js';

export default function CatalogBar({ activeGroup, onGroupChange, query, onQueryChange }) {
  const groups = [{ slug: 'all', name: 'All' }, ...series];

  return (
    <div className="catalog-bar" data-component="catalog-controls">
      <div className="container catalog-bar__inner">
        <div className="filter-tabs" role="tablist" aria-label="Product groups">
          {groups.map((group) => (
            <button
              key={group.slug}
              type="button"
              role="tab"
              aria-selected={activeGroup === group.slug}
              className={`filter-tab ${activeGroup === group.slug ? 'is-active' : ''}`}
              onClick={() => onGroupChange(group.slug)}
            >
              {group.name}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Search size={16} strokeWidth={1.5} aria-hidden="true" />
          <span className="visually-hidden">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search size, function…"
            aria-label="Search products"
          />
        </label>
      </div>
    </div>
  );
}
