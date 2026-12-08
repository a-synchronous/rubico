const __ = require('./_internal/placeholder')

/**
 * @name __
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ Symbol(placeholder)
 * ```
 *
 * @description
 * A special placeholder value `__` (two underscores) that denotes the position of an argument in a curried function. Doubles as the identity function.
 *
 * ```javascript [playground]
 * const curriedFunction = partial.arity(3, Array.of, __, 2, 3)
 *
 * console.log(curriedFunction(1))
 *
 * console.log(__(1))
 * ```
 *
 * See also:
 *  * [eq](/docs/eq)
 *  * [thunkify](/docs/thunkify)
 *  * [always](/docs/always)
 *  * [partial](/docs/partial)
 *  * [partial.arity](/docs/partial.arity)
 *  * [Transducer.map](/docs/Transducer.map)
 *
 */

module.exports = __
