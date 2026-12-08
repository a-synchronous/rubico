const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const _ = require('./placeholder')
const partial4 = require('./partial4')
const always = require('./always')
const callPropBinary = require('./callPropBinary')

/**
 * @name mapMap
 *
 * @synopsis
 * ```coffeescript [specscript]
 * mapMap(
 *   value Map,
 *   mapper (element any, key any, value)=>Promise|any,
 *   context object
 * ) -> Promise|Map<any=>any>
 * ```
 *
 * @description
 * Apply a mapper concurrently to each value (not entry) of a Map, returning a Map of results. `mapper` may be asynchronous.
 */
const mapMap = function (value, mapper, context) {
  const result = new Map(),
    promises = []
  for (const [key, element] of value) {
    const resultElement = mapper.call(context, element, key, value)
    if (isPromise(resultElement)) {
      promises.push(resultElement.then(
        partial4(callPropBinary, result, 'set', key, __)))
    } else {
      result.set(key, resultElement)
    }
  }
  return promises.length == 0
    ? result
    : promiseAll(promises).then(always(result))
}

module.exports = mapMap
