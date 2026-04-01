import { InvalidNoteError, InvalidChordError } from '#config/exceptions';
import { midiKey, midiFreq, midiToNoteName } from "./notes.js"

const CHORD_TYPES = { "maj": [0, 4, 7], "major": [0, 4, 7], "min": [0, 3, 7], "minor": [0, 3, 7], "dim": [0, 3, 6], "diminished": [0, 3, 6], "aug": [0, 4, 8], "augmented": [0, 4, 8], "7": [0, 4, 7, 10], "dominant7": [0, 4, 7, 10], "maj7": [0, 4, 7, 11], "major7": [0, 4, 7, 11], "min7": [0, 3, 7, 10], "minor7": [0, 3, 7, 10], "dim7": [0, 3, 6, 9], "diminished7": [0, 3, 6, 9], "half_dim7": [0, 3, 6, 10], "m7b5": [0, 3, 6, 10], "sus2": [0, 2, 7], "sus4": [0, 5, 7], "9": [0, 4, 7, 10, 14], "maj9": [0, 4, 7, 11, 14], }

export function getChordNotes(chordRoot, chordType = "maj", octave = 4, inversion = 0) {
    if (!(chordType in CHORD_TYPES)) {
        throw new InvalidChordError(`Unknown chord type: ${chordType}`);
    }

    try {
        const rootMidi = midiKey(`${chordRoot}${octave}`);
        const intervals = CHORD_TYPES[chordType];
        let notes = intervals.map(interval => rootMidi + interval);

        // Apply inversion
        if (inversion > 0) {
            for (let i = 0; i < inversion; i++) {
                if (notes.length > 0) {
                    const note = notes.shift();
                    notes.push(note + 12);
                }
            }
        }

        return notes;
    } catch (error) {
        if (error instanceof InvalidNoteError) {
            throw new InvalidChordError(`Invalid chord root: ${chordRoot}`);
        }
        throw error;
    }
}

export function getChordFrequencies(chordRoot, chordType = "maj", octave = 4, roundDigits = 2, inversion = 0) {
    const midiNotes = getChordNotes(chordRoot, chordType, octave, inversion);
    return midiNotes.map(note => parseFloat(midiFreq(midiToNoteName(note), roundDigits)));
}

export function get_chord_names() {
    return Object.keys(CHORD_TYPES);
}