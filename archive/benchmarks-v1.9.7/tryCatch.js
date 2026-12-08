const tryCatch = require('../tryCatch')
const timeInLoop = require('../x/timeInLoop')

const isPromise = value => value != null && typeof value.then == 'function'

const tryCatch2 = (tryer, catcher) => function tryCatcher(...args) {
  try {
    const output = tryer.apply(null, args)
    return isPromise(output)
      ? output.catch(err => catcher.call(null, err, ...args))
      : output
  } catch (err) {
    return catcher.call(null, err, ...args)
  }
}

// argument resolver for partial3
const partial3ResolveArg0 = (
  baseFunc, arg1, arg2,
) => function arg0Resolver(arg0) {
  return baseFunc(arg0, arg1, arg2)
}

// argument resolver for partial3
const partial3ResolveArg1 = (
  baseFunc, arg0, arg2,
) => function arg1Resolver(arg1) {
  return baseFunc(arg0, arg1, arg2)
}

// argument resolver for partial3
const partial3ResolveArg2 = (
  baseFunc, arg0, arg1,
) => function arg2Resolver(arg2) {
  return baseFunc(arg0, arg1, arg2)
}

/**
 * @name partial3
 *
 * @synopsis
 * __ = Symbol('placeholder')
 *
 * partial3(
 *   baseFunc function,
 *   arg0 __|any,
 *   arg1 __|any,
 *   arg2 __|any
 * ) -> function
 */
const partial3 = function (baseFunc, arg0, arg1, arg2) {
  if (arg0 == __) {
    return partial3ResolveArg0(baseFunc, arg1, arg2)
  }
  if (arg1 == __) {
    return partial3ResolveArg1(baseFunc, arg0, arg2)
  }
  return partial3ResolveArg2(baseFunc, arg0, arg1)
}

const tryCatch3 = (tryer, catcher) => function tryCatcher(...args) {
  try {
    const result = tryer(...args)
    return isPromise(result)
      ? result.catch(partial3(catcherApply, catcher, __, args))
      : result
  } catch (err) {
    return catcher(err, ...args)
  }
}

/**
 * @name tryCatch
 *
 * @benchmark
 * tryCatch2: 1e+6: 36.369ms
 * tryCatch3: 1e+6: 17.027ms
 *
 * TODO find the date
 */

{
  const identity = value => value

  const noop = () => {}

  const isPromise = value => value != null && typeof value.then == 'function'

  // console.log(tryCatch2(identity, noop)('yo'))
  // console.log(tryCatch3(identity, noop)('yo'))

  // timeInLoop('tryCatch2', 1e6, () => tryCatch2(identity, noop)('yo'))

  // timeInLoop('tryCatch3', 1e6, () => tryCatch3(identity, noop)('yo'))
}

/**
 * @name tryCatch 2022-06-13
 *
 * @benchmark
 * tryCatch: 1e+6: tryCatch: 1e+6: 39.787ms
 */

{
  const identity = value => value
  const noop = () => {}
  timeInLoop('tryCatch', 1e6, () => tryCatch2(identity, noop)('yo'))
}
