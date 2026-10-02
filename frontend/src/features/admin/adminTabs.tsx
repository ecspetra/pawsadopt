import type { Tab } from '../../components/ui/Tabs.tsx'
import AdminAnimalsPanel from './AdminAnimalsPanel.tsx'
import AdminRequestsPanel from './AdminRequestsPanel.tsx'

export type AdminTab = 'animals' | 'requests'

export const adminTabs: Tab<AdminTab>[] = [
    { id: 'animals', label: 'Animals', content: <AdminAnimalsPanel /> },
    {
        id: 'requests',
        label: 'Adoption requests',
        content: <AdminRequestsPanel />,
    },
]
