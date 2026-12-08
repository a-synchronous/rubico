const partialFunction = (fn, ...args) => {
  if (args.length >= fn.length) return fn(...args)
  return (...moreArgs) => partialFunction(fn, ...args.concat(moreArgs))
}

const partial = fn => {
  if (typeof fn !== 'function') {
    throw new TypeError('partial(f); f is not a function')
  }
  return (...args) => partialFunction(fn, ...args)
}

module.exports = partial
