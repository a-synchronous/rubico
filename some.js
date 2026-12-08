const isPromise = require('./_internal/isPromise')
const __ = require('./_internal/placeholder')
const partial2 = require('./_internal/partial2')
const isArray = require('./_internal/isArray')
const objectValues = require('./_internal/objectValues')
const arraySome = require('./_internal/arraySome')
const mapSome = require('./_internal/mapSome')
const iteratorSome = require('./_internal/iteratorSome')
const asyncIteratorSome = require('./_internal/asyncIteratorSome')
const reducerSome = require('./_internal/reducerSome')
const symbolIterator = require('./_internal/symbolIterator')
const symbolAsyncIterator = require('./_internal/symbolAsyncIterator')

// _some(collection Array|Iterable|AsyncIterable|{ reduce: function }|Object, predicate function) -> Promise|boolean
const _some = function (collection, predicate) {
  if (isArray(collection)) {
    return arraySome(collection, predicate)
  }
  if (collection == null) {
    throw new TypeError("collection")
  }

  if (collection.constructor == Map) {
    return mapSome(collection, predicate)
  }

  if (typeof collection[symbolIterator] == 'function') {
    return iteratorSome(collection[symbolIterator](), predicate)
  }
  if (typeof collection[symbolAsyncIterator] == 'function') {
    return asyncIteratorSome(
      collection[symbolAsyncIterator](), predicate, new Set()
    )
  }

  if (collection.constructor == Object) {
    return arraySome(objectValues(collection), predicate)
  }
  return predicate(collection)
}

/**
 * @name some
 *
 * @synopsis
 * ```coffeescript [specscript]
 * type Foldable = Array|Set|Map|Iterator|AsyncIterator|Object
 * type Predicate = any=>Promise|boolean
 *
 * some(foldable Promise|Foldable, predicate Predicate) -> booleanResult Promise|boolean
 * some(predicate Predicate)(foldable Foldable) -> booleanResult Promise|boolean
 * ```
 *
 * @description
 * Tests a predicate concurrently across all items of a foldable. Returns true if any item tests true by the predicate.
 *
 * ```javascript [playground]
 * const isOdd = number => number % 2 == 1
 *
 * const array = [1, 2, 3, 4, 5]
 *
 * const arrayHasOddNumbers = some(array, isOdd)
 *
 * console.log(arrayHasOddNumbers)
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
 * `some` supports a lazy interface for composability.
 *
 * ```javascript [playground]
 * pipe(
 *   [1, 2, 3],
 *   some(number => number < 5),
 *   console.log
 * )
 * ```
 *
 * If the foldable is a promise, it is resolved for its value before further execution for the immediate interface only.
 *
 * ```javascript [playground]
 * some(Promise.resolve([1, 2, 3, 4, 5]), n => n > 6).then(console.log)
 * ```
 *
 * For Map datatypes, `some` iterates over values instead of entries.
 *
 * ```javascript [playground]
 * const m = new Map()
 * m.set('a', 1)
 * m.set('b', 2)
 * m.set('c', 3)
 *
 * const bool = some(m, n => n > 2)
 * console.log(bool)
 * ```
 *
 * See also:
 *  * [map](/docs/map)
 *  * [every](/docs/every)
 *  * [and](/docs/and)
 *
 * @execution concurrent
 *
 * @muxing
 *
 * @related or
 */
const some = function (arg0, arg1) {
  if (typeof arg0 == 'function') {
    return partial2(_some, __, arg0)
  }
  return isPromise(arg0)
    ? arg0.then(partial2(_some, __, arg1))
    : _some(arg0, arg1)
}

module.exports = some
