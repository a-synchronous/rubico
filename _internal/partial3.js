const __ = require('./placeholder')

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
 * ```coffeescript [specscript]
 * __ = Symbol('placeholder')
 *
 * partial3(
 *   baseFunc function,
 *   arg0 __|any,
 *   arg1 __|any,
 *   arg2 __|any
 * ) -> function
 * ```
 *
 * @description
 * partial a 3-ary function.
 *
 * Note: exactly one argument must be the placeholder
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

module.exports = partial3
