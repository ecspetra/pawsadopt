import {
    faCampground,
    faCat,
    faDog,
    faFolderOpen,
} from '@fortawesome/free-solid-svg-icons'
import type { Statistic } from './StatisticCard.tsx'

export type Counts = Partial<{
    allAnimalsCount: number
    catsCount: number
    catsAdoptionRequestsCount: number
    dogsCount: number
    dogsAdoptionRequestsCount: number
    pendingAdoptionRequestsCount: number
}>

export const getStatistics = (counts: Counts = {}): Statistic[] => [
    {
        name: 'Active Residents',
        count: counts.allAnimalsCount ?? 0,
        icon: faCampground,
        description: 'Total animals currently in care',
    },
    {
        name: 'Cats',
        count: counts.catsCount ?? 0,
        icon: faCat,
        description: `${counts.catsAdoptionRequestsCount ?? 0} awaiting adoption processing`,
    },
    {
        name: 'Dogs',
        count: counts.dogsCount ?? 0,
        icon: faDog,
        description: `${counts.dogsAdoptionRequestsCount ?? 0} awaiting adoption processing`,
    },
    {
        name: 'Pending Adoptions',
        count: counts.pendingAdoptionRequestsCount ?? 0,
        icon: faFolderOpen,
        description: 'Awaiting adoption processing',
    },
]
