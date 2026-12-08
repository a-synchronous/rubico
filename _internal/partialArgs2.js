const __ = require('./placeholder')

// argument resolver for partialArgs2
const partialArgs2ResolveArgs0 = (
  baseFunc, arg1, arg2,
) => function args0Resolver(...args) {
  return baseFunc(args, arg1)
}

// argument resolver for partialArgs2
const partialArgs2ResolveArgs1 = (
  baseFunc, arg0, arg2,
) => function arg1Resolver(...args) {
  return baseFunc(arg0, args)
}

/**
 * @name partialArgs2
 *
 * @synopsis
 * ```coffeescript [specscript]
 * type __ = Symbol('placeholder')
 *
 * partialArgs2(
 *   baseFunc function,
 *   arg0 __|any,
 *   arg1 __|any,
 * ) -> function
 * ```
 *
 * @description
 * partial arguments for a 2-ary function. Arguments are supplied in placeholder position as an array.
 *
 * Note: at least one argument must be the placeholder
 */
const partialArgs2 = function (baseFunc, arg0, arg1) {
  if (arg0 == __) {
    return partialArgs2ResolveArgs0(baseFunc, arg1)
  }
  return partialArgs2ResolveArgs1(baseFunc, arg0)
}

module.exports = partialArgs2
