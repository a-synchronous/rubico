const rubico = require('..')
const timeInLoop = require('../x/timeInLoop')
const R = require('ramda')
const partial1 = require('../_internal/partial1')
const partial2 = require('../_internal/partial2')
const partial3 = require('../_internal/partial3')
const partial4 = require('../_internal/partial4')

const { __ } = rubico

/**
 * @name partialRace
 *
 * @benchmark
 * rubico.partial: 1e+5: 60.554ms
 * R.partial: 1e+5: 106.163ms
 */
const add6 = (a, b, c, d, e, f) => a + b + c + d + e + f

// console.log(rubico.partial(add6)(1, 2)(3)(4, 5, 6)) // 21
// console.log(R.partial(add6)(1, 2)(3)(4, 5, 6)) // 21

// timeInLoop('rubico.partial', 1e5, () => rubico.partial(add6)(1, 2)(3)(4, 5, 6))
// timeInLoop('R.partial', 1e5, () => R.partial(add6)(1, 2)(3)(4, 5, 6))

/**
 * @name partialPlaceholderRace
 *
 * @benchmark
 * rubico.partial: 1e+5: 98.834ms
 * R.partial: 1e+5: 147.693ms
 */
// console.log(rubico.partial(add6)(1, 2, rubico.__)(3)(4, rubico.__, 6)(5)) // 21
// console.log(R.partial(add6)(1, 2, R.__)(3)(4, R.__, 6)(5)) // 21

// timeInLoop('rubico.partial', 1e5, () => rubico.partial(add6)(1, 2, rubico.__)(3)(4, rubico.__, 6)(5))
// timeInLoop('R.partial', 1e5, () => R.partial(add6)(1, 2, R.__)(3)(4, R.__, 6)(5))

/**
 * @name partialRaceUnary
 *
 * @benchmark
 * rubico.partial: 1e+5: 60.554ms
 * R.partial: 1e+5: 106.163ms
 *
 * rubico.partial: 1e+5: 45.475ms
 * R.partial: 1e+5: 66.493ms
 */
const identity = value => value

// console.log(rubico.partial(identity)(__)(1)) // 1
// console.log(R.partial(identity)(R.__)(1)) // 1

// timeInLoop('rubico.partial', 1e5, () => rubico.partial(identity)(__)(1))
// timeInLoop('R.partial', 1e5, () => R.partial(identity)(R.__)(1))
