
import { render, screen, fireEvent } from '@testing-library/react';
import CreateNoteModal from '../components/CreateNoteModal';

test('CreateNoteModal displays title and content fields', () => {
  render(
    <CreateNoteModal
      onSave={() => {}}
      onCancel={() => {}}
    />
  );

  expect(screen.getByText('Create a note')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Note title')).toBeInTheDocument();
  expect(screen.getByRole('textbox', { name: 'Note content' })).toBeInTheDocument();
});

test('Save button calls onSave with valid note data', () => {
  const handleSave = jest.fn();

  render(
    <CreateNoteModal
      onSave={handleSave}
      onCancel={() => {}}
    />
  );

  fireEvent.change(screen.getByPlaceholderText('Note title'), {
    target: { value: 'My Test Note' }
  });

  fireEvent.input(screen.getByRole('textbox', { name: 'Note content' }), {
    target: { innerHTML: 'This is my test content.' }
  });

  fireEvent.click(screen.getByRole('button', { name: 'Save' }));

  expect(handleSave).toHaveBeenCalledTimes(1);
  expect(handleSave).toHaveBeenCalledWith({
    title: 'My Test Note',
    content: 'This is my test content.'
  });
});

test('Cancel button calls onCancel', () => {
  const handleCancel = jest.fn();

  render(
    <CreateNoteModal
      onSave={() => {}}
      onCancel={handleCancel}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

  expect(handleCancel).toHaveBeenCalledTimes(1);
});
