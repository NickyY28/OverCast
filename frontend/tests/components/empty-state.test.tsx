import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { EmptyState } from '../../src/components/common/EmptyState';
test('announces empty state', () => {
  render(<EmptyState message="No deliveries yet" />);
  expect(screen.getByRole('status').textContent).toBe('No deliveries yet');
});
