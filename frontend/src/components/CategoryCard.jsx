import React from 'react'

const CategoryCard = ({ name, image, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden rounded-lg shadow-subtle h-64"
    >
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
        <h3 className="text-white font-bold text-2xl drop-shadow-lg">
          {name}
        </h3>
      </div>
    </div>
  )
}

export default CategoryCard
