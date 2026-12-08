const funcConcat = require('./funcConcat')
const isPromise = require('./isPromise')
const __ = require('./placeholder')
const partial3 = require('./partial3')
const partial4 = require('./partial4')
const objectSet = require('./objectSet')

/**
 * @name asyncFunctionArrayAllSeries
 *
 * @synopsis
 * ```coffeescript [specscript]
 * asyncFunctionArrayAllSeries(
 *   funcs Array<function|any>,
 *   args Array,
 *   result Array,
 *   funcsIndex number
 * ) -> Promise|Array
 * ```
 *
 * @TODO benchmark vs regular promise handling
 */
const asyncFunctionArrayAllSeries = async function (funcs, args, result, funcsIndex) {
  const funcsLength = funcs.length
  while (++funcsIndex < funcsLength) {
    const resultElement = funcs[funcsIndex](...args)
    result[funcsIndex] = isPromise(resultElement) ? await resultElement : resultElement
  }
  return result
}

/**
 * @name functionArrayAllSeries
 *
 * @synopsis
 * ```coffeescript [specscript]
 * functionArrayAllSeries(funcs Array<function|any>, args Array) -> Promise|Array
 * ```
 */
const functionArrayAllSeries = function (funcs, args) {
  const funcsLength = funcs.length, result = []
  let funcsIndex = -1
  while (++funcsIndex < funcsLength) {
    const f = funcs[funcsIndex]
    const resultElement = typeof f == 'function' ? f(...args) : f
    if (isPromise(resultElement)) {
      return resultElement.then(funcConcat(
        partial3(objectSet, result, funcsIndex, __),
        partial4(asyncFunctionArrayAllSeries, funcs, args, __, funcsIndex)))
    }
    result[funcsIndex] = resultElement
  }
  return result
}

module.exports = functionArrayAllSeries
