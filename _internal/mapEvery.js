const partial3 = require('./partial3')
const __ = require('./placeholder')
const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const callPropUnary = require('./callPropUnary')

/**
 * @name mapEvery
 *
 * @docs
 * ```specscript
 * mapEvery(m Map, predicate function) -> Promise|boolean
 * ```
 */
function mapEvery(m, predicate) {
  const promises = []
  for (const [key, value] of m) {
    const bool = predicate(value, key, m)
    if (isPromise(bool)) {
      promises.push(bool)
    } else if (!bool) {
      return false
    }
  }
  return promises.length == 0
    ? true
    : promiseAll(promises).then(partial3(callPropUnary, __, 'every', Boolean))
}

module.exports = mapEvery
