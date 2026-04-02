/**
 * SoundKit JS - CommonJS Example for Node.js
 * 
 * This example demonstrates how to use SoundKit in a Node.js environment
 * using the CommonJS build.
 * 
 * Usage:
 *   node examples/node-cjs.js
 */

// Import the CommonJS build
const SoundKit = require('../dist/soundkit.cjs');

console.log('\n╔════════════════════════════════════════════════════════════════════╗');
console.log('║                       SoundKit JS Examples                        ║');
console.log('║                    CommonJS (Node.js) Version                     ║');
console.log('╚════════════════════════════════════════════════════════════════════╝\n');

// ═══════════════════════════════════════════════════════════════════════════════
// 1. NOTE CONVERSION EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════
console.log('━━━ 1. NOTE CONVERSION ━━━\n');

const testNotes = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'];

console.log('Converting notes to MIDI and frequency:\n');
testNotes.forEach(note => {
    const midi = SoundKit.midiKey(note);
    const freq = SoundKit.midiFreq(note);
    console.log(`  ${note}: MIDI=${midi}, Frequency=${freq.toFixed(2)} Hz`);
});

// Reverse conversion
console.log('\nReverse conversion (MIDI to note name):\n');
[60, 62, 64, 65, 67, 69, 71, 72].forEach(midi => {
    const noteName = SoundKit.midiToNoteName(midi);
    const freq = SoundKit.midiFreq(midi);
    console.log(`  MIDI ${midi}: ${noteName} (${freq.toFixed(2)} Hz)`);
});

// Batch operations
console.log('\nBatch conversion (multiple notes):\n');
const midiNotes = SoundKit.notesToMidi(['C4', 'E4', 'G4']);
const frequencies = SoundKit.notesToFrequencies(['C4', 'E4', 'G4']);
console.log(`  Notes: [C4, E4, G4]`);
console.log(`  MIDI: [${midiNotes.join(', ')}]`);
console.log(`  Frequencies: [${frequencies.map(f => f.toFixed(2)).join(', ')}] Hz`);

// ═══════════════════════════════════════════════════════════════════════════════
// 2. CHORD EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════
console.log('\n\n━━━ 2. CHORD GENERATION ━━━\n');

const chords = [
    { root: 'C', type: 'maj', octave: 4 },
    { root: 'A', type: 'min', octave: 3 },
    { root: 'G', type: '7', octave: 4 },
    { root: 'D', type: 'maj7', octave: 4 },
    { root: 'E', type: 'dim', octave: 3 },
    { root: 'B', type: 'aug', octave: 4 }
];

chords.forEach(({ root, type, octave }) => {
    const notes = SoundKit.getChordNotes(root, type, octave);
    const freqs = SoundKit.getChordFrequencies(root, type, octave);
    const names = SoundKit.getChordNames(root, type);

    console.log(`${root}${type} (Octave ${octave}):`);
    console.log(`  Names: ${names.join(', ')}`);
    console.log(`  MIDI: [${notes.join(', ')}]`);
    console.log(`  Frequencies: [${freqs.map(f => f.toFixed(1)).join(', ')}] Hz\n`);
});

// Chord inversions
console.log('Chord Inversions (C Major):\n');
['root', 'first', 'second'].forEach((inversion, idx) => {
    const notes = SoundKit.getChordNotes('C', 'maj', 4, inversion);
    const freqs = SoundKit.getChordFrequencies('C', 'maj', 4, inversion);
    console.log(`  ${inversion.charAt(0).toUpperCase() + inversion.slice(1)} Inversion: [${notes.join(', ')}]`);
    console.log(`    Frequencies: [${freqs.map(f => f.toFixed(1)).join(', ')}] Hz`);
});

// ═══════════════════════════════════════════════════════════════════════════════
// 3. SCALE EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════
console.log('\n\n━━━ 3. SCALE GENERATION ━━━\n');

const scales = [
    { root: 'C', type: 'major', octaves: 2 },
    { root: 'A', type: 'minor', octaves: 2 },
    { root: 'G', type: 'pentatonic_major', octaves: 2 },
    { root: 'E', type: 'blues', octaves: 2 },
    { root: 'D', type: 'harmonic_minor', octaves: 1 }
];

scales.forEach(({ root, type, octaves }) => {
    const notes = SoundKit.getScaleNotes(root, type, 4, octaves);
    const names = SoundKit.getScaleNames(root, type);

    console.log(`${root} ${type.toUpperCase()} (${octaves} octave${octaves > 1 ? 's' : ''}):`);
    console.log(`  Names: ${names.join(', ')}`);
    console.log(`  Notes: [${notes.join(', ')}]`);
    console.log(`  Count: ${notes.length} notes\n`);
});

// ═══════════════════════════════════════════════════════════════════════════════
// 4. VALIDATION EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════
console.log('\n━━━ 4. INPUT VALIDATION ━━━\n');

const testInputs = ['C4', 'C#5', 'Bb3', 'F##4', 'H4', 'C0', 'C8', 'invalid'];

testInputs.forEach(input => {
    const isValid = SoundKit.validateNoteName(input);
    const inRange = SoundKit.isValidMidiRange(input);
    const status = isValid && inRange ? '✓' : '✗';

    console.log(`${status} "${input}": Valid=${isValid}, InRange=${inRange}`);

    if (isValid && inRange) {
        const normalized = SoundKit.normalizeNoteName(input);
        console.log(`  → Normalized: ${normalized}`);
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// 5. TUNING CONVERSION EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════
console.log('\n\n━━━ 5. TUNING CONVERSIONS ━━━\n');

console.log('Semitone to Frequency Ratio:\n');
[-2, -1, 0, 1, 2].forEach(semitones => {
    const ratio = SoundKit.semitonesToRatio(semitones);
    console.log(`  ${semitones.toString().padStart(2)} semitones: ratio = ${ratio.toFixed(4)}`);
});

console.log('\nFrequency Cents Conversion:\n');
const refFreq = 440; // A4
[435, 440, 445, 450].forEach(freq => {
    const cents = SoundKit.frequencyToCents(freq, refFreq);
    console.log(`  ${freq} Hz: ${cents.toFixed(2)} cents from ${refFreq} Hz`);
});

console.log('\nRatio to Semitones:\n');
[0.5, 1, 1.5, 2, 3].forEach(ratio => {
    const semitones = SoundKit.ratioToSemitones(ratio);
    console.log(`  Ratio ${ratio}: ${semitones.toFixed(2)} semitones`);
});

// ═══════════════════════════════════════════════════════════════════════════════
// 6. ERROR HANDLING EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════
console.log('\n\n━━━ 6. ERROR HANDLING ━━━\n');

const invalidExamples = [
    { test: () => SoundKit.midiKey('H4'), description: 'Invalid note name (H)' },
    { test: () => SoundKit.midiKey('C9'), description: 'Out of MIDI range (C9)' },
    { test: () => SoundKit.getChordNotes('C', 'invalid'), description: 'Invalid chord type' },
    { test: () => SoundKit.getScaleNotes('C', 'invalid'), description: 'Invalid scale type' }
];

invalidExamples.forEach(({ test, description }) => {
    try {
        test();
    } catch (error) {
        console.log(`${description}:`);
        console.log(`  Error: ${error.message}\n`);
    }
});

// ═══════════════════════════════════════════════════════════════════════════════
// 7. PRACTICAL APPLICATION EXAMPLE
// ═══════════════════════════════════════════════════════════════════════════════
console.log('\n━━━ 7. PRACTICAL APPLICATION ━━━\n');
console.log('Building a simple chord progression (I-IV-V-I in C Major):\n');

const progression = ['C', 'F', 'G', 'C'];
const chordType = 'maj';

progression.forEach((root, idx) => {
    const notes = SoundKit.getChordNotes(root, chordType, 4);
    const freqs = SoundKit.getChordFrequencies(root, chordType, 4);
    const noteName = notes.map(m => SoundKit.midiToNoteName(m)).join('/');

    console.log(`${idx + 1}. ${root}${chordType} - [${noteName}]`);
    console.log(`   Frequencies: ${freqs.map(f => f.toFixed(0)).join(', ')} Hz`);
});

console.log('\n╔════════════════════════════════════════════════════════════════════╗');
console.log('║                      Examples Complete! ✓                         ║');
console.log('╚════════════════════════════════════════════════════════════════════╝\n');

// Summary of available functions
console.log('Available SoundKit Functions:\n');
console.log('  Note Conversion:');
console.log('    • midiKey(noteName)');
console.log('    • midiFreq(noteName, concertPitch?)');
console.log('    • freqToMidi(frequency)');
console.log('    • midiToNoteName(midiKey)');
console.log('    • notesToMidi(noteNames)');
console.log('    • notesToFrequencies(noteNames, concertPitch?)');
console.log('    • isValidMidiRange(noteName)');

console.log('\n  Chord Functions:');
console.log('    • getChordNotes(root, type, octave?, inversion?)');
console.log('    • getChordFrequencies(root, type, octave?, inversion?, concertPitch?)');
console.log('    • getChordNames(root, type)');

console.log('\n  Scale Functions:');
console.log('    • getScaleNotes(root, type, octave?, numOctaves?)');
console.log('    • getScaleFrequencies(root, type, octave?, numOctaves?, concertPitch?)');
console.log('    • getScaleNames(root, type)');

console.log('\n  Validation Functions:');
console.log('    • validateNoteName(noteName)');
console.log('    • validateMidiRange(midiKey)');
console.log('    • validateFrequency(frequency)');
console.log('    • normalizeNoteName(noteName)');

console.log('\n  Conversion Functions:');
console.log('    • frequencyToCents(frequency, referenceFreq?)');
console.log('    • centsToRatio(cents)');
console.log('    • ratioToCents(ratio)');
console.log('    • semitonesToRatio(semitones)');
console.log('    • ratioToSemitones(ratio)');
console.log('    • normalizeFrequency(frequency)');

console.log('\n');
