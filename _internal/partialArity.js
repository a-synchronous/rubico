const areAnyValuesPromises = require('./areAnyValuesPromises')
const promiseAll = require('./promiseAll')
const __ = require('./placeholder')
const partial4 = require('./partial4')
const partial3 = require('./partial3')
const funcApply2 = require('./funcApply2')

/**
 * @name _partialArity
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ = Symbol(placeholder)
 *
 * var arity number,
 *   func function,
 *   context object,
 *   args Array<__|any>,
 *   curried function
 *
 * _partialArity(context, arity, func, args) -> curried|any
 * ```
 */
const _partialArity = (arity, func, context, args) => function curried(...curriedArgs) {
  const argsLength = args.length,
    curriedArgsLength = curriedArgs.length,
    nextArgs = []
  let argsIndex = -1,
    curriedArgsIndex = -1,
    numCurriedPlaceholders = 0

  while ((argsIndex += 1) < argsLength) {
    const arg = args[argsIndex]
    if (arg == __ && (curriedArgsIndex += 1) < curriedArgsLength) {
      const curriedArg = curriedArgs[curriedArgsIndex]
      if (curriedArg == __) {
        numCurriedPlaceholders += 1
      }
      nextArgs.push(curriedArg)
    } else {
      nextArgs.push(arg)
    }

    if (nextArgs.length == arity) {
      if (areAnyValuesPromises(nextArgs)) {
        return numCurriedPlaceholders == 0
          ? promiseAll(nextArgs).then(partial3(funcApply2, func, context, __))
          : promiseAll(nextArgs).then(partial4(partialArity, arity, func, context, __))
      }
      return numCurriedPlaceholders == 0
        ? func.apply(context, nextArgs)
        : partialArity(arity, func, context, nextArgs)
    }
  }

  while ((curriedArgsIndex += 1) < curriedArgsLength) {
    const curriedArg = curriedArgs[curriedArgsIndex]
    if (curriedArg == __) {
      numCurriedPlaceholders += 1
    }
    nextArgs.push(curriedArg)

    if (nextArgs.length == arity) {
      if (areAnyValuesPromises(nextArgs)) {
        return numCurriedPlaceholders == 0
          ? promiseAll(nextArgs).then(partial3(funcApply2, func, context, __))
          : promiseAll(nextArgs).then(partial4(partialArity, arity, func, context, __))
      }
      return numCurriedPlaceholders == 0
        ? func.apply(context, nextArgs)
        : partialArity(arity, func, context, nextArgs)
    }
  }

  return areAnyValuesPromises(nextArgs)
    ? promiseAll(nextArgs).then(partial4(partialArity, arity, func, context, __))
    : partialArity(arity, func, context, nextArgs)
}

/**
 * @name partialArity
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ = Symbol(placeholder)
 *
 * var arity number,
 *   func function,
 *   context object,
 *   args Array<__|any>,
 *   curried function
 *
 * partialArity(arity, func, context, args) -> curried|any
 * ```
 *
 * @description
 * Create a curried version of a function with specified arity.
 */

const partialArity = function (arity, func, context, args) {
  const argsLength = args.length
  if (argsLength < arity) {
    return _partialArity(arity, func, context, args)
  }
  let argsIndex = -1
  while ((argsIndex += 1) < argsLength) {
    const arg = args[argsIndex]
    if (arg == __) {
      return _partialArity(arity, func, context, args)
    }
  }
  return func.apply(context, args)
}

module.exports = partialArity
