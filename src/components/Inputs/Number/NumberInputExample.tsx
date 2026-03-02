/*
  Example usage of the new Number input component
  
  This file demonstrates the features of the improved Number component:
  
  Key Features:
  1. Smart zero handling: When the input is empty, it displays '0'
  2. First digit replacement: When typing after '0', the zero is replaced (not prefixed)
  3. Proper backspace behavior: Deleting all characters leaves '0'
  4. Decimal support: Can handle both integer and decimal numbers
  5. Min/max validation: Values are clamped to specified ranges
  6. Formatting: Numbers are properly formatted on blur
  
  Usage Examples:
  
  // Basic usage
  <NumberInput
    label="Cantidad"
    value={quantity}
    onChange={(value) => setQuantity(value)}
  />
  
  // Price input with 2 decimals
  <NumberInput
    label="Precio"
    value={price}
    onChange={(value) => setPrice(value)}
    decimals={2}
    min={0}
  />
  
  // Integer input with range
  <NumberInput
    label="Edad"
    value={age}
    onChange={(value) => setAge(value)}
    min={0}
    max={120}
    decimals={0}
  />
  
  Behavior Examples:
  
  1. User starts with '0' in the input
  2. User types '2' → Input shows '2' (not '02')
  3. User continues typing '4' → Input shows '24'
  4. User presses Backspace twice → Input shows '0'
  5. User types '3' → Input shows '3' (not '03')
  
  The component automatically:
  - Prevents invalid characters
  - Handles decimal points correctly
  - Formats numbers on blur
  - Clamps values to min/max range
  - Maintains focus behavior for better UX
*/

import React, { useState } from 'react'
import { Number as NumberInput } from '@/components/Inputs'

const NumberInputExample: React.FC = () => {
  const [price, setPrice] = useState<number>(0)
  const [quantity, setQuantity] = useState<number>(0)
  const [age, setAge] = useState<number>(0)

  return (
    <div className="space-y-6 p-6">
      <h2 className="text-xl font-bold">Number Input Examples</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <NumberInput
          label="Precio ($USD)"
          value={price}
          onChange={setPrice}
          decimals={2}
          min={0}
          helperText="Precio con 2 decimales"
        />
        
        <NumberInput
          label="Cantidad"
          value={quantity}
          onChange={setQuantity}
          decimals={0}
          min={1}
          max={100}
          helperText="Entero entre 1 y 100"
        />
        
        <NumberInput
          label="Edad"
          value={age}
          onChange={setAge}
          decimals={0}
          min={0}
          max={120}
          optional
          helperText="Edad en años (opcional)"
        />
      </div>
      
      <div className="mt-6 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">Current Values:</h3>
        <p>Precio: ${price.toFixed(2)}</p>
        <p>Cantidad: {quantity}</p>
        <p>Edad: {age}</p>
      </div>
    </div>
  )
}

export default NumberInputExample
