# Validators Module Documentation

The Validators module provides utility functions for validating musical inputs and normalizing note names.

## Functions

### `validateNoteName(noteName)`

Validates if a string is a properly formatted note name.

**Parameters:**
- `noteName` (string): The note name to validate

**Returns:**
- (boolean): true if valid, false otherwise

**Validation Criteria:**
- Must be a string
- Format: `[A-G][#b]?-?\d+`
- Contains valid note (A-G)
- Optional accidental (# or b)
- Optional negative sign for octave
- Valid octave number

**Examples:**
```javascript
validateNoteName("C4");        // true
validateNoteName("C#4");       // true
validateNoteName("Db4");       // true
validateNoteName("A-1");       // true
validateNoteName("G9");        // true

validateNoteName("H4");        // false (invalid note)
validateNoteName("C");         // false (missing octave)
validateNoteName("4");         // false (missing note)
validateNoteName("C4extra");   // false (extra characters)
validateNoteName(123);         // false (not a string)
```

---

### `validateMidiRange(midiNumber)`

Validates if a number is within the MIDI range.

**Parameters:**
- `midiNumber` (number): The MIDI number to validate

**Returns:**
- (boolean): true if within 0-127, false otherwise

**Examples:**
```javascript
validateMidiRange(0);          // true
validateMidiRange(60);         // true
validateMidiRange(127);        // true

validateMidiRange(-1);         // false
validateMidiRange(128);        // false
validateMidiRange(200);        // false
```

---

### `validateFrequency(frequency)`

Validates if a frequency is positive and within the human hearing range.

**Parameters:**
- `frequency` (number): The frequency in Hertz to validate

**Returns:**
- (boolean): true if valid (>0 and ≤20000), false otherwise

**Remarks:**
- The upper limit (20000 Hz) represents the approximate upper limit of human hearing
- The lower limit (>0) prevents invalid negative and zero frequencies
- Used for validating audio frequencies, not necessarily MIDI frequencies

**Examples:**
```javascript
validateFrequency(440.0);      // true (A4)
validateFrequency(20.0);       // true (lowest human hearing)
validateFrequency(20000.0);    // true (highest human hearing)
validateFrequency(261.63);     // true (C4)

validateFrequency(-100.0);     // false (negative)
validateFrequency(0.0);        // false (zero)
validateFrequency(30000.0);    // false (beyond hearing range)
```

---

### `validateOctave(octave)`

Validates if an octave is within reasonable range.

**Parameters:**
- `octave` (number): The octave number to validate

**Returns:**
- (boolean): true if within -1 to 10, false otherwise

**Remarks:**
- Octave -1 is the lowest: C-1 = MIDI 0
- Octave 10 is limited to avoid G10+ exceeding MIDI range
- Higher octaves would result in MIDI numbers > 127

**Examples:**
```javascript
validateOctave(-1);            // true (lowest MIDI octave)
validateOctave(0);             // true
validateOctave(4);             // true (middle C octave)
validateOctave(10);            // true (highest valid)

validateOctave(-2);            // false (too low)
validateOctave(11);            // false (too high)
```

---

### `normalizeNoteName(noteName)`

Converts various note formats to a standard uppercase format.

**Parameters:**
- `noteName` (string): The note name to normalize

**Returns:**
- (string): Normalized note name in uppercase

**Throws:**
- `InvalidNoteError`: If the input is not a string

**Transformation Rules:**
1. Convert to uppercase
2. Remove hyphens: "C-4" → "C4"
3. Remove spaces: "C 4" → "C4"
4. Replace flat symbols: "♭" → "B"
5. Replace sharp symbols: "♯" → "#"

**Examples:**
```javascript
normalizeNoteName("c4");        // "C4"
normalizeNoteName("C#4");       // "C#4"
normalizeNoteName("db4");       // "DB4"
normalizeNoteName("C ♯4");      // "C#4"
normalizeNoteName("C ♭4");      // "CB4"
normalizeNoteName("C-4");       // "C4"
normalizeNoteName("C 4");       // "C4"
normalizeNoteName("c ♯ 4");     // "C#4"
```

---

## Validation Workflow

Typical validation sequence:

```javascript
import {
    validateNoteName,
    validateOctave,
    validaFrequency,
    validateMidiRange,
    normalizeNoteName
} from 'soundkit-js';

function validateAndNormalizeNote(input) {
    // Step 1: Check format
    if (!validateNoteName(input)) {
        return { valid: false, error: "Invalid note format" };
    }
    
    // Step 2: Normalize
    const normalized = normalizeNoteName(input);
    
    // Step 3: Extract octave and validate
    const octaveMatch = normalized.match(/-?\d+$/);
    const octave = parseInt(octaveMatch[0]);
    
    if (!validateOctave(octave)) {
        return { valid: false, error: "Invalid octave" };
    }
    
    return { valid: true, normalized };
}
```

---

## Error Handling

The Validators module throws:

- `InvalidNoteError`: When `normalizeNoteName` receives a non-string

**Example:**
```javascript
import { normalizeNoteName, InvalidNoteError } from 'soundkit-js';

try {
    normalizeNoteName(123);  // Not a string
} catch (error) {
    if (error instanceof InvalidNoteError) {
        console.error("Invalid input:", error.message);
    }
}
```

---

## Usage Examples

### Input Validation
```javascript
import { validateNoteName, validateOctave, midiKey } from 'soundkit-js';

function safeMidiKey(noteName) {
    if (!validateNoteName(noteName)) {
        throw new Error(`Invalid note name: ${noteName}`);
    }
    
    return midiKey(noteName);
}

try {
    const midi = safeMidiKey("C4");
} catch (error) {
    console.error(error.message);
}
```

### Batch Validation
```javascript
import { validateNoteName, validateFrequency } from 'soundkit-js';

function validateNoteList(notes) {
    const results = notes.map(note => ({
        note,
        valid: validateNoteName(note),
        error: validateNoteName(note) ? null : "Invalid format"
    }));
    
    return results;
}

const notes = ["C4", "D4", "invalid", "E4"];
const validation = validateNoteList(notes);
console.log(validation);
```

### Frequency Range Checking
```javascript
import { validateFrequency, validateMidiRange, midiFreq } from 'soundkit-js';

function isAudibleNote(noteName) {
    const freq = parseFloat(midiFreq(noteName));
    return validateFrequency(freq);
}

console.log(isAudibleNote("C4"));      // true
console.log(isAudibleNote("A0"));      // true
console.log(isAudibleNote("C-1"));     // true (27.5 Hz)
```

### Normalize User Input
```javascript
import { normalizeNoteName, midiKey } from 'soundkit-js';

function userFriendlyMidiKey(userInput) {
    try {
        const normalized = normalizeNoteName(userInput);
        return midiKey(normalized);
    } catch (error) {
        console.error("Could not convert:", error.message);
        return null;
    }
}

// Accepts various formats
userFriendlyMidiKey("c4");         // 60
userFriendlyMidiKey("C#4");        // 61
userFriendlyMidiKey("db4");        // 61
userFriendlyMidiKey("C ♯4");       // 61
```
