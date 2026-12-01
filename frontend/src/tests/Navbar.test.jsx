
import { render, screen, fireEvent } from '@testing-library/react';
import Navbar from '../components/Navbar';

test('Navbar displays page title and user information', () => {
  render(
    <Navbar
      title="Dashboard"
      user={{ name: 'Muhammad Hassan', email: 'hassan@example.com' }}
      searchQuery=""
      onSearchChange={() => {}}
    />
  );

  expect(screen.getByText('Dashboard')).toBeInTheDocument();
  expect(screen.getByText('Muhammad Hassan')).toBeInTheDocument();
  expect(screen.getByText('MH')).toBeInTheDocument();
});

test('Navbar search input calls onSearchChange when typing', () => {
  const handleSearch = jest.fn();

  render(
    <Navbar
      title="Dashboard"
      user={{ name: 'Muhammad Hassan', email: 'hassan@example.com' }}
      searchQuery=""
      onSearchChange={handleSearch}
    />
  );

  const searchInput = screen.getByRole('searchbox');

  fireEvent.change(searchInput, {
    target: { value: 'University' }
  });

  expect(handleSearch).toHaveBeenCalledWith('University');
});
