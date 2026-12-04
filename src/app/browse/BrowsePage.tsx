import { Button } from '@/components/Button/Button';
import { loadWebConfig } from '@/lib/config';

export function BrowsePage() {
  const config = loadWebConfig();
  const signOutHref = `${config.apiBaseUrl}/auth/sign-out`;

  return (
    <div className="browse-shell" data-testid="browse-page">
      <header className="browse-nav" data-testid="browse-nav">
        <div className="browse-nav-primary">
          <div className="browse-brand">
            <div className="fabric-brand fabric-brand-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/fabric-mark.svg"
                alt=""
                width={26}
                height={26}
                className="fabric-mark"
              />
              <span className="fabric-wordmark">Fabric</span>
            </div>
            <span className="browse-brand-divider" aria-hidden="true" />
            <span className="browse-product-name">Roadmaps</span>
          </div>
          <nav className="browse-nav-links" aria-label="Primary">
            <a href="/browse" className="browse-nav-item is-active">
              Browse
            </a>
            <span className="browse-nav-item is-muted" aria-disabled="true">
              My progress
            </span>
          </nav>
        </div>
        <div className="browse-account">
          <span className="browse-avatar" aria-hidden="true">
            You
          </span>
          <Button
            variant="secondary"
            href={signOutHref}
            iconSrc="/icons/log-out.svg"
            className="browse-sign-out"
          >
            Sign out
          </Button>
        </div>
      </header>

      <main className="browse-content">
        <div className="browse-intro-block">
          <h1 data-testid="browse-heading">Roadmaps</h1>
          <p data-testid="browse-intro">
            Learning paths written by people at Fabric. Pick one, work through
            it topic by topic, and keep track of where you are up to.
          </p>
        </div>
      </main>
    </div>
  );
}
