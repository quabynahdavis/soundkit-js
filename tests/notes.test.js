import {
    midiKey,
    midiFreq,
    freqToMidi,
    midiToNoteName,
    notesToMidi,
    notesToFrequencies,
    isValidMidiRange,
} from "../src/core/notes.js";
import {
    InvalidNoteError,
    InvalidOctaveError,
    InvalidFrequencyError,
} from "../src/config/exceptions.js";
import { describe, test,expect } from "vitest";

describe("Notes", () => {
    test("midiKey basic notes", () => {
        expect(midiKey("C4")).toBe(60);
        expect(midiKey("A4")).toBe(69);
        expect(midiKey("C0")).toBe(12);
        expect(midiKey("C1")).toBe(24);
        expect(midiKey("G9")).toBe(127);
    });

    test("midiKey sharps", () => {
        expect(midiKey("C#4")).toBe(61);
        expect(midiKey("D#4")).toBe(63);
        expect(midiKey("F#4")).toBe(66);
        expect(midiKey("G#4")).toBe(68);
        expect(midiKey("A#4")).toBe(70);
    });

    test("midiKey flats", () => {
        expect(midiKey("Db4")).toBe(61);
        expect(midiKey("Eb4")).toBe(63);
        expect(midiKey("Gb4")).toBe(66);
        expect(midiKey("Ab4")).toBe(68);
        expect(midiKey("Bb4")).toBe(70);
    });

    test("midiKey case insensitive", () => {
        expect(midiKey("c4")).toBe(60);
        expect(midiKey("C#4")).toBe(61);
        expect(midiKey("db4")).toBe(61);
    });

    test("midiKey invalid notes", () => {
        expect(() => midiKey("H4")).toThrow(InvalidNoteError);
        expect(() => midiKey("C")).toThrow(InvalidNoteError);
        expect(() => midiKey("C#4extra")).toThrow(InvalidNoteError);
    });

    test("midiKey invalid octaves", () => {
        expect(() => midiKey("C11")).toThrow(InvalidOctaveError);
        expect(() => midiKey("C-2")).toThrow(InvalidOctaveError);
    });

    test("midiFreq basic", () => {
        expect(parseFloat(midiFreq("A4"))).toBeCloseTo(440.0, 2);
        expect(parseFloat(midiFreq("C4"))).toBeCloseTo(261.63, 2);
        expect(parseFloat(midiFreq("A3"))).toBeCloseTo(220.0, 2);
    });

    test("midiFreq rounding", () => {
        const freqNoRound = midiFreq("C4", -1);
        expect(typeof freqNoRound).toBe("number");

        const freqRounded = midiFreq("C4", 4);
        expect(freqRounded.split(".")[1].length).toBe(4);
    });

    test("midiFreq custom concert pitch", () => {
        const freq442 = parseFloat(midiFreq("A4", 2, 442.0));
        expect(freq442).toBeCloseTo(442.0, 2);
    });

    test("freqToMidi basic", () => {
        expect(freqToMidi(440.0)).toBe(69);
        expect(freqToMidi(261.63)).toBe(60);
        expect(freqToMidi(880.0)).toBe(81);
    });

    test("freqToMidi custom concert pitch", () => {
        expect(freqToMidi(442.0, 442.0)).toBe(69);
    });

    test("freqToMidi invalid frequencies", () => {
        expect(() => freqToMidi(-100.0)).toThrow(InvalidFrequencyError);
        expect(() => freqToMidi(0.0)).toThrow(InvalidFrequencyError);
    });

    test("midiToNoteName basic", () => {
        expect(midiToNoteName(60)).toBe("C4");
        expect(midiToNoteName(69)).toBe("A4");
        expect(midiToNoteName(0)).toBe("C-1");
        expect(midiToNoteName(127)).toBe("G9");
    });

    test("midiToNoteName flats", () => {
        expect(midiToNoteName(61, false)).toBe("Db4");
        expect(midiToNoteName(63, false)).toBe("Eb4");
        expect(midiToNoteName(66, false)).toBe("Gb4");
    });

    test("midiToNoteName invalid midi", () => {
        expect(() => midiToNoteName(-1)).toThrow(InvalidNoteError);
        expect(() => midiToNoteName(128)).toThrow(InvalidNoteError);
    });

    test("notesToMidi", () => {
        const notes = ["C4", "E4", "G4", "A4", "invalid_note"];
        const result = notesToMidi(notes);

        expect(result[0]).toBe(60);
        expect(result[1]).toBe(64);
        expect(result[2]).toBe(67);
        expect(result[3]).toBe(69);
        expect(typeof result[4]).toBe("string"); // Error message
    });

    test("notesToFrequencies", () => {
        const notes = ["C4", "E4", "G4", "A4"];
        const frequencies = notesToFrequencies(notes);

        expect(parseFloat(frequencies[0])).toBeCloseTo(261.63, 2);
        expect(parseFloat(frequencies[1])).toBeCloseTo(329.63, 2);
        expect(parseFloat(frequencies[2])).toBeCloseTo(392.0, 2);
        expect(parseFloat(frequencies[3])).toBeCloseTo(440.0, 2);
    });

    test("isValidMidiRange", () => {
        expect(isValidMidiRange("C4")).toBe(true);
        expect(isValidMidiRange("C-1")).toBe(true);
        expect(isValidMidiRange("G9")).toBe(true);
        expect(isValidMidiRange("C11")).toBe(false);
        expect(isValidMidiRange("H4")).toBe(false);
    });
});