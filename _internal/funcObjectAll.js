const always = require('./always')
const isPromise = require('./isPromise')
const promiseAll = require('./promiseAll')
const __ = require('./placeholder')
const partial3 = require('./partial3')
const objectSet = require('./objectSet')

/**
 * @name funcObjectAll
 *
 * @synopsis
 * ```coffeescript [specscript]
 * funcObjectAll(
 *   funcs Object<args=>Promise|any>
 * )(args ...any) -> objectAllFuncs ...args=>Promise|Object
 * ```
 *
 * @description
 * Concurrently execute the same arguments for each function of an object of functions, returning an object of results.
 */
const funcObjectAll = funcs => function objectAllFuncs(...args) {
  const result = {}, promises = []
  for (const key in funcs) {
    const resultElement = funcs[key](...args)
    if (isPromise(resultElement)) {
      promises.push(resultElement.then(partial3(objectSet, result, key, __)))
    } else {
      result[key] = resultElement
    }
  }
  return promises.length == 0 ? result : promiseAll(promises).then(always(result))
}

module.exports = funcObjectAll
