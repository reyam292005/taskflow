
import { describe, it, expect, afterEach } from 'vitest';
import {
  render,
  screen,
  fireEvent,
  cleanup,
} from '@testing-library/react';
import App from './App';

afterEach(() => {
  cleanup();
});

describe('TaskFlow Extra Tests', () => {
  it('adds a new task as incomplete', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText('New task'),
      { target: { value: 'Study Software Maintenance' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    const checkbox = screen.getAllByRole('checkbox')[2];

    expect(checkbox).not.toBeChecked();
  });

  it('updates remaining count after adding a task', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText('New task'),
      { target: { value: 'Practice Git' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    expect(screen.getByTestId('remaining-count'))
      .toHaveTextContent('2');
  });

  it('updates remaining count after deleting an incomplete task', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Learn GitHub Actions',
      })
    );

    expect(screen.getByTestId('remaining-count'))
      .toHaveTextContent('0');
  });
});
