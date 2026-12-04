import { Button } from '@/components/Button/Button';
import { loadWebConfig } from '@/lib/config';

export function SignInPage() {
  const config = loadWebConfig();
  const ssoHref = `${config.apiBaseUrl}/auth/sso/start`;

  return (
    <main className="sign-in" data-testid="sign-in-page">
      <h1 data-testid="sign-in-heading">Sign in to Roadmaps</h1>
      <p className="privacy-note" data-testid="sign-in-privacy">
        We only use your Fabric identity to show your learning progress. We do
        not share it outside Fabric.
      </p>

      <section className="value-panel" data-testid="sign-in-value-panel">
        <h2>What you can do</h2>
        <ul>
          <li>
            <strong>Follow a path</strong> — work through curated roadmaps at
            your pace.
          </li>
          <li>
            <strong>Track your progress</strong> — pick up where you left off.
          </li>
          <li>
            <strong>Write your own</strong> — capture topics that matter to your
            team.
          </li>
        </ul>
      </section>

      <a href={ssoHref} data-testid="sign-in-sso-link">
        <Button variant="primary">Sign in with SSO</Button>
      </a>
    </main>
  );
}
