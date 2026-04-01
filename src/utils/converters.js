import { InvalidFrequencyError } from "#config/exceptions";
import { CONCERT_PITCH } from "#config/constants";

export function frequencyToCents(freq1, freq2) {
    if (freq1 <= 0 || freq2 <= 0) {
        throw new InvalidFrequencyError("Frequencies must be positive");
    }
    return 1200 * Math.log2(freq2 / freq1);
}

export function centsToRatio(cents) {
    return Math.pow(2, cents / 1200);
}

export function ratioToCents(ratio) {
    if (ratio <= 0) {
        throw new InvalidFrequencyError("Ratio must be positive");
    }
    return 1200 * Math.log2(ratio);
}

export function semitonesToRatio(semitones) {
    return Math.pow(2, semitones / 12);
}

export function ratioToSemitones(ratio) {
    if (ratio <= 0) {
        throw new InvalidFrequencyError("Ratio must be positive");
    }
    return 12 * Math.log2(ratio);
}

export function normalizeFrequency(frequency, reference = CONCERT_PITCH) {
    if (frequency <= 0) {
        throw new InvalidFrequencyError("Frequency must be positive");
    }

    // Find the nearest A note frequency and calculate the difference in cents
    const nearestA = reference * Math.pow(2, Math.round(12 * Math.log2(frequency / reference) / 12));
    return nearestA;
}