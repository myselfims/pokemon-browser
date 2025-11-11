import React from 'react'

export default function Pagination({ page, onPrev, onNext, disablePrev, disableNext }) {
  return (
    <div className="flex items-center gap-2 mt-4">
      <button
        onClick={onPrev}
        disabled={disablePrev}
        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
      >
        Prev
      </button>
      <div>Page {page + 1}</div>
      <button
        onClick={onNext}
        disabled={disableNext}
        className="px-3 py-1 rounded bg-gray-200 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  )
}
