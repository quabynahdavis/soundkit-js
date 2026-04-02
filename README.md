# SoundKit JS

**A Comprehensive JavaScript Framework for Musical Note Processing, MIDI Manipulation and Music Theory Operations**

SoundKit JS is a powerful JavaScript framework designed for musicians, developers, and audio engineers working with musical notes, MIDI data, and music theory. It provides intuitive APIs for note conversion, chord generation, scale creation, and comprehensive music theory operations.

## Features

- 🎵 **Note Conversion**: Convert between note names, MIDI numbers, and frequencies
- 🎹 **Chord Generation**: Create chords with various types and inversions
- 🎼 **Scale Generation**: Generate musical scales with multiple octaves
- 🔍 **Validation**: Comprehensive input validation and error handling
- 📊 **Utilities**: Advanced conversion tools and music theory utilities
- 🎯 **Music Theory**: Built-in music theory operations and constants

## Installation

```bash
npm install soundkit-js
```

## Quick Start

```javascript
import { midiKey, midiFreq, getChordNotes, getScaleNotes } from 'soundkit-js';

// Basic note conversion
console.log(midiKey("C4"));      // 60
console.log(midiFreq("A4"));     // 440.0

// Create chords
const cMajor = getChordNotes("C", "maj", 4);
console.log(cMajor);  // [60, 64, 67]

// Generate scales
const cMajorScale = getScaleNotes("C", "major", 4, 2);
console.log(cMajorScale);  // [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83]
```

👉 **[See QUICKSTART.md for a detailed getting started guide](QUICKSTART.md)**

## Examples

Ready to dive in? Check out our comprehensive examples:

- **[Interactive Browser Example](examples/browser.html)** - Try SoundKit in your browser with a live interface
- **[Node.js CommonJS Example](examples/node-cjs.js)** - Command-line examples with detailed output
- **[ES6 Module Example](examples/es6-module.js)** - Modern JavaScript patterns and classes
- **[Bundler Integration Example](examples/bundler-integration.js)** - Webpack, Vite, and Rollup integration

Run the examples:
```bash
# Build the library first
npm install && npm run build

# Open browser example
open examples/browser.html

# Run Node.js examples
node examples/node-cjs.js
```

👉 **[See examples/README.md for detailed example documentation](examples/README.md)**

## Core Modules

### Notes Module

The notes module handles all note-related conversions and operations.

#### Basic Note Conversion

```javascript
import { midiKey, midiFreq, freqToMidi, midiToNoteName } from 'soundkit-js';

// Convert note name to MIDI number
const midiNumber = midiKey("C4");        // 60
const midiNumber2 = midiKey("A4");       // 69
const midiNumber3 = midiKey("Gb3");      // 54

// Convert note name to frequency
const frequency = midiFreq("A4");        // 440.0
const frequency2 = midiFreq("C4");       // 261.63
const frequency3 = midiFreq("C4", 4);    // 261.6256

// Convert frequency to MIDI number
const midi = freqToMidi(440.0);          // 69
const midi2 = freqToMidi(261.63);        // 60

// Convert MIDI number to note name
const noteName = midiToNoteName(60);     // "C4"
const noteName2 = midiToNoteName(69);    // "A4"
const noteName3 = midiToNoteName(60, false);  // "C4" (use flats)
```

#### Supported Note Formats

SoundKit JS supports various note naming conventions:

```javascript
import { midiKey } from 'soundkit-js';

// Sharp notes
midiKey("C#4");    // 61
midiKey("D#4");    // 63
midiKey("F#4");    // 66

// Flat notes
midiKey("Db4");    // 61
midiKey("Eb4");    // 63
midiKey("Gb4");    // 66

// Mixed notation
midiKey("C4");     // 60
midiKey("C#4");    // 61
midiKey("Db4");    // 61 (same as C#4)
```

#### Batch Processing

```javascript
import { notesToMidi, notesToFrequencies } from 'soundkit-js';

// Process multiple notes at once
const notes = ["C4", "E4", "G4", "A4", "B4"];

// Convert to MIDI numbers
const midiNumbers = notesToMidi(notes);
console.log(midiNumbers);  // [60, 64, 67, 69, 71]

// Convert to frequencies
const frequencies = notesToFrequencies(notes);
console.log(frequencies);  // [261.63, 329.63, 392.0, 440.0, 493.88]
```

#### Validation

```javascript
import { isValidMidiRange, midiKey } from 'soundkit-js';
import { InvalidNoteError, InvalidOctaveError } from 'soundkit-js';

// Check if note is valid
const isValid = isValidMidiRange("C4");  // true
const isValid2 = isValidMidiRange("C11"); // false

// Handle invalid notes gracefully
try {
    midiKey("H4");  // Invalid note
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.log(`Error: ${error.message}`);
    }
}

try {
    midiKey("C11");  // Invalid octave
} catch (error) {
    if (error instanceof InvalidOctaveError) {
        console.log(`Error: ${error.message}`);
    }
}
```

### Chords Module

The chords module provides chord generation and manipulation.

#### Basic Chord Generation

```javascript
import { getChordNotes, getChordFrequencies } from 'soundkit-js';

// Generate chord notes
const cMajor = getChordNotes("C", "maj", 4);
console.log(cMajor);  // [60, 64, 67]

const dMinor = getChordNotes("D", "min", 4);
console.log(dMinor);  // [62, 65, 69]

const gSeventh = getChordNotes("G", "7", 4);
console.log(gSeventh);  // [67, 71, 74, 77]
```

#### Available Chord Types

```javascript
import { getChordNames } from 'soundkit-js';

// Get all available chord types
const chordTypes = getChordNames();
console.log(chordTypes);
// ['maj', 'major', 'min', 'minor', 'dim', 'diminished', 'aug', 'augmented', 
//  '7', 'dominant7', 'maj7', 'major7', 'min7', 'minor7', 'dim7', 'diminished7', 
//  'half_dim7', 'm7b5', 'sus2', 'sus4', '9', 'maj9']
```

#### Chord Inversions

```javascript
import { getChordNotes } from 'soundkit-js';

// Root position
const cMajorRoot = getChordNotes("C", "maj", 4, 0);
console.log(cMajorRoot);  // [60, 64, 67]

// First inversion
const cMajorFirst = getChordNotes("C", "maj", 4, 1);
console.log(cMajorFirst);  // [64, 67, 72]

// Second inversion
const cMajorSecond = getChordNotes("C", "maj", 4, 2);
console.log(cMajorSecond);  // [67, 72, 76]
```

#### Chord Frequencies

```javascript
import { getChordFrequencies } from 'soundkit-js';

// Get chord frequencies
const cMajorFreq = getChordFrequencies("C", "maj", 4);
console.log(cMajorFreq);  // [261.63, 329.63, 392.0]

// With custom rounding
const cMajorFreqRounded = getChordFrequencies("C", "maj", 4, 4);
console.log(cMajorFreqRounded);  // [261.6256, 329.6276, 392.0]

// With inversion
const cMajorFirstFreq = getChordFrequencies("C", "maj", 4, 2, 1);
```

### Scales Module

The scales module provides scale generation and music theory operations.

#### Basic Scale Generation

```javascript
import { getScaleNotes, getScaleFrequencies } from 'soundkit-js';

// Generate scale notes
const cMajor = getScaleNotes("C", "major", 4);
console.log(cMajor);  // [60, 62, 64, 65, 67, 69, 71]

const aMinor = getScaleNotes("A", "minor", 4);
console.log(aMinor);  // [69, 71, 72, 74, 76, 77, 79]

// Multiple octaves
const cMajor2Octaves = getScaleNotes("C", "major", 4, 2);
console.log(cMajor2Octaves);  // [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83]
```

#### Available Scale Types

```javascript
import { getScaleNames } from 'soundkit-js';

// Get all available scale types
const scaleTypes = getScaleNames();
console.log(scaleTypes);
// ['major', 'minor', 'natural_minor', 'harmonic_minor', 'melodic_minor', 
//  'pentatonic_major', 'pentatonic_minor', 'blues', 'dorian', 'phrygian', 
//  'lydian', 'mixolydian', 'locrian', 'whole_tone']
```

#### Scale Frequencies

```javascript
import { getScaleFrequencies } from 'soundkit-js';

// Get scale frequencies
const cMajorFreq = getScaleFrequencies("C", "major", 4);
console.log(cMajorFreq);  // [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88]

// Multiple octaves with custom rounding
const cMajor2OctFreq = getScaleFrequencies("C", "major", 4, 2, 1);
```

#### Modes and Special Scales

```javascript
import { getScaleNotes } from 'soundkit-js';

// Modes
const dDorian = getScaleNotes("D", "dorian", 4);
console.log(dDorian);  // [62, 64, 65, 67, 69, 71, 72]

// Pentatonic scales
const cPentatonicMajor = getScaleNotes("C", "pentatonic_major", 4);
console.log(cPentatonicMajor);  // [60, 62, 64, 67, 69]

const aPentatonicMinor = getScaleNotes("A", "pentatonic_minor", 4);
console.log(aPentatonicMinor);  // [69, 72, 74, 76, 79]

// Blues scale
const cBlues = getScaleNotes("C", "blues", 4);
console.log(cBlues);  // [60, 63, 65, 66, 67, 70]
```

### Utils Module

The utils module provides validation and conversion utilities.

#### Validators

```javascript
import {
    validateNoteName,
    validateMidiRange,
    validateFrequency,
    validateOctave,
    normalizeNoteName
} from 'soundkit-js';

// Note validation
const isValid1 = validateNoteName("C4");      // true
const isValid2 = validateNoteName("H4");      // false
const isValid3 = validateNoteName("C#4");     // true
const isValid4 = validateNoteName("Db4");     // true

// MIDI range validation
const isValid5 = validateMidiRange(60);       // true
const isValid6 = validateMidiRange(128);      // false

// Frequency validation
const isValid7 = validateFrequency(440.0);    // true
const isValid8 = validateFrequency(-10.0);    // false

// Octave validation
const isValid9 = validateOctave(4);           // true
const isValid10 = validateOctave(11);         // false

// Note normalization
const normalized1 = normalizeNoteName("c#4"); // "C#4"
const normalized2 = normalizeNoteName("db4"); // "DB4"
const normalized3 = normalizeNoteName("C ♯4"); // "C#4"
```

#### Converters

```javascript
import {
    frequencyToCents,
    centsToRatio,
    ratioToCents,
    semitonesToRatio,
    ratioToSemitones,
    normalizeFrequency
} from 'soundkit-js';

// Frequency to cents
const cents1 = frequencyToCents(440, 444);    // ~15.67
const cents2 = frequencyToCents(440, 880);    // 1200.0

// Cents to ratio
const ratio1 = centsToRatio(100);             // ~1.05946
const ratio2 = centsToRatio(1200);            // 2.0

// Ratio conversions
const ratio3 = semitonesToRatio(12);          // 2.0
const semitones = ratioToSemitones(2.0);      // 12.0

// Frequency normalization
const normalized = normalizeFrequency(441.0);  // ~440.0
const normalized2 = normalizeFrequency(445.0, 442.0);
```

### Constants

SoundKit JS provides useful musical constants:

```javascript
import { CONCERT_PITCH, MIDI_RANGE, REFERENCE_FREQUENCIES } from 'soundkit-js';

// Standard concert pitch
console.log(CONCERT_PITCH);  // 440.0

// MIDI range
console.log(MIDI_RANGE);     // [0, 127]

// Reference frequencies
console.log(REFERENCE_FREQUENCIES["A4"]);  // 440.0
console.log(REFERENCE_FREQUENCIES["C4"]);  // 261.63
```

## Error Handling

SoundKit JS provides comprehensive error handling with custom exceptions:

```javascript
import {
    midiKey,
    getChordNotes,
    getScaleNotes,
    freqToMidi
} from 'soundkit-js';
import {
    InvalidNoteError,
    InvalidOctaveError,
    InvalidFrequencyError,
    InvalidChordError,
    InvalidScaleError
} from 'soundkit-js';

try {
    // Invalid note name
    midiKey("H4");
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.log(`Invalid note: ${error.message}`);
    }
}

try {
    // Invalid octave
    midiKey("C11");
} catch (error) {
    if (error instanceof InvalidOctaveError) {
        console.log(`Invalid octave: ${error.message}`);
    }
}

try {
    // Invalid frequency
    freqToMidi(-100);
} catch (error) {
    if (error instanceof InvalidFrequencyError) {
        console.log(`Invalid frequency: ${error.message}`);
    }
}

try {
    // Invalid chord type
    getChordNotes("C", "invalid_type", 4);
} catch (error) {
    if (error instanceof InvalidChordError) {
        console.log(`Invalid chord: ${error.message}`);
    }
}

try {
    // Invalid scale type
    getScaleNotes("C", "invalid_scale", 4);
} catch (error) {
    if (error instanceof InvalidScaleError) {
        console.log(`Invalid scale: ${error.message}`);
    }
}
```

## Advanced Examples

### Music Theory Application

```javascript
import { getChordNotes, getChordFrequencies } from 'soundkit-js';

function analyzeProgression(progression) {
    /**Analyze a chord progression*/
    for (const [root, quality] of progression) {
        const notes = getChordNotes(root, quality, 4);
        const frequencies = getChordFrequencies(root, quality, 4);
        console.log(`${root}${quality}: ${notes} -> ${frequencies}Hz`);
    }
}

// Analyze a II-V-I progression
const progression = [["D", "min7"], ["G", "7"], ["C", "maj7"]];
analyzeProgression(progression);
```

### Scale Visualization

```javascript
import { getScaleNotes, midiToNoteName, midiFreq } from 'soundkit-js';

function printScaleIntervals(rootNote, scaleType, octave = 4) {
    /**Print scale with note names and frequencies*/
    const midiNotes = getScaleNotes(rootNote, scaleType, octave);
    
    console.log(`${rootNote} ${scaleType} scale:`);
    for (const midi of midiNotes) {
        const noteName = midiToNoteName(midi);
        const frequency = midiFreq(noteName);
        console.log(`  ${noteName}: ${frequency}Hz`);
    }
}

printScaleIntervals("C", "major");
printScaleIntervals("A", "harmonic_minor");
```

### Tuning Analysis

```javascript
import { midiFreq } from 'soundkit-js';

function compareTunings(noteName, referencePitches) {
    /**Compare frequencies across different tuning standards*/
    console.log(`Note: ${noteName}`);
    for (const [name, pitch] of Object.entries(referencePitches)) {
        const freq = midiFreq(noteName, 2, pitch);
        console.log(`  ${name} (A4=${pitch}Hz): ${freq}Hz`);
    }
}

const tunings = {
    "Modern Standard": 440.0,
    "Baroque": 415.0,
    "Classical": 430.0,
    "Modern High": 442.0
};

compareTunings("A4", tunings);
```

## API Reference

### Notes Module

- `midiKey(noteName: string): number` - Convert note name to MIDI number
- `midiFreq(noteName: string, roundDigits?: number, concertPitch?: number): number | string` - Convert note name to frequency
- `freqToMidi(frequency: number, concertPitch?: number): number` - Convert frequency to MIDI number
- `midiToNoteName(midiNumber: number, useSharps?: boolean): string` - Convert MIDI number to note name
- `isValidMidiRange(noteName: string): boolean` - Check if note is within MIDI range
- `notesToMidi(noteList: string[]): (number | string)[]` - Convert list of notes to MIDI numbers
- `notesToFrequencies(noteList: string[], roundDigits?: number, concertPitch?: number): (number | string)[]` - Convert list of notes to frequencies

### Chords Module

- `getChordNotes(chordRoot: string, chordType?: string, octave?: number, inversion?: number): number[]` - Get MIDI notes for a chord
- `getChordFrequencies(chordRoot: string, chordType?: string, octave?: number, roundDigits?: number, inversion?: number): number[]` - Get frequencies for a chord
- `getChordNames(): string[]` - Get available chord types

### Scales Module

- `getScaleNotes(scaleRoot: string, scaleType?: string, octave?: number, numOctaves?: number): number[]` - Get MIDI notes for a scale
- `getScaleFrequencies(scaleRoot: string, scaleType?: string, octave?: number, numOctaves?: number, roundDigits?: number): number[]` - Get frequencies for a scale
- `getScaleNames(): string[]` - Get available scale types

### Utils Module

#### Validators

- `validateNoteName(noteName: string): boolean` - Validate note name format
- `validateMidiRange(midiNumber: number): boolean` - Validate MIDI number range
- `validateFrequency(frequency: number): boolean` - Validate frequency value
- `validateOctave(octave: number): boolean` - Validate octave range
- `normalizeNoteName(noteName: string): string` - Normalize note name format

#### Converters

- `frequencyToCents(freq1: number, freq2: number): number` - Convert frequency ratio to cents
- `centsToRatio(cents: number): number` - Convert cents to frequency ratio
- `ratioToCents(ratio: number): number` - Convert frequency ratio to cents
- `semitonesToRatio(semitones: number): number` - Convert semitones to frequency ratio
- `ratioToSemitones(ratio: number): number` - Convert frequency ratio to semitones
- `normalizeFrequency(frequency: number, reference?: number): number` - Normalize frequency to nearest reference

## Contributing

We welcome contributions! Please submit pull requests or issues on GitHub.

## License

SoundKit JS is released under the MIT License. See [LICENSE](LICENSE) for details.

## Support

For bug reports, feature requests, or questions:

- Create an issue on [GitHub](https://github.com/quabynahdavis/soundkit-js/issues)
- Email: <exceldavisville@gmail.com>

## Version History

- **1.0.0**: Initial release with core note, chord, and scale functionality

---

SoundKit JS is developed and maintained by Quabynah Davis.
