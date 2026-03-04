var gulp = require('gulp'),
    concat = require('gulp-concat'),
    uglify = require('gulp-uglify-es').default,
    rename = require('gulp-rename'),
    ngAnnotate = require('gulp-ng-annotate'),
    sourceFiles = [
      'angular-auth0.js'
    ];

function build() {
  return gulp.src(sourceFiles)
    .pipe(concat('angular-auth0.js'))
    .pipe(ngAnnotate())
    .pipe(gulp.dest('./dist/'))
    .pipe(uglify())
    .pipe(rename('angular-auth0.min.js'))
    .pipe(gulp.dest('./dist'));
}

exports.build = build;
exports.default = build;