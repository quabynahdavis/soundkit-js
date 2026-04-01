import { midiKey, midiToNoteName, midiFreq } from "./notes.js";
import { InvalidScaleError, InvalidNoteError } from "#config/exceptions";

const SCALE_TYPES = {
    "major": [0, 2, 4, 5, 7, 9, 11],
    "minor": [0, 2, 3, 5, 7, 8, 10],
    "natural_minor": [0, 2, 3, 5, 7, 8, 10],
    "harmonic_minor": [0, 2, 3, 5, 7, 8, 11],
    "melodic_minor": [0, 2, 3, 5, 7, 9, 11],
    "pentatonic_major": [0, 2, 4, 7, 9],
    "pentatonic_minor": [0, 3, 5, 7, 10],
    "blues": [0, 3, 5, 6, 7, 10],
    "dorian": [0, 2, 3, 5, 7, 9, 10],
    "phrygian": [0, 1, 3, 5, 7, 8, 10],
    "lydian": [0, 2, 4, 6, 7, 9, 11],
    "mixolydian": [0, 2, 4, 5, 7, 9, 10],
    "locrian": [0, 1, 3, 5, 6, 8, 10],
    "whole_tone": [0, 2, 4, 6, 8, 10],
};

export function getScaleNotes(scaleRoot, scaleType = "major", octave = 4, numOctaves = 1) {
    if (!(scaleType in SCALE_TYPES)) {
        throw new InvalidScaleError(`Unknown scale type: ${scaleType}`);
    }

    try {
        const rootMidi = midiKey(`${scaleRoot}${octave}`);
        const intervals = SCALE_TYPES[scaleType];
        const notes = [];

        for (let octaveOffset = 0; octaveOffset < numOctaves; octaveOffset++) {
            for (const interval of intervals) {
                const noteMidi = rootMidi + interval + (12 * octaveOffset);
                if (noteMidi <= 127) {
                    notes.push(noteMidi);
                }
            }
        }

        return notes;
    } catch (error) {
        if (error instanceof InvalidNoteError) {
            throw new InvalidScaleError(`Invalid scale root: ${scaleRoot}`);
        }
        throw error;
    }
}

export function getScaleFrequencies(scaleRoot, scaleType = "major", octave = 4, numOctaves = 1, roundDigits = 2) {
    const midiNotes = getScaleNotes(scaleRoot, scaleType, octave, numOctaves);
    return midiNotes.map(note => parseFloat(midiFreq(midiToNoteName(note), roundDigits)));
}

export function getScaleNames() {
    return Object.keys(SCALE_TYPES);
}