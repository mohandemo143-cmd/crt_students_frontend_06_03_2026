'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { getModulePdf } from '@/services/courseService'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

if (typeof window !== 'undefined') {
  pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
  ).toString()
}

export default function PdfPage() {

  const params = useParams()
  const courseId = params?.courseId
  const moduleId = params?.moduleId

  const [pdfUrl, setPdfUrl] = useState(null)
  const [numPages, setNumPages] = useState(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [inputPage, setInputPage] = useState('')
  const [scale, setScale] = useState(1.3)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!courseId || !moduleId) return

    async function fetchPdf() {
      try {
        const data = await getModulePdf(courseId, moduleId)
        const response = await fetch(data.pdfUrl)
        const blob = await response.blob()
        const objectUrl = URL.createObjectURL(blob)
        setPdfUrl(objectUrl)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchPdf()
  }, [courseId, moduleId])

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages)
  }

  function goToPage() {
    const page = Number(inputPage)
    if (page >= 1 && page <= numPages) {
      setPageNumber(page)
      setInputPage('')
    }
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Loading PDF...
      </div>
    )
  }

  return (
    <div className="h-screen bg-gray-100 flex flex-col">

      {/* Custom Toolbar */}
      <div className="bg-white shadow-sm px-6 py-3 flex items-center justify-between">

        {/* Left Controls */}
        <div className="flex items-center gap-4">

          <button
            onClick={() => setPageNumber(p => Math.max(p - 1, 1))}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Prev
          </button>

          <span className="text-sm">
            Page {pageNumber} of {numPages}
          </span>

          <button
            onClick={() => setPageNumber(p => Math.min(p + 1, numPages))}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Next
          </button>

          {/* 🔥 Page Search */}
          <div className="flex items-center gap-2 ml-4">
            <input
              type="number"
              placeholder="Go to page"
              value={inputPage}
              onChange={(e) => setInputPage(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && goToPage()}
              className="w-24 px-2 py-1 border rounded text-sm"
            />
            <button
              onClick={goToPage}
              className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
            >
              Go
            </button>
          </div>

        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setScale(s => s - 0.1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            -
          </button>

          <span className="text-sm">
            {(scale * 100).toFixed(0)}%
          </span>

          <button
            onClick={() => setScale(s => s + 0.1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            +
          </button>
        </div>

      </div>

      {/* PDF Viewer */}
      <div className="flex-1 overflow-auto flex justify-center p-4">
        {pdfUrl && (
          <Document
            file={pdfUrl}
            onLoadSuccess={onDocumentLoadSuccess}
          >
            <Page
              pageNumber={pageNumber}
              scale={scale}
            />
          </Document>
        )}
      </div>

    </div>
  )
}