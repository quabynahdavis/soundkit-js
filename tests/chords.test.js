import {
    getChordNotes,
    getChordFrequencies,
    getChordNames,
} from "../src/core/chords.js";
import { InvalidChordError, InvalidNoteError } from "../src/config/exceptions.js";
import { describe, test,expect } from "vitest";

describe("Chords", () => {
    test("getChordNotes major", () => {
        const cMajor = getChordNotes("C", "maj", 4);
        expect(cMajor).toEqual([60, 64, 67]);

        const gMajor = getChordNotes("G", "major", 4);
        expect(gMajor).toEqual([67, 71, 74]);
    });

    test("getChordNotes minor", () => {
        const cMinor = getChordNotes("C", "min", 4);
        expect(cMinor).toEqual([60, 63, 67]);

        const dMinor = getChordNotes("D", "minor", 4);
        expect(dMinor).toEqual([62, 65, 69]);
    });

    test("getChordNotes seventh", () => {
        const cMajor7 = getChordNotes("C", "maj7", 4);
        expect(cMajor7).toEqual([60, 64, 67, 71]);

        const gDominant7 = getChordNotes("G", "7", 4);
        expect(gDominant7).toEqual([67, 71, 74, 77]);

        const dMinor7 = getChordNotes("D", "min7", 4);
        expect(dMinor7).toEqual([62, 65, 69, 72]);
    });

    test("getChordNotes inversions", () => {
        // Root position
        const cMajorRoot = getChordNotes("C", "maj", 4, 0);
        expect(cMajorRoot).toEqual([60, 64, 67]);

        // First inversion
        const cMajorFirst = getChordNotes("C", "maj", 4, 1);
        expect(cMajorFirst).toEqual([64, 67, 72]);

        // Second inversion
        const cMajorSecond = getChordNotes("C", "maj", 4, 2);
        expect(cMajorSecond).toEqual([67, 72, 76]);
    });

    test("getChordNotes different octaves", () => {
        const cMajor3 = getChordNotes("C", "maj", 3);
        expect(cMajor3).toEqual([48, 52, 55]);

        const cMajor5 = getChordNotes("C", "maj", 5);
        expect(cMajor5).toEqual([72, 76, 79]);
    });

    test("getChordNotes invalid chord", () => {
        expect(() => getChordNotes("C", "invalid_type", 4)).toThrow(InvalidChordError);
    });

    test("getChordNotes invalid root", () => {
        expect(() => getChordNotes("H", "maj", 4)).toThrow(InvalidNoteError);
    });

    test("getChordFrequencies", () => {
        const cMajorFreq = getChordFrequencies("C", "maj", 4);
        expect(cMajorFreq).toHaveLength(3);
        expect(cMajorFreq[0]).toBeCloseTo(261.63, 2);
        expect(cMajorFreq[1]).toBeCloseTo(329.63, 2);
        expect(cMajorFreq[2]).toBeCloseTo(392.0, 2);
    });

    test("getChordFrequencies with rounding", () => {
        const cMajorFreq = getChordFrequencies("C", "maj", 4, 4);
        expect(cMajorFreq.every(f => typeof f === "number")).toBe(true);
    });

    test("getChordFrequencies inversion", () => {
        const cMajorFirstFreq = getChordFrequencies("C", "maj", 4, 2, 1);
        expect(cMajorFirstFreq).toHaveLength(3);
    });

    test("getChordNames", () => {
        const chordNames = getChordNames();
        expect(chordNames).toContain("maj");
        expect(chordNames).toContain("min");
        expect(chordNames).toContain("7");
        expect(chordNames).toContain("maj7");
        expect(chordNames).toContain("dim");
        expect(chordNames).toContain("aug");
    });
});