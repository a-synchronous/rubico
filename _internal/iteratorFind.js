const isPromise = require('./isPromise')
const partial3 = require('./partial3')
const __ = require('./placeholder')
const thunkify2 = require('./thunkify2')
const thunkConditional = require('./thunkConditional')
const always = require('./always')

/**
 * @name iteratorFindAsync
 *
 * @synopsis
 * var T any,
 *   iterator Iterator<T>,
 *   predicate T=>Promise|boolean
 *
 * iteratorFindAsync(iterator, predicate) -> Promise<T|undefined>
 */
const iteratorFindAsync = async function (iterator, predicate) {
  let iteration = iterator.next()
  while (!iteration.done) {
    const element = iteration.value
    let predication = predicate(element)
    if (isPromise(predication)) {
      predication = await predication
    }
    if (predication) {
      return element
    }
    iteration = iterator.next()
  }
}

/**
 * @name iteratorFind
 *
 * @synopsis
 * var T any,
 *   iterator Iterator<T>,
 *   predicate T=>Promise|boolean
 *
 * iteratorFind(iterator, predicate) -> Promise|T|undefined
 */
const iteratorFind = function (iterator, predicate) {
  let iteration = iterator.next()
  while (!iteration.done) {
    const element = iteration.value,
      predication = predicate(element)
    if (isPromise(predication)) {
      return predication.then(partial3(
        thunkConditional,
        __,
        always(element),
        thunkify2(iteratorFindAsync, iterator, predicate)))
    } else if (predication) {
      return element
    }
    iteration = iterator.next()
  }
}

module.exports = iteratorFind
