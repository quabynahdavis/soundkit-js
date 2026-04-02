# Chords Module Documentation

The Chords module provides functionality for generating chords, retrieving chord information, and working with chord inversions and frequencies.

## Functions

### `getChordNotes(chordRoot, chordType, octave, inversion)`

Generates MIDI notes for a chord with optional inversion.

**Parameters:**
- `chordRoot` (string): Root note name (e.g., "C", "G#", "Bb")
- `chordType` (string, optional): Type of chord. Default: "maj"
- `octave` (number, optional): Octave of the root note. Default: 4
- `inversion` (number, optional): Inversion level (0=root, 1=first, 2=second, etc.). Default: 0

**Returns:**
- (number[]): Array of MIDI note numbers

**Throws:**
- `InvalidChordError`: If the chord type is not recognized
- `InvalidNoteError`: If the chord root is invalid

**Examples:**
```javascript
// Root position
getChordNotes("C", "maj", 4, 0);        // [60, 64, 67]

// First inversion
getChordNotes("C", "maj", 4, 1);        // [64, 67, 72]

// Second inversion
getChordNotes("C", "maj", 4, 2);        // [67, 72, 76]

// Different octaves
getChordNotes("C", "maj", 3);           // [48, 52, 55]
getChordNotes("C", "maj", 5);           // [72, 76, 79]

// Different chord types
getChordNotes("D", "min", 4);           // [62, 65, 69]
getChordNotes("G", "7", 4);             // [67, 71, 74, 77]
getChordNotes("C", "maj7", 4);          // [60, 64, 67, 71]
```

**Algorithm:**
1. Convert root note to MIDI number
2. Get intervals for the chord type
3. Add intervals to root MIDI number
4. Apply inversions by moving notes up an octave (12 semitones)

---

### `getChordFrequencies(chordRoot, chordType, octave, roundDigits, inversion)`

Generates frequencies for a chord.

**Parameters:**
- `chordRoot` (string): Root note name
- `chordType` (string, optional): Type of chord. Default: "maj"
- `octave` (number, optional): Octave of the root. Default: 4
- `roundDigits` (number, optional): Decimal places to round to. Default: 2
- `inversion` (number, optional): Inversion level. Default: 0

**Returns:**
- (number[]): Array of frequencies in Hertz

**Examples:**
```javascript
// Standard C major chord
getChordFrequencies("C", "maj", 4);
// [261.63, 329.63, 392.0]

// With higher precision
getChordFrequencies("C", "maj", 4, 4);
// [261.6256, 329.6276, 391.9954]

// With inversion
getChordFrequencies("C", "maj", 4, 2, 1);
// [329.63, 392.0, 523.25]

// Different chord types
getChordFrequencies("D", "min", 4);
// [293.66, 349.23, 392.0]
```

---

### `getChordNames()`

Returns a list of all available chord types.

**Parameters:**
- None

**Returns:**
- (string[]): Array of chord type names

**Examples:**
```javascript
const chords = getChordNames();
console.log(chords);
// ['maj', 'major', 'min', 'minor', 'dim', 'diminished', 'aug', 
//  'augmented', '7', 'dominant7', 'maj7', 'major7', 'min7', 'minor7', 
//  'dim7', 'diminished7', 'half_dim7', 'm7b5', 'sus2', 'sus4', '9', 'maj9']

// Check if a chord type exists
if (chords.includes("maj7")) {
    console.log("maj7 chord is supported");
}
```

---

## Supported Chord Types

The module supports 22 different chord types organized by quality:

### Triads
- `maj` / `major`: Major (0, 4, 7)
- `min` / `minor`: Minor (0, 3, 7)
- `dim` / `diminished`: Diminished (0, 3, 6)
- `aug` / `augmented`: Augmented (0, 4, 8)

### Suspended Chords
- `sus2`: Suspended 2nd (0, 2, 7)
- `sus4`: Suspended 4th (0, 5, 7)

### Seventh Chords
- `7` / `dominant7`: Dominant 7th (0, 4, 7, 10)
- `maj7` / `major7`: Major 7th (0, 4, 7, 11)
- `min7` / `minor7`: Minor 7th (0, 3, 7, 10)

### Extended Seventh Chords
- `dim7` / `diminished7`: Diminished 7th (0, 3, 6, 9)
- `half_dim7` / `m7b5`: Half-diminished 7th (0, 3, 6, 10)

### Extended Chords
- `9` / `maj9`: 9th Chord (0, 4, 7, 10, 14)

**Note:** Intervals are in semitones relative to the root note.

---

## Chord Inversions

### Inversion Levels

- **Root Position** (inversion=0): Root note is the lowest note
- **First Inversion** (inversion=1): Third of the chord is the lowest note
- **Second Inversion** (inversion=2): Fifth of the chord is the lowest note
- **Higher Inversions** (inversion>2): Continues moving lowest note up by octaves

### Example

For C major chord (C4, E4, G4):

```javascript
// Root position: C, E, G (60, 64, 67)
getChordNotes("C", "maj", 4, 0);  // [60, 64, 67]

// First inversion: E, G, C (64, 67, 72)
getChordNotes("C", "maj", 4, 1);  // [64, 67, 72]

// Second inversion: G, C, E (67, 72, 76)
getChordNotes("C", "maj", 4, 2);  // [67, 72, 76]

// Third inversion: C, E, G (72, 76, 79)
getChordNotes("C", "maj", 4, 3);  // [72, 76, 79]
```

---

## Error Handling

The Chords module can throw:

- `InvalidChordError`: When an unknown chord type is requested
- `InvalidNoteError`: When an invalid root note is provided

**Examples:**
```javascript
import { getChordNotes, InvalidChordError, InvalidNoteError } from 'soundkit-js';

try {
    getChordNotes("C", "unknown_chord", 4);
} catch (error) {
    if (error instanceof InvalidChordError) {
        console.error("Chord type not supported:", error.message);
    }
}

try {
    getChordNotes("H", "maj", 4);
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.error("Invalid root note:", error.message);
    }
}
```

---

## Common Chord Progressions

### II-V-I Progression (C Major)
```javascript
import { getChordNotes, getChordFrequencies } from 'soundkit-js';

// D minor, G dominant 7, C major
const dMinor = getChordNotes("D", "min", 4);     // [62, 65, 69]
const gDominant7 = getChordNotes("G", "7", 4);  // [67, 71, 74, 77]
const cMajor = getChordNotes("C", "maj", 4);    // [60, 64, 67]
```

### Cycle of Fifths
```javascript
const chordProgression = [
    getChordNotes("C", "maj", 4),
    getChordNotes("F", "maj", 4),
    getChordNotes("B♭", "maj", 4),
    getChordNotes("E♭", "maj", 4),
];
```

### Blues Progression
```javascript
// 12-bar blues in F
const blues = [
    getChordNotes("F", "7", 4),     // I7
    getChordNotes("B♭", "7", 4),    // IV7
    getChordNotes("F", "7", 4),     // I7
    getChordNotes("C", "7", 4),     // V7
];
```

---

## Usage Examples

### Analyze Chord Quality
```javascript
import { getChordNotes, getChordFrequencies, midiToNoteName } from 'soundkit-js';

function analyzeChord(root, type, octave = 4) {
    const notes = getChordNotes(root, type, octave);
    const frequencies = getChordFrequencies(root, type, octave);
    
    console.log(`${root} ${type} Chord:`);
    for (let i = 0; i < notes.length; i++) {
        const noteName = midiToNoteName(notes[i]);
        console.log(`  ${noteName}: ${frequencies[i]}Hz`);
    }
}

analyzeChord("G", "maj7");
```

### Convert Between Inversions
```javascript
import { getChordNotes } from 'soundkit-js';

function showInversions(root, type, octave = 4) {
    console.log(`All inversions of ${root} ${type}:`);
    for (let inv = 0; inv < 3; inv++) {
        const notes = getChordNotes(root, type, octave, inv);
        console.log(`  Inversion ${inv}: ${notes.join(", ")}`);
    }
}

showInversions("D", "min");
```

### MIDI Playback Setup
```javascript
import { getChordFrequencies } from 'soundkit-js';

// Get frequencies for synthesizer
const frequencies = getChordFrequencies("A", "min7");
// Use frequencies to generate audio tones
frequencies.forEach(freq => {
    // Create oscillator at frequency
    console.log(`Playing ${freq}Hz`);
});
```
