import { useSearchParams } from 'react-router'
import Tabs from '../components/ui/Tabs.tsx'
import AdminStatistics from '../features/admin/AdminStatistics.tsx'
import { type AdminTab, adminTabs } from '../features/admin/adminTabs.tsx'

const Admin = () => {
    const [searchParams, setSearchParams] = useSearchParams()
    const tab: AdminTab =
        searchParams.get('tab') === 'requests' ? 'requests' : 'animals'

    return (
        <div className="flex flex-col gap-12">
            <AdminStatistics />
            <Tabs
                label="Admin sections"
                tabs={adminTabs}
                value={tab}
                onChange={(id) =>
                    setSearchParams({ tab: id }, { replace: true })
                }
            />
        </div>
    )
}

export default Admin
