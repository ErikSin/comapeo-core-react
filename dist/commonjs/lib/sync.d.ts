import type { ComapeoProjectClientApi } from '@comapeo/ipc'

export type SyncState = Awaited<
	ReturnType<ComapeoProjectClientApi['$sync']['getState']>
>
export declare class SyncStore {
	#private
	constructor(project: ComapeoProjectClientApi)
	subscribe: (listener: () => void) => () => void
	getStateSnapshot: () => SyncState | null
	getDataProgressSnapshot: () => number | null
}
