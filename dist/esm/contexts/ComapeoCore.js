import { createElement } from 'react'

import { ClientApiProvider } from './ClientApi.js'
import { MapServerProvider } from './MapServer.js'

export function ComapeoCoreProvider({
	children,
	clientApi,
	getMapServerBaseUrl,
	fetch,
	queryClient,
}) {
	return createElement(
		ClientApiProvider,
		{ clientApi },
		createElement(
			MapServerProvider,
			{ getBaseUrl: getMapServerBaseUrl, fetch, queryClient },
			children,
		),
	)
}
