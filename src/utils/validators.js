import { InvalidNoteError, InvalidFrequencyError } from "#config/exceptions";
import { MIDI_RANGE } from "#config/constants";

export function validateNoteName(noteName) {
    if (typeof noteName !== "string") {
        return false;
    }

    const pattern = /^[CDEFGAB][B#]?-?\d+$/;
    return pattern.test(noteName.toUpperCase().replace(/ /g, ""));
}

export function validateMidiRange(midiNumber) {
    return MIDI_RANGE[0] <= midiNumber && midiNumber <= MIDI_RANGE[1];
}

export function validateFrequency(frequency) {
    return frequency > 0 && frequency <= 20000;  // Human hearing range
}

export function validateOctave(octave) {
    return -1 <= octave && octave <= 10;
}

export function normalizeNoteName(noteName) {
    if (typeof noteName !== "string") {
        throw new InvalidNoteError("Note name must be a string");
    }

    noteName = noteName.toUpperCase().replace(/-/g, "").replace(/ /g, "");
    noteName = noteName.replace(/♭/g, "B").replace(/♯/g, "#");
    return noteName;
}