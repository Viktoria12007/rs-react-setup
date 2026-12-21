import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import Pagination from './Pagination.tsx';

const labels = () => screen.getAllByRole('button').map((button) => button.textContent);

describe('Pagination', () => {
  it.each([
    [1, 42, ['1', '2', '3', '4', '5']],
    [10, 42, ['9', '10', '11', '12', '13']],
    [42, 42, ['38', '39', '40', '41', '42']],
    [2, 3, ['1', '2', '3']],
  ])('page %i of %i shows the buttons %j', (page, total, pages) => {
    render(<Pagination page={page} total={total} onChange={vi.fn<(page: number) => void>()} />);

    expect(labels()).toEqual(['← Prev', ...pages, 'Next →']);
    expect(screen.getByRole('button', { current: 'page' })).toHaveTextContent(String(page));
  });

  it.each([
    [1, true, false],
    [2, false, false],
    [3, false, true],
  ])('page %i of 3: Prev disabled %s, Next disabled %s', (page, prev, next) => {
    render(<Pagination page={page} total={3} onChange={vi.fn<(page: number) => void>()} />);

    expect(screen.getByRole<HTMLButtonElement>('button', { name: '← Prev' }).disabled).toBe(prev);
    expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Next →' }).disabled).toBe(next);
  });

  it('reports the selected page', async () => {
    const onChange = vi.fn<(page: number) => void>();
    const user = userEvent.setup();
    render(<Pagination page={5} total={9} onChange={onChange} />);

    await user.click(screen.getByRole('button', { name: '← Prev' }));
    await user.click(screen.getByRole('button', { name: '7' }));
    await user.click(screen.getByRole('button', { name: 'Next →' }));

    expect(onChange.mock.calls).toEqual([[4], [7], [6]]);
  });
});
