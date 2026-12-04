import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrowsePage } from './BrowsePage';

describe('BrowsePage', () => {
  it('renders heading and intro only', () => {
    render(<BrowsePage />);

    expect(screen.getByTestId('browse-heading')).toHaveTextContent('Roadmaps');
    expect(screen.getByTestId('browse-intro')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(screen.queryByTestId('roadmap-card')).not.toBeInTheDocument();
    expect(screen.queryByTestId('empty-state')).not.toBeInTheDocument();
  });
});
