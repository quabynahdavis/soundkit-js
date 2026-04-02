const isProduction = process.env.NODE_ENV === 'production';

const baseConfig = {
    input: 'index.js',
    external: [],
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