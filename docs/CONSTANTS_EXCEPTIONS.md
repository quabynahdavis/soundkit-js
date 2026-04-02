# Constants & Exceptions Documentation

## Constants

The Constants module defines essential musical and MIDI constants used throughout the SoundKit JS framework.

### CONCERT_PITCH

The standard reference frequency for concert tuning.

```javascript
export const CONCERT_PITCH = 440;  // Hertz
```

**Value:** 440 Hz

**Meaning:** In concert pitch, the A4 note (the A above middle C) is tuned to 440 Hz.

**Historical Context:**
- Adopted as ISO 16 standard in 1939
- Current international standard for orchestral tuning
- Also known as "A440"

**Alternative Tunings:**
- Baroque standard: 415 Hz
- Classical period: 420-430 Hz
- Modern high: 442-445 Hz

**Usage:**
```javascript
import { CONCERT_PITCH, midiFreq } from 'soundkit-js';

// Default concert pitch
const freq = midiFreq("A4");  // 440.0

// Custom concert pitch
const freq2 = midiFreq("A4", 2, 442.0);  // 442.0
```

---

### MIDI_RANGE

The valid range of MIDI note numbers.

```javascript
export const MIDI_RANGE = [0, 127];
```

**Value:** [0, 127]

**Meaning:**
- 0: C-1 (lowest MIDI note, ~8.2 Hz)
- 127: G9 (highest MIDI note, ~12543 Hz)
- Total: 128 possible MIDI note numbers

**Note Distribution:**
- 12 semitones (notes) per octave
- 10.75 octaves total span
- Used in all MIDI sequencers and synthesizers

**Usage:**
```javascript
import { MIDI_RANGE, validateMidiRange } from 'soundkit-js';

// Check if a MIDI number is valid
const isValid = validateMidiRange(60);  // true

// Get range boundary
const min = MIDI_RANGE[0];  // 0
const max = MIDI_RANGE[1];  // 127
```

---

### NOTE_NAMES_SHARP

Array of note names using sharp notation.

```javascript
export const NOTE_NAMES_SHARP = [
    "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"
];
```

**Index Mapping:**
- 0: C
- 1: C# (C sharp)
- 2: D
- 3: D# (D sharp)
- 4: E
- 5: F
- 6: F# (F sharp)
- 7: G
- 8: G# (G sharp)
- 9: A
- 10: A# (A sharp)
- 11: B

**Usage:**
```javascript
import { NOTE_NAMES_SHARP, midiToNoteName } from 'soundkit-js';

const noteName = midiToNoteName(61, true);  // "C#4"
const notes = NOTE_NAMES_SHARP;  // Array of note names
```

---

### NOTE_NAMES_FLAT

Array of note names using flat notation.

```javascript
export const NOTE_NAMES_FLAT = [
    "C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"
];
```

**Index Mapping:**
- 0: C
- 1: Db (D flat)
- 2: D
- 3: Eb (E flat)
- 4: E
- 5: F
- 6: Gb (G flat)
- 7: G
- 8: Ab (A flat)
- 9: A
- 10: Bb (B flat)
- 11: B

**Usage:**
```javascript
import { NOTE_NAMES_FLAT, midiToNoteName } from 'soundkit-js';

const noteName = midiToNoteName(61, false);  // "Db4"
```

---

### FLAT_TO_SHARP

Mapping of flat note names to their sharp equivalents.

```javascript
export const FLAT_TO_SHARP = {
    "DB": "C#",
    "EB": "D#",
    "FB": "E",
    "GB": "F#",
    "AB": "G#",
    "BB": "A#",
    "CB": "B",
};
```

**Remarks:**
- Used for normalization and comparison
- All keys are uppercase
- Includes enharmonic equivalents (notes that sound the same)
- Note: FB = E, CB = B (natural notes without accidentals)

**Usage:**
```javascript
import { FLAT_TO_SHARP } from 'soundkit-js';

const sharp = FLAT_TO_SHARP["DB"];  // "C#"
```

---

### note_map

Complete mapping of all valid note names to their semitone positions within an octave.

```javascript
export const note_map = {
    "C": 0, "C#": 1, "DB": 1,
    "D": 2, "D#": 3, "EB": 3,
    "E": 4, "FB": 4,
    "F": 5, "F#": 6, "GB": 6,
    "G": 7, "G#": 8, "AB": 8,
    "A": 9, "A#": 10, "BB": 10,
    "B": 11, "CB": 11
};
```

**Semitone Positions:**
```
C  = 0 semitones (start of octave)
C#/Db = 1 semitone
D  = 2 semitones
D#/Eb = 3 semitones
E  = 4 semitones
F  = 5 semitones
F#/Gb = 6 semitones
G  = 7 semitones
G#/Ab = 8 semitones
A  = 9 semitones
A#/Bb = 10 semitones
B  = 11 semitones
```

**Remarks:**
- 12 semitones per octave
- Includes all enharmonic spellings
- Used to convert note names to MIDI numbers

**Usage:**
```javascript
import { note_map } from 'soundkit-js';

const semitone = note_map["C#"];  // 1
const semitone2 = note_map["DB"]; // 1 (same as C#)
```

---

### REFERENCE_FREQUENCIES

Pre-calculated frequencies for common notes.

```javascript
export const REFERENCE_FREQUENCIES = {
    "C0": 16.35, "C#0": 17.32, "D0": 18.35, "D#0": 19.45,
    "E0": 20.60, "F0": 21.83, "F#0": 23.12, "G0": 24.50,
    "G#0": 25.96, "A0": 27.50, "A#0": 29.14, "B0": 30.87,
    "C4": 261.63, "A4": 440.00, "C5": 523.25
};
```

**Purpose:**
- Quick reference for common note frequencies
- Useful for synthesis, analysis, and tuning
- Pre-calculated to standard precision

**Notes Included:**
- Full octave C0 (lowest standard frequencies)
- C4 (middle C)
- A4 (concert pitch reference)
- C5 (high C)

**Usage:**
```javascript
import { REFERENCE_FREQUENCIES } from 'soundkit-js';

const a4Freq = REFERENCE_FREQUENCIES["A4"];  // 440.0
const c4Freq = REFERENCE_FREQUENCIES["C4"];  // 261.63
```

---

## Exceptions

The Exceptions module defines custom error classes for proper error handling.

### SoundKitError

Base error class for all SoundKit errors.

```javascript
export class SoundKitError extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
        this.message = message;
    }
}
```

**Purpose:**
- Base class for all custom exceptions
- Allows catching all SoundKit errors with `catch(error instanceof SoundKitError)`
- Proper error name and message tracking

---

### InvalidNoteError

Thrown when a note name is invalid or improperly formatted.

```javascript
export class InvalidNoteError extends SoundKitError {
    constructor(message, note) {
        super(`${message}: ${note}`);
        this.message = message;
        this.note = note;
    }
}
```

**Thrown By:**
- `midiKey()` - Invalid note format or non-existent note
- `midiToNoteName()` - MIDI number outside 0-127 range
- `normalize_note_name()` - Non-string input

**Causes:**
- Invalid note letter (not C, D, E, F, G, A, B)
- Invalid accidental (not # or b)
- Missing octave number
- Extra characters in note name

**Examples:**
```javascript
import { midiKey, InvalidNoteError } from 'soundkit-js';

try {
    midiKey("H4");  // Invalid note letter
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.error(`Invalid note: ${error.note}`);
    }
}

try {
    midiToNoteName(-1);  // Out of range
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.error(error.message);
    }
}
```

---

### InvalidOctaveError

Thrown when an octave number is outside the valid range.

```javascript
export class InvalidOctaveError extends SoundKitError {
    constructor(message, octave) {
        super(`${message}: ${octave}`);
        this.message = message;
        this.octave = octave;
    }
}
```

**Thrown By:**
- `midiKey()` - Octave outside -1 to 10
- `midiKey()` - Resulting MIDI number outside 0-127

**Valid Range:** -1 to 10
- -1: Lowest valid octave (C-1 = MIDI 0)
- 4: Middle octave (C4 = MIDI 60)
- 10: Highest valid octave (limited to avoid exceeding MIDI 127)

**Examples:**
```javascript
import { midiKey, InvalidOctaveError } from 'soundkit-js';

try {
    midiKey("C11");  // Octave too high
} catch (error) {
    if (error instanceof InvalidOctaveError) {
        console.error(`Invalid octave: ${error.octave}`);
    }
}
```

---

### InvalidFrequencyError

Thrown when a frequency value is invalid.

```javascript
export class InvalidFrequencyError extends SoundKitError {
    constructor(message, frequency) {
        super(`${message}: ${frequency}`);
        this.message = message;
        this.frequency = frequency;
    }
}
```

**Thrown By:**
- `freqToMidi()` - Negative, zero, or inaudible frequency
- `frequencyToCents()` - Invalid frequency argument
- `ratioToCents()` - Invalid ratio
- `normalizeFrequency()` - Negative frequency

**Valid Range:** > 0 and ≤ 20000 Hz (typical human hearing range)

**Examples:**
```javascript
import { freqToMidi, frequencyToCents, InvalidFrequencyError } from 'soundkit-js';

try {
    freqToMidi(-100);  // Negative frequency
} catch (error) {
    if (error instanceof InvalidFrequencyError) {
        console.error(`Invalid frequency: ${error.frequency}`);
    }
}

try {
    frequencyToCents(0, 440);  // Zero frequency
} catch (error) {
    if (error instanceof InvalidFrequencyError) {
        console.error(error.message);
    }
}
```

---

### InvalidChordError

Thrown when a chord type is not recognized or chord operation fails.

```javascript
export class InvalidChordError extends SoundKitError {
    constructor(message, chord) {
        super(`${message}: ${JSON.stringify(chord)}`);
        this.message = message;
        this.chord = chord;
    }
}
```

**Thrown By:**
- `getChordNotes()` - Unknown chord type
- `getChordNotes()` - Invalid root note

**Examples:**
```javascript
import { getChordNotes, InvalidChordError } from 'soundkit-js';

try {
    getChordNotes("C", "unknownchord", 4);
} catch (error) {
    if (error instanceof InvalidChordError) {
        console.error(error.message);
    }
}
```

---

### InvalidScaleError

Thrown when a scale type is not recognized or scale operation fails.

```javascript
export class InvalidScaleError extends SoundKitError {
    constructor(message, scale) {
        super(`${message}: ${scale}`);
        this.message = message;
        this.scale = scale;
    }
}
```

**Thrown By:**
- `getScaleNotes()` - Unknown scale type
- `getScaleNotes()` - Invalid root note

**Examples:**
```javascript
import { getScaleNotes, InvalidScaleError } from 'soundkit-js';

try {
    getScaleNotes("C", "mysticalscale", 4);
} catch (error) {
    if (error instanceof InvalidScaleError) {
        console.error(error.message);
    }
}
```

---

## Error Handling Best Practices

### Comprehensive Error Catching

```javascript
import {
    midiKey,
    InvalidNoteError,
    InvalidOctaveError,
    SoundKitError
} from 'soundkit-js';

try {
    const midi = midiKey(userInput);
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.error("Invalid note name:", error.note);
    } else if (error instanceof InvalidOctaveError) {
        console.error("Invalid octave:", error.octave);
    } else if (error instanceof SoundKitError) {
        console.error("SoundKit error:", error.message);
    } else {
        console.error("Unexpected error:", error);
    }
}
```

### Validation Before Operation

```javascript
import { validateNoteName, midiKey } from 'soundkit-js';

function safeMidiKey(noteName) {
    if (!validateNoteName(noteName)) {
        throw new Error(`Note name validation failed: ${noteName}`);
    }
    return midiKey(noteName);
}
```

### Error Recovery

```javascript
import { getChordNotes, InvalidChordError, getChordNames } from 'soundkit-js';

function getChordOrDefault(root, type = "maj", octave = 4) {
    try {
        return getChordNotes(root, type, octave);
    } catch (error) {
        if (error instanceof InvalidChordError) {
            console.warn(`Chord ${type} not found, using major instead`);
            return getChordNotes(root, "maj", octave);
        }
        throw error;
    }
}
```
