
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

describe('TaskFlow Dashboard Tests', () => {
  it('renders the dashboard title', () => {
    render(<App />);

  expect(
  screen.getByRole('heading', { name: 'Welcome to TaskFlow!' })
).toBeInTheDocument();

expect(
  screen.getByRole('heading', { name: 'My Tasks' })
).toBeInTheDocument();
  });

  it('displays the initial tasks', () => {
    render(<App />);

    expect(
      screen.getByText('Learn GitHub Actions')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Write automated tests')
    ).toBeInTheDocument();
  });

  it('displays the correct initial task count', () => {
    render(<App />);

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('2');
  });

  it('adds a new task', () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText('New task'),
      { target: { value: 'Study CI/CD' } }
    );

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    expect(screen.getByText('Study CI/CD'))
      .toBeInTheDocument();

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('3');
  });

  it('does not add an empty task', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', { name: 'Add Task' })
    );

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('2');
  });

  it('marks a task as completed', () => {
    render(<App />);

    const checkbox = screen.getAllByRole('checkbox')[0];

    fireEvent.click(checkbox);

    expect(checkbox).toBeChecked();

    expect(screen.getByTestId('completed-count'))
      .toHaveTextContent('2');
  });

  it('deletes a task', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Learn GitHub Actions',
      })
    );

    expect(
      screen.queryByText('Learn GitHub Actions')
    ).not.toBeInTheDocument();

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('1');
  });

  it('updates remaining task count', () => {
    render(<App />);

    fireEvent.click(screen.getAllByRole('checkbox')[0]);

    expect(screen.getByTestId('remaining-count'))
      .toHaveTextContent('0');
  });

  it('shows empty state after deleting all tasks', () => {
    render(<App />);

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Learn GitHub Actions',
      })
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Write automated tests',
      })
    );

    expect(
      screen.getByText('No tasks yet. Add your first task!')
    ).toBeInTheDocument();

    expect(screen.getByTestId('total-count'))
      .toHaveTextContent('0');
  });
});
