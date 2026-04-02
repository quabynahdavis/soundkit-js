import {
    getScaleNotes,
    getScaleFrequencies,
    getScaleNames,
} from "../src/core/scales.js";
import { InvalidScaleError, InvalidNoteError } from "../src/config/exceptions.js";
import { describe, test,expect } from "vitest";

describe("Scales", () => {
    test("getScaleNotes major", () => {
        const cMajor = getScaleNotes("C", "major", 4);
        const expected = [60, 62, 64, 65, 67, 69, 71]; // C4 to B4
        expect(cMajor).toEqual(expected);

        const gMajor = getScaleNotes("G", "major", 4);
        const expectedG = [67, 69, 71, 72, 74, 76, 77]; // G4 to F#5
        expect(gMajor).toEqual(expectedG);
    });

    test("getScaleNotes minor", () => {
        const aMinor = getScaleNotes("A", "minor", 4);
        const expected = [69, 71, 72, 74, 76, 77, 79]; // A4 to G5
        expect(aMinor).toEqual(expected);

        const cMinor = getScaleNotes("C", "natural_minor", 4);
        const expectedC = [60, 62, 63, 65, 67, 68, 70]; // C4 to Bb4
        expect(cMinor).toEqual(expectedC);
    });

    test("getScaleNotes multiple octaves", () => {
        const cMajor2Oct = getScaleNotes("C", "major", 4, 2);
        expect(cMajor2Oct).toHaveLength(14); // 7 notes per octave × 2 octaves

        // Check that it spans two octaves
        expect(cMajor2Oct[0]).toBe(60); // C4
        expect(cMajor2Oct[7]).toBe(72); // C5
        expect(cMajor2Oct[13]).toBe(83); // B5
    });

    test("getScaleNotes pentatonic", () => {
        const cPentatonicMajor = getScaleNotes("C", "pentatonic_major", 4);
        const expected = [60, 62, 64, 67, 69]; // C, D, E, G, A
        expect(cPentatonicMajor).toEqual(expected);

        const aPentatonicMinor = getScaleNotes("A", "pentatonic_minor", 4);
        const expectedA = [69, 72, 74, 76, 79]; // A, C, D, E, G
        expect(aPentatonicMinor).toEqual(expectedA);
    });

    test("getScaleNotes invalid scale", () => {
        expect(() => getScaleNotes("C", "invalid", 4)).toThrow(InvalidScaleError);
    });

    test("getScaleNotes invalid note", () => {
        expect(() => getScaleNotes("H", "major", 4)).toThrow(InvalidScaleError);
    });

    test("getScaleFrequencies", () => {
        const cMajorFreq = getScaleFrequencies("C", "major", 4);
        expect(cMajorFreq).toHaveLength(7);
        expect(typeof cMajorFreq[0]).toBe("number");
        expect(cMajorFreq[0]).toBeCloseTo(261.63, 2); // C4
    });

    test("getScaleNames", () => {
        const names = getScaleNames();
        expect(names).toContain("major");
        expect(names).toContain("minor");
        expect(names).toContain("blues");
        expect(names.length).toBeGreaterThan(10);
    });
});