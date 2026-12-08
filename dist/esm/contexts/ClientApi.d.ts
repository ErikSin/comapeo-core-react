import type { ComapeoCoreClientApi } from '@comapeo/ipc'
import { type Context, type JSX, type PropsWithChildren } from 'react'

export declare const ClientApiContext: Context<ComapeoCoreClientApi | null>
export type ClientApiProviderProps = PropsWithChildren<{
	clientApi: ComapeoCoreClientApi
}>
/**
 * Create a context provider that holds a CoMapeo API client instance.
 *
 * @param opts.children React children node
 * @param opts.clientApi Client API instance
 *
 */
export declare function ClientApiProvider({
	children,
	clientApi,
}: ClientApiProviderProps): JSX.Element
