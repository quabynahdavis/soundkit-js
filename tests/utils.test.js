import {
    validateNoteName,
    validateMidiRange,
    validateFrequency,
    validateOctave,
    normalizeNoteName,
} from "../src/utils/validators.js";
import {
    frequencyToCents,
    centsToRatio,
    ratioToCents,
    semitonesToRatio,
    ratioToSemitones,
    normalizeFrequency,
} from "../src/utils/converters.js";
import { InvalidFrequencyError } from "../src/config/exceptions.js";

import { describe, test,expect } from "vitest";

describe("Validators", () => {
    test("validateNoteName", () => {
        expect(validateNoteName("C4")).toBe(true);
        expect(validateNoteName("C#4")).toBe(true);
        expect(validateNoteName("Db4")).toBe(true);
        expect(validateNoteName("A-1")).toBe(true);
        expect(validateNoteName("G9")).toBe(true);

        expect(validateNoteName("H4")).toBe(false); // Invalid note
        expect(validateNoteName("C")).toBe(false); // Missing octave
        expect(validateNoteName("4")).toBe(false); // Missing note
        expect(validateNoteName("C4extra")).toBe(false); // Extra chars
    });

    test("validateMidiRange", () => {
        expect(validateMidiRange(0)).toBe(true);
        expect(validateMidiRange(60)).toBe(true);
        expect(validateMidiRange(127)).toBe(true);

        expect(validateMidiRange(-1)).toBe(false);
        expect(validateMidiRange(128)).toBe(false);
    });

    test("validateFrequency", () => {
        expect(validateFrequency(440.0)).toBe(true);
        expect(validateFrequency(20.0)).toBe(true); // Low end of hearing
        expect(validateFrequency(20000.0)).toBe(true); // High end of hearing

        expect(validateFrequency(-100.0)).toBe(false);
        expect(validateFrequency(0.0)).toBe(false);
        expect(validateFrequency(30000.0)).toBe(false); // Beyond hearing range
    });

    test("validateOctave", () => {
        expect(validateOctave(-1)).toBe(true);
        expect(validateOctave(0)).toBe(true);
        expect(validateOctave(4)).toBe(true);
        expect(validateOctave(10)).toBe(true);

        expect(validateOctave(-2)).toBe(false);
        expect(validateOctave(11)).toBe(false);
    });

    test("normalizeNoteName", () => {
        expect(normalizeNoteName("c4")).toBe("C4");
        expect(normalizeNoteName("C#4")).toBe("C#4");
        expect(normalizeNoteName("db4")).toBe("DB4");
        expect(normalizeNoteName("C ♯4")).toBe("C#4");
        expect(normalizeNoteName("C ♭4")).toBe("CB4");
        expect(normalizeNoteName("C-4")).toBe("C4");
        expect(normalizeNoteName("C 4")).toBe("C4");
    });
});

describe("Converters", () => {
    test("frequencyToCents", () => {
        // Octave difference
        expect(frequencyToCents(440, 880)).toBeCloseTo(1200.0, 2);

        // Perfect fifth (700 cents)
        expect(frequencyToCents(440, 660)).toBeCloseTo(700.0, 2);

        // Small difference
        const cents = frequencyToCents(440, 444);
        expect(cents).toBeGreaterThan(0);
        expect(cents).toBeLessThan(20);
    });

    test("frequencyToCents invalid", () => {
        expect(() => frequencyToCents(-100, 440)).toThrow(InvalidFrequencyError);
        expect(() => frequencyToCents(440, 0)).toThrow(InvalidFrequencyError);
    });

    test("centsToRatio", () => {
        // Octave
        expect(centsToRatio(1200)).toBeCloseTo(2.0, 2);

        // Perfect fifth
        expect(centsToRatio(700)).toBeCloseTo(1.5, 2);

        // Semitone
        expect(centsToRatio(100)).toBeCloseTo(1.05946, 4);
    });

    test("ratioToCents", () => {
        // Octave
        expect(ratioToCents(2.0)).toBeCloseTo(1200.0, 2);

        // Perfect fifth
        expect(ratioToCents(1.5)).toBeCloseTo(700.0, 2);
    });

    test("ratioToCents invalid", () => {
        expect(() => ratioToCents(-1.0)).toThrow(InvalidFrequencyError);
        expect(() => ratioToCents(0.0)).toThrow(InvalidFrequencyError);
    });

    test("semitonesToRatio", () => {
        expect(semitonesToRatio(12)).toBeCloseTo(2.0, 2); // Octave
        expect(semitonesToRatio(7)).toBeCloseTo(1.5, 2); // Perfect fifth
        expect(semitonesToRatio(0)).toBeCloseTo(1.0, 2); // Unison
    });

    test("ratioToSemitones", () => {
        expect(ratioToSemitones(2.0)).toBeCloseTo(12.0, 2); // Octave
        expect(ratioToSemitones(1.5)).toBeCloseTo(7.0, 2); // Perfect fifth
        expect(ratioToSemitones(1.0)).toBeCloseTo(0.0, 2); // Unison
    });

    test("normalizeFrequency", () => {
        // Should normalize to nearest A
        expect(normalizeFrequency(441.0)).toBeCloseTo(440.0, 0);
        expect(normalizeFrequency(439.0)).toBeCloseTo(440.0, 0);

        // With custom reference
        expect(normalizeFrequency(443.0, 442.0)).toBeCloseTo(442.0, 0);
    });

    test("normalizeFrequency invalid", () => {
        expect(() => normalizeFrequency(-100.0)).toThrow(InvalidFrequencyError);
    });
});