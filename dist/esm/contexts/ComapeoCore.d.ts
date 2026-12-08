import { type JSX } from 'react'

import { type ClientApiProviderProps } from './ClientApi.js'
import { type MapServerProviderProps } from './MapServer.js'

type ComapeoCoreProviderProps = ClientApiProviderProps &
	Omit<MapServerProviderProps, 'getBaseUrl'> & {
		getMapServerBaseUrl(): Promise<URL | string>
	}
export declare function ComapeoCoreProvider({
	children,
	clientApi,
	getMapServerBaseUrl,
	fetch,
	queryClient,
}: ComapeoCoreProviderProps): JSX.Element
export {}
