# SoundKit JS - Complete API Documentation

Welcome to the SoundKit JS documentation. This guide provides comprehensive reference for all modules, functions, and classes in the framework.

## Table of Contents

1. **[Core Modules](#core-modules)**
   - Notes Module
   - Chords Module
   - Scales Module

2. **[Utility Modules](#utility-modules)**
   - Validators Module
   - Converters Module

3. **[System Components](#system-components)**
   - Constants
   - Exceptions

4. **[Quick References](#quick-references)**
   - Supported Scales
   - Supported Chords
   - Error Types

---

## Core Modules

### Notes Module
**File:** `src/core/notes.js`

Handles all conversions between note names, MIDI numbers, and frequencies.

**Key Functions:**
- `midiKey(noteName)` - Convert note name to MIDI number
- `midiFreq(noteName, roundDigits?, concertPitch?)` - Convert note to frequency
- `freqToMidi(frequency, concertPitch?)` - Convert frequency to MIDI
- `midiToNoteName(midiNumber, useSharps?)` - Convert MIDI to note name
- `isValidMidiRange(noteName)` - Check if note is valid
- `notesToMidi(noteList)` - Batch convert notes to MIDI
- `notesToFrequencies(noteList, roundDigits?, concertPitch?)` - Batch convert to frequencies

**Documentation:** [See NOTES_MODULE.md](./NOTES_MODULE.md)

---

### Chords Module
**File:** `src/core/chords.js`

Generates chords with support for inversions and multiple types.

**Key Functions:**
- `getChordNotes(chordRoot, chordType?, octave?, inversion?)` - Get MIDI notes for a chord
- `getChordFrequencies(chordRoot, chordType?, octave?, roundDigits?, inversion?)` - Get chord frequencies
- `getChordNames()` - List all available chord types

**Supported Chord Types:** 22 types including major, minor, 7th, diminished, augmented, and more

**Documentation:** [See CHORDS_MODULE.md](./CHORDS_MODULE.md)

---

### Scales Module
**File:** `src/core/scales.js`

Generates musical scales with support for multiple octaves and scale types.

**Key Functions:**
- `getScaleNotes(scaleRoot, scaleType?, octave?, numOctaves?)` - Get MIDI notes for a scale
- `getScaleFrequencies(scaleRoot, scaleType?, octave?, numOctaves?, roundDigits?)` - Get scale frequencies
- `getScaleNames()` - List all available scale types

**Supported Scale Types:** 14 types including major, minor modes, pentatonic, blues, and more

**Documentation:** [See SCALES_MODULE.md](./SCALES_MODULE.md)

---

## Utility Modules

### Validators Module
**File:** `src/utils/validators.js`

Provides input validation and normalization functions.

**Key Functions:**
- `validateNoteName(noteName)` - Check if note name is valid
- `validateMidiRange(midiNumber)` - Check if MIDI number is valid
- `validateFrequency(frequency)` - Check if frequency is valid
- `validateOctave(octave)` - Check if octave is valid
- `normalizeNoteName(noteName)` - Normalize note name format

**Documentation:** [See VALIDATORS_MODULE.md](./VALIDATORS_MODULE.md)

---

### Converters Module
**File:** `src/utils/converters.js`

Converts between musical measurement units: cents, ratios, semitones, frequencies.

**Key Functions:**
- `frequencyToCents(freq1, freq2)` - Convert frequency ratio to cents
- `centsToRatio(cents)` - Convert cents to frequency ratio
- `ratioToCents(ratio)` - Convert ratio to cents
- `semitonesToRatio(semitones)` - Convert semitones to ratio
- `ratioToSemitones(ratio)` - Convert ratio to semitones
- `normalizeFrequency(frequency, reference?)` - Normalize to nearest reference

**Documentation:** [See CONVERTERS_MODULE.md](./CONVERTERS_MODULE.md)

---

## System Components

### Constants
**File:** `src/config/constants.js`

Pre-defined musical constants used throughout the framework.

**Available Constants:**
- `CONCERT_PITCH` - Standard A4 reference (440 Hz)
- `MIDI_RANGE` - Valid MIDI range [0, 127]
- `NOTE_NAMES_SHARP` - Sharp note names array
- `NOTE_NAMES_FLAT` - Flat note names array
- `FLAT_TO_SHARP` - Flat to sharp mapping
- `note_map` - Note name to semitone position mapping
- `REFERENCE_FREQUENCIES` - Pre-calculated reference frequencies

**Documentation:** [See CONSTANTS_EXCEPTIONS.md](./CONSTANTS_EXCEPTIONS.md)

---

### Exceptions
**File:** `src/config/exceptions.js`

Custom error classes for proper error handling.

**Available Exceptions:**
- `SoundKitError` - Base error class
- `InvalidNoteError` - Invalid note name
- `InvalidOctaveError` - Invalid octave
- `InvalidFrequencyError` - Invalid frequency
- `InvalidChordError` - Invalid chord type
- `InvalidScaleError` - Invalid scale type

**Documentation:** [See CONSTANTS_EXCEPTIONS.md](./CONSTANTS_EXCEPTIONS.md)

---

## Quick References

### Supported Scales

| Scale | Intervals | Notes |
|-------|-----------|-------|
| major | 0,2,4,5,7,9,11 | 7 notes |
| minor | 0,2,3,5,7,8,10 | 7 notes (natural minor) |
| harmonic_minor | 0,2,3,5,7,8,11 | Minor with raised 7 |
| melodic_minor | 0,2,3,5,7,9,11 | Minor with raised 6,7 |
| pentatonic_major | 0,2,4,7,9 | 5 notes |
| pentatonic_minor | 0,3,5,7,10 | 5 notes |
| blues | 0,3,5,6,7,10 | 6 notes (minor pent + flat 5) |
| dorian | 0,2,3,5,7,9,10 | 2nd mode |
| phrygian | 0,1,3,5,7,8,10 | 3rd mode |
| lydian | 0,2,4,6,7,9,11 | 4th mode |
| mixolydian | 0,2,4,5,7,9,10 | 5th mode |
| locrian | 0,1,3,5,6,8,10 | 7th mode |
| whole_tone | 0,2,4,6,8,10 | 6 notes |

**Aliases:** Many scales have multiple names (e.g., "minor" and "natural_minor")

---

### Supported Chords

| Chord | Intervals | Examples |
|-------|-----------|----------|
| maj/major | 0,4,7 | C, Cmaj |
| min/minor | 0,3,7 | Cm, Cmin |
| dim/diminished | 0,3,6 | Cdim, Cdimished |
| aug/augmented | 0,4,8 | Caug, Caugmented |
| 7/dominant7 | 0,4,7,10 | C7, Cdom7 |
| maj7/major7 | 0,4,7,11 | Cmaj7, Cmajor7 |
| min7/minor7 | 0,3,7,10 | Cm7, Cmin7 |
| dim7/diminished7 | 0,3,6,9 | Cdim7, Cdimished7 |
| half_dim7/m7b5 | 0,3,6,10 | Cø7, Cm7b5 |
| sus2 | 0,2,7 | Csus2 |
| sus4 | 0,5,7 | Csus4 |
| 9 | 0,4,7,10,14 | C9 |
| maj9 | 0,4,7,11,14 | Cmaj9 |

---

### Error Types and Causes

| Error Type | Thrown By | Causes |
|------------|-----------|--------|
| InvalidNoteError | midiKey(), midiToNoteName() | Invalid note letter, missing octave, extra chars |
| InvalidOctaveError | midiKey() | Octave < -1 or > 10, MIDI out of range |
| InvalidFrequencyError | freqToMidi(), frequencyToCents(), etc. | Negative/zero frequency, out of range |
| InvalidChordError | getChordNotes(), getChordFrequencies() | Unknown chord type, invalid root |
| InvalidScaleError | getScaleNotes(), getScaleFrequencies() | Unknown scale type, invalid root |

---

## Common Workflows

### 1. Convert Note Name to Frequency
```javascript
import { midiFreq } from 'soundkit-js';

const frequency = midiFreq("C4", 2);  // "261.63" Hz
```

### 2. Generate a Chord
```javascript
import { getChordNotes, getChordFrequencies } from 'soundkit-js';

const cMajorNotes = getChordNotes("C", "maj", 4);
const cMajorFreqs = getChordFrequencies("C", "maj", 4);
```

### 3. Generate a Scale
```javascript
import { getScaleNotes, getScaleFrequencies } from 'soundkit-js';

const cMajorScale = getScaleNotes("C", "major", 4);
const frequencies = getScaleFrequencies("C", "major", 4);
```

### 4. Validate Input
```javascript
import { validateNoteName, validateOctave } from 'soundkit-js';

if (validateNoteName("C4") && validateOctave(4)) {
    // Safe to proceed
}
```

### 5. Convert Between Units
```javascript
import { frequencyToCents, ratioToSemitones } from 'soundkit-js';

const cents = frequencyToCents(440, 880);  // 1200
const semitones = ratioToSemitones(2.0);  // 12
```

---

## Module Dependencies

```
notes.js
  ├── Constants (CONCERT_PITCH, NOTE_NAMES, note_map)
  └── Exceptions (InvalidNoteError, InvalidOctaveError)

chords.js
  ├── notes.js
  ├── Constants
  └── Exceptions (InvalidChordError, InvalidNoteError)

scales.js
  ├── notes.js
  ├── Constants
  └── Exceptions (InvalidScaleError, InvalidNoteError)

validators.js
  ├── Constants (MIDI_RANGE)
  └── Exceptions (InvalidNoteError)

converters.js
  ├── Constants (CONCERT_PITCH)
  └── Exceptions (InvalidFrequencyError)
```

---

## Entry Points

### Main Export (index.js)

All functions and classes are re-exported from the main entry point:

```javascript
import {
    // Notes
    midiKey, midiFreq, freqToMidi, midiToNoteName,
    isValidMidiRange, notesToMidi, notesToFrequencies,
    
    // Chords
    getChordNotes, getChordFrequencies, getChordNames,
    
    // Scales
    getScaleNotes, getScaleFrequencies, getScaleNames,
    
    // Validators
    validateNoteName, validateMidiRange, validateFrequency,
    validateOctave, normalizeNoteName,
    
    // Converters
    frequencyToCents, centsToRatio, ratioToCents,
    semitonesToRatio, ratioToSemitones, normalizeFrequency,
    
    // Constants
    CONCERT_PITCH, MIDI_RANGE, REFERENCE_FREQUENCIES,
    NOTE_NAMES_SHARP, NOTE_NAMES_FLAT,
    
    // Exceptions
    SoundKitError, InvalidNoteError, InvalidOctaveError,
    InvalidFrequencyError, InvalidChordError, InvalidScaleError
} from 'soundkit-js';
```

---

## Performance Considerations

### Most Expensive Operations
1. Scale generation over multiple octaves
2. Batch frequency conversions
3. MIDI to note name conversions with many notes

### Optimization Tips
- Pre-compute scales used frequently
- Cache chord notes for standard progressions
- Use batch functions for processing multiple notes
- Validate input once rather than repeatedly

### Memory Usage
- Scale generation: O(n) where n = notes generated
- Chord generation: O(1) for single chord (typically 3-4 notes)
- Validator functions: O(1) constant memory

---

## Testing

All modules include comprehensive test suites:

- `tests/test_notes.js` - Notes module tests
- `tests/test_chords.js` - Chords module tests
- `tests/test_scales.js` - Scales module tests
- `tests/test_utils.js` - Validators and Converters tests

Run tests with: `npm test`

---

## Version History

- **1.0.0** - Initial release with core note, chord, and scale functionality
- **1.0.1+** - Ongoing improvements and bug fixes

---

## Additional Resources

- **README.md** - Getting started guide
- **NOTES_MODULE.md** - Detailed Notes module documentation
- **CHORDS_MODULE.md** - Detailed Chords module documentation
- **SCALES_MODULE.md** - Detailed Scales module documentation
- **VALIDATORS_MODULE.md** - Detailed Validators module documentation
- **CONVERTERS_MODULE.md** - Detailed Converters module documentation
- **CONSTANTS_EXCEPTIONS.md** - Constants and Exceptions reference

---

## Support & Contributing

For bug reports, feature requests, or contributions, please refer to the main README and GitHub repository.

---

**SoundKit JS** - A Comprehensive JavaScript Framework for Musical Note Processing, MIDI Manipulation and Music Theory Operations
