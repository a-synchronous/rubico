const SelfReferencingPromise = require('./SelfReferencingPromise')
const symbolIterator = require('./symbolIterator')
const isPromise = require('./isPromise')
const promiseRace = require('./promiseRace')

/**
 * @name asyncMapSome
 *
 * @synopsis
 * ```specscript
 * asyncMapSome(
 *   m Map,
 *   predicate any=>Promise|boolean,
 *   iter Iterator<[key any, value any]>,
 *   promises Set<Promise>
 * ) -> Promise<boolean>
 * ```
 */
const asyncMapSome = async function (m, predicate, iter, promises) {
  for (const [key, value] of iter) {
    const bool = predicate(value, key, m)
    if (isPromise(bool)) {
      promises.add(SelfReferencingPromise(bool))
    } else if (bool) {
      return true
    }
  }
  while (promises.size > 0) {
    const [bool, promise] = await promiseRace(promises)
    promises.delete(promise)
    if (bool) {
      return true
    }
  }
  return false
}

/**
 * @name mapSome
 *
 * @synopsis
 * ```specscript
 * mapSome(m Map, predicate function) -> boolean
 * ```
 */
const mapSome = function (m, predicate) {
  const iter = m[symbolIterator]()
  for (const [key, value] of iter) {
    const bool = predicate(value, key, m)
    if (isPromise(bool)) {
      return asyncMapSome(
        m, predicate, iter, new Set([SelfReferencingPromise(bool)]))
    }
    if (bool) {
      return true
    }
  }
  return false
}

module.exports = mapSome
