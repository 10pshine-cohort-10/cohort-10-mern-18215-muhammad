
import { render, screen, fireEvent } from '@testing-library/react';
import NoteCard from '../components/NoteCard';

test('NoteCard displays note title, content and date', () => {
  render(
    <NoteCard
      title="My First Note"
      content="This is my note content."
      date="November 27, 2026"
      dateTime="2026-11-27"
      onEdit={() => {}}
      onDelete={() => {}}
    />
  );

  expect(screen.getByText('My First Note')).toBeInTheDocument();
  expect(screen.getByText('This is my note content.')).toBeInTheDocument();
  expect(screen.getByText('November 27, 2026')).toBeInTheDocument();
});

test('Edit button calls onEdit when clicked', () => {
  const handleEdit = jest.fn();

  render(
    <NoteCard
      title="My First Note"
      content="Note content"
      date="November 27, 2026"
      dateTime="2026-11-27"
      onEdit={handleEdit}
      onDelete={() => {}}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: 'Edit My First Note' }));

  expect(handleEdit).toHaveBeenCalledTimes(1);
});
