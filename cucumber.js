module.exports = {
    default: {
        formatOptions: {
            "snippetInterface": "async-await"
        },
        requireModule: [
            "ts-node/register"
        ],

        require: [
            "src/test/steps/**/*.ts",
            "src/test/Hooks/hooks.ts",
            "src/test/support/**/*.ts"
        ],

        paths: [
            "src/test/features/**/*.feature"
        ],

        publishQuiet: true,
        dryRun: false,

        format: [
            "progress-bar",
            "json:reports/cucumber-report.json",
            "html:reports/cucumber-report.html",
            "rerun:@rerun.txt"
        ]
    },
    rerun: {
        requireModule: [
            "ts-node/register"
        ],

        require: [
            "src/test/steps/**/*.ts",
            "src/test/Hooks/hooks.ts",
            "src/test/support/**/*.ts"
        ],

        paths: [
            "./@rerun.txt"
        ],

        publishQuiet: true,
        dryRun: false,

        format: [
            "progress-bar",
            "json:reports/cucumber-report.json",
            "html:reports/cucumber-report.html",
            "rerun:@rerun.txt"
        ]
    }
};