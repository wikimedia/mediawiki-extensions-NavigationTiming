'use strict';

const { defineConfig, globalIgnores } = require( 'eslint/config' );
const wikimedia = require( 'eslint-config-wikimedia/flat' );

module.exports = defineConfig( [
	globalIgnores( [
		// Build
		'vendor/',

		// Language files written automatically by TranslateWiki
		'**/i18n/**/*.json',
		'!**/i18n/**/en.json',
		'!**/i18n/**/qqq.json'
	] ),

	{
		extends: [ wikimedia( 'client', 'mediawiki', 'jquery' ) ],
		rules: {
			'no-var': 'off',
			'no-jquery/no-done-fail': 'warn'
		}
	}
] );
