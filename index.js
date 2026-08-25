import js from '@eslint/js';
import json from '@eslint/json';
import comments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import stylistic from '@stylistic/eslint-plugin';
import { defineConfig, globalIgnores } from 'eslint/config';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import { importX } from 'eslint-plugin-import-x';
import mocha from 'eslint-plugin-mocha';
import prettier from 'eslint-plugin-prettier/recommended';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';
import tseslint from 'typescript-eslint';

import jsDisabled from './js-disable.js';

const jsTsPattern = '**/*.{js,mjs,cjs,ts}';
const tsPattern = '**/*.ts';
const testPattern = '**/*.{test,spec}.{js,mjs,cjs,ts}';
export default defineConfig([
    globalIgnores(['.*', 'dist', '**/*.d.ts']),
    {
        files: [jsTsPattern],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommendedTypeChecked,
            tseslint.configs.stylisticTypeChecked
        ]
    },
    {
        settings: {
            'import-x/resolver-next': createTypeScriptImportResolver({})
        }
    },
    {
        files: [jsTsPattern],
        languageOptions: {
            globals: globals.node,
            sourceType: 'module'
        }
    },
    ...jsDisabled,
    {
        files: [jsTsPattern],
        plugins: {
            js,
            '@stylistic': stylistic
        }
    },
    prettier,
    {
        ...unicorn.configs.recommended,
        files: [jsTsPattern]
    },
    {
        ...comments.recommended,
        files: [jsTsPattern]
    },
    importX.flatConfigs.recommended,
    importX.flatConfigs.typescript,
    {
        files: [testPattern],
        extends: [mocha.configs.recommended]
    },
    {
        files: [tsPattern],
        languageOptions: {
            parser: tseslint.parser,
            sourceType: 'module',
            parserOptions: {
                ecmaVersion: 'latest',
                projectService: true,
                tsconfigRootDir: import.meta.dirname
            }
        },
        rules: {
            '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'separate-type-imports' }],
            '@typescript-eslint/no-unnecessary-type-assertion': 'error',
            '@typescript-eslint/no-floating-promises': 'error',
            '@typescript-eslint/only-throw-error': 'error'
        }
    },
    {
        plugins: {
            json
        },
        files: ['**/*.json'],
        ignores: ['package-lock.json'],
        language: 'json/json',
        ...json.configs.recommended
    },
    {
        files: [jsTsPattern],
        rules: {
            // eslint
            curly: ['error', 'all'],
            'comma-dangle': ['error', 'never'],
            'no-irregular-whitespace': [
                'error',
                {
                    skipStrings: false
                }
            ],
            'no-multi-spaces': 'error',
            'no-trailing-spaces': 'error',
            'no-unused-vars': 'off',
            'spaced-comment': [
                'error',
                'always',
                {
                    markers: ['/']
                }
            ],

            'eol-last': 'error',
            'arrow-spacing': 'error',

            // prettier
            'prettier/prettier': [
                'error',
                {
                    singleQuote: true,
                    tabWidth: 4,
                    printWidth: 120,
                    trailingComma: 'none',
                    endOfLine: 'lf'
                }
            ],

            // typescript-eslint
            '@typescript-eslint/comma-dangle': 'off',
            '@typescript-eslint/no-use-before-define': [
                'error',
                {
                    variables: false
                }
            ],
            '@typescript-eslint/no-explicit-any': 'off',
            '@stylistic/space-before-function-paren': [
                'error',
                {
                    named: 'never'
                }
            ],
            '@typescript-eslint/no-non-null-assertion': 'off',
            '@typescript-eslint/naming-convention': [
                'error',
                {
                    selector: 'variable',
                    format: ['camelCase', 'PascalCase']
                },
                {
                    selector: 'function',
                    format: ['camelCase', 'PascalCase']
                },
                {
                    selector: 'typeLike',
                    format: ['PascalCase']
                },
                {
                    selector: 'variable',
                    format: ['camelCase', 'PascalCase', 'UPPER_CASE', 'snake_case'],
                    modifiers: ['destructured']
                },
                {
                    selector: 'variable',
                    format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
                    modifiers: ['const']
                },
                {
                    selector: 'typeParameter',
                    format: ['UPPER_CASE']
                }
            ],
            '@typescript-eslint/no-misused-promises': [
                'error',
                {
                    checksVoidReturn: false
                }
            ],
            '@typescript-eslint/no-extra-parens': 'off',
            '@typescript-eslint/no-empty-function': 'off',
            '@typescript-eslint/require-await': 'off',
            '@typescript-eslint/unbound-method': 'off',

            // stylistic
            '@stylistic/space-before-blocks': 'error',
            '@stylistic/type-annotation-spacing': 'error',
            '@stylistic/quotes': [
                'error',
                'single',
                {
                    avoidEscape: true,
                    allowTemplateLiterals: 'always'
                }
            ],
            '@stylistic/no-extra-semi': 'error',

            '@stylistic/semi': 'error',
            '@stylistic/member-delimiter-style': ['error'],

            // unicorn
            'unicorn/no-null': 'off',
            'unicorn/name-replacements': 'off',
            'unicorn/consistent-function-scoping': 'off',
            'unicorn/empty-brace-spaces': 'off',
            'unicorn/error-message': 'off',
            'unicorn/prefer-await': 'off',
            'unicorn/consistent-boolean-names': 'off',
            'unicorn/consistent-boolean-name': 'off',

            // eslint-comments
            '@eslint-community/eslint-comments/no-use': [
                'error',
                { allow: ['eslint-disable-line', 'eslint-disable-next-line'] }
            ],
            '@eslint-community/eslint-comments/no-unused-disable': 'error',
            '@eslint-community/eslint-comments/disable-enable-pair': 'off',

            'mocha/no-mocha-arrows': 'off',

            'import-x/order': [
                'error',
                {
                    'newlines-between': 'always',

                    alphabetize: {
                        order: 'asc',
                        caseInsensitive: true
                    },

                    groups: ['builtin', 'external', 'internal', ['parent', 'sibling'], 'index']
                }
            ],
            'import-x/default': 'off',
            'import-x/no-named-as-default-member': 'off',
            'import-x/no-unresolved': 'off'
        }
    },
    {
        files: [testPattern],
        rules: {
            '@typescript-eslint/no-unsafe-argument': 'off',
            '@typescript-eslint/no-unsafe-assignment': 'off',
            '@typescript-eslint/no-unsafe-call': 'off',
            '@typescript-eslint/no-unsafe-member-access': 'off',
            '@typescript-eslint/no-unsafe-return': 'off'
        }
    }
]);
