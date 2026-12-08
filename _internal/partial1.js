const __ = require('./placeholder')

/**
 * @name partial1
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ = Symbol(placeholder)
 *
 * var func function,
 *   arg0 __|any,
 *   _arg0 __|any
 *
 * partial1(func, arg0) -> curried _arg0=>function|any
 * ```
 *
 * @description
 * partial a unary function.
 */
const partial1 = (func, arg0) => arg0 == __
  ? _arg0 => partial1(func, _arg0)
  : func(arg0)

module.exports = partial1
