const always = require('./_internal/always')

/**
 * @name always
 *
 * @synopsis
 * ```coffeescript [specscript]
 * always(value any) -> getter ()=>value
 * ```
 *
 * @description
 * Creates a function that always returns a value.
 *
 * ```javascript [playground]
 * const always5 = always(5)
 *
 * console.log(always5())
 * console.log(always5())
 * console.log(always5())
 * ```
 *
 * See also:
 *  * [eq](/docs/eq)
 *  * [thunkify](/docs/thunkify)
 *  * [partial](/docs/partial)
 *  * [__](/docs/__)
 *  * [Transducer.map](/docs/Transducer.map)
 *
 */

module.exports = always
