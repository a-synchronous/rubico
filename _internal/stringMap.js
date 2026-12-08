const isPromise = require('./isPromise')
const partial3 = require('./partial3')
const __ = require('./placeholder')
const arrayMap = require('./arrayMap')
const callPropUnary = require('./callPropUnary')

/**
 * @name stringMap
 *
 * @synopsis
 * ```coffeescript [specscript]
 * stringMap<
 *   character string,
 *   str String<character>,
 *   mapper character=>Promise|string|any,
 *   context object
 * >(str, mapper, context) -> stringWithCharactersMapped string
 * ```
 *
 * @description
 * Apply a mapper concurrently to each character of a string, returning a string result. mapper function may be asynchronous.
 *
 * @related stringFlatMap
 */
const stringMap = function (string, mapper, context) {
  const result = arrayMap(string, mapper, context)
  return isPromise(result)
    ? result.then(partial3(callPropUnary, __, 'join', ''))
    : result.join('')
}

module.exports = stringMap
