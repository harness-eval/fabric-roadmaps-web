import { Button } from '@/components/Button/Button';
import { loadWebConfig } from '@/lib/config';

const BENEFITS = [
  {
    title: 'Follow a path',
    body: 'Roadmaps break a skill into topics and sub-topics, in the order they are worth learning.',
    icon: '/icons/route.svg',
  },
  {
    title: 'Track your progress',
    body: 'Mark topics done as you go. Your progress is saved to your account and only you can see it.',
    icon: '/icons/circle-check.svg',
  },
  {
    title: 'Write your own',
    body: 'Build a roadmap for your practice, with the resources you would point a new starter to.',
    icon: '/icons/pencil-ruler.svg',
  },
] as const;

export function SignInPage() {
  const config = loadWebConfig();
  const ssoHref = `${config.apiBaseUrl}/auth/sso/start`;

  return (
    <main className="sign-in-split" data-testid="sign-in-page">
      <section className="sign-in-region" aria-label="Sign in">
        <div className="sign-in-card">
          <div className="fabric-brand" data-testid="sign-in-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/fabric-mark.svg"
              alt=""
              width={36}
              height={36}
              className="fabric-mark"
            />
            <span className="fabric-wordmark">Fabric</span>
          </div>

          <div className="sign-in-intro">
            <h1 data-testid="sign-in-heading">Sign in to Roadmaps</h1>
            <p data-testid="sign-in-lede">
              Roadmaps are private to Fabric. Sign in with your work account to
              browse paths and track your learning.
            </p>
          </div>

          <Button
            variant="primary"
            href={ssoHref}
            className="btn-full"
            iconSrc="/icons/lock-keyhole.svg"
            data-testid="sign-in-sso-link"
          >
            Sign in with SSO
          </Button>

          <div className="email-divider" aria-hidden="true">
            <span className="email-divider-line" />
            <span className="email-divider-label">or use email</span>
            <span className="email-divider-line" />
          </div>

          <form
            className="email-credentials"
            action={ssoHref}
            method="get"
            data-testid="sign-in-email-form"
          >
            <label className="form-field" htmlFor="work-email">
              <span className="form-label">Work email</span>
              <input
                id="work-email"
                name="email"
                type="email"
                className="form-input"
                placeholder="you@fabricgroup.com.au"
                defaultValue="you@fabricgroup.com.au"
                data-testid="sign-in-email"
              />
            </label>
            <Button type="submit" variant="secondary" className="btn-full">
              Continue with email
            </Button>
            <p className="form-hint" data-testid="sign-in-email-hint">
              We pass you to Fabric SSO with your email filled in. Roadmaps never
              stores passwords.
            </p>
          </form>

          <p className="privacy-note" data-testid="sign-in-privacy">
            There are no public roadmaps. Everything here is visible only to
            signed-in Fabric people.
          </p>
        </div>
      </section>

      <aside className="roadmaps-promise" data-testid="sign-in-value-panel">
        <div className="promise-copy">
          <p className="promise-eyebrow">FABRIC ROADMAPS</p>
          <h2 className="promise-headline">
            Know what to learn next, and see how far you have come.
          </h2>
        </div>
        <ul className="benefit-list">
          {BENEFITS.map((benefit) => (
            <li key={benefit.title} className="benefit">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={benefit.icon}
                alt=""
                width={24}
                height={24}
                className="benefit-icon"
              />
              <div className="benefit-copy">
                <p className="benefit-title">{benefit.title}</p>
                <p className="benefit-body">{benefit.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </aside>
    </main>
  );
}
