import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { storeUrl, company } from '../../data/company.js';
import { series } from '../../data/catalog.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" data-component="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="wordmark" style={{ color: 'var(--color-on-dark)' }}>
              VETO
              <span>DISPLAY MFG.</span>
            </span>
            <p>
              Commercial LCD display manufacturer in Shenzhen since 2012. Nine series, custom builds
              from 5 to 107 inch, quoted directly from the factory.
            </p>
            <p className="data-sm" style={{ marginTop: 16, color: 'var(--color-on-dark-subtle)' }}>
              SINCE 2012 · {company.facility} m² · {company.employees} STAFF
            </p>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Products</p>
            <ul>
              {series.slice(0, 6).map((item) => (
                <li key={item.slug}>
                  <Link to={`/products?group=${item.slug}`}>{item.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/products">All 397 products</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Company</p>
            <ul>
              <li>
                <Link to="/about">About VETO</Link>
              </li>
              <li>
                <Link to="/capabilities">Manufacturing</Link>
              </li>
              <li>
                <Link to="/certifications">Certifications</Link>
              </li>
              <li>
                <Link to="/contact">Contact &amp; inquiry</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Store</p>
            <ul>
              <li>
                <a href={storeUrl} target="_blank" rel="noopener noreferrer">
                  Alibaba storefront
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://veto.en.alibaba.com/company_profile.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Company profile
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://veto.en.alibaba.com/productlist.html"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Product list
                  <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <p className="footer-col__title">Facts</p>
            <p className="footer-facts">
              EST. 2012
              <br />
              SHENZHEN, GUANGDONG
              <br />
              {company.facility} m² / {company.productionLines} LINES
              <br />
              {company.countries} COUNTRIES
              <br />
              ISO 9001 · CE · FCC · ROHS · CCC
              <br />
              TÜV RHEINLAND AUDITED
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} VETO. All rights reserved.</span>
          <span>All inquiries and quotations via Alibaba International Station.</span>
        </div>
      </div>
    </footer>
  );
}

