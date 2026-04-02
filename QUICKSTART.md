# SoundKit JS - Quick Start Guide

Welcome to SoundKit JS! This guide will get you up and running in minutes.

## Installation

### Via npm (recommended)
```bash
npm install soundkit-js
```

### Direct Download
Download from the [GitHub releases page](https://github.com/yourusername/soundkit-js/releases)

## Your First Note

### In the Browser
```html
<!DOCTYPE html>
<html>
<head>
    <script src="node_modules/soundkit-js/dist/soundkit.js"></script>
</head>
<body>
    <script>
        // Get MIDI key and frequency for C4
        const midi = SoundKit.midiKey('C4');
        const freq = SoundKit.midiFreq('C4');
        
        console.log(`C4 is MIDI key ${midi} (${freq.toFixed(2)} Hz)`);
        // Output: C4 is MIDI key 60 (261.63 Hz)
    </script>
</body>
</html>
```

### In Node.js
```bash
# Install dependencies
npm install

# Build the library
npm run build
```

```javascript
const SoundKit = require('./dist/soundkit.cjs');

const midi = SoundKit.midiKey('C4');
const freq = SoundKit.midiFreq('C4');

console.log(`C4 is MIDI key ${midi} (${freq.toFixed(2)} Hz)`);
```

### With ES6 Modules
```javascript
import { midiKey, midiFreq } from 'soundkit-js';

const midi = midiKey('C4');
const freq = midiFreq('C4');

console.log(`C4 is MIDI key ${midi} (${freq.toFixed(2)} Hz)`);
```

## Common Tasks

### Generate a Chord
```javascript
const notes = SoundKit.getChordNotes('C', 'maj', 4);
const frequencies = SoundKit.getChordFrequencies('C', 'maj', 4);

console.log('C Major:', notes); // [60, 64, 67]
console.log('Frequencies:', frequencies); // [261.63, 329.63, 392.00]
```

### Create a Scale
```javascript
const scaleNotes = SoundKit.getScaleNotes('C', 'major', 4, 2);
const scaleFreqs = SoundKit.getScaleFrequencies('C', 'major', 4, 2);

console.log('C Major (2 octaves):', scaleNotes);
// [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83, 84]
```

### Validate User Input
```javascript
const userInput = 'c#5';

if (SoundKit.validateNoteName(userInput)) {
    const normalized = SoundKit.normalizeNoteName(userInput);
    const midi = SoundKit.midiKey(normalized);
    
    console.log(`Valid note: ${normalized} (MIDI: ${midi})`);
} else {
    console.log('Invalid note name');
}
```

### Play a Chord (Web Audio API)
```javascript
function playChord(root, type) {
    const frequencies = SoundKit.getChordFrequencies(root, type, 4);
    const audioContext = new AudioContext();
    
    frequencies.forEach(freq => {
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();
        
        osc.frequency.value = freq;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 2);
        
        osc.connect(gain);
        gain.connect(audioContext.destination);
        
        osc.start();
        osc.stop(audioContext.currentTime + 2);
    });
}

// Play C Major chord
playChord('C', 'maj');
```

## Module Formats

SoundKit is available in 4 formats, choose based on your use case:

| Format | File | Best For | Exports |
|--------|------|----------|---------|
| IIFE | `soundkit.js` | Browser `<script>` tags | `window.SoundKit` |
| UMD | `soundkit.umd.js` | Browser + Node universal | `SoundKit` (global) |
| CommonJS | `soundkit.cjs` | Node.js, webpack 4 | `module.exports` |
| ES6 | `soundkit.es.js` | Modern bundlers | Named exports |

### Quick Reference

**Browser (pick one):**
```html
<!-- Method 1: IIFE -->
<script src="soundkit.js"></script>

<!-- Method 2: UMD via import -->
<script type="module">
  import SoundKit from './soundkit.umd.js';
</script>

<!-- Method 3: UMD via import map (modern) -->
<script type="importmap">
  {
    "imports": {
      "soundkit": "./soundkit.es.js"
    }
  }
</script>
<script type="module">
  import { midiKey } from 'soundkit';
</script>
```

**Node.js/CommonJS:**
```javascript
const SoundKit = require('soundkit-js');
```

**ES6 Modules:**
```javascript
import { midiKey, getChordNotes } from 'soundkit-js';
```

## API Cheat Sheet

### Note Conversion
```javascript
SoundKit.midiKey('C4')                    // → 60
SoundKit.midiFreq('C4')                   // → 261.63
SoundKit.freqToMidi(261.63)               // → 60
SoundKit.midiToNoteName(60)               // → 'C4'
SoundKit.notesToMidi(['C4', 'E4', 'G4'])  // → [60, 64, 67]
SoundKit.notesToFrequencies(['C4', ...])  // → [261.63, ...]
```

### Chords
```javascript
SoundKit.getChordNotes('C', 'maj', 4)         // → [60, 64, 67]
SoundKit.getChordFrequencies('C', 'maj', 4)   // → [261.63, 329.63, ...]
SoundKit.getChordNames('C', 'maj')            // → ['C Major', 'C Triad']

// With inversion
SoundKit.getChordNotes('C', 'maj', 4, 'first') // First inversion
```

### Scales
```javascript
SoundKit.getScaleNotes('C', 'major', 4, 2)        // 2 octaves
SoundKit.getScaleFrequencies('C', 'major', 4, 2)  // 2 octaves
SoundKit.getScaleNames('C', 'major')              // → ['C Major', ...]
```

### Validation
```javascript
SoundKit.validateNoteName('C4')     // → true
SoundKit.normalizeNoteName('c#4')   // → 'C#4'
SoundKit.isValidMidiRange('C4')     // → true
```

### Tuning
```javascript
SoundKit.frequencyToCents(442)              // vs A4 (440 Hz)
SoundKit.semitonesToRatio(12)               // → 2 (one octave)
SoundKit.ratioToSemitones(2)                // → 12
```

## Available Chords

Common chord types:
- `maj`, `min`, `dim`, `aug`
- `maj7`, `min7`, `dom7` (`7`)
- `maj9`, `min9`, `dom9`
- `sus2`, `sus4`
- Full list in `/docs/CHORDS_MODULE.md`

Usage:
```javascript
SoundKit.getChordNotes('C', 'maj')      // Major
SoundKit.getChordNotes('A', 'min')      // Minor
SoundKit.getChordNotes('G', '7')        // Dominant 7
SoundKit.getChordNotes('D', 'maj7')     // Major 7
```

## Available Scales

Common scale types:
- `major` - The major scale
- `minor` - Natural minor
- `harmonic_minor` - Minor with raised 7th
- `melodic_minor` - Half and whole step version
- `pentatonic_major` - 5-note major scale
- `pentatonic_minor` - 5-note minor scale
- `blues` - Blues scale
- `dorian`, `phrygian`, `lydian`, `mixolydian` - Modes
- `whole_tone` - All whole steps
- `chromatic` - All 12 notes

Usage:
```javascript
SoundKit.getScaleNotes('C', 'major')
SoundKit.getScaleNotes('A', 'harmonic_minor')
SoundKit.getScaleNotes('G', 'blues')
```

## Examples

Full working examples are in the `/examples` directory:

1. **`browser.html`** - Interactive web interface
2. **`node-cjs.js`** - Node.js CommonJS examples
3. **`es6-module.js`** - Modern ES6 patterns and classes
4. **`bundler-integration.js`** - Webpack/Rollup/Vite integration

Run them:
```bash
# Browser example
open examples/browser.html

# Node.js example
node examples/node-cjs.js

# ES6 example
node examples/es6-module.js
```

## Troubleshooting

### Q: Module not found error
**A:** Make sure you've built the library with `npm run build`

### Q: How do I use it in React?
**A:** Import and use like any other JavaScript module:
```javascript
import { midiKey, getChordNotes } from 'soundkit-js';

function ChordDisplay({ root, type }) {
    const notes = getChordNotes(root, type, 4);
    return <div>{notes.join(', ')}</div>;
}
```

### Q: How do I use it with TypeScript?
**A:** TypeScript definitions are included in `.d.ts` files:
```typescript
import { midiKey } from 'soundkit-js';

const midi: number = midiKey('C4');
```

### Q: Can I use it for music composition?
**A:** Yes! SoundKit provides the foundation. Combine with:
- Web Audio API for playback
- Tone.js for advanced synthesis
- Tonal.js for additional music theory

### Q: What about different tuning systems?
**A:** SoundKit defaults to A4=440Hz. To use different tuning:
```javascript
SoundKit.midiFreq('C4', 432)  // A4 = 432 Hz tuning
```

## Next Steps

1. **Learn the API**: Read `/docs/API_REFERENCE.md`
2. **Explore Examples**: Check out `/examples` directory
3. **Deep Dive**: Read module documentation in `/docs`
4. **Build with It**: Create your music application!

## TypeScript Support

Full TypeScript support included:
```typescript
import { midiKey, MusicError } from 'soundkit-js';

try {
    const midi: number = midiKey('C4');
    console.log(midi);
} catch (error: MusicError) {
    console.error(error.message);
}
```

## Performance Tips

1. **Cache results** for repeated operations
2. **Use named imports** with ES6 modules for better tree-shaking
3. **Validate once** at input time, not in loops
4. **Batch operations** with `notesToMidi()`, `notesToFrequencies()`

## Getting Help

- **Issues**: Open on [GitHub Issues](https://github.com/yourusername/soundkit-js/issues)
- **Documentation**: See `/docs` folder for detailed guides
- **Code Examples**: Check `/examples` folder
- **API Reference**: Read `/docs/API_REFERENCE.md`

## More Resources

- 📖 [Full Documentation](/docs)
- 🎵 [Music Theory Primer](https://www.musictheory.net/)
- 🎹 [Web Audio API Guide](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- 🔧 [Examples Section](/examples)

---

**Ready to build something amazing? Let's make music! 🎵**
