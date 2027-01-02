const isNumberText = (value) => typeof value === 'string' && /^\s*\d+\s*$/.test(value)

// Companion counts how many of these have run, so only ever append to this list
export const UpgradeScripts = [
	// 2.0.0: numbers were text
	(_context, { config, actions }) => {
		const updatedActions = actions.filter(({ options }) => {
			const option = options.frames ?? options.preset
			if (option?.isExpression || !isNumberText(option?.value)) return false
			option.value = Number(option.value)
			return true
		})
		const updatedConfig = isNumberText(config?.port) ? { ...config, port: Number(config.port) } : null
		return { updatedConfig, updatedActions, updatedFeedbacks: [] }
	},
]
