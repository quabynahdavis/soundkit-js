import path from 'path';
import { fileURLToPath } from 'url';
import alias from '@rollup/plugin-alias';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProduction = process.env.NODE_ENV === 'production';

const baseConfig = {
    input: 'index.js',
    external: [],
    plugins: [
        alias({
            entries: [
                { find: '#core', replacement: path.resolve(__dirname, 'src/core') },
                { find: '#config', replacement: path.resolve(__dirname, 'src/config') },
                { find: '#utils', replacement: path.resolve(__dirname, 'src/utils') },
            ]
        }),
        nodeResolve({
            extensions: ['.mjs', '.js', '.json'],
            exportConditions: ['import', 'require', 'browser']
        }),
        commonjs()
    ]
};

export default [
    // ES Module build (for modern bundlers and direct import)
    {
        ...baseConfig,
        output: {
            file: 'dist/soundkit.es.js',
            format: 'es',
            sourcemap: !isProduction,
            exports: 'named',
        },
    },

    // CommonJS build (for Node.js)
    {
        ...baseConfig,
        output: {
            file: 'dist/soundkit.cjs',
            format: 'cjs',
            sourcemap: !isProduction,
            exports: 'named',
            interop: 'auto',
        },
    },

    // UMD build (for browsers and Universal use)
    {
        ...baseConfig,
        output: {
            file: 'dist/soundkit.umd.js',
            format: 'umd',
            name: 'SoundKit',
            sourcemap: !isProduction,
            exports: 'named',
            globals: {},
        },
    },

    // IIFE build (for direct browser script tags)
    {
        ...baseConfig,
        output: {
            file: 'dist/soundkit.js',
            format: 'iife',
            name: 'SoundKit',
            sourcemap: !isProduction,
            exports: 'named',
            globals: {},
        },
    },
];