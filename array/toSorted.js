const isArray = require('../_internal/isArray')
const isPromise = require('../_internal/isPromise')
const __ = require('../_internal/placeholder')
const partial2 = require('../_internal/partial2')

/**
 * @name _toSorted
 *
 * @synopsis
 * ```coffeescript [specscript]
 * _toSorted(
 *   array Array,
 *   comparator? (a any, b any)=>number,
 * ) -> sorted Array
 * ```
 *
 * @description
 * Sort a copy of an array. Does not mutate the original array.
 *
 * Uses a copy + `Array.prototype.sort` so it works in runtimes without `Array.prototype.toSorted` (Node.js < 20). Like `Array.prototype.toSorted`, empty slots are treated as `undefined` and sorted to the end.
 */
const _toSorted = function (array, comparator) {
  if (!isArray(array)) {
    throw new TypeError(`${array} is not an Array`)
  }
  return Array.from(array).sort(comparator)
}

/**
 * @name toSorted
 *
 * @synopsis
 * ```coffeescript [specscript]
 * type Comparator = (a any, b any)=>number
 *
 * toSorted(array Promise|Array, comparator? Comparator) -> sorted Promise|Array
 *
 * toSorted(comparator? Comparator)(array Array) -> sorted Array
 * ```
 *
 * @description
 * Returns a new array with the elements of the input array sorted. The input array is not mutated.
 *
 * `toSorted` follows the semantics of [Array.prototype.toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted), and works in runtimes that do not have it natively.
 *
 * ```javascript [playground]
 * import toSorted from 'https://cdn.jsdelivr.net/npm/rubico/dist/array/toSorted.es.js'
 *
 * const array = [3, 1, 2]
 *
 * const sorted = toSorted(array, (a, b) => a - b)
 *
 * console.log(sorted) // [1, 2, 3]
 * console.log(array) // [3, 1, 2]
 * ```
 *
 * If the comparator is omitted, elements are converted to strings and sorted by UTF-16 code unit order, same as `Array.prototype.toSorted`.
 *
 * ```javascript [playground]
 * import toSorted from 'https://cdn.jsdelivr.net/npm/rubico/dist/array/toSorted.es.js'
 *
 * console.log(toSorted([10, 1, 2])) // [1, 10, 2]
 * console.log(toSorted(['c', 'a', 'b'])) // ['a', 'b', 'c']
 * ```
 *
 * `toSorted` composes in a lazy way.
 *
 * ```javascript [playground]
 * import toSorted from 'https://cdn.jsdelivr.net/npm/rubico/dist/array/toSorted.es.js'
 *
 * const sorted = pipe([3, 1, 2], [
 *   map(number => number ** 2),
 *   toSorted((a, b) => b - a),
 * ])
 *
 * console.log(sorted) // [9, 4, 1]
 * ```
 *
 * Any promises passed in argument position are resolved for their values before further execution. Asynchronous comparators are not supported; the comparator must return a number synchronously.
 *
 * ```javascript [playground]
 * import toSorted from 'https://cdn.jsdelivr.net/npm/rubico/dist/array/toSorted.es.js'
 *
 * toSorted(Promise.resolve([3, 1, 2]), (a, b) => a - b).then(console.log) // [1, 2, 3]
 * ```
 */
const toSorted = function (arg0, arg1) {
  if (isArray(arg0)) {
    return _toSorted(arg0, arg1)
  }
  if (isPromise(arg0)) {
    return arg0.then(partial2(_toSorted, __, arg1))
  }
  if (arg0 !== undefined && typeof arg0 != 'function') {
    throw new TypeError(
      'toSorted(comparator) - comparator must be a function or undefined'
    )
  }
  return partial2(_toSorted, __, arg0)
}

module.exports = toSorted
