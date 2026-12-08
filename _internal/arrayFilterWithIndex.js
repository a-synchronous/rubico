const partial4 = require('./partial4')
const __ = require('./placeholder')
const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const arrayExtendMapWithIndex = require('./arrayExtendMapWithIndex')
const arrayFilterByConditions = require('./arrayFilterByConditions')

/**
 * @name arrayFilterWithIndex
 *
 * @synopsis
 * ```coffeescript [specscript]
 * arrayFilterWithIndex<
 *   T any,
 *   array Array<T>,
 *   index number,
 *   indexedPredicate (T, index, array)=>Promise|boolean,
 * >(array, indexedPredicate) -> filteredWithIndex Array<T>
 * ```
 *
 * @description
 * Filter an array concurrently by predicate.
 */
const arrayFilterWithIndex = function (array, predicate) {
  const arrayLength = array.length,
    result = []
  let index = -1,
    resultIndex = -1
  while (++index < arrayLength) {
    const element = array[index],
      shouldIncludeElement = predicate(element, index, array)
    if (isPromise(shouldIncludeElement)) {
      return promiseAll(
        arrayExtendMapWithIndex(
          [shouldIncludeElement], array, predicate, index)).then(
            partial4(arrayFilterByConditions, array, result, index - 1, __))
    }
    if (shouldIncludeElement) {
      result[++resultIndex] = element
    }
  }
  return result
}

module.exports = arrayFilterWithIndex
