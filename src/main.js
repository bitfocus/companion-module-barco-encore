import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { Encore } from './encore.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class EncoreInstance extends InstanceBase {
	/** @type {Encore | undefined} */
	device

	async init(config) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config)
	}

	async configUpdated(config) {
		await this.destroy()
		this.device = new Encore(
			{ host: config.host, port: config.port },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
