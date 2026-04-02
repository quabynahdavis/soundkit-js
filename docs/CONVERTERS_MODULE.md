# Converters Module Documentation

The Converters module provides utility functions for converting between different musical measurement units: cents, frequency ratios, semitones, and frequencies.

## Functions

### `frequencyToCents(freq1, freq2)`

Converts a frequency ratio to cents.

**Parameters:**
- `freq1` (number): Base frequency in Hertz
- `freq2` (number): Compared frequency in Hertz

**Returns:**
- (number): Difference in cents

**Throws:**
- `InvalidFrequencyError`: If either frequency is <= 0

**Formula:**
```
cents = 1200 * log₂(freq2 / freq1)
```

**Remarks:**
- 100 cents = 1 semitone
- 1200 cents = 1 octave (factor of 2)
- Positive result: freq2 is higher than freq1
- Negative result: freq2 is lower than freq1

**Examples:**
```javascript
// Octave (2x frequency)
frequencyToCents(440, 880);    // 1200.0

// Perfect fifth (1.5x frequency)
frequencyToCents(440, 660);    // 700.0

// Semitone (2^(1/12) ≈ 1.05946)
frequencyToCents(440, 466.16); // ~100.0

// Fine tuning difference
frequencyToCents(440, 441);    // ~3.93

// Lower frequency
frequencyToCents(880, 440);    // -1200.0
```

---

### `centsToRatio(cents)`

Converts cents to a frequency ratio.

**Parameters:**
- `cents` (number): Interval in cents

**Returns:**
- (number): Frequency ratio

**Formula:**
```
ratio = 2^(cents / 1200)
```

**Examples:**
```javascript
// Octave
centsToRatio(1200);            // 2.0

// Perfect fifth
centsToRatio(700);             // 1.5

// Semitone
centsToRatio(100);             // 1.05946...

// Quarter tone
centsToRatio(50);              // 1.02930...

// 1 cent
centsToRatio(1);               // 1.000578...
```

---

### `ratioToCents(ratio)`

Converts a frequency ratio to cents.

**Parameters:**
- `ratio` (number): Frequency ratio (freq2 / freq1)

**Returns:**
- (number): Interval in cents

**Throws:**
- `InvalidFrequencyError`: If ratio is <= 0

**Formula:**
```
cents = 1200 * log₂(ratio)
```

**Remarks:**
- Inverse of `centsToRatio`
- Similar to `frequencyToCents` but takes a ratio directly

**Examples:**
```javascript
// Octave (2:1)
ratioToCents(2.0);             // 1200.0

// Perfect fifth (3:2)
ratioToCents(1.5);             // 701.96

// Perfect fourth (4:3)
ratioToCents(1.33333);         // 498.04

// Major third (5:4)
ratioToCents(1.25);            // 386.31

// Minor third (6:5)
ratioToCents(1.2);             // 315.64
```

---

### `semitonesToRatio(semitones)`

Converts semitones to a frequency ratio.

**Parameters:**
- `semitones` (number): Number of semitones (can be fractional)

**Returns:**
- (number): Frequency ratio

**Formula:**
```
ratio = 2^(semitones / 12)
```

**Remarks:**
- 12 semitones = 1 octave
- 7 semitones = 1 perfect fifth
- Can handle fractional semitones (e.g., quarter tones)

**Examples:**
```javascript
// Octave (12 semitones)
semitonesToRatio(12);          // 2.0

// Perfect fifth (7 semitones)
semitonesToRatio(7);           // 1.498...

// Perfect fourth (5 semitones)
semitonesToRatio(5);           // 1.334...

// Major third (4 semitones)
semitonesToRatio(4);           // 1.259...

// Quarter tone (0.5 semitones)
semitonesToRatio(0.5);         // 1.0293...
```

---

### `ratioToSemitones(ratio)`

Converts a frequency ratio to semitones.

**Parameters:**
- `ratio` (number): Frequency ratio (freq2 / freq1)

**Returns:**
- (number): Interval in semitones (can be fractional)

**Throws:**
- `InvalidFrequencyError`: If ratio is <= 0

**Formula:**
```
semitones = 12 * log₂(ratio)
```

**Remarks:**
- Inverse of `semitonesToRatio`
- Result can be fractional (for intervals smaller than a semitone)

**Examples:**
```javascript
// Octave (2:1)
ratioToSemitones(2.0);         // 12.0

// Perfect fifth (3:2)
ratioToSemitones(1.5);         // 7.02

// Major third (5:4)
ratioToSemitones(1.25);        // 3.86

// Just intonation vs equal temperament
ratioToSemitones(1.5);         // 7.02 (just fifth)
ratioToSemitones(1.498);       // 6.99 (ET fifth)
```

---

### `normalizeFrequency(frequency, reference)`

Normalizes a frequency to the nearest reference pitch (typically A note).

**Parameters:**
- `frequency` (number): Frequency to normalize in Hertz
- `reference` (number, optional): Reference frequency to normalize to. Default: 440.0

**Returns:**
- (number): Normalized frequency

**Throws:**
- `InvalidFrequencyError`: If frequency is <= 0

**Algorithm:**
1. Calculate nearest A note based on reference pitch
2. Return that A note frequency

**Examples:**
```javascript
// Normalize to A4 (440 Hz)
normalizeFrequency(441.0);     // ~440.0
normalizeFrequency(439.0);     // ~440.0
normalizeFrequency(438.0);     // ~440.0

// Normalize to A4=442 (Baroque tuning)
normalizeFrequency(443.0, 442.0); // ~442.0

// Intermediate frequencies
normalizeFrequency(450.0);     // ~440.0
normalizeFrequency(500.0);     // ~880.0 (next A)
normalizeFrequency(400.0);     // ~220.0 (previous A)
```

**Use Cases:**
- Tuning instruments to nearest concert pitch
- Detecting pitch class without exact frequency matching

---

## Relationship Between Functions

```
Semitones ←→ Ratio ←→ Cents
    ↓           ↓         ↓
   (12)        (×2)     (1200)
 per octave   per octave per octave
```

**Conversion Chain:**
```javascript
// Start with 100 cents
const cents = 100;

// Convert to ratio
const ratio = centsToRatio(cents);         // 1.05946
console.log(ratio);

// Convert to semitones
const semitones = ratioToSemitones(ratio); // 1.0
console.log(semitones);

// Convert back to cents
const centsBack = ratioToCents(ratio);     // 100
console.log(centsBack);
```

---

## Common Musical Intervals

### Equal Temperament (12-TET)

| Interval | Semitones | Ratio | Cents |
|----------|-----------|-------|-------|
| Unison | 0 | 1.000 | 0 |
| Minor 2nd | 1 | 1.059 | 100 |
| Major 2nd | 2 | 1.122 | 200 |
| Minor 3rd | 3 | 1.189 | 300 |
| Major 3rd | 4 | 1.260 | 400 |
| Perfect 4th | 5 | 1.335 | 500 |
| Tritone | 6 | 1.414 | 600 |
| Perfect 5th | 7 | 1.498 | 700 |
| Minor 6th | 8 | 1.587 | 800 |
| Major 6th | 9 | 1.682 | 900 |
| Minor 7th | 10 | 1.782 | 1000 |
| Major 7th | 11 | 1.888 | 1100 |
| Octave | 12 | 2.000 | 1200 |

### Just Intonation

| Interval | Ratio | Cents | ET Cents | Difference |
|----------|-------|-------|----------|------------|
| Octave | 2:1 | 1200 | 1200 | 0 |
| Perfect 5th | 3:2 | 701.96 | 700 | +1.96 |
| Perfect 4th | 4:3 | 498.04 | 500 | -1.96 |
| Major 3rd | 5:4 | 386.31 | 400 | -13.69 |
| Minor 3rd | 6:5 | 315.64 | 300 | +15.64 |
| Major 6th | 5:3 | 884.36 | 900 | -15.64 |
| Minor 6th | 8:5 | 813.69 | 800 | +13.69 |

---

## Error Handling

The Converters module throws:

- `InvalidFrequencyError`: When invalid frequencies or ratios are provided

**Example:**
```javascript
import { frequencyToCents, InvalidFrequencyError } from 'soundkit-js';

try {
    frequencyToCents(-100, 440);  // Negative frequency
} catch (error) {
    if (error instanceof InvalidFrequencyError) {
        console.error("Invalid frequency:", error.message);
    }
}
```

---

## Usage Examples

### Tuning Analysis

```javascript
import { frequencyToCents } from 'soundkit-js';

function analyzeTuning(measuredFreq, referenceFreq = 440) {
    const cents = frequencyToCents(referenceFreq, measuredFreq);
    const direction = cents > 0 ? "sharp" : "flat";
    const magnitude = Math.abs(cents);
    
    console.log(`${magnitude.toFixed(2)} cents ${direction}`);
}

analyzeTuning(442);      // 7.85 cents sharp
analyzeTuning(438);      // 7.85 cents flat
```

### Just Intonation vs Equal Temperament

```javascript
import { ratioToCents } from 'soundkit-js';

function compareIntonation(name, justRatio, etCents) {
    const justCents = ratioToCents(justRatio);
    const difference = justCents - etCents;
    
    console.log(`${name}:`);
    console.log(`  Just: ${justCents.toFixed(2)} cents`);
    console.log(`  ET: ${etCents} cents`);
    console.log(`  Difference: ${difference.toFixed(2)} cents`);
}

compareIntonation("Perfect 5th", 1.5, 700);
compareIntonation("Major 3rd", 5/4, 400);
```

### Harmonic Series Calculation

```javascript
import { ratioToCents } from 'soundkit-js';

function getHarmonicSeriesCents(fundamentalNumber = 1, count = 16) {
    const harmonics = [];
    
    for (let i = fundamentalNumber + 1; i <= fundamentalNumber + count; i++) {
        const ratio = i / fundamentalNumber;
        const cents = ratioToCents(ratio);
        harmonics.push({
            number: i,
            ratio: ratio.toFixed(3),
            cents: cents.toFixed(2)
        });
    }
    
    return harmonics;
}

const series = getHarmonicSeriesCents(1, 8);
console.table(series);
```

### Musical Interval Identification

```javascript
import { ratioToSemitones } from 'soundkit-js';

const intervals = {
    'Unison': 1,
    'Minor 2nd': 16/15,
    'Major 2nd': 9/8,
    'Minor 3rd': 6/5,
    'Major 3rd': 5/4,
    'Perfect 4th': 4/3,
    'Tritone': 45/32,
    'Perfect 5th': 3/2,
    'Minor 6th': 8/5,
    'Major 6th': 5/3,
    'Minor 7th': 9/5,
    'Major 7th': 15/8,
    'Octave': 2
};

function identifyInterval(ratio) {
    const semitones = ratioToSemitones(ratio);
    
    for (const [name, value] of Object.entries(intervals)) {
        const expectedSemitones = ratioToSemitones(value);
        if (Math.abs(semitones - expectedSemitones) < 0.1) {
            return name;
        }
    }
    
    return `Unknown (${semitones.toFixed(2)} semitones)`;
}

console.log(identifyInterval(1.5));    // "Perfect 5th"
console.log(identifyInterval(5/4));    // "Major 3rd"
```

### Fine-Tuning Accuracy

```javascript
import { frequencyToCents } from 'soundkit-js';

function checkTuningAccuracy(
    measuredFreq,
    targetFreq,
    tolerance = 5  // cents
) {
    const deviation = frequencyToCents(targetFreq, measuredFreq);
    const isInTune = Math.abs(deviation) <= tolerance;
    
    return {
        target: targetFreq,
        measured: measuredFreq,
        deviation: deviation.toFixed(2),
        cents: `${deviation.toFixed(2)} cents`,
        inTune: isInTune,
        message: isInTune 
            ? `In tune within ${tolerance} cents`
            : `Out of tune by ${Math.abs(deviation).toFixed(2)} cents`
    };
}

console.log(checkTuningAccuracy(441, 440, 5));
console.log(checkTuningAccuracy(438, 440, 5));
```
