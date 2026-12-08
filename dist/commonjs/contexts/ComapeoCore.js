'use strict'
Object.defineProperty(exports, '__esModule', { value: true })
exports.ComapeoCoreProvider = ComapeoCoreProvider
const react_1 = require('react')
const ClientApi_js_1 = require('./ClientApi.js')
const MapServer_js_1 = require('./MapServer.js')
function ComapeoCoreProvider({
	children,
	clientApi,
	getMapServerBaseUrl,
	fetch,
	queryClient,
}) {
	return (0, react_1.createElement)(
		ClientApi_js_1.ClientApiProvider,
		{ clientApi },
		(0, react_1.createElement)(
			MapServer_js_1.MapServerProvider,
			{ getBaseUrl: getMapServerBaseUrl, fetch, queryClient },
			children,
		),
	)
}
