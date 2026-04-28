// Button.jsx
// A reusable button component with multiple variants and modern styling

import React from 'react';
import './Button.css'; // Import the CSS file for styling

/**
 * Button component with various styles and states
 * @param {Object} props - Component props
 * @param {string} props.variant - Button style variant ('primary', 'secondary', 'danger', 'success')
 * @param {string} props.size - Button size ('small', 'medium', 'large')
 * @param {boolean} props.disabled - Whether the button is disabled
 * @param {boolean} props.loading - Whether to show loading state
 * @param {ReactNode} props.children - Button content
 * @param {Object} props... - Other props passed to button element
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  className = '',
  ...props
}) {
  // Combine class names
  const buttonClasses = [
    'button',
    `button--${variant}`,
    `button--${size}`,
    loading && 'button--loading',
    disabled && 'button--disabled',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      className={buttonClasses}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="button__spinner"></span>}
      <span className="button__content">{children}</span>
    </button>
  );
}
