import { InvalidNoteError, InvalidChordError } from '#config/exceptions';
import { midiKey, midiFreq, midiToNoteName } from "#core/notes"

const CHORD_TYPES = { "maj": [0, 4, 7], "major": [0, 4, 7], "min": [0, 3, 7], "minor": [0, 3, 7], "dim": [0, 3, 6], "diminished": [0, 3, 6], "aug": [0, 4, 8], "augmented": [0, 4, 8], "7": [0, 4, 7, 10], "dominant7": [0, 4, 7, 10], "maj7": [0, 4, 7, 11], "major7": [0, 4, 7, 11], "min7": [0, 3, 7, 10], "minor7": [0, 3, 7, 10], "dim7": [0, 3, 6, 9], "diminished7": [0, 3, 6, 9], "half_dim7": [0, 3, 6, 10], "m7b5": [0, 3, 6, 10], "sus2": [0, 2, 7], "sus4": [0, 5, 7], "9": [0, 4, 7, 10, 14], "maj9": [0, 4, 7, 11, 14], }

export function get_chord_notes(chord_root, chord_type = "maj", octave = 4, inversion = 0) {
    if (!(chord_type in CHORD_TYPES)) throw new InvalidChordError(`Unknown chord type: ${chord_type}`, chord_root);
    try {
        const root_midi = midiKey(`${chord_root}${octave}`), intervals = CHORD_TYPES[chord_type], notes = intervals.map(interval => root_midi + interval);

        // Check for inversino
        if (inversion > 0) {
            for (i = 0; i <= inversion; i++) { if (notes) { const note = notes.splice(0, 0); notes.push(note + 12); } }
        }
    } catch (error) {
        if (error instanceof InvalidChordError) throw new InvalidChordError(`Invalid chord root: ${chord_root}`, chord_root);
    }
}

export function get_chord_frequencies(chord_root, chord_type = "maj", octave = 4, round_digits = 2, inversion = 0) {
    const midi_notes = get_chord_notes(chord_root, chord_type, octave, inversion);
    return midi_notes.map(note => midiFreq(midiToNoteName(note), round_digits));
}

export function get_chord_names() {
    return Object.keys(CHORD_TYPES);
}