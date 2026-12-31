import assert from 'node:assert/strict'
import { test } from 'node:test'
import { UpgradeScripts } from '../src/upgrades.js'

test('text numbers become numbers', () => {
	const action = (value, isExpression = false) => ({ actionId: 'atrn', options: { frames: { isExpression, value } } })
	const actions = [action('30'), action('$(a:b)'), action('5', true), action(5)]
	const result = UpgradeScripts[0]({}, { config: { host: 'encore', port: '3000' }, actions })
	assert.deepEqual(result.updatedActions, [action(30)])
	assert.deepEqual(result.updatedConfig, { host: 'encore', port: 3000 })
	assert.equal(UpgradeScripts[0]({}, { config: { port: 3000 }, actions: [] }).updatedConfig, null)
})
