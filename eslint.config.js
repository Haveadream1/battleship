import pluginJs from '@eslint/js';
import { rules } from '@eslint/js/src/configs/eslint-all';

export default [
    pluginJs.configs.recommended,
    {
        rules: {
            "no-unused-vars": "warn",
            "no-undef": "warn"
        },
        extends: [
            'eslint:recommended',
            'plugin:import/recommended',
            'plugin:prettier/recommended'
        ],
        plugins: ['import', 'prettier'],
    }
]
