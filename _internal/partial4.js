const __ = require('./placeholder')

// argument resolver for partial4
const partial4ResolveArg0 = (
  baseFunc, arg1, arg2, arg3,
) => function arg0Resolver(arg0) {
  return baseFunc(arg0, arg1, arg2, arg3)
}

// argument resolver for partial4
const partial4ResolveArg1 = (
  baseFunc, arg0, arg2, arg3,
) => function arg1Resolver(arg1) {
  return baseFunc(arg0, arg1, arg2, arg3)
}

// argument resolver for partial4
const partial4ResolveArg2 = (
  baseFunc, arg0, arg1, arg3,
) => function arg2Resolver(arg2) {
  return baseFunc(arg0, arg1, arg2, arg3)
}

// argument resolver for partial4
const partial4ResolveArg3 = (
  baseFunc, arg0, arg1, arg2,
) => function arg3Resolver(arg3) {
  return baseFunc(arg0, arg1, arg2, arg3)
}

/**
 * @name partial4
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ = Symbol('placeholder')
 *
 * partial4(
 *   baseFunc function,
 *   arg0 __|any,
 *   arg1 __|any,
 *   arg2 __|any,
 *   arg3 __|any,
 * ) -> function
 * ```
 *
 * @description
 * partial a 4-ary function.
 *
 * Note: exactly one argument must be the placeholder
 */
const partial4 = function (baseFunc, arg0, arg1, arg2, arg3) {
  if (arg0 == __) {
    return partial4ResolveArg0(baseFunc, arg1, arg2, arg3)
  }
  if (arg1 == __) {
    return partial4ResolveArg1(baseFunc, arg0, arg2, arg3)
  }
  if (arg2 == __) {
    return partial4ResolveArg2(baseFunc, arg0, arg1, arg3)
  }
  return partial4ResolveArg3(baseFunc, arg0, arg1, arg2)
}

module.exports = partial4
