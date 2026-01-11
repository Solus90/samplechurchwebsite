'use client';

import React from 'react';
import { set, unset } from 'sanity';

// Simple color input component - just hex input + color wheel icon
export function SimpleColorInput(props: any) {
  const { value, onChange } = props;
  const [hexValue, setHexValue] = React.useState(value?.hex || '');
  const colorInputRef = React.useRef<HTMLInputElement>(null);

  // Sync with external value changes and handle migration
  React.useEffect(() => {
    if (typeof value === 'string' && value.match(/^#[0-9A-Fa-f]{6}$/)) {
      // Migrate string to object
      onChange(set({ hex: value }));
      setHexValue(value);
    } else if (value?.hex !== hexValue) {
      setHexValue(value?.hex || '');
    }
  }, [value, onChange]);

  const handleHexChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHex = e.target.value;
    setHexValue(newHex);
    
    if (newHex.match(/^#[0-9A-Fa-f]{0,6}$/)) {
      if (newHex.length === 7) {
        // Valid complete hex code
        onChange(set({ hex: newHex.toUpperCase() }));
      } else if (newHex === '') {
        // Empty - clear value
        onChange(unset());
      }
    }
  };

  const handleNativeColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const hex = e.target.value.toUpperCase();
    setHexValue(hex);
    onChange(set({ hex }));
  };

  const displayValue = typeof value === 'string' ? value : value?.hex || '';
  const currentColor = hexValue || displayValue || '#cccccc';

  return (
    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
      <div style={{ flex: 1 }}>
        <input
          type="text"
          value={hexValue || displayValue || ''}
          onChange={handleHexChange}
          placeholder="#b8860b"
          style={{
            fontFamily: 'monospace',
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '14px',
          }}
        />
      </div>
      <div>
        <button
          type="button"
          onClick={() => colorInputRef.current?.click()}
          style={{
            width: '44px',
            height: '44px',
            padding: 0,
            position: 'relative',
            backgroundColor: currentColor,
            border: '1px solid #ccc',
            borderRadius: '4px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          title="Open color picker"
        >
          <input
            ref={colorInputRef}
            type="color"
            value={currentColor}
            onChange={handleNativeColorChange}
            style={{
              position: 'absolute',
              opacity: 0,
              width: '100%',
              height: '100%',
              cursor: 'pointer',
              top: 0,
              left: 0,
            }}
          />
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ pointerEvents: 'none', position: 'relative', zIndex: 1 }}
          >
            <circle cx="10" cy="10" r="8" stroke="#666" strokeWidth="1.5" />
            <circle cx="10" cy="10" r="3" fill="#666" />
          </svg>
        </button>
      </div>
    </div>
  );
}
