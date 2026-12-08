'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.getPresetsSelection = getPresetsSelection
/**
 * Internal helper to sort presets alphabetically by name (case-insensitive).
 */
function sortByName(presets) {
	return [...presets].sort((a, b) =>
		a.name.toLowerCase().localeCompare(b.name.toLowerCase()),
	)
}
function getPresetsSelection(presets, orderedPresetIds = []) {
	if (orderedPresetIds.length === 0) {
		return sortByName(presets)
	}
	const presetsSelection = []
	for (const presetId of orderedPresetIds) {
		const preset = presets.find((p) => p.docId === presetId)
		if (preset) {
			presetsSelection.push(preset)
		}
	}
	if (presetsSelection.length === 0) {
		return sortByName(presets)
	}
	return presetsSelection
}
