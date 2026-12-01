
import { render, screen, fireEvent } from '@testing-library/react';
import EditNoteModal from '../components/EditNoteModal';

const mockNote = {
  id: 1,
  title: 'Old Note Title',
  content: 'Old note content.'
};

test('EditNoteModal displays existing note data', () => {
  render(
    <EditNoteModal
      note={mockNote}
      onSave={() => {}}
      onCancel={() => {}}
    />
  );

  expect(screen.getByText('Edit note')).toBeInTheDocument();
  expect(screen.getByDisplayValue('Old Note Title')).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Note content' })).toHaveTextContent('Old note content.');
});

test('Save changes calls onSave with updated note data', () => {
  const handleSave = jest.fn();

  render(
    <EditNoteModal
      note={mockNote}
      onSave={handleSave}
      onCancel={() => {}}
    />
  );

  fireEvent.change(screen.getByDisplayValue('Old Note Title'), {
    target: { value: 'Updated Note Title' }
  });

  const editor = screen.getByRole('textbox', { name: 'Note content' });

  fireEvent.input(editor, {
    target: { innerHTML: 'Updated note content.' }
  });

  fireEvent.click(screen.getByRole('button', { name: 'Save changes' }));

  expect(handleSave).toHaveBeenCalledTimes(1);
  expect(handleSave).toHaveBeenCalledWith(1, {
    title: 'Updated Note Title',
    content: 'Updated note content.'
  });
});

test('Cancel button calls onCancel', () => {
  const handleCancel = jest.fn();

  render(
    <EditNoteModal
      note={mockNote}
      onSave={() => {}}
      onCancel={handleCancel}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

  expect(handleCancel).toHaveBeenCalledTimes(1);
});
