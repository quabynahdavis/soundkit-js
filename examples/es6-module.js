/**
 * SoundKit JS - ES6 Module Example
 * 
 * This example demonstrates how to use SoundKit with ES6 module imports.
 * 
 * Usage:
 *   With Node.js (requires "type": "module" in package.json):
 *   node examples/es6-module.js
 * 
 *   With a bundler (webpack, rollup, vite):
 *   import * as SoundKit from './dist/soundkit.es.js';
 */

// For bundlers, use the ES module build
// import * as SoundKit from '../dist/soundkit.es.js';

// For Node.js with ES modules
import * as SoundKit from '../dist/soundkit.es.js';

console.log('\n╔════════════════════════════════════════════════════════════════════╗');
console.log('║                    SoundKit JS - ES6 Examples                     ║');
console.log('║                       Modern Module Version                       ║');
console.log('╚════════════════════════════════════════════════════════════════════╝\n');

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE 1: Basic Note Operations
// ═══════════════════════════════════════════════════════════════════════════════
console.log('━━━ EXAMPLE 1: Basic Note Operations ━━━\n');

class NoteConverter {
    constructor(concertPitch = 440) {
        this.concertPitch = concertPitch;
    }

    convert(noteName) {
        return {
            name: noteName,
            midi: SoundKit.midiKey(noteName),
            frequency: SoundKit.midiFreq(noteName, this.concertPitch),
            normalized: SoundKit.normalizeNoteName(noteName)
        };
    }

    static displayConversion(result) {
        console.log(`Note: ${result.name}`);
        console.log(`  ├─ Normalized: ${result.normalized}`);
        console.log(`  ├─ MIDI: ${result.midi}`);
        console.log(`  └─ Frequency: ${result.frequency.toFixed(2)} Hz\n`);
    }
}

const converter = new NoteConverter();
['C4', 'D#4', 'Gb5'].forEach(note => {
    NoteConverter.displayConversion(converter.convert(note));
});

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE 2: Chord Analyzer
// ═══════════════════════════════════════════════════════════════════════════════
console.log('━━━ EXAMPLE 2: Chord Analyzer ━━━\n');

class ChordAnalyzer {
    static analyze(root, type, octave = 4) {
        const notes = SoundKit.getChordNotes(root, type, octave);
        const frequencies = SoundKit.getChordFrequencies(root, type, octave);
        const names = SoundKit.getChordNames(root, type);

        return {
            root,
            type,
            octave,
            names,
            notes: notes.map((midi, idx) => ({
                midi,
                name: SoundKit.midiToNoteName(midi),
                frequency: frequencies[idx]
            }))
        };
    }

    static display(analysis) {
        const title = `${analysis.root}${analysis.type} Chord (Octave ${analysis.octave})`;
        console.log(title);
        console.log('═'.repeat(title.length));
        console.log(`Names: ${analysis.names.join(', ')}`);
        console.log('Notes:');

        analysis.notes.forEach((note, idx) => {
            const notes = analysis.notes;
            const isLast = idx === notes.length - 1;
            const prefix = isLast ? '└─' : '├─';
            console.log(`  ${prefix} ${note.name} (MIDI: ${note.midi}, ${note.frequency.toFixed(1)} Hz)`);
        });
        console.log();
    }
}

ChordAnalyzer.display(ChordAnalyzer.analyze('C', 'maj', 4));
ChordAnalyzer.display(ChordAnalyzer.analyze('A', 'min', 3));
ChordAnalyzer.display(ChordAnalyzer.analyze('G', '7', 4));

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE 3: Scale Generator
// ═══════════════════════════════════════════════════════════════════════════════
console.log('━━━ EXAMPLE 3: Scale Generator ━━━\n');

class ScaleGenerator {
    static generate(root, type, startOctave = 4, numOctaves = 2) {
        const notes = SoundKit.getScaleNotes(root, type, startOctave, numOctaves);
        const frequencies = SoundKit.getScaleFrequencies(root, type, startOctave, numOctaves);
        const names = SoundKit.getScaleNames(root, type);

        return {
            root,
            type,
            startOctave,
            numOctaves,
            names,
            notes: notes.map((midi, idx) => ({
                midi,
                name: SoundKit.midiToNoteName(midi),
                frequency: frequencies[idx],
                degree: idx + 1
            }))
        };
    }

    static display(scale, perLine = 8) {
        const title = `${scale.root} ${scale.type.replace(/_/g, ' ').toUpperCase()}`;
        console.log(title);
        console.log('═'.repeat(title.length));
        console.log(`Names: ${scale.names.join(' - ')}`);
        console.log('Scale:\n');

        // Display notes in a grid
        for (let i = 0; i < scale.notes.length; i += perLine) {
            const line = scale.notes.slice(i, i + perLine);
            console.log('  ' + line.map(n => `${n.name}(${n.frequency.toFixed(0)}Hz)`).join('  '));
        }
        console.log();
    }

    static getIntervals(scale) {
        const intervals = [];
        const midiNotes = scale.notes.map(n => n.midi);

        for (let i = 1; i < midiNotes.length; i++) {
            intervals.push(midiNotes[i] - midiNotes[i - 1]);
        }

        return intervals;
    }
}

const CMajor = ScaleGenerator.generate('C', 'major', 4, 2);
ScaleGenerator.display(CMajor);

const intervals = ScaleGenerator.getIntervals(CMajor);
console.log(`Intervals (semitones): ${intervals.join(' - ')}`);
console.log();

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE 4: Chord Progression Builder
// ═══════════════════════════════════════════════════════════════════════════════
console.log('━━━ EXAMPLE 4: Chord Progression Builder ━━━\n');

class ChordProgression {
    constructor(key = 'C', progression = ['I', 'IV', 'V', 'I']) {
        this.key = key;
        this.progression = progression;
        this.romanToRoot = this.buildRomanMapping();
    }

    buildRomanMapping() {
        // For C Major: I=C, ii=D, iii=E, IV=F, V=G, vi=A, vii°=B
        const scaleNotes = SoundKit.getScaleNotes(this.key, 'major', 4, 1);
        const noteNames = scaleNotes.map((midi, idx) => {
            const name = SoundKit.midiToNoteName(midi);
            return name.replace(/\d/, ''); // Remove octave
        });

        return {
            'I': noteNames[0],
            'ii': noteNames[1],
            'iii': noteNames[2],
            'IV': noteNames[3],
            'V': noteNames[4],
            'vi': noteNames[5],
            'vii': noteNames[6]
        };
    }

    build(octave = 4) {
        return this.progression.map(roman => {
            const root = this.romanToRoot[roman];
            const chordType = roman === roman.toUpperCase() ? (roman === 'V' || roman === 'IV' ? 'maj' : 'maj') : 'min';
            return {
                roman,
                root,
                type: chordType,
                notes: SoundKit.getChordNotes(root, chordType, octave),
                frequencies: SoundKit.getChordFrequencies(root, chordType, octave)
            };
        });
    }

    display(chords) {
        const title = `${this.key} Major Progression: ${this.progression.join(' - ')}`;
        console.log(title);
        console.log('═'.repeat(title.length));

        chords.forEach((chord, idx) => {
            const noteNames = chord.notes.map(midi => SoundKit.midiToNoteName(midi)).join('/');
            console.log(`${idx + 1}. ${chord.roman} (${chord.root}${chord.type})`);
            console.log(`   Notes: ${noteNames}`);
            console.log(`   Frequencies: ${chord.frequencies.map(f => f.toFixed(0)).join(', ')} Hz\n`);
        });
    }
}

const progression = new ChordProgression('C', ['I', 'IV', 'V', 'I']);
const chords = progression.build(4);
progression.display(chords);

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE 5: Input Validation and Error Handling
// ═══════════════════════════════════════════════════════════════════════════════
console.log('━━━ EXAMPLE 5: Input Validation ━━━\n');

class InputValidator {
    static validate(input) {
        const results = {
            input,
            isValidFormat: SoundKit.validateNoteName(input),
            isInMidiRange: SoundKit.isValidMidiRange(input),
            isValid: false
        };

        results.isValid = results.isValidFormat && results.isInMidiRange;

        if (results.isValid) {
            results.normalized = SoundKit.normalizeNoteName(input);
            results.midi = SoundKit.midiKey(input);
            results.frequency = SoundKit.midiFreq(input);
        }

        return results;
    }

    static display(result) {
        const symbol = result.isValid ? '✓' : '✗';
        console.log(`${symbol} "${result.input}"`);

        if (result.isValid) {
            console.log(`  ├─ Format: Valid`);
            console.log(`  ├─ Range: Valid`);
            console.log(`  ├─ Normalized: ${result.normalized}`);
            console.log(`  ├─ MIDI: ${result.midi}`);
            console.log(`  └─ Frequency: ${result.frequency.toFixed(2)} Hz\n`);
        } else {
            console.log(`  ├─ Format: ${result.isValidFormat ? 'Valid' : 'Invalid'}`);
            console.log(`  └─ Range: ${result.isInMidiRange ? 'Valid' : 'Out of range'}\n`);
        }
    }
}

['C4', 'D#5', 'C0', 'H4', 'C9'].forEach(note => {
    InputValidator.display(InputValidator.validate(note));
});

// ═══════════════════════════════════════════════════════════════════════════════
// SUMMARY
// ═══════════════════════════════════════════════════════════════════════════════

console.log('╔════════════════════════════════════════════════════════════════════╗');
console.log('║               ES6 Module Examples Complete! ✓                      ║');
console.log('╚════════════════════════════════════════════════════════════════════╝\n');

console.log('Key Takeaways:');
console.log('  • SoundKit provides comprehensive music theory utilities');
console.log('  • ES6 modules enable modern, tree-shakeable imports');
console.log('  • Composable functions allow building complex music applications');
console.log('  • Input validation prevents errors in production code');
console.log('  • Classes can wrap SoundKit for domain-specific functionality\n');
