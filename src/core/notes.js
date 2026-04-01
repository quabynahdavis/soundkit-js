import {
    InvalidChordError,
    InvalidOctaveError,
    InvalidFrequencyError,
    InvalidNoteError,
    InvalidScaleError
} from "#config/exceptions";
import {
    CONCERT_PITCH,
    FLAT_TO_SHARP,
    note_map,
    NOTE_NAMES_FLAT,
    NOTE_NAMES_SHARP
} from "#config/constants";

export function normalize_note_name(note_name) {
    if (typeof note_name !== "string") throw new InvalidNoteError("Note name must be a string", note_name);
    note_name = (note_name.toUpperCase().replace("-", "").replace(" ", "").replace("♭", "B").replace("♯", "#"));
    return note_name;
}

export function midiKey(note_name) {
    try {
        note_name = normalize_note_name(note_name);
        const pattern = /^([CDEFGAB][B#]?)(-?\d+)$/;
        const match = note_name.match(pattern);

        if (!match) throw new InvalidNoteError(`Invalid note name format: ${note_name}`, note_name);

        let note = match[1].toUpperCase(),
            octave = parseInt(match[2]);
        if (note.length == 2 && note[1] == "B") note = FLAT_TO_SHARP[note];
        if (octave < -1 || octave > 10) throw new InvalidOctaveError(`Octave out of range (-1 to 10): ${octave}`, octave);
        if (!(note in note_map)) throw new InvalidNoteError(`Note doesn't exists: ${note}`, note);

        const note_offset = note_map[note];
        const midi_value = 12 + (octave * 12) + note_offset;

        if (!(0 <= midi_value <= 127)) throw new InvalidOctaveError(`Resulting MIDI value out of range: ${midi_value}`, midi_value);
        return midi_value;

    } catch (error) {
        console.log("An error occurred: ", error);
    }
}

export function midiFreq(note_name, round_digits = 2, concert_pitch = CONCERT_PITCH) {
    try {
        const pitch = midiKey(note_name);
        const freq = (2 ** ((pitch - 69) / 12)) * concert_pitch;
        return round_digits >= 0 ? freq.toFixed(round_digits) : freq;
    } catch (error) {
        console.log("Errors occured: ", error);
    }
}

export function freqToMidi(freq, concert_pitch = CONCERT_PITCH) {
    if (freq <= 0) throw new InvalidFrequencyError(`Frequency must be positive`, freq);
    try {
        const midi = Math.floor(12 * (Math.log2(freq / concert_pitch)) + 69);
        if (!(0 <= midi <= 127)) throw new InvalidFrequencyError(`Frequency ${freq}Hz resolves an out-of-range MIDI note: ${midi}`, freq);
        return midi;
    } catch (error) {
        console.log(`Invalid frequency value`, error)
    }
}

export function midiToNoteName(midi_number, use_sharps = true) {
    if (!(0 <= midi_number <= 127)) throw new InvalidNoteError(`Midi number out of range (0-127): ${midi_number}`, midi_number);
    const notes = use_sharps ? NOTE_NAMES_SHARP : NOTE_NAMES_FLAT;
    const octave = Math.floor(midi_number / 12) - 1;
    const note = notes[midi_number % 12];
    return `${note}${octave}`;
}

export function is_valid_midi_range(note_name) {
    try {
        const midi_val = midiKey(note_name);
        return 0 <= midi_val <= 127;
    } catch (e) {
        if (e instanceof InvalidNoteError || e instanceof InvalidScaleError) return false;
    }
}

export function notes_to_frequencies(note_list, round_digits = 2, concert_pitch = CONCERT_PITCH) {
    const results = [];
    for (note in note_list) {
        try {
            const freq = midiFreq(note, round_digits, concert_pitch);
            results.push(freq);
        }
        catch (e) { if (e instanceof InvalidNoteError || e instanceof InvalidOctaveError) results.push(String(e)); }
    }
}

export function notes_to_midi(note_list){
    const results = [];
    for (note in note_list) {
        try {
            midi = midiKey(note);
            results.push(midi);
        } catch (error) {
            if (error instanceof InvalidNoteError || error instanceof InvalidOctaveError) results.push(toString(error));
        }
    }
}