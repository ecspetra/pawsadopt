import {
    flexRender,
    type OnChangeFn,
    type SortingState,
} from '@tanstack/react-table'
import { getCoreRowModel, useLegacyTable } from '@tanstack/react-table/legacy'
import type { Animal } from '../../lib/types.ts'
import type { FC } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons'
import { animalsTableColumns } from './animalsTableColumns.tsx'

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
        columns: animalsTableColumns,
        getCoreRowModel: getCoreRowModel(),
        manualSorting: true,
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
                                className="px-6 py-3 font-medium cursor-pointer select-none"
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
                        className="border-t text-sm border-neutral-100"
                    >
                        {row.getVisibleCells().map((cell) => (
                            <td key={cell.id} className="px-6 py-3">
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
