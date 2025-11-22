import { render, screen } from '@testing-library/react';
import { ThemeProvider, useTheme } from './ThemeProvider';
import { act } from 'react';

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.className = '';
  });

  it('should render children', () => {
    render(
      <ThemeProvider>
        <div>Test Content</div>
      </ThemeProvider>
    );
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('should default to system theme', () => {
    function TestComponent() {
      const { theme } = useTheme();
      return <div>{theme}</div>;
    }

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    expect(screen.getByText('system')).toBeInTheDocument();
  });

  it('should update theme when setTheme is called', () => {
    function TestComponent() {
      const { theme, setTheme } = useTheme();
      return (
        <div>
          <span>{theme}</span>
          <button onClick={() => setTheme('dark')}>Set Dark</button>
        </div>
      );
    }

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    const button = screen.getByText('Set Dark');
    act(() => {
      button.click();
    });

    expect(screen.getByText('dark')).toBeInTheDocument();
  });

  it('should persist theme to localStorage', () => {
    function TestComponent() {
      const { setTheme } = useTheme();
      return <button onClick={() => setTheme('dark')}>Set Dark</button>;
    }

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>
    );

    const button = screen.getByText('Set Dark');
    act(() => {
      button.click();
    });

    expect(localStorage.getItem('app-theme')).toBe('dark');
  });
});
