const areAnyValuesPromises = require('./_internal/areAnyValuesPromises')
const promiseAll = require('./_internal/promiseAll')
const __ = require('./_internal/placeholder')
const partial4 = require('./_internal/partial4')
const partialArity = require('./_internal/partialArity')

/**
 * @name partial
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ Symbol(placeholder)
 * argumentsWithPlaceholder Array<__|any>
 *
 * partial(func function, ...arguments) -> result any
 * partial(func function, ...argumentsWithPlaceholder) -> result any
 * partial(func function, ...argumentsWithPlaceholder) -> curriedFunction function
 * ```
 *
 * @description
 * Enables partial application of a function's arguments in any order. The placeholder value [__](/docs/__) specifies an argument to be resolved in the partially applied function.
 *
 * ```javascript [playground]
 * const add = (a, b, c) => a + b + c
 *
 * console.log(partial(add, 'a', 'b', 'c'))
 * console.log(partial(add)('a', 'b', 'c'))
 * console.log(partial(add, 'a')('b', 'c'))
 * console.log(partial(add, 'a', 'b')('c'))
 * console.log(partial(add)('a')('b')('c'))
 * console.log(partial(add, __, 'b', 'c')('a'))
 * console.log(partial(add, __, __, 'c')('a', 'b'))
 * console.log(partial(add, __, __, 'c')(__, 'b')('a'))
 * ```
 *
 * Any promises in `arguments` or `argumentsWithPlaceholder` are resolved for their values before further execution.
 *
 * ```javascript [playground]
 * const add = (a, b, c) => a + b + c
 *
 * partial(add, Promise.resolve('a'), 'b', 'c').then(console.log)
 *
 * let curried = await partial(add, __, __, Promise.resolve('c'))
 * curried = await curried(__, Promise.resolve('b'))
 * console.log(curried('a'))
 * ```
 *
 * See also:
 *  * [eq](/docs/eq)
 *  * [thunkify](/docs/thunkify)
 *  * [always](/docs/always)
 *  * [partial.arity](/docs/partial.arity)
 *  * [partial.call](/docs/partial.call)
 *  * [__](/docs/__)
 *  * [Transducer.map](/docs/Transducer.map)
 *
 */
const partial = (func, ...args) => {
  if (areAnyValuesPromises(args)) {
    return promiseAll(args).then(partial4(partialArity, func.length, func, this, __))
  }
  return partialArity(func.length, func, this, args)
}

/**
 * @name partial.arity
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ Symbol(placeholder)
 * argumentsWithPlaceholder Array<__|any>
 *
 * partial.arity(n number, func function, ...arguments) -> result any
 * partial.arity(n number, func function, ...argumentsWithPlaceholder) -> result any
 * partial.arity(n number, func function, ...argumentsWithPlaceholder) -> curriedFunction function
 * ```
 *
 * @description
 * [partial](/docs/partial) with specified arity (number of arguments taken by the function).
 *
 * ```javascript [playground]
 * const add = (a, b, c = 0) => a + b + c
 *
 * console.log(partial.arity(2, add, 1, 2))
 * ```
 *
 * Any promises in `arguments` or `argumentsWithPlaceholder` are resolved for their values before further execution.
 *
 * ```javascript [playground]
 * const add = (a, b, c = 0) => a + b + c
 *
 * console.log(await partial.arity(2, add, Promise.resolve(1), 2))
 * ```
 *
 * See also:
 *  * [eq](/docs/eq)
 *  * [thunkify](/docs/thunkify)
 *  * [always](/docs/always)
 *  * [partial](/docs/partial)
 *  * [partial.call](/docs/partial.call)
 *  * [__](/docs/__)
 *  * [Transducer.map](/docs/Transducer.map)
 *
 */
partial.arity = function partialArity_(arity, func, ...args) {
  if (areAnyValuesPromises(args)) {
    return promiseAll(args).then(partial4(partialArity, arity, func, this, __))
  }
  return partialArity(arity, func, this, args)
}

/**
 * @name partial.call
 *
 * @synopsis
 * ```coffeescript [specscript]
 * __ Symbol(placeholder)
 * argumentsWithPlaceholder Array<__|any>
 *
 * partial.call(func function, context object, ...arguments) -> result any
 * partial.call(func function, context object, ...argumentsWithPlaceholder) -> result any
 * partial.call(func function, context object, ...argumentsWithPlaceholder) -> curriedFunction function
 * ```
 *
 * @description
 * [partial](/docs/partial) with the specified context.
 *
 * ```javascript [playground]
 * class Point {
 *   constructor(x, y) {
 *     this.x = x
 *     this.y = y
 *   }
 *
 *   toString() {
 *     return `(${this.x}, ${this.y})`
 *   }
 * }
 *
 * const point = new Point(100, 100)
 *
 * const box = { x: 5, y: 10 }
 *
 * console.log(partial.call(point.toString, point))
 * console.log(partial.call(point.toString, box))
 * ```
 *
 * Any promises in `arguments` are resolved for their values during thunk creation.
 *
 * ```javascript [playground]
 * class Point {
 *   constructor(x, y) {
 *     this.x = x
 *     this.y = y
 *   }
 *
 *   distanceTo(point) {
 *     const x2 = (point.x - this.x) ** 2
 *     const y2 = (point.y - this.y) ** 2
 *     return (x2 + y2) ** 0.5
 *   }
 * }
 *
 * const point1 = new Point(100, 100)
 * const point2 = new Point(200, 200)
 *
 * console.log(await partial.call(point1.distanceTo, point1, Promise.resolve(point2)))
 * ```
 *
 * See also:
 *  * [eq](/docs/eq)
 *  * [thunkify](/docs/thunkify)
 *  * [always](/docs/always)
 *  * [partial](/docs/partial)
 *  * [partial.arity](/docs/partial.arity)
 *  * [__](/docs/__)
 *  * [Transducer.map](/docs/Transducer.map)
 *
 */
partial.call = function call(func, context, ...args) {
  if (areAnyValuesPromises(args)) {
    return promiseAll(args).then(partial4(partialArity, func.length, func, context, __))
  }
  return partialArity(func.length, func, context, args)
}


module.exports = partial
