import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div data-component="not-found-page">
      <section className="notfound">
        <div className="container container--narrow">
          <p className="data-lg">404</p>
          <h1 className="headline-lg" style={{ marginTop: 16 }}>
            This page is not on the line.
          </h1>
          <p className="muted" style={{ marginTop: 16 }}>
            The address you followed does not exist. The catalogue and the factory pages are one
            click away.
          </p>
          <div style={{ marginTop: 32, display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn--primary" to="/products">
              Browse products
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link className="btn btn--outline" to="/">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
