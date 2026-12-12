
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

describe('TaskFlow Additional Tests', () => {
  it('does not add a task containing only spaces', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText('New task'),
      { target: { value: '     ' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('2');
  });

  it('trims spaces from a new task title', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText('New task'),
      { target: { value: '  Finish report  ' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    expect(screen.getByText('Finish report'))
      .toBeInTheDocument();

    expect(screen.queryByText('  Finish report  '))
      .not.toBeInTheDocument();
  });

  it('clears the input after adding a task', () => {
    render(<App />);

    const input = screen.getByLabelText('New task');

    fireEvent.change(input, {
      target: { value: 'Study React' },
    });

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    expect(input).toHaveValue('');
  });

  it('marks a completed task as incomplete', () => {
    render(<App />);

    const checkbox = screen.getAllByRole('checkbox')[1];

    expect(checkbox).toBeChecked();

    fireEvent.click(checkbox);

    expect(checkbox).not.toBeChecked();

    expect(screen.getByTestId('completed-count'))
      .toHaveTextContent('0');

    expect(screen.getByTestId('remaining-count'))
      .toHaveTextContent('2');
  });

  it('updates completed count after deleting a completed task', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Write automated tests',
      })
    );

    expect(screen.getByTestId('completed-count'))
      .toHaveTextContent('0');

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('1');

    expect(screen.getByTestId('remaining-count'))
      .toHaveTextContent('1');
  });
});
