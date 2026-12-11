
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Upload,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  X,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

const MAX_FILE_SIZE = 25 * 1024 * 1024 // 25 MB

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function getFileIcon(fileName) {
  const extension = fileName.split('.').pop().toLowerCase()

  if (['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(extension)) {
    return FileImage
  }

  if (['xls', 'xlsx', 'csv'].includes(extension)) {
    return FileSpreadsheet
  }

  if (['pdf', 'doc', 'docx', 'txt'].includes(extension)) {
    return FileText
  }

  return File
}

export default function UploadFile() {
  const navigate = useNavigate()

  const [selectedFile, setSelectedFile] = useState(null)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('success')
  const [dragActive, setDragActive] = useState(false)

  function handleFile(file) {
    setMessage('')

    if (!file) return

    if (file.size > MAX_FILE_SIZE) {
      setSelectedFile(null)
      setMessage('File size exceeds the 25 MB limit.')
      setMessageType('error')
      return
    }

    setSelectedFile(file)
  }

  function handleFileInput(event) {
    handleFile(event.target.files[0])
    event.target.value = ''
  }

  function handleDrop(event) {
    event.preventDefault()
    setDragActive(false)
    handleFile(event.dataTransfer.files[0])
  }

  function handleUpload() {
    if (!selectedFile) {
      setMessage('Please select a file first.')
      setMessageType('error')
      return
    }

    setMessage(
      'File selected successfully. Actual upload will be enabled after FastAPI integration.'
    )
    setMessageType('success')
  }

  const FileIcon = selectedFile
    ? getFileIcon(selectedFile.name)
    : File

  return (
    <div className="mx-auto max-w-2xl space-y-7">

      {/* Heading */}
      <section>
        <button
          onClick={() => navigate('/')}
          className="mb-5 flex items-center gap-2 text-sm text-[#788179] hover:text-[#245c45]"
        >
          <ArrowLeft size={16} />
          Back to overview
        </button>

        <p className="mb-2 text-sm font-medium text-[#64806c]">
          YOUR WORKSPACE
        </p>

        <h1 className="text-3xl font-semibold tracking-tight text-[#202923]">
          Upload a file
        </h1>

        <p className="mt-2 text-sm text-[#788179]">
          Select a document to add to your secure workspace.
        </p>
      </section>

      {/* Upload area */}
      <section className="rounded-xl border border-[#e6e9e4] bg-white p-6 sm:p-8">

        <label
          onDragOver={(event) => {
            event.preventDefault()
            setDragActive(true)
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          className={`flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 text-center transition ${
            dragActive
              ? 'border-[#245c45] bg-[#edf3ee]'
              : 'border-[#dce4dc] bg-[#fafbf8] hover:border-[#789b82] hover:bg-[#f5f8f4]'
          }`}
        >
          <div className="mb-4 rounded-full bg-[#edf3ee] p-4 text-[#245c45]">
            <Upload size={28} strokeWidth={1.7} />
          </div>

          <p className="text-sm font-semibold text-[#303a32]">
            Drag and drop your file here
          </p>

          <p className="mt-2 text-xs text-[#89928a]">
            or click below to browse your computer
          </p>

          <span className="mt-5 rounded-lg border border-[#dce4dc] bg-white px-5 py-2.5 text-sm font-medium text-[#245c45]">
            Browse files
          </span>

          <input
            type="file"
            className="hidden"
            onChange={handleFileInput}
          />
        </label>

        <p className="mt-4 text-center text-xs text-[#89928a]">
          Maximum file size: 25 MB
        </p>

        {/* Selected file */}
        {selectedFile && (
          <div className="mt-6 rounded-lg border border-[#e6e9e4] bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-lg bg-[#edf3ee] p-3 text-[#245c45]">
                  {React.createElement(FileIcon, { size: 22 })}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#303a32]">
                    {selectedFile.name}
                  </p>

                  <p className="mt-1 text-xs text-[#89928a]">
                    {formatFileSize(selectedFile.size)}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedFile(null)
                  setMessage('')
                }}
                aria-label="Remove selected file"
                className="rounded-lg p-2 text-[#89928a] hover:bg-red-50 hover:text-red-600"
              >
                <X size={19} />
              </button>
            </div>
          </div>
        )}

        {/* Feedback */}
        {message && (
          <div
            className={`mt-5 flex items-start gap-3 rounded-lg p-4 ${
              messageType === 'error'
                ? 'border border-red-100 bg-red-50 text-red-700'
                : 'border border-[#dce7dc] bg-[#f0f5ef] text-[#42664b]'
            }`}
          >
            {messageType === 'error' ? (
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
            )}

            <p className="text-sm">{message}</p>
          </div>
        )}

        {/* Upload button */}
        <button
          onClick={handleUpload}
          disabled={!selectedFile}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#245c45] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#194b36] disabled:cursor-not-allowed disabled:bg-[#aab8ad]"
        >
          <Upload size={17} />
          Upload file
        </button>

      </section>

      {/* Security information */}
      <section className="rounded-xl border border-[#e6e9e4] bg-white p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-[#edf3ee] p-2 text-[#245c45]">
            <CheckCircle2 size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#303a32]">
              Secure file storage
            </h3>

            <p className="mt-1 text-xs leading-5 text-[#788179]">
              Files will be encrypted before being stored in the distributed
              storage environment. The actual encryption and storage process
              will be handled by the backend.
            </p>
          </div>
        </div>
      </section>

    </div>
  )
}
