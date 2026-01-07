const security = require('eslint-plugin-security');

module.exports = [
    {
        files: ["**/*.js"],
        plugins: {
            security: security,
        },
        rules: {
            ...security.configs.recommended.rules,
            "security/detect-object-injection": "warn",
        },
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "commonjs",
            globals: {
                require: "readonly",
                process: "readonly",
                __dirname: "readonly",
                module: "readonly",
                console: "readonly",
            },
        },
    },
];
