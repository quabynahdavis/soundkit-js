/**
 * SoundKit JS - API Example for package.json configuration
 * 
 * This file demonstrates how to properly configure your project to use SoundKit JS
 * in different module systems.
 */

// ═══════════════════════════════════════════════════════════════════════════════
// MINIMAL package.json with CommonJS
// ═══════════════════════════════════════════════════════════════════════════════

const minimalPackageJson = {
    "name": "my-music-app",
    "version": "1.0.0",
    "main": "index.js",
    "dependencies": {
        "soundkit-js": "^1.0.0"
    }
};

// Usage:
// const SoundKit = require('soundkit-js');
// const midi = SoundKit.midiKey('C4');

// ═══════════════════════════════════════════════════════════════════════════════
// Package.json with ES Modules
// ═══════════════════════════════════════════════════════════════════════════════

const esModulesPackageJson = {
    "name": "my-music-app",
    "version": "1.0.0",
    "type": "module",
    "main": "dist/index.js",
    "module": "dist/index.js",
    "exports": {
        ".": {
            "import": "./dist/index.js",
            "require": "./dist/index.cjs"
        }
    },
    "dependencies": {
        "soundkit-js": "^1.0.0"
    }
};

// Usage:
// import { midiKey } from 'soundkit-js';
// const midi = midiKey('C4');

// ═══════════════════════════════════════════════════════════════════════════════
// Full package.json with all features
// ═══════════════════════════════════════════════════════════════════════════════

const fullPackageJson = {
    "name": "my-music-app",
    "version": "1.0.0",
    "description": "A music theory application using SoundKit JS",
    "type": "module",
    "main": "dist/index.cjs",
    "module": "dist/index.js",
    "browser": "dist/soundkit.js",
    "exports": {
        ".": {
            "import": "./dist/index.js",
            "require": "./dist/index.cjs",
            "browser": "./dist/soundkit.js"
        }
    },
    "scripts": {
        "start": "node src/index.js",
        "dev": "node --watch src/index.js",
        "build": "rollup -c",
        "test": "jest --watch",
        "test:run": "jest",
        "lint": "eslint src/",
        "format": "prettier --write \"src/**/*.js\"",
        "type-check": "tsc --noEmit"
    },
    "dependencies": {
        "soundkit-js": "^1.0.0"
    },
    "devDependencies": {
        "@rollup/plugin-commonjs": "^25.0.0",
        "@types/node": "^20.0.0",
        "eslint": "^8.0.0",
        "jest": "^29.0.0",
        "prettier": "^3.0.0",
        "rollup": "^4.0.0",
        "typescript": "^5.0.0"
    },
    "engines": {
        "node": ">=16.0.0"
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// BUILD CONFIGURATION EXAMPLES
// ═══════════════════════════════════════════════════════════════════════════════

// WebPack Configuration Example
const webpackConfig = {
    entry: './src/index.js',
    output: {
        filename: 'bundle.js',
        path: new URL('dist', import.meta.url).pathname,
    },
    module: {
        rules: [
            {
                test: /\.js$/,
                exclude: /node_modules/,
                use: {
                    loader: 'babel-loader',
                    options: {
                        presets: [['@babel/preset-env']]
                    }
                }
            }
        ]
    },
    resolve: {
        alias: {
            'soundkit': 'soundkit-js'
        }
    },
    devtool: 'source-map',
    mode: 'development'
};

// Vite Configuration Example
const viteConfig = {
    name: 'my-music-app',
    configResolved(config) {
        this.config = config;
    },
    rollupOptions: {
        external: ['soundkit-js'],
        output: {
            globals: {
                'soundkit-js': 'SoundKit'
            }
        }
    }
};

// Rollup Configuration Example (babel plugin)
const rollupConfigWithBabel = {
    input: 'src/index.js',
    external: ['soundkit-js'],
    output: [
        {
            file: 'dist/index.js',
            format: 'es',
            sourcemap: true,
            exports: 'named'
        },
        {
            file: 'dist/index.cjs',
            format: 'cjs',
            sourcemap: true,
            exports: 'named'
        }
    ],
    plugins: [
        {
            name: 'resolve',
            resolveId(id) {
                if (id === 'soundkit-js') {
                    return this.resolve('soundkit-js');
                }
            }
        }
    ]
};

// ═══════════════════════════════════════════════════════════════════════════════
// tsconfig.json FOR TYPESCRIPT SUPPORT
// ═══════════════════════════════════════════════════════════════════════════════

const tsconfigJson = {
    "compilerOptions": {
        "target": "ES2020",
        "useDefineForClassFields": true,
        "lib": ["ES2020", "DOM", "DOM.Iterable"],
        "module": "ESNext",
        "skipLibCheck": true,
        "esModuleInterop": true,
        "allowSyntheticDefaultImports": true,
        "moduleResolution": "bundler",
        "resolveJsonModule": true,
        "declaration": true,
        "declarationMap": true,
        "sourceMap": true,
        "baseUrl": ".",
        "strict": true,
        "noImplicitAny": true,
        "strictNullChecks": true,
        "strictFunctionTypes": true,
        "noImplicitThis": true,
        "typeRoots": ["./node_modules/@types", "./node_modules/soundkit-js"]
    },
    "include": ["src/**/*.ts", "src/**/*.tsx"],
    "exclude": ["node_modules"]
};

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE PROJECT STRUCTURE
// ═══════════════════════════════════════════════════════════════════════════════

const projectStructure = `
my-music-app/
├── src/
│   ├── index.js              # Entry point
│   ├── modules/
│   │   ├── chordGenerator.js
│   │   ├── scaleAnalyzer.js
│   │   └── noteValidator.js
│   └── utils/
│       └── audioHelper.js
├── dist/                     # Built files (generated)
├── examples/
│   ├── browser.html
│   └── node-example.js
├── tests/
│   ├── chordGenerator.test.js
│   └── scaleAnalyzer.test.js
├── package.json
├── tsconfig.json
├── .babelrc
├── .eslintrc.json
├── .prettierrc
└── README.md
`;

// ═══════════════════════════════════════════════════════════════════════════════
// EXAMPLE: simple-music-app/src/index.js
// ═══════════════════════════════════════════════════════════════════════════════

const exampleIndexJs = `
import { 
    midiKey, 
    midiFreq, 
    getChordNotes, 
    getScaleNotes,
    validateNoteName 
} from 'soundkit-js';

class MusicApp {
    constructor() {
        this.concertPitch = 440;
    }

    convertNote(noteName) {
        if (!validateNoteName(noteName)) {
            throw new Error(\`Invalid note: \${noteName}\`);
        }

        return {
            name: noteName,
            midi: midiKey(noteName),
            frequency: midiFreq(noteName, this.concertPitch)
        };
    }

    createChord(root, type, octave = 4) {
        const notes = getChordNotes(root, type, octave);
        return notes.map(midi => ({
            midi,
            name: midiToNoteName(midi),
            freq: midiFreq(midi, this.concertPitch)
        }));
    }

    createScale(root, type, octave = 4, numOctaves = 1) {
        return getScaleNotes(root, type, octave, numOctaves);
    }
}

export default new MusicApp();
`;

// ═══════════════════════════════════════════════════════════════════════════════
// HTML Integration Examples
// ═══════════════════════════════════════════════════════════════════════════════

const htmlWithWebpack = `
<!DOCTYPE html>
<html>
<head>
    <title>Music App</title>
</head>
<body>
    <div id="app"></div>
    <script src="dist/bundle.js"></script>
</body>
</html>
`;

const htmlWithVite = `
<!DOCTYPE html>
<html>
<head>
    <title>Music App</title>
</head>
<body>
    <div id="app"></div>
    <script type="module" src="src/main.js"></script>
</body>
</html>
`;

const htmlWithImportMap = `
<!DOCTYPE html>
<html>
<head>
    <title>Music App</title>
    <script type="importmap">
    {
        "imports": {
            "soundkit": "https://cdn.example.com/soundkit.es.js"
        }
    }
    </script>
</head>
<body>
    <div id="app"></div>
    <script type="module">
        import { midiKey } from 'soundkit';
        const midi = midiKey('C4');
        console.log(midi);
    </script>
</body>
</html>
`;

// ═══════════════════════════════════════════════════════════════════════════════
// TESTING WITH JEST
// ═══════════════════════════════════════════════════════════════════════════════

const jestConfig = {
    testEnvironment: 'node',
    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/index.js',
        '!src/**/*.test.{js,jsx}'
    ],
    transform: {
        '^.+\\.jsx?$': 'babel-jest'
    },
    moduleNameMapper: {
        '^soundkit-js$': '<rootDir>/node_modules/soundkit-js'
    }
};

const exampleTest = `
import { midiKey, getChordNotes } from 'soundkit-js';

describe('SoundKit Integration', () => {
    test('converts note to MIDI', () => {
        expect(midiKey('C4')).toBe(60);
    });

    test('generates chord', () => {
        const notes = getChordNotes('C', 'maj', 4);
        expect(notes).toEqual([60, 64, 67]);
    });
});
`;

// ═══════════════════════════════════════════════════════════════════════════════
// SUMMARY
// ═══════════════════════════════════════════════════════════════════════════════

const summary = `
QUICK SETUP GUIDE
=================

1. INSTALL SOUNDKIT
   npm install soundkit-js

2. CHOOSE YOUR APPROACH
   
   Option A: CommonJS (Node.js)
   const { midiKey } = require('soundkit-js');
   
   Option B: ES Modules (Modern)
   import { midiKey } from 'soundkit-js';
   
   Option C: Browser (UMD/IIFE)
   <script src="soundkit.js"></script>
   <script>SoundKit.midiKey('C4')</script>

3. VERIFY INSTALLATION
   Create test.js:
   import { midiKey } from 'soundkit-js';
   console.log(midiKey('C4')); // Should output: 60

4. START BUILDING!
   See examples/ directory for complete working examples

KEY RESOURCES
=============
- Documentation: /docs
- Examples: /examples
- Quick Start: /QUICKSTART.md
- API Reference: /docs/API_REFERENCE.md
`;

console.log(summary);
