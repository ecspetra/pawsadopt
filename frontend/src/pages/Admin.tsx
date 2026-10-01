import { useSearchParams } from 'react-router'
import Tabs, { type Tab } from '../components/ui/Tabs.tsx'
import AdminStatistics from '../features/admin/AdminStatistics.tsx'
import AdminAnimalsPanel from '../features/admin/AdminAnimalsPanel.tsx'
import AdminRequestsPanel from '../features/admin/AdminRequestsPanel.tsx'

type AdminTab = 'animals' | 'requests'

const tabs: Tab<AdminTab>[] = [
    { id: 'animals', label: 'Animals', content: <AdminAnimalsPanel /> },
    {
        id: 'requests',
        label: 'Adoption requests',
        content: <AdminRequestsPanel />,
    },
]

// Statistics always on top; the active tab lives in ?tab= so it survives a reload
const Admin = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const tab: AdminTab =
        searchParams.get('tab') === 'requests' ? 'requests' : 'animals'

    return (
        <div className="flex flex-col gap-12">
            <AdminStatistics />
            <Tabs
                label="Admin sections"
                tabs={tabs}
                value={tab}
                onChange={(id) =>
                    setSearchParams({ tab: id }, { replace: true })
                }
            />
        </div>
    )
}

export default Admin
