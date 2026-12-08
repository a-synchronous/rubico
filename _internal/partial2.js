const __ = require('./placeholder')

// argument resolver for partial2
const partial2ResolveArg0 = (
  baseFunc, arg1,
) => function arg0Resolver(arg0) {
  return baseFunc(arg0, arg1)
}

// argument resolver for partial2
const partial2ResolveArg1 = (
  baseFunc, arg0,
) => function arg1Resolver(arg1) {
  return baseFunc(arg0, arg1)
}

/**
 * @name partial2
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ = Symbol('placeholder')
 *
 * partial2(
 *   baseFunc function,
 *   arg0 __|any,
 *   arg1 __|any,
 * ) -> function
 * ```
 *
 * @description
 * partial a binary function.
 *
 * Note: exactly one argument must be the placeholder
 */
const partial2 = function (baseFunc, arg0, arg1) {
  return arg0 == __
    ? partial2ResolveArg0(baseFunc, arg1)
    : partial2ResolveArg1(baseFunc, arg0)
}

module.exports = partial2
