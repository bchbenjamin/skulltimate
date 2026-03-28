/**
 * MEMORIZE — M3 Component Render Tests
 * Tests the rendering of core M3 components.
 * [M1] Material Design 3.
 */

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import Button from '../src/components/Button.jsx';
import TopicCard from '../src/components/TopicCard.jsx';
import Slider from '../src/components/Slider.jsx';
import Switch from '../src/components/Switch.jsx';

describe('M3 Button Component', () => {
  it('renders filled variant', () => {
    render(<Button variant="filled" label="Test" />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('renders outlined variant', () => {
    render(<Button variant="outlined" label="Outlined" />);
    expect(screen.getByText('Outlined')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const fn = vi.fn();
    render(<Button variant="filled" label="Click" onClick={fn} />);
    fireEvent.click(screen.getByText('Click'));
    expect(fn).toHaveBeenCalledOnce();
  });

  it('disabled button does not call onClick', () => {
    const fn = vi.fn();
    render(<Button variant="filled" label="Disabled" onClick={fn} disabled />);
    fireEvent.click(screen.getByText('Disabled'));
    expect(fn).not.toHaveBeenCalled();
  });

  it('renders with icon', () => {
    render(<Button variant="filled" label="Save" icon={<span data-testid="icon">★</span>} />);
    expect(screen.getByTestId('icon')).toBeInTheDocument();
  });
});

describe('TopicCard MSS States', () => {
  it('shows critical state for MSS < 25', () => {
    const { container } = render(
      <TopicCard title="Calculus" mss={20} subjectType="Analytical" />
    );
    expect(container.firstChild).toHaveClass('mss-critical');
  });

  it('shows decaying state for MSS 25–60', () => {
    const { container } = render(
      <TopicCard title="History" mss={45} subjectType="Declarative" />
    );
    expect(container.firstChild).toHaveClass('mss-decaying');
  });

  it('shows stable state for MSS > 60', () => {
    const { container } = render(
      <TopicCard title="SQL" mss={80} subjectType="Analytical" />
    );
    expect(container.firstChild).toHaveClass('mss-stable');
  });

  it('displays MSS percentage', () => {
    render(<TopicCard title="React" mss={75} subjectType="Analytical" />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('displays topic title', () => {
    render(<TopicCard title="Vue.js" mss={50} subjectType="Analytical" />);
    expect(screen.getByText('Vue.js')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const fn = vi.fn();
    render(<TopicCard title="Test" mss={50} subjectType="Analytical" onClick={fn} />);
    fireEvent.click(screen.getByText('Test'));
    expect(fn).toHaveBeenCalledOnce();
  });
});

describe('M3 Slider', () => {
  it('renders with default value', () => {
    const { container } = render(<Slider min={0} max={90} value={30} />);
    expect(container.querySelector('input[type="range"]')).toHaveValue('30');
  });

  it('triggers onChange with new value', () => {
    const fn = vi.fn();
    const { container } = render(<Slider min={0} max={90} value={0} onChange={fn} />);
    fireEvent.change(container.querySelector('input[type="range"]'), {
      target: { value: '45' },
    });
    expect(fn).toHaveBeenCalledWith(45);
  });
});

describe('M3 Switch', () => {
  it('renders unchecked by default', () => {
    render(<Switch label="Test Switch" />);
    const switchBtn = screen.getByRole('switch');
    expect(switchBtn).toHaveAttribute('aria-checked', 'false');
  });

  it('renders checked state', () => {
    render(<Switch label="Test Switch" checked />);
    const switchBtn = screen.getByRole('switch');
    expect(switchBtn).toHaveAttribute('aria-checked', 'true');
  });

  it('calls onChange when toggled', () => {
    const fn = vi.fn();
    render(<Switch label="Toggle" checked={false} onChange={fn} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(fn).toHaveBeenCalledWith(true);
  });
});
