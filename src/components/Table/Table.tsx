import { ReactNode } from 'react'
import classNames from 'classnames'
import { Buttons } from '@/components'

interface TableProps {
  headers: string[]
  children: ReactNode
  totalItems: number
  itemsPerPage?: number
  currentPage: number
  onPageChange: (page: number) => void
}

const Table = ({
  headers,
  children,
  totalItems,
  itemsPerPage = 10,
  currentPage,
  onPageChange
}: TableProps) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage)

  return (
    <div className="overflow-x-auto w-full">
      <table className="min-w-full border-separate border-spacing-y-2">
        <thead className="text-left text-sm text-gray-600">
          <tr>
            {headers.map((header) => (
              <th key={header} className="px-4 py-2">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm text-gray-700">{children}</tbody>
      </table>

      <div className="flex items-center justify-between mt-4 text-sm text-black">
        <span>
          Mostrando{' '}
          <span className="font-bold">
            {Math.min((currentPage - 1) * itemsPerPage + 1, totalItems)}
          </span>{' '}
          a{' '}
          <span className="font-bold">
            {Math.min(currentPage * itemsPerPage, totalItems)}
          </span>{' '}
          de <span className="font-bold">{totalItems}</span> resultados
        </span>

        <div className="flex gap-2 items-center">
          <Buttons.SmallButton
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Anterior
          </Buttons.SmallButton>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={classNames(
                'w-8 h-8 flex items-center justify-center rounded-full text-sm border',
                {
                  'bg-purple-700 text-white': page === currentPage,
                  'bg-white': page !== currentPage
                }
              )}
            >
              {page}
            </button>
          ))}
          <Buttons.SmallButton
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Siguiente
          </Buttons.SmallButton>
        </div>
      </div>
    </div>
  )
}

export default Table
