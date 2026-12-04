import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BrowsePage } from './BrowsePage';

describe('BrowsePage', () => {
  it('renders heading and intro only', () => {
    render(<BrowsePage />);

    expect(screen.getByTestId('browse-heading')).toHaveTextContent('Roadmaps');
    expect(screen.getByTestId('browse-intro')).toHaveTextContent(
      'Learning paths written by people at Fabric',
    );
    expect(screen.queryByTestId('roadmap-card')).not.toBeInTheDocument();
    expect(screen.queryByTestId('empty-state')).not.toBeInTheDocument();
    expect(screen.queryByText('Continue learning')).not.toBeInTheDocument();
    expect(screen.queryByText('All roadmaps')).not.toBeInTheDocument();
  });
});
