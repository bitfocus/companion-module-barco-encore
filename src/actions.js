const number = (id, label, value) => ({ type: 'number', id, label, default: value, min: 0, max: 9999 })

export function getActions(instance) {
	return {
		atrn: {
			name: 'Auto Transition',
			options: [number('frames', 'Transition Frames', 30)],
			callback: ({ options }) => instance.device?.send(`ATRN ${options.frames}`),
		},
		preset_recall: {
			name: 'Recall Preset',
			options: [number('preset', 'Preset Number', 1)],
			callback: ({ options }) => instance.device?.send(`PRESET R ${options.preset}`),
		},
	}
}
