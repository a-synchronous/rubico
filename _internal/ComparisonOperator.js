const isPromise = require('./isPromise')
const areAnyValuesPromises = require('./areAnyValuesPromises')
const __ = require('./placeholder')
const partial2 = require('./partial2')
const partial3 = require('./partial3')
const partial4 = require('./partial4')
const partialArgs4 = require('./partialArgs4')
const spread2 = require('./spread2')
const promiseAll = require('./promiseAll')
const leftResolverRightResolverCompare = require('./leftResolverRightResolverCompare')
const leftResolverRightValueCompare = require('./leftResolverRightValueCompare')
const leftValueRightResolverCompare = require('./leftValueRightResolverCompare')
const leftValueRightValueCompare = require('./leftValueRightValueCompare')

// ComparisonOperator(comparator function) -> operator function
const ComparisonOperator = comparator => function operator(...args) {
  if (args.length < 2) {
    return partial3(leftValueRightValueCompare, comparator, args[0], __)
  }

  const right = args.pop()
  const left = args.pop()
  const isLeftResolver = typeof left == 'function',
    isRightResolver = typeof right == 'function'

  if (isLeftResolver && isRightResolver) {
    if (args.length == 0) {
      return partialArgs4(
        leftResolverRightResolverCompare, __, comparator, left, right,
      )
    }
    if (areAnyValuesPromises(args)) {
      return promiseAll(args).then(partial4(
        leftResolverRightResolverCompare, __, comparator, left, right,
      ))
    }
    return leftResolverRightResolverCompare(args, comparator, left, right)
  }

  if (isLeftResolver) {
    if (args.length == 0) {
      return partialArgs4(
        leftResolverRightValueCompare, __, comparator, left, right,
      )
    }
    if (areAnyValuesPromises(args)) {
      return promiseAll(args).then(partial4(
        leftResolverRightValueCompare, __, comparator, left, right,
      ))
    }
    return leftResolverRightValueCompare(args, comparator, left, right)
  }

  if (isRightResolver) {
    if (args.length == 0) {
      return partialArgs4(
        leftValueRightResolverCompare, __, comparator, left, right,
      )
    }
    if (areAnyValuesPromises(args)) {
      return promiseAll(args).then(partial4(
        leftValueRightResolverCompare, __, comparator, left, right,
      ))
    }
    return leftValueRightResolverCompare(args, comparator, left, right)
  }

  if (isPromise(left) || isPromise(right)) {
    return promiseAll([left, right]).then(spread2(comparator))
  }
  return comparator(left, right)
}


module.exports = ComparisonOperator
