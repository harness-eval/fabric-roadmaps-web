import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';

describe('Button', () => {
  it('renders primary, secondary, and dark variants', () => {
    const { rerender } = render(<Button variant="primary">Primary</Button>);
    expect(screen.getByTestId('button-primary')).toHaveTextContent('Primary');

    rerender(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByTestId('button-secondary')).toHaveTextContent('Secondary');

    rerender(<Button variant="dark">Dark</Button>);
    expect(screen.getByTestId('button-dark')).toHaveTextContent('Dark');
  });
});
