const assert = require('assert')
const toSorted = require('./toSorted')
const pipe = require('../pipe')
const map = require('../map')

describe('toSorted', () => {
  it('sorts a copy of an array with a comparator', async () => {
    const array = [3, 1, 2]
    const sorted = toSorted(array, (a, b) => a - b)
    assert.deepStrictEqual(sorted, [1, 2, 3])
  })

  it('does not mutate the input array', async () => {
    const array = [3, 1, 2]
    const sorted = toSorted(array, (a, b) => a - b)
    assert.deepStrictEqual(array, [3, 1, 2])
    assert.notStrictEqual(sorted, array)

    const lazySorted = toSorted((a, b) => a - b)(array)
    assert.deepStrictEqual(array, [3, 1, 2])
    assert.notStrictEqual(lazySorted, array)
  })

  it('default comparator sorts by string UTF-16 code unit order', async () => {
    assert.deepStrictEqual(toSorted([10, 1, 2]), [1, 10, 2])
    assert.deepStrictEqual(toSorted(['c', 'a', 'b']), ['a', 'b', 'c'])
    assert.deepStrictEqual(toSorted()([10, 1, 2]), [1, 10, 2])
    assert.deepStrictEqual(toSorted(undefined)([10, 1, 2]), [1, 10, 2])
  })

  it('matches Array.prototype.toSorted for undefined and empty slots', async () => {
    const array = [3, undefined, , 1]
    const sorted = toSorted(array)
    assert.deepStrictEqual(sorted, [1, 3, undefined, undefined])
    assert(2 in sorted)
    assert(!(2 in array))
    if (typeof Array.prototype.toSorted == 'function') {
      assert.deepStrictEqual(sorted, array.toSorted())
    }
  })

  it('returns a new empty array for an empty array', async () => {
    const array = []
    const sorted = toSorted(array)
    assert.deepStrictEqual(sorted, [])
    assert.notStrictEqual(sorted, array)
    assert.deepStrictEqual(toSorted((a, b) => a - b)([]), [])
  })

  it('composes in a lazy way', async () => {
    assert.deepStrictEqual(
      pipe([3, 1, 2], [toSorted((a, b) => a - b)]),
      [1, 2, 3],
    )

    const sorted = pipe([3, 1, 2], [
      map(number => number ** 2),
      toSorted((a, b) => b - a),
    ])
    assert.deepStrictEqual(sorted, [9, 4, 1])
  })

  it('resolves a promise in argument position', async () => {
    const sorted = toSorted(Promise.resolve([3, 1, 2]), (a, b) => a - b)
    assert(sorted instanceof Promise)
    assert.deepStrictEqual(await sorted, [1, 2, 3])
    assert.deepStrictEqual(await toSorted(Promise.resolve([10, 1, 2])), [1, 10, 2])
  })

  it('sorts objects by a comparator', async () => {
    const users = [{ age: 30 }, { age: 10 }, { age: 20 }]
    assert.deepStrictEqual(
      toSorted(users, (a, b) => a.age - b.age),
      [{ age: 10 }, { age: 20 }, { age: 30 }],
    )
  })

  it('throws TypeError for an invalid comparator', async () => {
    assert.throws(() => toSorted('abc'), TypeError)
    assert.throws(() => toSorted(1), TypeError)
    assert.throws(() => toSorted([3, 1, 2], 'abc'), TypeError)
  })

  it('throws TypeError if the lazy form is given a non-array', async () => {
    assert.throws(() => toSorted((a, b) => a - b)('abc'), TypeError)
    assert.throws(() => toSorted()(null), TypeError)
    await assert.rejects(toSorted(Promise.resolve('abc')), TypeError)
  })
})
