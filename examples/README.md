# SoundKit JS - Examples

This directory contains comprehensive examples demonstrating how to use SoundKit JS in different environments. Each example showcases a different build format and use case.

## Quick Start

### Prerequisites
First, install dependencies and build the library:

```bash
npm install
npm run build
```

This generates the distribution files in the `dist/` folder:
- `soundkit.es.js` - ES6 modules (for modern bundlers)
- `soundkit.cjs` - CommonJS (for Node.js)
- `soundkit.umd.js` - UMD (for browsers)
- `soundkit.js` - IIFE (for direct `<script>` tags)

## Examples

### 0. Setup Guide (`package-setup-guide.js`)

A comprehensive guide showing how to configure `package.json` for different environments.

**Features:**
- Minimal CommonJS setup
- ES Modules configuration
- Full featured project setup
- Webpack, Vite, Rollup examples
- TypeScript configuration
- Jest testing setup
- HTML integration examples

**How to Read:**
```bash
cat examples/package-setup-guide.js
```

This file contains template configurations for:
- package.json variations
- Bundler configurations (webpack, Vite, Rollup)
- TypeScript setup (tsconfig.json)
- Project structure recommendations
- Build tool examples

---

### 1. Browser Example (`browser.html`)

An interactive web interface demonstrating SoundKit functionality in the browser.

**Features:**
- Real-time note-to-frequency conversion
- Interactive chord generation
- Scale visualization
- Input validation with user feedback
- Responsive UI with modern styling

**How to Run:**
```bash
# Option 1: Open directly in browser
open examples/browser.html

# Option 2: Using a simple HTTP server
cd examples
python -m http.server 8000
# Then visit http://localhost:8000/browser.html
```

**What You'll See:**
- Input fields for notes, chords, and scales
- Real-time conversion results
- Frequency and MIDI value displays
- Visual feedback for validation

---

### 2. Node.js CommonJS Example (`node-cjs.js`)

Comprehensive command-line examples using the CommonJS build.

**Features:**
- Note conversion (both directions)
- Batch operations on multiple notes
- Chord generation with inversions
- Scale patterns
- Tuning conversions (cents, ratios, semitones)
- Error handling examples
- Practical chord progression builder
- Formatted terminal output

**How to Run:**
```bash
node examples/node-cjs.js
```

**Example Output:**
```
━━━ 1. NOTE CONVERSION ━━━

Converting notes to MIDI and frequency:

  C4: MIDI=60, Frequency=261.63 Hz
  D4: MIDI=62, Frequency=293.67 Hz
  ...

━━━ 2. CHORD GENERATION ━━━

C maj (Octave 4):
  Names: C Major, C Triad
  MIDI: [60, 64, 67]
  Frequencies: [261.6, 329.6, 392.0] Hz
```

---

### 3. ES6 Module Example (`es6-module.js`)

Modern ES6 import examples with advanced patterns.

**Features:**
- Selective imports for tree-shaking
- Object-oriented wrapper classes
- NoteConverter class
- ChordAnalyzer class
- ScaleGenerator class
- ChordProgression builder
- Input validation patterns
- Clean, modern code organization

**How to Run:**

**Option A: With Node.js (requires `"type": "module"` in package.json)**
```bash
node examples/es6-module.js
```

**Option B: With a bundler (Webpack, Rollup, Vite, Parcel)**
```javascript
import * as SoundKit from './dist/soundkit.es.js';
// Use SoundKit functions in your code
```

**Example Classes:**

```javascript
// NoteConverter
const converter = new NoteConverter(440);
console.log(converter.convert('C4'));
// {
//   name: 'C4',
//   midi: 60,
//   frequency: 261.63,
//   normalized: 'C4'
// }

// ChordAnalyzer
ChordAnalyzer.display(ChordAnalyzer.analyze('C', 'maj', 4));

// ScaleGenerator
const scale = ScaleGenerator.generate('C', 'major', 4, 2);
ScaleGenerator.display(scale);
```

---

### 4. Bundler Integration Example (`bundler-integration.js`)

Advanced patterns for webpack, Rollup, Vite, and Parcel integration.

**Features:**
- Named imports for better tree-shaking
- Web Audio API integration (ChordPlayer)
- Input validation with error handling
- Scale discovery utility
- Production-ready patterns
- Lazy loading capabilities

**How to Run:**

**For Webpack:**
```javascript
import { midiKey, getChordNotes } from 'soundkit-js';

// Use the imported functions
const midi = midiKey('C4');
```

**For Vite/Rollup:**
```javascript
import { midiKey, getChordNotes } from './dist/soundkit.es.js';
```

**Web Audio Integration:**
```javascript
const player = new ChordPlayer();
player.play('C', 'maj', 2); // Play C major chord for 2 seconds
```

---

## Build Format Comparison

| Format | Format | Use Case | Runtime |
|--------|--------|----------|---------|
| **IIFE** | `soundkit.js` | Browser `<script>` tags | Browser |
| **UMD** | `soundkit.umd.js` | Universal (browser + Node) | Any |
| **CommonJS** | `soundkit.cjs` | Node.js, webpack 4 | Node.js |
| **ES Modules** | `soundkit.es.js` | Modern bundlers, Native ES6 | Browser/Node |

### When to Use Each Format

- **IIFE/Browser**: Simple HTML pages, direct script embedding
- **CommonJS**: Node.js scripts, webpack 4, legacy systems
- **UMD**: Library integration, maximum compatibility
- **ES Modules**: Modern bundlers (Vite, webpack 5+), tree-shaking support

---

## Usage Patterns

### Pattern 1: Simple Note Conversion

```javascript
import { midiKey, midiFreq, midiToNoteName } from 'soundkit-js';

const midi = midiKey('C4');           // 60
const freq = midiFreq('C4');          // 261.63
const noteName = midiToNoteName(60);  // 'C4'
```

### Pattern 2: Chord Generation

```javascript
import { getChordNotes, getChordFrequencies } from 'soundkit-js';

const notes = getChordNotes('C', 'maj', 4);           // [60, 64, 67]
const freqs = getChordFrequencies('C', 'maj', 4);    // [261.6, 329.6, 392.0]
```

### Pattern 3: Scale Patterns

```javascript
import { getScaleNotes, getScaleFrequencies } from 'soundkit-js';

const notes = getScaleNotes('C', 'major', 4, 2);    // 2 octaves
const freqs = getScaleFrequencies('C', 'major', 4, 2);
```

### Pattern 4: Input Validation

```javascript
import { validateNoteName, normalizeNoteName } from 'soundkit-js';

if (validateNoteName(userInput)) {
    const normalized = normalizeNoteName(userInput);
    // Use normalized input
}
```

---

## API Reference

### Note Functions
- `midiKey(noteName)` - Convert note name to MIDI key
- `midiFreq(noteName, concertPitch?)` - Convert note name to frequency
- `freqToMidi(frequency)` - Convert frequency to MIDI key
- `midiToNoteName(midiKey)` - Convert MIDI key to note name
- `notesToMidi(noteNames)` - Batch convert multiple notes
- `notesToFrequencies(noteNames, concertPitch?)` - Batch convert to frequencies

### Chord Functions
- `getChordNotes(root, type, octave?, inversion?)` - Get MIDI notes
- `getChordFrequencies(root, type, octave?, inversion?, concertPitch?)` - Get frequencies
- `getChordNames(root, type)` - Get chord names/aliases

### Scale Functions
- `getScaleNotes(root, type, octave?, numOctaves?)` - Get scale notes
- `getScaleFrequencies(root, type, octave?, numOctaves?, concertPitch?)` - Get frequencies
- `getScaleNames(root, type)` - Get scale names

### Validation Functions
- `validateNoteName(noteName)` - Check if note format is valid
- `validateMidiRange(noteName)` - Check if note is in MIDI range
- `validateFrequency(frequency)` - Check if frequency is valid
- `normalizeNoteName(noteName)` - Normalize note name format

### Conversion Functions
- `frequencyToCents(frequency, referenceFreq?)` - Convert to cents
- `centsToRatio(cents)` - Convert cents to ratio
- `ratioToCents(ratio)` - Convert ratio to cents
- `semitonesToRatio(semitones)` - Convert semitones to ratio
- `ratioToSemitones(ratio)` - Convert ratio to semitones

---

## Common Use Cases

### Web Audio Generation
```javascript
import { getChordFrequencies } from 'soundkit-js';

const frequencies = getChordFrequencies('C', 'maj', 4);
const audioContext = new AudioContext();

frequencies.forEach(freq => {
    const osc = audioContext.createOscillator();
    osc.frequency.value = freq;
    osc.connect(audioContext.destination);
    osc.start();
});
```

### Music Theory Analysis
```javascript
import { getScaleNotes, getChordNotes } from 'soundkit-js';

const scaleNotes = new Set(getScaleNotes('C', 'major', 4, 1));
const chordNotes = getChordNotes('C', 'maj', 4);
const isInScale = chordNotes.every(n => scaleNotes.has(n));
```

### Educational Tools
```javascript
import { getScaleNames, midiToNoteName } from 'soundkit-js';

const names = getScaleNames('C', 'major');
const notes = [60, 62, 64, 65, 67, 69, 71, 72];
const noteNames = notes.map(midiToNoteName);
```

---

## Troubleshooting

### "Module not found" Error
```bash
# Make sure you've built the library
npm run build

# Check that dist/ folder exists with all formats
ls dist/
```

### Import Issues

**CommonJS:**
```javascript
const SoundKit = require('./dist/soundkit.cjs');
const midi = SoundKit.midiKey('C4');
```

**ES Modules:**
```javascript
import { midiKey } from './dist/soundkit.es.js';
const midi = midiKey('C4');
```

**Browser:**
```html
<script src="dist/soundkit.js"></script>
<script>
  const midi = SoundKit.midiKey('C4');
</script>
```

### Audio Not Playing (Web Audio)
- Check browser console for errors
- Ensure AudioContext is initialized
- Many browsers require user gesture to play audio
- Use `audioContext.resume()` if needed

### Invalid Note Names
- Use standard notation: A-G, optional # or b, then octave
- Examples: C4, D#5, Bb3, F#2
- No flats with #, only one accidental per note
- MIDI range is 0-127 (C-1 to G9)

---

## Contributing

Have a great example to add? Follow these guidelines:

1. Create a clear, well-commented file
2. Include a README section describing it
3. Test with all module formats
4. Document any dependencies
5. Provide multiple use cases

---

## License

Same license as SoundKit JS (see LICENSE file in root)

---

## Support

For issues, questions, or suggestions:
1. Check the main API documentation in `/docs`
2. Review examples for similar use cases
3. Open an issue with detailed reproduction steps

**Happy coding with SoundKit! 🎵**
