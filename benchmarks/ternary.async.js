const TimeInLoopSuite = require('../_internal/TimeInLoopSuite')
const ternary = require('../ternary')

const suite = new TimeInLoopSuite({ async: true, loopCount: 1e5 })

suite.add('rubico ternary', async () => {
  await ternary('hello', [
    async s => s == 'hello',
    async () => 'world',
    async () => 'goodbye',
  ])
})

suite.add('rubico ternary lazy', async () => {
  await ternary([
    async s => s == 'hello',
    async () => 'world',
    async () => 'goodbye',
  ])('hello')
})

if (process.argv[1] == __filename) {
  suite.on('caseBestRun', run => console.log(run.output))
  suite.run()
}

module.exports = suite
