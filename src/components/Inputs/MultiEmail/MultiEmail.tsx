import React, { useState, useRef } from 'react';

interface MultiEmailProps {
  label?: string;
  placeholder?: string;
  value: string[];
  onChange: (emails: string[]) => void;
  maxHeight?: string;
  disabled?: boolean;
}

const MultiEmail: React.FC<MultiEmailProps> = ({
  label,
  placeholder = "Ingresa emails separados por comas, espacios o saltos de línea...",
  value = [],
  onChange,
  maxHeight = "200px",
  disabled = false
}) => {
  const [inputValue, setInputValue] = useState('');
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const parseEmails = (text: string): string[] => {
    // Split by common separators: comma, semicolon, space, tab, newline
    const separators = /[,;\s\n\r\t]+/;
    return text
      .split(separators)
      .map(email => email.trim())
      .filter(email => email.length > 0);
  };

  const addEmails = (emailsToAdd: string[]) => {
    const validEmails: string[] = [];
    const invalidEmails: string[] = [];

    emailsToAdd.forEach(email => {
      const trimmedEmail = email.trim().toLowerCase();
      if (trimmedEmail && !value.includes(trimmedEmail)) {
        if (validateEmail(trimmedEmail)) {
          validEmails.push(trimmedEmail);
        } else {
          invalidEmails.push(trimmedEmail);
        }
      }
    });

    if (validEmails.length > 0) {
      onChange([...value, ...validEmails]);
    }

    // Show warning for invalid emails
    if (invalidEmails.length > 0) {
      console.warn('Emails inválidos ignorados:', invalidEmails);
    }
  };

  const removeEmail = (indexToRemove: number) => {
    const newEmails = value.filter((_, index) => index !== indexToRemove);
    onChange(newEmails);
    
    // Adjust focus if needed
    if (focusedIndex >= newEmails.length) {
      setFocusedIndex(newEmails.length - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);

    // Auto-add email on comma, semicolon, or enter
    const lastChar = newValue.slice(-1);
    if (lastChar === ',' || lastChar === ';') {
      const emailToAdd = newValue.slice(0, -1).trim();
      if (emailToAdd) {
        addEmails([emailToAdd]);
        setInputValue('');
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const trimmedInput = inputValue.trim();

    switch (e.key) {
      case 'Enter':
        e.preventDefault();
        if (trimmedInput) {
          addEmails([trimmedInput]);
          setInputValue('');
        }
        break;

      case 'Backspace':
        if (!trimmedInput && value.length > 0) {
          // Remove last email chip
          removeEmail(value.length - 1);
        }
        break;

      case 'ArrowLeft':
        if (!trimmedInput && value.length > 0) {
          setFocusedIndex(Math.max(0, focusedIndex - 1));
        }
        break;

      case 'ArrowRight':
        if (!trimmedInput && focusedIndex >= 0) {
          setFocusedIndex(focusedIndex + 1 < value.length ? focusedIndex + 1 : -1);
          if (focusedIndex + 1 >= value.length) {
            inputRef.current?.focus();
          }
        }
        break;

      case 'Delete':
        if (focusedIndex >= 0) {
          removeEmail(focusedIndex);
          setFocusedIndex(-1);
        }
        break;
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text');
    const emailsFromPaste = parseEmails(pastedText);
    
    if (emailsFromPaste.length > 0) {
      addEmails(emailsFromPaste);
      setInputValue('');
    }
  };

  const handleChipClick = (index: number) => {
    setFocusedIndex(index);
  };

  const handleContainerClick = () => {
    inputRef.current?.focus();
    setFocusedIndex(-1);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      
      <div
        ref={containerRef}
        className={`
          min-h-[44px] w-full border border-gray-300 rounded-lg p-2 
          focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500
          ${disabled ? 'bg-gray-100 cursor-not-allowed' : 'bg-white cursor-text'}
          transition-colors
        `}
        style={{ maxHeight }}
        onClick={handleContainerClick}
      >
        <div className="flex flex-wrap gap-1 overflow-y-auto" style={{ maxHeight: `calc(${maxHeight} - 16px)` }}>
          {/* Email Chips */}
          {value.map((email, index) => (
            <div
              key={`${email}-${index}`}
              className={`
                inline-flex items-center gap-1 px-2 py-1 rounded-md text-sm
                ${focusedIndex === index 
                  ? 'bg-blue-600 text-white ring-2 ring-blue-300' 
                  : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                }
                transition-colors cursor-pointer
              `}
              onClick={(e) => {
                e.stopPropagation();
                handleChipClick(index);
              }}
            >
              <span>{email}</span>
              <button
                type="button"
                className={`
                  ml-1 hover:bg-opacity-20 hover:bg-black rounded-full p-0.5 transition-colors
                  ${focusedIndex === index ? 'text-white' : 'text-blue-600'}
                `}
                onClick={(e) => {
                  e.stopPropagation();
                  removeEmail(index);
                }}
                disabled={disabled}
              >
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                </svg>
              </button>
            </div>
          ))}
          
          {/* Input */}
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={value.length === 0 ? placeholder : ''}
            disabled={disabled}
            className="flex-1 min-w-[200px] border-none outline-none bg-transparent text-sm disabled:cursor-not-allowed"
          />
        </div>
      </div>

      {/* Email count and validation info */}
      <div className="mt-2 flex justify-between items-center text-xs text-gray-500">
        <span>
          {value.length > 0 && (
            `${value.length} email${value.length === 1 ? '' : 's'} agregado${value.length === 1 ? '' : 's'}`
          )}
        </span>
        <span className="text-right">
          Separa emails con comas, espacios o pegando una lista
        </span>
      </div>
    </div>
  );
};

export default MultiEmail;