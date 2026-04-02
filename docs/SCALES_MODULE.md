# Scales Module Documentation

The Scales module provides functionality for generating musical scales, retrieving scale information, and working with multiple octaves and different scale types.

## Functions

### `getScaleNotes(scaleRoot, scaleType, octave, numOctaves)`

Generates MIDI notes for a musical scale.

**Parameters:**
- `scaleRoot` (string): Root note name (e.g., "C", "G#", "Bb")
- `scaleType` (string, optional): Type of scale. Default: "major"
- `octave` (number, optional): Starting octave. Default: 4
- `numOctaves` (number, optional): Number of octaves to generate. Default: 1

**Returns:**
- (number[]): Array of MIDI note numbers within the valid MIDI range (0-127)

**Throws:**
- `InvalidScaleError`: If the scale type is not recognized
- `InvalidScaleError`: If the scale root is invalid

**Examples:**
```javascript
// Single octave scales
getScaleNotes("C", "major", 4);
// [60, 62, 64, 65, 67, 69, 71]

getScaleNotes("A", "minor", 4);
// [69, 71, 72, 74, 76, 77, 79]

// Multiple octaves
getScaleNotes("C", "major", 4, 2);
// [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81, 83]

// Different starting octaves
getScaleNotes("C", "major", 3);
// [48, 50, 52, 53, 55, 57, 59]

getScaleNotes("C", "major", 5);
// [72, 74, 76, 77, 79, 81, 83]
```

**Algorithm:**
1. Validate scale type and root note
2. Convert root note to MIDI number
3. Add scale intervals starting from root
4. Extend to multiple octaves by adding 12 semitones per octave
5. Filter out notes outside MIDI range (0-127)

---

### `getScaleFrequencies(scaleRoot, scaleType, octave, numOctaves, roundDigits)`

Generates frequencies for a musical scale.

**Parameters:**
- `scaleRoot` (string): Root note name
- `scaleType` (string, optional): Type of scale. Default: "major"
- `octave` (number, optional): Starting octave. Default: 4
- `numOctaves` (number, optional): Number of octaves. Default: 1
- `roundDigits` (number, optional): Decimal places to round to. Default: 2

**Returns:**
- (number[]): Array of frequencies in Hertz

**Examples:**
```javascript
// C major scale frequencies
getScaleFrequencies("C", "major", 4);
// [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88]

// With higher precision
getScaleFrequencies("C", "major", 4, 1, 4);
// [261.6256, 293.6648, 329.6276, 349.2282, 391.9954, 440.0, 493.8833]

// A harmonic minor over 2 octaves
getScaleFrequencies("A", "harmonic_minor", 4, 2);
// [440.0, 493.88, 523.25, 587.33, 659.25, 698.46, 783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.51, 1396.91, 1567.98]
```

---

### `getScaleNames()`

Returns a list of all available scale types.

**Parameters:**
- None

**Returns:**
- (string[]): Array of scale type names

**Examples:**
```javascript
const scales = getScaleNames();
console.log(scales);
// ['major', 'minor', 'natural_minor', 'harmonic_minor', 'melodic_minor',
//  'pentatonic_major', 'pentatonic_minor', 'blues', 'dorian', 'phrygian',
//  'lydian', 'mixolydian', 'locrian', 'whole_tone']

// Check if a scale type exists
if (scales.includes("harmonic_minor")) {
    console.log("harmonic_minor is supported");
}
```

---

## Supported Scale Types

### Heptatonic (7-note) Scales

#### Major Scales
- `major`: Ionian mode (0, 2, 4, 5, 7, 9, 11)

#### Minor Scales
- `minor`: Natural minor (0, 2, 3, 5, 7, 8, 10)
- `natural_minor`: Same as minor
- `harmonic_minor`: Minor with raised 7th (0, 2, 3, 5, 7, 8, 11)
- `melodic_minor`: Minor with raised 6th and 7th (0, 2, 3, 5, 7, 9, 11)

#### Modes
- `dorian`: 2nd mode of major scale (0, 2, 3, 5, 7, 9, 10)
- `phrygian`: 3rd mode of major scale (0, 1, 3, 5, 7, 8, 10)
- `lydian`: 4th mode of major scale (0, 2, 4, 6, 7, 9, 11)
- `mixolydian`: 5th mode of major scale (0, 2, 4, 5, 7, 9, 10)
- `locrian`: 7th mode of major scale (0, 1, 3, 5, 6, 8, 10)

### Pentatonic Scales
- `pentatonic_major`: Major pentatonic (0, 2, 4, 7, 9)
- `pentatonic_minor`: Minor pentatonic (0, 3, 5, 7, 10)

### Other Popular Scales
- `blues`: Blues scale (0, 3, 5, 6, 7, 10)
- `whole_tone`: Whole tone scale (0, 2, 4, 6, 8, 10)

**Note:** Intervals are in semitones relative to the root note.

---

## Scale Modes Explained

The seven modes of the major scale can be generated from a single root by thinking of them as starting from different scale degrees:

```javascript
import { getScaleNotes } from 'soundkit-js';

// C major scale and its modes
// All starting from C, same notes

// Mode I: Ionian (Major)
getScaleNotes("C", "major", 4);        // C D E F G A B

// Mode II: Dorian
getScaleNotes("B♭", "dorian", 3);      // C D E♭ F G A B♭

// Mode III: Phrygian
getScaleNotes("A♭", "phrygian", 3);    // C D♭ E♭ F G A♭ B♭

// Mode IV: Lydian
getScaleNotes("G", "lydian", 3);       // C D E F♯ G A B

// Mode V: Mixolydian
getScaleNotes("F", "mixolydian", 3);   // C D E F G A B♭

// Mode VI: Aeolian (Natural Minor)
getScaleNotes("E♭", "natural_minor", 3); // C D E♭ F G A♭ B♭

// Mode VII: Locrian
getScaleNotes("D♭", "locrian", 3);     // C D♭ E♭ F G♭ A♭ B♭
```

---

## Error Handling

The Scales module can throw:

- `InvalidScaleError`: When an unknown scale type is requested
- `InvalidScaleError`: When an invalid root note is provided
- `InvalidNoteError`: When the root note cannot be converted to MIDI

**Examples:**
```javascript
import { getScaleNotes, InvalidScaleError } from 'soundkit-js';

try {
    getScaleNotes("C", "unknown_scale", 4);
} catch (error) {
    if (error instanceof InvalidScaleError) {
        console.error("Scale type not supported:", error.message);
    }
}

try {
    getScaleNotes("H", "major", 4);
} catch (error) {
    if (error instanceof InvalidScaleError) {
        console.error("Invalid scale root:", error.message);
    }
}
```

---

## Common Musical Scales

### Natural Minor (Relative Minor)
```javascript
// Relative minor is 3 semitones below major
getScaleNotes("C", "major", 4);           // [60, 62, 64, 65, 67, 69, 71]
getScaleNotes("A", "natural_minor", 4);   // [69, 71, 72, 74, 76, 77, 79] - same notes
```

### Harmonic Minor (Classical)
```javascript
// Natural minor with raised 7th for leading tone
getScaleNotes("A", "harmonic_minor", 4);
// [69, 71, 72, 74, 76, 77, 80]
```

### Melodic Minor (Jazz)
```javascript
// Ascending: raised 6th and 7th
// Descending: typically uses natural minor
getScaleNotes("A", "melodic_minor", 4);
// [69, 71, 72, 74, 76, 78, 80]
```

### Pentatonic Scales
```javascript
// Major pentatonic: remove 4th and 7th from major
getScaleNotes("C", "pentatonic_major", 4);
// [60, 62, 64, 67, 69]

// Minor pentatonic: relative to major pentatonic
getScaleNotes("A", "pentatonic_minor", 4);
// [69, 72, 74, 76, 79]
```

### Blues Scale
```javascript
// Minor pentatonic + flat 5
getScaleNotes("C", "blues", 4);
// [60, 63, 65, 66, 67, 70]
```

---

## Common Scale Patterns

### Chromatic Scale
```javascript
// Generate chromatic scale manually (not built-in)
function getChromaticScale(root, octaves = 1) {
    const midi = midiKey(`${root}4`);
    const chromatic = [];
    for (let i = 0; i < 12 * octaves; i++) {
        chromatic.push(midi + i);
    }
    return chromatic;
}
```

### Harmonic Series
```javascript
// Generate harmonic series from a fundamental
function getHarmonicSeries(fundamental, count = 16) {
    const harmonics = [];
    for (let i = 1; i <= count; i++) {
        harmonics.push(fundamental * i);
    }
    return harmonics;
}
```

---

## Usage Examples

### Analyze Scale Structure
```javascript
import { getScaleNotes, midiToNoteName } from 'soundkit-js';

function analyzeScale(root, scaleType, octave = 4) {
    const midiNotes = getScaleNotes(root, scaleType, octave);
    
    console.log(`${root} ${scaleType} scale:`);
    for (let i = 0; i < midiNotes.length; i++) {
        const noteName = midiToNoteName(midiNotes[i]);
        const degree = i + 1;
        console.log(`  ${degree}: ${noteName}`);
    }
}

analyzeScale("G", "major");
```

### Display Scale with Frequencies
```javascript
import { getScaleNotes, getScaleFrequencies, midiToNoteName } from 'soundkit-js';

function displayScale(root, scaleType, octave = 4) {
    const notes = getScaleNotes(root, scaleType, octave);
    const frequencies = getScaleFrequencies(root, scaleType, octave);
    
    console.log(`${root} ${scaleType} scale:`);
    for (let i = 0; i < notes.length; i++) {
        const noteName = midiToNoteName(notes[i]);
        console.log(`  ${noteName}: ${frequencies[i]}Hz`);
    }
}

displayScale("D", "harmonic_minor");
```

### Find Common Scales for a Note
```javascript
import { getScaleNames, getScaleNotes } from 'soundkit-js';

function findScalesContainingNote(targetNote, rootNote) {
    const scales = getScaleNames();
    const matching = [];
    
    for (const scale of scales) {
        const notesMidi = getScaleNotes(rootNote, scale);
        if (notesMidi.includes(midiKey(targetNote))) {
            matching.push(scale);
        }
    }
    
    return matching;
}

// Find all scales of C that contain E♯ (F)
const scales = findScalesContainingNote("F", "C");
console.log(scales);
```

### Create Scale Sequence
```javascript
import { getScaleNotes } from 'soundkit-js';

// Ascending and descending scale pattern
function getScalePattern(root, scaleType, octave = 4) {
    const ascend = getScaleNotes(root, scaleType, octave);
    const descend = [...ascend].reverse().slice(1);
    
    return [...ascend, ...descend];
}

const pattern = getScalePattern("C", "major");
console.log("Scale pattern (up and down):", pattern);
```

### Compare Scale Types
```javascript
import { getScaleNotes, getScaleNames } from 'soundkit-js';

function compareScales(root, octave = 4) {
    const scaleTypes = getScaleNames();
    
    console.log(`Comparing scales with root ${root}:`);
    for (const type of scaleTypes) {
        const notes = getScaleNotes(root, type, octave);
        console.log(`  ${type}: ${notes.length} notes`);
    }
}

compareScales("C");
```
