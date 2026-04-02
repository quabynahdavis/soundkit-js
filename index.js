/**
 * SoundKit JS - Main Entry Point
 * Re-exports all public API functions from core modules
 */

// ═══════════════════════════════════════════════════════════════════════════════
// CORE MODULES
// ═══════════════════════════════════════════════════════════════════════════════

// Notes Module
export {
    normalize_note_name,
    midiKey,
    midiFreq,
    freqToMidi,
    midiToNoteName,
    notes_to_midi,
    notes_to_frequencies,
    is_valid_midi_range,
} from './src/core/notes.js';

// Chords Module
export {
    getChordNotes,
    getChordFrequencies,
    get_chord_names,
} from './src/core/chords.js';

// Scales Module
export {
    getScaleNotes,
    getScaleFrequencies,
    getScaleNames,
} from './src/core/scales.js';

// ═══════════════════════════════════════════════════════════════════════════════
// UTILITIES
// ═══════════════════════════════════════════════════════════════════════════════

// Validators
export {
    validateNoteName,
    validateMidiRange,
    validateFrequency,
    validateOctave,
    normalizeNoteName,
} from './src/utils/validators.js';

// Converters
export {
    frequencyToCents,
    centsToRatio,
    ratioToCents,
    semitonesToRatio,
    ratioToSemitones,
    normalizeFrequency,
} from './src/utils/converters.js';

// ═══════════════════════════════════════════════════════════════════════════════
// CONFIG (Constants & Exceptions)
// ═══════════════════════════════════════════════════════════════════════════════

// Constants
export {
    CONCERT_PITCH,
    MIDI_RANGE,
    FLAT_TO_SHARP,
    NOTE_NAMES_SHARP,
    NOTE_NAMES_FLAT,
    note_map,
} from './src/config/constants.js';

// Exceptions
export {
    SoundKitError,
    InvalidNoteError,
    InvalidOctaveError,
    InvalidFrequencyError,
    InvalidChordError,
    InvalidScaleError,
} from './src/config/exceptions.js';
