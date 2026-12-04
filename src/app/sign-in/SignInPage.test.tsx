import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SignInPage } from './SignInPage';

describe('SignInPage', () => {
  it('renders required copy and SSO control', () => {
    render(<SignInPage />);

    expect(screen.getByTestId('sign-in-heading')).toHaveTextContent(
      'Sign in to Roadmaps',
    );
    expect(screen.getByTestId('sign-in-privacy')).toBeInTheDocument();
    expect(screen.getByTestId('sign-in-value-panel')).toHaveTextContent(
      'Follow a path',
    );
    expect(screen.getByTestId('sign-in-value-panel')).toHaveTextContent(
      'Track your progress',
    );
    expect(screen.getByTestId('sign-in-value-panel')).toHaveTextContent(
      'Write your own',
    );
    expect(screen.getByTestId('sign-in-sso-link')).toHaveAttribute(
      'href',
      expect.stringContaining('/auth/sso/start'),
    );
    expect(screen.getByTestId('sign-in-sso-link')).toHaveTextContent(
      'Sign in with SSO',
    );
  });
});
