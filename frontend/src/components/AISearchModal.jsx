import React, { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'

const AISearchModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate()
  const [dragOver, setDragOver] = useState(false)
  const [preview, setPreview] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [attributes, setAttributes] = useState({ colors: [], category: '', pattern: '', style: '', description: '' })
  const fileRef = useRef(null)
  const videoRef = useRef(null)
  const [showCamera, setShowCamera] = useState(false)

  const handleFile = useCallback((file) => {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target.result)
      simulateAnalysis()
    }
    reader.readAsDataURL(file)
  }, [])

  const simulateAnalysis = () => {
    setAnalyzing(true)
    // Simulate AI analysis with realistic delay
    setTimeout(() => {
      const detectedAttrs = {
        colors: ['Black', 'White', 'Grey'].slice(0, Math.floor(Math.random() * 2) + 1),
        category: ['tops', 'bottoms', 'outerwear', 'dresses', 'shoes'][Math.floor(Math.random() * 5)],
        pattern: ['Solid', 'Striped', 'Floral', 'Graphic'][Math.floor(Math.random() * 4)],
        style: ['Casual', 'Formal', 'Streetwear', 'Elegant'][Math.floor(Math.random() * 4)],
        description: 'Clothing item detected via visual analysis'
      }
      setAttributes(detectedAttrs)
      setAnalyzing(false)
    }, 2000)
  }

  const handleSearch = async () => {
    try {
      const resp = await fetch('http://localhost:5000/ai/visual-search', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attributes })
      })
      const data = await resp.json()
      onClose()
      navigate('/ai-search-results', { state: { results: data.data, query: attributes, type: 'visual' } })
    } catch (err) { console.error(err) }
  }

  const startCamera = async () => {
    setShowCamera(true)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
      if (videoRef.current) videoRef.current.srcObject = stream
    } catch (err) { console.error('Camera error:', err); setShowCamera(false) }
  }

  const capturePhoto = () => {
    const video = videoRef.current
    if (!video) return
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth; canvas.height = video.videoHeight
    canvas.getContext('2d').drawImage(video, 0, 0)
    setPreview(canvas.toDataURL('image/jpeg'))
    video.srcObject?.getTracks().forEach(t => t.stop())
    setShowCamera(false)
    simulateAnalysis()
  }

  const handleDrop = (e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }
  const reset = () => { setPreview(null); setAttributes({ colors: [], category: '', pattern: '', style: '', description: '' }); setAnalyzing(false) }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div className="relative bg-white dark:bg-dark-secondary rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </span>
              AI Visual Search
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Upload or capture a clothing image</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-6 space-y-4">
          {!preview && !showCamera && (
            <>
              {/* Drop zone */}
              <div
                onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${dragOver ? 'border-violet-500 bg-violet-50 dark:bg-violet-500/10' : 'border-gray-300 dark:border-gray-600 hover:border-violet-400'}`}
                onClick={() => fileRef.current?.click()}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-500/20 dark:to-fuchsia-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-violet-600 dark:text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Drop an image here or click to browse</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">PNG, JPG up to 10MB</p>
              </div>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files[0])} />

              {/* Camera button */}
              <button onClick={startCamera} className="w-full py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Open Camera
              </button>
            </>
          )}

          {/* Camera view */}
          {showCamera && (
            <div className="space-y-3">
              <video ref={videoRef} autoPlay playsInline className="w-full rounded-xl" />
              <div className="flex gap-3">
                <button onClick={capturePhoto} className="flex-1 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-bold">Capture</button>
                <button onClick={() => { videoRef.current?.srcObject?.getTracks().forEach(t => t.stop()); setShowCamera(false) }} className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl font-bold">Cancel</button>
              </div>
            </div>
          )}

          {/* Preview + Analysis */}
          {preview && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden">
                <img src={preview} alt="Upload" className="w-full max-h-64 object-cover" />
                {analyzing && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-3" />
                      <p className="font-bold">Analyzing with AI...</p>
                      <p className="text-sm text-white/70">Detecting colors, patterns, style</p>
                    </div>
                  </div>
                )}
              </div>

              {!analyzing && (
                <>
                  {/* Detected attributes */}
                  <div className="bg-gray-50 dark:bg-dark-bg rounded-xl p-4 space-y-3">
                    <h3 className="font-bold text-sm text-gray-900 dark:text-white">Detected Attributes</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><span className="text-gray-500">Category:</span> <span className="font-medium capitalize">{attributes.category}</span></div>
                      <div><span className="text-gray-500">Pattern:</span> <span className="font-medium">{attributes.pattern}</span></div>
                      <div><span className="text-gray-500">Style:</span> <span className="font-medium">{attributes.style}</span></div>
                      <div><span className="text-gray-500">Colors:</span> <span className="font-medium">{attributes.colors.join(', ')}</span></div>
                    </div>
                  </div>

                  {/* Editable attributes */}
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-900 dark:text-white">Refine description:</label>
                    <input
                      value={attributes.description}
                      onChange={e => setAttributes(a => ({ ...a, description: e.target.value }))}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 dark:bg-dark-bg rounded-lg text-sm"
                      placeholder="e.g., black leather biker jacket"
                    />
                  </div>

                  <div className="flex gap-3">
                    <button onClick={handleSearch} className="flex-1 py-3 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-bold hover:opacity-90">
                      Find Similar Products
                    </button>
                    <button onClick={reset} className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl font-bold">Reset</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AISearchModal
