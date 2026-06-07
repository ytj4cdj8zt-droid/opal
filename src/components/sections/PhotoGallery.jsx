import { useState, useEffect } from 'react'
import { InfiniteCanvas } from '../infinite-canvas'

export default function PhotoGallery() {
  const [media, setMedia] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/manifest.json')
      .then((res) => res.json())
      .then((data) => {
        setMedia(data)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to load manifest:', err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <section id="memories" className="relative min-h-screen bg-dark flex items-center justify-center">
        <p className="text-white/50 text-lg">加载中...</p>
      </section>
    )
  }

  if (!media.length) {
    return (
      <section id="memories" className="relative min-h-screen bg-dark flex items-center justify-center">
        <p className="text-white/50 text-lg">暂无照片</p>
      </section>
    )
  }

  return (
    <section id="memories" className="relative w-full h-screen bg-dark overflow-hidden">
      <InfiniteCanvas
        media={media}
        backgroundColor="#420404"
        fogColor="#420404"
        fogNear={100}
        fogFar={320}
      />
    </section>
  )
}