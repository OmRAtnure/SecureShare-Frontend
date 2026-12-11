import { useNavigate } from 'react-router-dom'
import {
  Upload,
  ArrowUpRight,
  FileText,
  FileImage,
  FileSpreadsheet,
  MoreHorizontal,
  ShieldCheck,
  FolderOpen,
} from 'lucide-react'

const recentFiles = [
  {
    name: 'Project_Report.pdf',
    type: 'PDF document',
    size: '2.4 MB',
    date: 'Today',
    icon: FileText,
  },
  {
    name: 'Architecture.png',
    type: 'Image',
    size: '1.2 MB',
    date: 'Yesterday',
    icon: FileImage,
  },
  {
    name: 'Research_Data.xlsx',
    type: 'Spreadsheet',
    size: '840 KB',
    date: 'Dec 02, 2026',
    icon: FileSpreadsheet,
  },
]

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="space-y-9">
      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-[#64806c]">
            YOUR WORKSPACE
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-[#202923]">
            Your files, safely stored.
          </h1>

          <p className="mt-2 text-sm text-[#788179]">
            Manage and share your files from one secure place.
          </p>
        </div>

        <button
          onClick={() => navigate('/upload')}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#245c45] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#194b36]"
        >
          <Upload size={17} />
          Upload a file
        </button>
      </section>

      {/* Overview */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-[#e6e9e4] bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#edf3ee] p-2.5 text-[#245c45]">
              <FolderOpen size={20} />
            </div>
            <p className="text-sm text-[#788179]">Your files</p>
          </div>

          <div className="mt-5 flex items-end justify-between">
            <h2 className="text-3xl font-semibold text-[#202923]">12</h2>
            <button
              onClick={() => navigate('/my-files')}
              className="flex items-center gap-1 text-sm font-medium text-[#245c45] hover:underline"
            >
              View files <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-[#e6e9e4] bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-[#f1f0e9] p-2.5 text-[#827448]">
              <ShieldCheck size={20} />
            </div>
            <p className="text-sm text-[#788179]">Secure workspace</p>
          </div>

          <div className="mt-5">
            <h2 className="text-xl font-semibold text-[#202923]">
              Protected
            </h2>
            <p className="mt-1 text-xs text-[#89928a]">
              File security is handled automatically.
            </p>
          </div>
        </div>
      </section>

      {/* Recent files */}
      <section className="overflow-hidden rounded-xl border border-[#e6e9e4] bg-white">
        <div className="flex items-center justify-between border-b border-[#edf0eb] px-6 py-5">
          <div>
            <h2 className="font-semibold text-[#202923]">Recent files</h2>
            <p className="mt-1 text-xs text-[#89928a]">
              Files you've recently uploaded
            </p>
          </div>

          <button
            onClick={() => navigate('/my-files')}
            className="text-sm font-medium text-[#245c45] hover:underline"
          >
            View all
          </button>
        </div>

        <div className="divide-y divide-[#edf0eb]">
          {recentFiles.map((file) => {
            const Icon = file.icon

            return (
              <div
                key={file.name}
                className="flex items-center justify-between gap-4 px-6 py-4 transition hover:bg-[#fafbf8]"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <div className="rounded-lg bg-[#f3f5f1] p-3 text-[#64766a]">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#303a32]">
                      {file.name}
                    </p>
                    <p className="mt-1 text-xs text-[#89928a]">
                      {file.type} · {file.size}
                    </p>
                  </div>
                </div>

                <div className="hidden items-center gap-8 sm:flex">
                  <span className="text-xs text-[#89928a]">{file.date}</span>

                  <span className="rounded-full bg-[#edf3ee] px-3 py-1 text-xs font-medium text-[#39704f]">
                    Secured
                  </span>

                  <button
                    aria-label={`More options for ${file.name}`}
                    className="text-[#89928a] hover:text-[#303a32]"
                  >
                    <MoreHorizontal size={19} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        <div className="border-t border-[#edf0eb] px-6 py-4">
          <p className="text-xs text-[#89928a]">
            Sample files shown for interface preview. Real file records will
            come from the backend.
          </p>
        </div>
      </section>
    </div>
  )
}