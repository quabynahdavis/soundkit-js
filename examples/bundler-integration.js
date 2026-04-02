/**
 * SoundKit JS - Bundler Integration Example
 * 
 * This example shows how to use SoundKit with modern bundlers like Webpack,
 * Rollup, Vite, or Parcel. It demonstrates selective imports using named exports
 * for better tree-shaking and smaller bundle sizes.
 * 
 * This file demonstrates:
 * 1. Named imports for tree-shaking
 * 2. Lazy loading of features
 * 3. Build-time optimization
 */

// You can import only what you need for better tree-shaking:
import {
    midiKey,
    midiFreq,
    midiToNoteName,
    getChordNotes,
    getChordFrequencies,
    getChordNames,
    getScaleNotes,
    getScaleFrequencies,
    validateNoteName,
    normalizeNoteName
} from '../dist/soundkit.es.js';

// Or import the entire namespace:
// import * as SoundKit from '../dist/soundkit.es.js';

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 1: Dynamic Chord Player
// ═══════════════════════════════════════════════════════════════════════════════

class ChordPlayer {
    constructor(audioContext = null) {
        // Initialize with Web Audio API if available
        this.audioContext = audioContext || (typeof AudioContext !== 'undefined' ? new AudioContext() : null);
        this.oscillators = [];
        this.gains = [];
    }

    /**
     * Play a chord using Web Audio API
     * @param {string} root - Root note (e.g., 'C4')
     * @param {string} type - Chord type (e.g., 'maj', 'min')
     * @param {number} duration - Duration in seconds
     */
    play(root, type, duration = 1) {
        if (!this.audioContext) {
            console.warn('Web Audio API not available');
            return;
        }

        const notes = getChordNotes(root, type, 4);
        const frequencies = getChordFrequencies(root, type, 4);

        const now = this.audioContext.currentTime;
        const endTime = now + duration;

        frequencies.forEach(freq => {
            // Create oscillator
            const osc = this.audioContext.createOscillator();
            osc.frequency.value = freq;
            osc.type = 'sine';

            // Create and connect gain node
            const gain = this.audioContext.createGain();
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, endTime);

            osc.connect(gain);
            gain.connect(this.audioContext.destination);

            osc.start(now);
            osc.stop(endTime);

            this.oscillators.push(osc);
            this.gains.push(gain);
        });

        return {
            root,
            type,
            duration,
            frequencies
        };
    }

    stop() {
        this.oscillators.forEach(osc => {
            try {
                osc.stop();
            } catch (e) {
                // Already stopped
            }
        });
        this.oscillators = [];
        this.gains = [];
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 2: Validation Utilities
// ═══════════════════════════════════════════════════════════════════════════════

class InputProcessor {
    /**
     * Process and validate user input
     */
    static processNote(input) {
        // Trim and validate
        const trimmed = input.trim().toUpperCase();

        if (!validateNoteName(trimmed)) {
            return {
                success: false,
                error: 'Invalid note name format',
                input
            };
        }

        try {
            const normalized = normalizeNoteName(trimmed);
            const midi = midiKey(normalized);

            return {
                success: true,
                original: input,
                normalized,
                midi,
                frequency: midiFreq(normalized)
            };
        } catch (error) {
            return {
                success: false,
                error: error.message,
                input
            };
        }
    }

    /**
     * Batch process multiple notes
     */
    static processMultiple(inputs) {
        return inputs.map(input => this.processNote(input));
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// FEATURE 3: Scale Discovery
// ═══════════════════════════════════════════════════════════════════════════════

class ScaleExplorer {
    /**
     * Find common scales containing given notes
     */
    static findScalesWithNotes(notes, octave = 4) {
        const scaleTypes = [
            'major', 'minor', 'harmonic_minor', 'melodic_minor',
            'pentatonic_major', 'pentatonic_minor', 'blues',
            'dorian', 'phrygian', 'lydian', 'mixolydian',
            'whole_tone', 'chromatic'
        ];

        const results = [];

        // Try each root note
        const roots = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

        roots.forEach(root => {
            scaleTypes.forEach(type => {
                try {
                    const scaleNotes = getScaleNotes(root, type, octave, 1);
                    const scaleSet = new Set(scaleNotes);

                    // Check if all user notes are in this scale
                    const inputNotes = notes.map(n => midiKey(n));
                    const containsAll = inputNotes.every(note => scaleSet.has(note));

                    if (containsAll) {
                        results.push({
                            root,
                            type,
                            notes: scaleNotes,
                            matchCount: inputNotes.length
                        });
                    }
                } catch (e) {
                    // Skip invalid combinations
                }
            });
        });

        return results;
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// USAGE EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════

async function runExamples() {
    console.log('\n╔════════════════════════════════════════════════════════════════════╗');
    console.log('║           SoundKit JS - Bundler Integration Examples              ║');
    console.log('╚════════════════════════════════════════════════════════════════════╝\n');

    // Example 1: Input validation
    console.log('━━━ INPUT VALIDATION ━━━\n');

    const testNotes = ['C4', 'c#5', 'invalid', 'F3'];
    const results = InputProcessor.processMultiple(testNotes);

    results.forEach(result => {
        if (result.success) {
            console.log(`✓ "${result.original}" → ${result.normalized} (MIDI: ${result.midi})`);
        } else {
            console.log(`✗ "${result.input}" → Error: ${result.error}`);
        }
    });

    // Example 2: Chord player
    console.log('\n━━━ CHORD PLAYER ━━━\n');

    const player = new ChordPlayer();
    console.log('Chord Player initialized');
    console.log('(In a real browser, these would play audio)\n');

    const testChords = [
        { root: 'C', type: 'maj' },
        { root: 'A', type: 'min' },
        { root: 'G', type: '7' }
    ];

    testChords.forEach(({ root, type }) => {
        const result = player.play(root, type, 1);
        if (result) {
            console.log(`Playing: ${root}${type}`);
            console.log(`  Frequencies: ${result.frequencies.map(f => f.toFixed(0)).join(', ')} Hz`);
        }
    });

    // Example 3: Find scales
    console.log('\n━━━ SCALE DISCOVERY ━━━\n');

    const notesToFind = ['C', 'E', 'G'];
    console.log(`Finding scales that contain: ${notesToFind.join(', ')}\n`);

    const matchingScales = ScaleExplorer.findScalesWithNotes(notesToFind);

    if (matchingScales.length > 0) {
        console.log(`Found ${matchingScales.length} matching scales:\n`);
        matchingScales.slice(0, 5).forEach(scale => {
            console.log(`  • ${scale.root} ${scale.type}`);
        });
        if (matchingScales.length > 5) {
            console.log(`  + ${matchingScales.length - 5} more...\n`);
        }
    } else {
        console.log('No matching scales found.\n');
    }
}

// Run if this is the main module
if (typeof module !== 'undefined' && module === require.main) {
    runExamples().catch(console.error);
}

// Export for use in other modules
export { ChordPlayer, InputProcessor, ScaleExplorer };

console.log('\n✓ Bundler integration example loaded successfully');
console.log('  • ChordPlayer: for Web Audio integration');
console.log('  • InputProcessor: for validating user input');
console.log('  • ScaleExplorer: for discovering musical scales\n');
