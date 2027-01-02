export function getConfigFields() {
	return [
		{ type: 'textinput', id: 'host', label: 'Address of the Encore', width: 6, minLength: 1 },
		{ type: 'number', id: 'port', label: 'Port', width: 6, default: 3000, min: 1, max: 65535 },
	]
}
