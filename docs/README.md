# Documentation Index

Welcome to the SoundKit JS documentation! This is your guide to understanding and using the framework.

## 📚 Documentation Files

### Getting Started
- **[README.md](../README.md)** - Main overview and quick start guide
- **[API_REFERENCE.md](./API_REFERENCE.md)** - Complete API reference with all modules

### Core Modules Documentation

#### 🎵 [NOTES_MODULE.md](./NOTES_MODULE.md)
Comprehensive guide to note conversions and operations.
- Convert between note names, MIDI numbers, and frequencies
- Support for sharps, flats, and various note formats
- Batch processing of multiple notes
- Main functions: `midiKey()`, `midiFreq()`, `freqToMidi()`, `midiToNoteName()`

#### 🎹 [CHORDS_MODULE.md](./CHORDS_MODULE.md)
Complete reference for chord generation and manipulation.
- Generate chords with 22 different types
- Support for chord inversions
- Get chord frequencies for synthesis
- Main functions: `getChordNotes()`, `getChordFrequencies()`, `getChordNames()`

#### 🎼 [SCALES_MODULE.md](./SCALES_MODULE.md)
Detailed guide to scale generation across multiple octaves.
- Support for 14 scale types including modes and pentatonic
- Multi-octave scale generation
- Scale frequencies and intervals
- Main functions: `getScaleNotes()`, `getScaleFrequencies()`, `getScaleNames()`

### Utility Modules Documentation

#### ✅ [VALIDATORS_MODULE.md](./VALIDATORS_MODULE.md)
Input validation and normalization utilities.
- Validate note names, MIDI ranges, frequencies, octaves
- Normalize note formats (case, symbols, spacing)
- Validation workflow examples
- Main functions: `validateNoteName()`, `validateMidiRange()`, `validateFrequency()`, `normalizeNoteName()`

#### 🔄 [CONVERTERS_MODULE.md](./CONVERTERS_MODULE.md)
Music theory conversions between different units.
- Convert between cents, frequency ratios, semitones
- Equal temperament and just intonation reference
- Tuning analysis and comparison tools
- Main functions: `frequencyToCents()`, `ratioToSemitones()`, `normalizeFrequency()`

### Reference Documentation

#### 📋 [CONSTANTS_EXCEPTIONS.md](./CONSTANTS_EXCEPTIONS.md)
System constants and error handling.
- Musical constants (CONCERT_PITCH, MIDI_RANGE, etc.)
- Complete exception reference
- Error types and best practices
- Classes: `SoundKitError`, `InvalidNoteError`, `InvalidChordError`, etc.

---

## 🎯 Quick Navigation by Task

### I want to...

**Convert a note name to MIDI**
→ See [NOTES_MODULE.md - midiKey()](./NOTES_MODULE.md#midikeynotename)

**Convert a note to frequency**
→ See [NOTES_MODULE.md - midiFreq()](./NOTES_MODULE.md#midifreqnotename-rounddigits-concertpitch)

**Generate a chord**
→ See [CHORDS_MODULE.md - getChordNotes()](./CHORDS_MODULE.md#getchordnoteschordroot-chordtype-octave-inversion)

**Generate a scale**
→ See [SCALES_MODULE.md - getScaleNotes()](./SCALES_MODULE.md#getscalenotesscaleroot-scaletype-octave-numoctaves)

**Validate user input**
→ See [VALIDATORS_MODULE.md](./VALIDATORS_MODULE.md)

**Convert between musical units (cents, semitones, ratios)**
→ See [CONVERTERS_MODULE.md](./CONVERTERS_MODULE.md)

**Handle errors properly**
→ See [CONSTANTS_EXCEPTIONS.md - Exceptions](./CONSTANTS_EXCEPTIONS.md#exceptions)

**Understand available constants**
→ See [CONSTANTS_EXCEPTIONS.md - Constants](./CONSTANTS_EXCEPTIONS.md#constants)

---

## 📖 Topics

### Notes and Octaves
See [NOTES_MODULE.md](./NOTES_MODULE.md)
- Note format and naming conventions
- MIDI number system (0-127)
- Octave range and relationships

### Chords and Inversions
See [CHORDS_MODULE.md](./CHORDS_MODULE.md)
- 22 supported chord types
- Root position vs inversions
- Chord frequency generation

### Scales and Modes
See [SCALES_MODULE.md](./SCALES_MODULE.md)
- 14 scale types
- Modal scales (Dorian, Phrygian, etc.)
- Pentatonic and special scales

### Input Validation
See [VALIDATORS_MODULE.md](./VALIDATORS_MODULE.md)
- Validate note names
- Check MIDI range
- Verify frequencies
- Normalize formats

### Music Theory Math
See [CONVERTERS_MODULE.md](./CONVERTERS_MODULE.md)
- Cents and ratios
- Semitones and frequency relationships
- Equal temperament vs just intonation
- Tuning analysis

### Error Handling
See [CONSTANTS_EXCEPTIONS.md](./CONSTANTS_EXCEPTIONS.md)
- Exception types
- Error recovery patterns
- Best practices

---

## 🚀 Common Workflows

### Workflow 1: Convert Note to MIDI and Frequency
```javascript
// See NOTES_MODULE.md for complete examples
const midi = midiKey("C4");           // 60
const freq = midiFreq("C4");          // "261.63"
```

### Workflow 2: Generate and Play a Chord
```javascript
// See CHORDS_MODULE.md for complete examples
const notes = getChordNotes("C", "maj", 4);
const freqs = getChordFrequencies("C", "maj", 4);
// [60, 64, 67], [261.63, 329.63, 392.0]
```

### Workflow 3: Create a Scale Pattern
```javascript
// See SCALES_MODULE.md for complete examples
const scale = getScaleNotes("C", "major", 4);
const frequencies = getScaleFrequencies("C", "major", 4);
```

### Workflow 4: Validate and Convert User Input
```javascript
// See VALIDATORS_MODULE.md for complete examples
if (validateNoteName(userInput)) {
    const midi = midiKey(normalizeNoteName(userInput));
}
```

### Workflow 5: Analyze Tuning
```javascript
// See CONVERTERS_MODULE.md for complete examples
const cents = frequencyToCents(440, measuredFreq);
// Positive = sharp, negative = flat
```

---

## 📚 Function Count by Module

- **Notes Module**: 7 functions
- **Chords Module**: 3 functions
- **Scales Module**: 3 functions
- **Validators Module**: 5 functions
- **Converters Module**: 6 functions
- **Total**: 24 exported functions

---

## 🔗 Module Dependencies

```
Independent → Constants, Exceptions
     ↓
validators.js, converters.js
     ↓
notes.js
     ↓
chords.js, scales.js
```

---

## 📊 Supported Content

### Note Names
- Single-letter notes: C, D, E, F, G, A, B
- Accidentals: # (sharp), b (flat)
- Octave range: -1 to 10
- Example: "C#4", "Db4", "G-1"

### Chord Types
- 22 types: major, minor, 7th, maj7, min7, dim, aug, sus2, sus4, maj9, and more
- Supports inversions (root, first, second, etc.)
- Example: "maj", "min7", "dim7"

### Scale Types
- 14 types: major, minor modes, pentatonic, blues, whole tone, etc.
- All 7 primary modes (Ionian, Dorian, Phrygian, etc.)
- Multi-octave generation
- Example: "major", "harmonic_minor", "pentatonic_major"

### Error Types
- InvalidNoteError
- InvalidOctaveError
- InvalidFrequencyError
- InvalidChordError
- InvalidScaleError

---

## 🎓 Learning Path

1. **Start Here**: Read [README.md](../README.md) for overview
2. **Learn Notes**: Deep dive into [NOTES_MODULE.md](./NOTES_MODULE.md)
3. **Add Chords**: Explore [CHORDS_MODULE.md](./CHORDS_MODULE.md)
4. **Work with Scales**: Study [SCALES_MODULE.md](./SCALES_MODULE.md)
5. **Validate Input**: Review [VALIDATORS_MODULE.md](./VALIDATORS_MODULE.md)
6. **Advanced Math**: Check [CONVERTERS_MODULE.md](./CONVERTERS_MODULE.md)
7. **Handle Errors**: Understand [CONSTANTS_EXCEPTIONS.md](./CONSTANTS_EXCEPTIONS.md)
8. **See Examples**: Check specific module docs for code examples
9. **Full API**: Reference [API_REFERENCE.md](./API_REFERENCE.md) for complete overview

---

## 💡 Tips & Tricks

- **Pre-compute frequently used scales/chords** for performance
- **Use batch functions** (notesToMidi, notesToFrequencies) for multiple notes
- **Validate input early** to catch errors quickly
- **Use try-catch blocks** around operations that may throw
- **Reference the examples** in each module documentation
- **Check CONSTANTS_EXCEPTIONS.md** for all error types

---

## 🔍 Index of Functions

### Notes Module Functions
- `midiKey(noteName)` - Note name → MIDI number
- `midiFreq(noteName, roundDigits?, concertPitch?)` - Note name → Frequency
- `freqToMidi(frequency, concertPitch?)` - Frequency → MIDI number
- `midiToNoteName(midiNumber, useSharps?)` - MIDI number → Note name
- `isValidMidiRange(noteName)` - Validate note is in MIDI range
- `notesToMidi(noteList)` - Batch: Note names → MIDI numbers
- `notesToFrequencies(noteList, roundDigits?, concertPitch?)` - Batch: Notes → Frequencies

### Chords Module Functions
- `getChordNotes(chordRoot, chordType?, octave?, inversion?)` - Generate MIDI notes
- `getChordFrequencies(chordRoot, chordType?, octave?, roundDigits?, inversion?)` - Generate frequencies
- `getChordNames()` - Get all supported chord types

### Scales Module Functions
- `getScaleNotes(scaleRoot, scaleType?, octave?, numOctaves?)` - Generate MIDI notes
- `getScaleFrequencies(scaleRoot, scaleType?, octave?, numOctaves?, roundDigits?)` - Generate frequencies
- `getScaleNames()` - Get all supported scale types

### Validators Module Functions
- `validateNoteName(noteName)` - Check if note name format is valid
- `validateMidiRange(midiNumber)` - Check if MIDI number is in range
- `validateFrequency(frequency)` - Check if frequency is valid
- `validateOctave(octave)` - Check if octave is in valid range
- `normalizeNoteName(noteName)` - Standardize note name format

### Converters Module Functions
- `frequencyToCents(freq1, freq2)` - Frequency ratio → Cents
- `centsToRatio(cents)` - Cents → Frequency ratio
- `ratioToCents(ratio)` - Frequency ratio → Cents
- `semitonesToRatio(semitones)` - Semitones → Frequency ratio
- `ratioToSemitones(ratio)` - Frequency ratio → Semitones
- `normalizeFrequency(frequency, reference?)` - Normalize to nearest reference

---

## 📞 Need Help?

1. **Check the README** in the parent directory
2. **Refer to specific module docs** linked above
3. **Review error messages** and CONSTANTS_EXCEPTIONS.md
4. **Look at code examples** in each module documentation
5. **Check API_REFERENCE.md** for complete overview

Happy musicmaking with SoundKit JS! 🎵

