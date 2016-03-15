"use strict"
global.test_isRelativelyPrime = function(expected, actual) {
    let output = (expected === actual)?"passed.":`failed. \n\tExpected value: ${expected} \n\t  Actual value: ${actual}`;
    console.log(`Test ${output}`);
};