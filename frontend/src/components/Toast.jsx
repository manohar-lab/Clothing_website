import React from 'react'

const Toast = ({ message, type = 'success' }) => {
  const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500'

  return (
    <div className={`fixed bottom-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg animate-slideIn z-50`}>
      <p className="text-sm font-medium">{message}</p>
    </div>
  )
}

export default Toast
