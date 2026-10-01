import { Link } from 'react-router'
import {
    flexRender,
    type OnChangeFn,
    type SortingState,
} from '@tanstack/react-table'
import {
    getCoreRowModel,
    legacyCreateColumnHelper,
    useLegacyTable,
} from '@tanstack/react-table/legacy'
import type { Animal } from '../../lib/types.ts'
import { formatAge } from '../../lib/formatAge.ts'
import { formatDate } from '../../lib/formatDate.ts'
import Title from '../../components/ui/Title.tsx'
import AnimalStatusBadge from '../animals/AnimalStatusBadge.tsx'
import type { FC } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons'

const columnHelper = legacyCreateColumnHelper<Animal>()

const columns = columnHelper.columns([
    columnHelper.accessor('id', { header: 'Id', enableSorting: false }),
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
            <Link
                to={`/animals/${row.original.id}`}
                className="text-sm font-medium hover:underline"
            >
                View
            </Link>
        ),
        enableSorting: false,
    }),
])

interface AnimalsTableProps {
    animals: Animal[]
    sorting: SortingState
    onSortingChange: OnChangeFn<SortingState>
}

const AnimalsTable: FC<AnimalsTableProps> = ({
    animals,
    sorting,
    onSortingChange,
}) => {
    const table = useLegacyTable({
        data: animals,
        columns,
        getCoreRowModel: getCoreRowModel(),
        manualSorting: true,
        // The API sorts by one column only
        enableMultiSort: false,
        state: {
            sorting,
        },
        onSortingChange: onSortingChange,
    })

    return (
        <table className="w-full text-sm text-left overflow-hidden box-border p-6">
            <thead className="bg-neutral-100">
                {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id}>
                        {hg.headers.map((header) => (
                            <th
                                key={header.id}
                                onClick={header.column.getToggleSortingHandler()}
                                className="p-3 font-medium cursor-pointer select-none"
                            >
                                {flexRender(
                                    header.column.columnDef.header,
                                    header.getContext(),
                                )}
                                {{
                                    asc: (
                                        <FontAwesomeIcon
                                            icon={faChevronUp}
                                            className="ml-1"
                                        />
                                    ),
                                    desc: (
                                        <FontAwesomeIcon
                                            icon={faChevronDown}
                                            className="ml-1"
                                        />
                                    ),
                                }[header.column.getIsSorted() as string] ?? ''}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>
            <tbody>
                {table.getRowModel().rows.map((row) => (
                    <tr
                        key={row.id}
                        className="border-t text-base border-neutral-100"
                    >
                        {row.getVisibleCells().map((cell) => (
                            <td key={cell.id} className="p-4">
                                {flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext(),
                                )}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default AnimalsTable
