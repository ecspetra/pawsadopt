import {
    type OnChangeFn,
    type SortingState,
    useTable,
} from '@tanstack/react-table'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons'
import type { Animal } from '../../lib/types.ts'
import {
    animalsTableColumns,
    animalsTableFeatures,
} from './animalsTableColumns.tsx'

const ARIA_SORT = { asc: 'ascending', desc: 'descending' } as const

interface AnimalsTableProps {
    animals: Animal[]
    sorting: SortingState
    onSortingChange: OnChangeFn<SortingState>
}

/** Sorting is done by the API: the table only reports the requested order */
const AnimalsTable = ({
    animals,
    sorting,
    onSortingChange,
}: AnimalsTableProps) => {
    const table = useTable({
        features: animalsTableFeatures,
        columns: animalsTableColumns,
        data: animals,
        manualSorting: true,
        enableMultiSort: false,
        state: { sorting },
        onSortingChange,
    })

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left overflow-hidden box-border p-6">
                <thead className="bg-neutral-100">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => {
                                const { column } = header
                                const direction = column.getIsSorted()

                                return (
                                    <th
                                        key={header.id}
                                        scope="col"
                                        aria-sort={
                                            direction
                                                ? ARIA_SORT[direction]
                                                : undefined
                                        }
                                        className="px-6 py-3 font-medium"
                                    >
                                        {column.getCanSort() ? (
                                            <button
                                                type="button"
                                                onClick={column.getToggleSortingHandler()}
                                                className="cursor-pointer select-none"
                                            >
                                                <table.FlexRender
                                                    header={header}
                                                />
                                                {direction && (
                                                    <FontAwesomeIcon
                                                        icon={
                                                            direction === 'asc'
                                                                ? faChevronUp
                                                                : faChevronDown
                                                        }
                                                        className="ml-1"
                                                    />
                                                )}
                                            </button>
                                        ) : (
                                            <table.FlexRender header={header} />
                                        )}
                                    </th>
                                )
                            })}
                        </tr>
                    ))}
                </thead>
                <tbody>
                    {table.getRowModel().rows.map((row) => (
                        <tr
                            key={row.id}
                            className="border-t text-sm border-neutral-100"
                        >
                            {row.getAllCells().map((cell) => (
                                <td key={cell.id} className="px-6 py-3">
                                    <table.FlexRender cell={cell} />
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default AnimalsTable
