const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const __ = require('./placeholder')
const partial3 = require('./partial3')
const callPropUnary = require('./callPropUnary')

/**
 * @name iteratorEvery
 *
 * @synopsis
 * ```coffeescript [specscript]
 * iteratorEvery(iterator Iterator, predicate ...any=>boolean) -> boolean
 * ```
 */
const iteratorEvery = function (iterator, predicate) {
  const promises = []
  for (const element of iterator) {
    const predication = predicate(element, undefined, iterator)
    if (isPromise(predication)) {
      promises.push(predication)
    } else if (!predication) {
      return false
    }
  }
  return promises.length == 0
    ? true
    : promiseAll(promises).then(partial3(callPropUnary, __, 'every', Boolean))
}

module.exports = iteratorEvery
