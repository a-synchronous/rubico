const isPromise = require('./_internal/isPromise')
const __ = require('./_internal/placeholder')
const partial2 = require('./_internal/partial2')
const isArray = require('./_internal/isArray')
const arrayEvery = require('./_internal/arrayEvery')
const mapEvery = require('./_internal/mapEvery')
const iteratorEvery = require('./_internal/iteratorEvery')
const asyncIteratorEvery = require('./_internal/asyncIteratorEvery')
const objectValues = require('./_internal/objectValues')
const reducerEvery = require('./_internal/reducerEvery')
const symbolIterator = require('./_internal/symbolIterator')
const symbolAsyncIterator = require('./_internal/symbolAsyncIterator')

// _every(collection Array|Iterable|AsyncIterable|{ reduce: function }|Object, predicate function) -> Promise|boolean
const _every = function (collection, predicate) {
  if (isArray(collection)) {
    return arrayEvery(collection, predicate)
  }
  if (collection == null) {
    throw new TypeError("collection")
  }

  if (collection.constructor == Map) {
    return mapEvery(collection, predicate)
  }

  if (typeof collection[symbolIterator] == 'function') {
    return iteratorEvery(collection[symbolIterator](), predicate)
  }
  if (typeof collection[symbolAsyncIterator] == 'function') {
    return asyncIteratorEvery(
      collection[symbolAsyncIterator](), predicate, new Set()
    )
  }

  if (collection.constructor == Object) {
    return arrayEvery(objectValues(collection), predicate)
  }
  return predicate(collection)
}

/**
 * @name every
 *
 * @synopsis
 * ```coffeescript [specscript]
 * type Foldable = Array|Set|Map|Iterator|AsyncGenerator|Object
 * type Predicate = any=>Promise|boolean
 *
 * every(foldable Foldable, predicate Predicate) -> booleanResult Promise|boolean
 * every(predicate Predicate)(foldable Foldable) -> booleanResult Promise|boolean
 * ```
 *
 * @description
 * Tests a predicate concurrently across all items of a foldable. Returns true if every item tests true by the predicate.
 *
 * ```javascript [playground]
 * const isOdd = number => number % 2 == 1
 *
 * {
 *   const array = [1, 2, 3, 4, 5]
 *   const isEveryNumberOdd = every(array, isOdd)
 *   console.log(isEveryNumberOdd)
 * }
 *
 * {
 *   const array = [1, 3, 5]
 *   const isEveryNumberOdd = every(array, isOdd)
 *   console.log(isEveryNumberOdd)
 * }
 * ```
 *
 * The following data types are considered to be foldables:
 *  * `array`
 *  * `set`
 *  * `map`
 *  * `iterator`
 *  * `async iterator`
 *  * `object`
 *
 * The predicate function signature varies by the data type of the provided foldable.
 *
 * If the foldable is an array:
 * ```coffeescript [specscript]
 * predicate(item any, index number, foldable Array) -> bool Promise|boolean
 * ```
 *
 * If the foldable is a set:
 * ```coffeescript [specscript]
 * predicate(item any, item any, foldable Set) -> bool Promise|boolean
 * ```
 *
 * If the foldable is a map:
 * ```coffeescript [specscript]
 * predicate(value any, key any, m Map) -> bool Promise|boolean
 * ```
 *
 * If the foldable is an iterator:
 * ```coffeescript [specscript]
 * predicate(item any, undefined, iter Iterator) -> bool Promise|any
 * ```
 *
 * If the foldable is an async iterator:
 * ```coffeescript [specscript]
 * predicate(item any, undefined, iter AsyncIterator) -> bool Promise|any
 * ```
 *
 * If the foldable is a plain object:
 * ```coffeescript [specscript]
 * predicate(value any, key string, o Object) -> bool Promise|boolean
 * ```
 *
 * `every` supports a lazy interface for composability.
 *
 * ```javascript [playground]
 * pipe(
 *   [1, 2, 3],
 *   every(number => number < 5),
 *   console.log
 * )
 * ```
 *
 * If the foldable is a promise, it is resolved for its value before further execution for the immediate interface only.
 *
 * ```javascript [playground]
 * every(Promise.resolve([1, 2, 3, 4, 5]), n => n < 6).then(console.log)
 * ```
 *
 * For Map datatypes, `every` iterates over values instead of entries.
 *
 * ```javascript [playground]
 * const m = new Map()
 * m.set('a', 1)
 * m.set('b', 2)
 * m.set('c', 3)
 *
 * const bool = every(m, n => n > 0)
 * console.log(bool)
 * ```
 *
 * See also:
 *  * [map](/docs/map)
 *  * [some](/docs/some)
 *  * [and](/docs/and)
 *
 * @execution concurrent
 *
 * @muxing
 */
const every = function (arg0, arg1) {
  if (typeof arg0 == 'function') {
    return partial2(_every, __, arg0)
  }
  return isPromise(arg0)
    ? arg0.then(partial2(_every, __, arg1))
    : _every(arg0, arg1)
}

module.exports = every
