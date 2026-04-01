// Base Error Class
export class SoundKitError extends Error {
    constructor(message) {
        super(message);
        this.name = this.constructor.name;
        this.message = message;
        if (Error.captureStackTraced) Error.captureStackTraced(this, this.constructor.name);
    }
}

export class InvalidNoteError extends SoundKitError {
    constructor(message, note) {
        super(`${message}: ${note}`);
        this.message = message;
        this.note = note;
    }
}

export class InvalidOctaveError extends SoundKitError {
    constructor(message, octave) {
        super(`${message}: ${octave}`);
        this.message = message;
        this.octave = octave;
    }
}
export class InvalidFrequencyError extends SoundKitError {
    constructor(message, frequency) {
        super(`${message}: ${frequency}`);
        this.message = message;
        this.frequency = frequency;
    }
}
export class InvalidChordError extends SoundKitError {
    constructor(message, chord) {
        super(`${message}: ${JSON.stringify(chord)}`);
        this.message = message;
        this.chord = chord;
    }
}
export class InvalidScaleError extends SoundKitError {
    constructor(message, scale) {
        super(`${message}: ${scale}`);
        this.message = message;
        this.scale = scale;
    }
}
