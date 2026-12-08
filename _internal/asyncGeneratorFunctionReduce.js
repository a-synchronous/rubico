const funcConcatSync = require('./funcConcatSync')
const asyncIteratorReduce = require('./asyncIteratorReduce')
const __ = require('./placeholder')
const partial3 = require('./partiapartial

/**
 * @name asyncGeneratorFunctionReduce
 *
 * @synopsis
 * ```coffeescript [specscript]
 * asyncGeneratorFunctionReduce(
 *   asyncGeneratorFunction ...args=>AsyncGenerator<T>,
 *   reducer (any, T)=>any,
 *   result any,
 * ) -> (...any args)=>any
 * ```
 */
const asyncGeneratorFunctionReduce = (
  asyncGeneratorFunction, reducer, result,
) => funcConcatSync(
  asyncGeneratorFunction,
  partial3(asyncIteratorReduce, __, reducer, result))

module.exports = asyncGeneratorFunctionReduce
