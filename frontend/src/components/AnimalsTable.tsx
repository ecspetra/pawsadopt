import { flexRender } from '@tanstack/react-table'
import {
    getCoreRowModel,
    getSortedRowModel,
    legacyCreateColumnHelper,
    useLegacyTable,
} from '@tanstack/react-table/legacy'
import type { Animal } from '../lib/types.ts'
import { formatAge } from '../lib/formatAge.ts'
import Title from './Elements/Title.tsx'
import StatusBadge from './Elements/StatusBadge.tsx'

const columnHelper = legacyCreateColumnHelper<Animal>()

const columns = columnHelper.columns([
    columnHelper.accessor('id', { header: 'Id' }),
    columnHelper.display({
        id: 'animal',
        header: 'Animal',
        cell: ({ row }) => (
            <div className="flex items-center gap-3">
                <img
                    src={row.original.imgSrc}
                    alt={row.original.name}
                    className="size-10 rounded-2xl object-cover"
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
        cell: (info) => <StatusBadge status={info.getValue()} />,
    }),
    columnHelper.accessor('dateOfIntake', { header: 'Intake Date' }),
    columnHelper.accessor('price', { header: 'Price' }),
    columnHelper.accessor('location', { header: 'Location' }),
    columnHelper.display({
        id: 'actions',
        header: 'Actions',
        cell: () => (
            <button className="text-sm text-neutral-500 hover:text-neutral-700">
                Edit
            </button>
        ),
    }),
])

const AnimalsTable = ({ animals }: { animals: Animal[] }) => {
    const table = useLegacyTable({
        data: animals,
        columns,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
    })

    return (
        <table className="w-full text-sm text-left border border-neutral-800 rounded-3xl overflow-hidden box-border">
            <thead className="bg-neutral-50 text-neutral-600">
                {table.getHeaderGroups().map((hg) => (
                    <tr key={hg.id} className="bg-neutral-200">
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
                                {{ asc: ' ▲', desc: ' ▼' }[
                                    header.column.getIsSorted() as string
                                ] ?? ''}
                            </th>
                        ))}
                    </tr>
                ))}
            </thead>
            <tbody>
                {table.getRowModel().rows.map((row) => (
                    <tr
                        key={row.id}
                        className="border-t text-base border-neutral-200 text-neutral-900"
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
