import {
    createColumnHelper,
    rowSortingFeature,
    tableFeatures,
} from '@tanstack/react-table'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import type { Animal } from '../../lib/types.ts'
import { formatAge, formatCalendarDate } from '../../lib/format.ts'
import Title from '../../components/ui/Title.tsx'
import CopyButton from '../../components/ui/CopyButton.tsx'
import ButtonLink from '../../components/ui/ButtonLink.tsx'
import AnimalStatusBadge from '../animals/AnimalStatusBadge.tsx'

export const animalsTableFeatures = tableFeatures({ rowSortingFeature })

const columnHelper = createColumnHelper<typeof animalsTableFeatures, Animal>()

export const animalsTableColumns = columnHelper.columns([
    columnHelper.accessor('id', {
        header: 'Id',
        cell: ({ row }) => (
            <div className="flex items-center gap-1">
                <span className="max-w-25 truncate text-xs">
                    {row.original.id}
                </span>
                <CopyButton value={row.original.id} label="Copy animal id" />
            </div>
        ),
        enableSorting: false,
    }),
    columnHelper.accessor('name', {
        header: 'Animal',
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                <img
                    src={row.original.imgSrc}
                    alt=""
                    className="size-10 flex-none rounded-2xl object-cover"
                />
                <div className="min-w-0">
                    <Title titleVariant="h3">{row.original.name}</Title>
                    <span>{formatAge(row.original.dateOfBirth)}</span>
                </div>
            </div>
        ),
    }),
    columnHelper.accessor('type', { header: 'Type' }),
    columnHelper.accessor('status', {
        header: 'Status',
        cell: (info) => <AnimalStatusBadge status={info.getValue()} />,
    }),
    columnHelper.accessor('dateOfIntake', {
        header: 'Intake Date',
        cell: (info) => formatCalendarDate(info.getValue()),
    }),
    columnHelper.accessor('price', { header: 'Price' }),
    columnHelper.accessor('location', { header: 'Location' }),
    columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: ({ row }) => (
            <ButtonLink
                to={`/animals/${row.original.id}`}
                variant="text"
                size="small"
                icon={faArrowUpRightFromSquare}
            >
                View
            </ButtonLink>
        ),
        enableSorting: false,
    }),
])
