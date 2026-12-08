const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const always = require('./always')

/**
 * @name arrayForEach
 *
 * @synopsis
 * ```coffeescript [specscript]
 * arrayForEach(array Array, callback function) -> array Array
 * ```
 *
 * @description
 * Call a callback function for each element of an array. Return a promise if any executions are asynchronous.
 */
const arrayForEach = function (array, callback) {
  const length = array.length,
    promises = []
  let index = -1
  while (++index < length) {
    const operation = callback(array[index], index, array)
    if (isPromise(operation)) {
      promises.push(operation)
    }
  }
  return promises.length == 0 ? array : promiseAll(promises).then(always(array))
}

module.exports = arrayForEach
