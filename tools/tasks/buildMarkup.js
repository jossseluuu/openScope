const gulp = require('gulp');

const paths = require('../options');
const pkg = require('../../package.json');

/**
 * Google Analytics 4 measurement ID for the build, from the `GA_MEASUREMENT_ID` environment variable
 * (in GitHub Pages, the repository variable of the same name). Without a valid ID no analytics is loaded.
 *
 * @function getGaMeasurementId
 * @returns {string} the ID, or an empty string
 */
function getGaMeasurementId() {
    const id = (process.env.GA_MEASUREMENT_ID || '').trim();

    if (id === '') {
        return '';
    }

    if (!/^G-[A-Z0-9]{4,20}$/.test(id)) {
        console.warn(`GA_MEASUREMENT_ID "${id}" is not a GA4 measurement ID (G-XXXXXXXXXX); analytics disabled`);

        return '';
    }

    return id;
}

function buildMarkup() {
    const handlebarsHelpers = require('handlebars-helpers');
    const handlebarsLayouts = require('handlebars-layouts');
    const hb = require('gulp-hb');
    const rename = require('gulp-rename');

    const src = [
        `${paths.DIR.SRC}/**/*.hbs`,
        `!${paths.DIR.SRC}/assets/**`,
        `!${paths.DIR.SRC}/templates/**`
    ];

    return gulp.src(src)
        .pipe(hb()
            .partials(`${paths.DIR.SRC}/templates/**/*.hbs`)
            .helpers(handlebarsHelpers)
            .helpers(handlebarsLayouts)
            .data({
                version: pkg.version,
                gaMeasurementId: getGaMeasurementId(),
                buildDate: new Date().toUTCString()
            })
        )
        .pipe(rename((path) => { path.extname = '.html'; }))
        .pipe(gulp.dest(paths.DIR.DIST));
}

module.exports = buildMarkup;
