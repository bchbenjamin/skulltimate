/**
 * MEMORIZE — M3 TextField Component
 * Spec: https://m3.material.io/components/text-fields/specs
 * Outlined variant with animated floating label.
 * [M1] Material Design 3
 */
import React, { useState, useRef } from 'react';
import './TextField.css';

export default function TextField({
  label,
  value = '',
  onChange,
  type = 'text',
  placeholder,
  error,
  helperText,
  disabled = false,
  multiline = false,
  rows = 3,
  leadingIcon,
  trailingIcon,
  className = '',
  ...props
}) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);
  const hasValue = value !== '' && value !== undefined;
  const InputTag = multiline ? 'textarea' : 'input';

  return (
    <div className={`m3-textfield ${focused ? 'm3-textfield--focused' : ''} ${hasValue ? 'm3-textfield--has-value' : ''} ${error ? 'm3-textfield--error' : ''} ${disabled ? 'm3-textfield--disabled' : ''} ${className}`}>
      <div className="m3-textfield__container" onClick={() => inputRef.current?.focus()}>
        {leadingIcon && <span className="m3-textfield__leading-icon">{leadingIcon}</span>}
        <div className="m3-textfield__input-wrapper">
          {label && <label className="m3-textfield__label">{label}</label>}
          <InputTag
            ref={inputRef}
            className="m3-textfield__input"
            type={type}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={focused ? placeholder : ''}
            disabled={disabled}
            rows={multiline ? rows : undefined}
            {...props}
          />
        </div>
        {trailingIcon && <span className="m3-textfield__trailing-icon">{trailingIcon}</span>}
      </div>
      {(helperText || error) && (
        <span className="m3-textfield__helper">{error || helperText}</span>
      )}
    </div>
  );
}
