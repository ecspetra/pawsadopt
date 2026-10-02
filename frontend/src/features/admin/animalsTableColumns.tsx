import { legacyCreateColumnHelper } from '@tanstack/react-table/legacy'
import type { Animal } from '../../lib/types.ts'
import { formatAge } from '../../lib/formatAge.ts'
import { formatDate } from '../../lib/formatDate.ts'
import Title from '../../components/ui/Title.tsx'
import AnimalStatusBadge from '../animals/AnimalStatusBadge.tsx'
import CopyButton from '../../components/ui/CopyButton.tsx'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import ButtonLink from '../../components/ui/ButtonLink.tsx'

const columnHelper = legacyCreateColumnHelper<Animal>()

export const animalsTableColumns = columnHelper.columns([
    columnHelper.accessor('id', {
        header: 'Id',
        cell: ({ row }) => (
            <div className="flex items-center gap-1">
                <div className="text-xs max-w-[100px] truncate">
                    {row.original.id}
                </div>
                <CopyButton value={row.original.id} label="Copy animal id" />
            </div>
        ),
        enableSorting: false,
    }),
    columnHelper.accessor('name', {
        header: 'Animal',
        cell: ({ row }) => (
            <div className="flex justify-start items-center gap-x-3">
                <img
                    src={row.original.imgSrc}
                    alt=""
                    className="row-span-2 size-10 flex-none rounded-2xl object-cover block"
                />
                <div>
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
        cell: (info) => formatDate(info.getValue()),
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
