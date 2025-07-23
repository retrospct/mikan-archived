#!/usr/bin/env node

import { writeFileSync } from 'fs'
import { watch } from 'fs'
import { resolve, dirname } from 'path'
import { fileURLToPath } from 'url'
import { spawn } from 'child_process'

/**
 * Build script to generate shared-styles.css from design tokens
 */

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

async function generateCSS() {
  try {
    const { tailwindV4ThemeCSS } = await import('@mikan/design-tokens/v4')
    
    const css = `@import 'tailwindcss';

@theme {
${tailwindV4ThemeCSS}
}
`
    
    writeFileSync('shared-styles.css', css)
    console.log('✅ Generated shared-styles.css from design tokens')
  } catch (error) {
    console.error('❌ Error generating CSS:', error.message)
    throw error
  }
}

// Check if --watch flag is provided
const isWatchMode = process.argv.includes('--watch')

// Generate CSS initially
await generateCSS()

if (isWatchMode) {
  console.log('👀 Watching for changes in @mikan/design-tokens...')
  
  // Watch both the source and dist directories
  const designTokensSrcPath = resolve(__dirname, '../design-tokens/src')
  const designTokensDistPath = resolve(__dirname, '../design-tokens/dist')
  
  let debounceTimer = null
  let isRebuilding = false
  
  const regenerateCSS = () => {
    if (isRebuilding) return
    
    isRebuilding = true
    console.log('🔄 Regenerating CSS...')
    
    // Spawn a new Node.js process to ensure fresh ES module imports
    const child = spawn('node', ['build.js'], {
      cwd: __dirname,
      stdio: ['inherit', 'pipe', 'pipe']
    })
    
    let output = ''
    child.stdout.on('data', (data) => {
      output += data.toString()
    })
    
    child.stderr.on('data', (data) => {
      console.error(data.toString())
    })
    
    child.on('close', (code) => {
      if (code === 0) {
        console.log(output.trim())
      } else {
        console.error('❌ Error regenerating CSS')
      }
      isRebuilding = false
    })
  }
  
  const handleChange = (eventType, filename, watchPath) => {
    if (filename && (filename.endsWith('.ts') || filename.endsWith('.js'))) {
      console.log(`📝 Detected change in ${filename} (${watchPath})`)
      
      // Debounce the regeneration to avoid multiple rapid calls
      if (debounceTimer) {
        clearTimeout(debounceTimer)
      }
      
      debounceTimer = setTimeout(regenerateCSS, 300)
    }
  }
  
  try {
    // Watch source directory for changes
    const srcWatcher = watch(designTokensSrcPath, { recursive: true }, (eventType, filename) => {
      handleChange(eventType, filename, 'src')
    })
    
    // Watch dist directory for changes (when TypeScript compiles)
    const distWatcher = watch(designTokensDistPath, { recursive: true }, (eventType, filename) => {
      handleChange(eventType, filename, 'dist')
    })
    
    console.log(`📁 Watching: ${designTokensSrcPath}`)
    console.log(`📁 Watching: ${designTokensDistPath}`)
    
    // Keep the process running
    process.on('SIGINT', () => {
      console.log('\n🛑 Stopping file watchers...')
      srcWatcher.close()
      distWatcher.close()
      process.exit(0)
    })
    
  } catch (error) {
    console.error('❌ Error setting up file watchers:', error.message)
    console.log('💡 Make sure the design-tokens package exists at:', designTokensSrcPath)
    process.exit(1)
  }
}
