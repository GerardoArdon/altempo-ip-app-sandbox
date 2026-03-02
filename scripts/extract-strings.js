#!/usr/bin/env node

/**
 * String Extraction Helper
 * 
 * This script helps identify hardcoded Spanish strings in your React components
 * Usage: node scripts/extract-strings.js <file-path>
 */

const fs = require('fs')
const path = require('path')

// Common Spanish words to detect (case-insensitive)
const spanishIndicators = [
  'guardar', 'cancelar', 'editar', 'eliminar', 'agregar', 'buscar',
  'disponibilidad', 'zona horaria', 'horario', 'configurar',
  'actualizar', 'cargando', 'error', 'éxito', 'exitoso',
  'nombre', 'correo', 'contraseña', 'usuario', 'perfil',
  'servicios', 'instrumentos', 'música', 'proyecto'
]

function extractStrings(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8')
    const lines = content.split('\n')
    const findings = []

    // Patterns to match:
    // - "string" or 'string'
    // - title="string"
    // - label="string"
    // - placeholder="string"
    const patterns = [
      /["']([^"']{3,})["']/g,  // Basic strings
      /(?:title|label|placeholder|helperText|description|text)=["']([^"']+)["']/g  // Props
    ]

    lines.forEach((line, index) => {
      patterns.forEach(pattern => {
        let match
        while ((match = pattern.exec(line)) !== null) {
          const text = match[1]
          
          // Check if it's likely Spanish
          if (isLikelySpanish(text)) {
            findings.push({
              line: index + 1,
              text: text,
              context: line.trim()
            })
          }
        }
      })
    })

    return findings
  } catch (error) {
    console.error(`Error reading file ${filePath}:`, error.message)
    return []
  }
}

function isLikelySpanish(text) {
  // Skip if too short or looks like code
  if (text.length < 3) return false
  if (/^[A-Z_]+$/.test(text)) return false  // Constants
  if (/^[a-z]+[A-Z]/.test(text)) return false  // camelCase
  if (text.includes('(') || text.includes('{')) return false  // Code
  if (/^[0-9]/.test(text)) return false  // Numbers
  
  // Check for Spanish indicators
  const lowerText = text.toLowerCase()
  return spanishIndicators.some(indicator => lowerText.includes(indicator))
}

function scanDirectory(dir, results = []) {
  const files = fs.readdirSync(dir)
  
  files.forEach(file => {
    const filePath = path.join(dir, file)
    const stat = fs.statSync(filePath)
    
    if (stat.isDirectory()) {
      // Skip node_modules, dist, build
      if (!['node_modules', 'dist', 'build', '.git'].includes(file)) {
        scanDirectory(filePath, results)
      }
    } else if (file.endsWith('.tsx') || file.endsWith('.ts') || file.endsWith('.jsx')) {
      results.push(filePath)
    }
  })
  
  return results
}

// Main execution
const args = process.argv.slice(2)
const target = args[0] || 'src'


if (fs.statSync(target).isDirectory()) {
  const files = scanDirectory(target)
  let totalFindings = 0
  
  files.forEach(file => {
    const findings = extractStrings(file)
    if (findings.length > 0) {
      totalFindings += findings.length
    }
  })
  
} else {
  const findings = extractStrings(target)
}
