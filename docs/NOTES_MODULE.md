# Notes Module Documentation

The Notes module provides comprehensive functionality for converting between different musical note representations: note names, MIDI numbers, and frequencies.

## Functions

### `midiKey(noteName)`

Converts a note name to its corresponding MIDI note number.

**Parameters:**
- `noteName` (string): The note name in the format `[Note][Accidental][Octave]`
  - Note: C, D, E, F, G, A, B
  - Accidental: `#` (sharp), `b` (flat), or omitted
  - Octave: -1 to 10

**Returns:**
- (number): MIDI note number (0-127)

**Throws:**
- `InvalidNoteError`: If the note name format is invalid or the note doesn't exist
- `InvalidOctaveError`: If the octave is outside the range -1 to 10
- `InvalidOctaveError`: If the resulting MIDI value is outside 0-127

**Examples:**
```javascript
midiKey("C4");      // 60
midiKey("A4");      // 69
midiKey("C#4");     // 61
midiKey("Db4");     // 61
midiKey("G-1");     // 1
midiKey("C10");     // 120
```

**Notes:**
- Case insensitive: "c4" and "C4" are equivalent
- Flats and sharps are interchangeable (Db = C#)
- Whitespace and hyphens are automatically stripped

---

### `midiFreq(noteName, roundDigits, concertPitch)`

Converts a note name to its frequency in Hertz.

**Parameters:**
- `noteName` (string): The note name (see `midiKey` for format)
- `roundDigits` (number, optional): Number of decimal places to round to. Default: 2
  - Use -1 to return unrounded value
- `concertPitch` (number, optional): Reference frequency for A4. Default: 440.0

**Returns:**
- (number | string): The frequency rounded to specified digits, or error string

**Examples:**
```javascript
midiFreq("A4");              // "440.0"
midiFreq("C4");              // "261.63"
midiFreq("A4", 4);           // "440.0000"
midiFreq("A3", 2);           // "220.0"
midiFreq("A4", -1);          // 440 (unrounded)
midiFreq("A4", 2, 442.0);    // "442.0"
```

**Formula:**
```
frequency = 2^((midi - 69) / 12) * concertPitch
```

---

### `freqToMidi(frequency, concertPitch)`

Converts a frequency in Hertz to its corresponding MIDI note number.

**Parameters:**
- `frequency` (number): The frequency in Hertz
- `concertPitch` (number, optional): Reference frequency for A4. Default: 440.0

**Returns:**
- (number): MIDI note number (0-127)

**Throws:**
- `InvalidFrequencyError`: If frequency is <= 0
- `InvalidFrequencyError`: If the resulting MIDI note is outside 0-127

**Examples:**
```javascript
freqToMidi(440.0);     // 69
freqToMidi(261.63);    // 60
freqToMidi(880.0);     // 81
freqToMidi(442.0, 442.0); // 69
```

**Formula:**
```
midi = floor(12 * log2(frequency / concertPitch) + 69)
```

---

### `midiToNoteName(midiNumber, useSharps)`

Converts a MIDI note number to its note name.

**Parameters:**
- `midiNumber` (number): MIDI note number (0-127)
- `useSharps` (boolean, optional): Use sharp notation instead of flats. Default: true

**Returns:**
- (string): Note name in format `[Note][Accidental][Octave]`

**Throws:**
- `InvalidNoteError`: If MIDI number is outside 0-127

**Examples:**
```javascript
midiToNoteName(60);           // "C4"
midiToNoteName(69);           // "A4"
midiToNoteName(61);           // "C#4"
midiToNoteName(61, false);    // "Db4"
midiToNoteName(0);            // "C-1"
midiToNoteName(127);          // "G9"
```

---

### `isValidMidiRange(noteName)`

Checks if a note name corresponds to a valid MIDI range.

**Parameters:**
- `noteName` (string): The note name (see `midiKey` for format)

**Returns:**
- (boolean): true if valid, false otherwise

**Examples:**
```javascript
isValidMidiRange("C4");      // true
isValidMidiRange("C-1");     // true
isValidMidiRange("G9");      // true
isValidMidiRange("C11");     // false (octave too high)
isValidMidiRange("H4");      // false (invalid note)
```

---

### `notesToMidi(noteList)`

Converts an array of note names to MIDI numbers. Non-error values are converted; errors are returned as strings.

**Parameters:**
- `noteList` (string[]): Array of note names

**Returns:**
- (number | string)[]: Array with MIDI numbers and error messages for invalid notes

**Examples:**
```javascript
notesToMidi(["C4", "E4", "G4"]);
// [60, 64, 67]

notesToMidi(["C4", "invalid", "G4"]);
// [60, "Error: InvalidNoteError: ...", 67]
```

---

### `notesToFrequencies(noteList, roundDigits, concertPitch)`

Converts an array of note names to frequencies.

**Parameters:**
- `noteList` (string[]): Array of note names
- `roundDigits` (number, optional): Number of decimal places. Default: 2
- `concertPitch` (number, optional): Reference pitch (A4). Default: 440.0

**Returns:**
- (number | string)[]: Array with frequencies and error messages for invalid notes

**Examples:**
```javascript
notesToFrequencies(["C4", "E4", "G4", "A4"]);
// [261.63, 329.63, 392.0, 440.0]

notesToFrequencies(["C4", "E4", "G4", "A4"], 4);
// [261.6256, 329.6276, 391.9954, 440.0]
```

---

## Standard Constants

The Notes module uses these standard constants (defined in constants.js):

- `CONCERT_PITCH`: 440.0 (Standard A4 frequency)
- `NOTE_NAMES_SHARP`: ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
- `NOTE_NAMES_FLAT`: ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
- `MIDI_RANGE`: [0, 127]

---

## Error Handling

The Notes module can throw the following custom errors:

- `InvalidNoteError`: Thrown for invalid note names or missing octaves
- `InvalidOctaveError`: Thrown when octave is outside -1 to 10
- `InvalidFrequencyError`: Thrown when frequency is invalid

---

## Examples

### Complete Workflow

```javascript
import { midiKey, midiFreq, freqToMidi, midiToNoteName } from 'soundkit-js';

// Convert note name to MIDI
const midi = midiKey("C4");        // 60

// Convert MIDI to frequency
const freq = freqToMidi(midi);     // 440

// Convert frequency back to note name
const noteName = midiToNoteName(freq); // "A4"

// Round frequency to 4 decimal places
const preciseFreq = midiFreq("C4", 4); // "261.6256"
```

### Error Handling

```javascript
import { midiKey, InvalidNoteError, InvalidOctaveError } from 'soundkit-js';

try {
    const midi = midiKey("H4");  // Invalid note
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.error("Invalid note:", error.message);
    }
}

try {
    const midi = midiKey("C11");  // Octave too high
} catch (error) {
    if (error instanceof InvalidOctaveError) {
        console.error("Invalid octave:", error.message);
    }
}
```
