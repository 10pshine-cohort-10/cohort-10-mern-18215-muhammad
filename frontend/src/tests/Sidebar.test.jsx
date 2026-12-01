import { render, screen } from '@testing-library/react';
import Sidebar from '../components/Sidebar';

test('Sidebar displays all navigation items', () => {
  render(<Sidebar />);

  expect(screen.getByText('Notes App')).toBeInTheDocument();
  expect(screen.getByText('Dashboard')).toBeInTheDocument();
  expect(screen.getByText('My Notes')).toBeInTheDocument();
  expect(screen.getByText('Profile')).toBeInTheDocument();
  expect(screen.getByText('Logout')).toBeInTheDocument();
});