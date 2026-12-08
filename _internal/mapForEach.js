const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const always = require('./always')

/**
 * @name mapForEach
 *
 * @synopsis
 * ```coffeescript [specscript]
 * mapForEach(m Map, callback function) -> m Map
 * ```
 *
 * @description
 * Call a callback function for each element of a map. Return a promise if any executions are asynchronous.
 *
 * Note: iterator is consumed
 */
const mapForEach = function (m, callback) {
  const promises = []
  for (const [key, value] of m) {
    const operation = callback(value, key, m)
    if (isPromise(operation)) {
      promises.push(operation)
    }
  }
  return promises.length == 0 ? m : promiseAll(promises).then(always(m))
}

module.exports = mapForEach
