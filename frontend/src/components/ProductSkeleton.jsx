import React from 'react'

const ProductSkeleton = () => {
  return (
    <div className="bg-white dark:bg-dark-secondary rounded-lg overflow-hidden shadow-subtle">
      <div className="w-full h-64 bg-gray-300 dark:bg-gray-700 animate-pulse" />
      <div className="p-4 space-y-3">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse w-3/4" />
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse w-1/2" />
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded animate-pulse w-1/3" />
      </div>
    </div>
  )
}

export default ProductSkeleton
