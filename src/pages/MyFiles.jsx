import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Upload,
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  MoreHorizontal,
  SlidersHorizontal,
  FolderOpen,
  Download,
  Share2,
  Trash2,
  X,
  Mail,
} from "lucide-react";

const initialFiles = [
  {
    id: 1,
    name: "Project_Report.pdf",
    type: "PDF",
    size: "2.4 MB",
    date: "Dec 06, 2026",
    icon: FileText,
  },
  {
    id: 2,
    name: "Architecture.png",
    type: "Image",
    size: "1.2 MB",
    date: "Dec 05, 2026",
    icon: FileImage,
  },
  {
    id: 3,
    name: "Research_Data.xlsx",
    type: "Spreadsheet",
    size: "840 KB",
    date: "Dec 02, 2026",
    icon: FileSpreadsheet,
  },
  {
    id: 4,
    name: "Project_Proposal.docx",
    type: "Document",
    size: "560 KB",
    date: "Nov 29, 2026",
    icon: FileText,
  },
  {
    id: 5,
    name: "System_Design.pdf",
    type: "PDF",
    size: "3.1 MB",
    date: "Nov 25, 2026",
    icon: FileText,
  },
  {
    id: 6,
    name: "Presentation.pptx",
    type: "Presentation",
    size: "4.8 MB",
    date: "Nov 20, 2026",
    icon: File,
  },
];

const filters = [
  "All files",
  "PDF",
  "Image",
  "Document",
  "Spreadsheet",
  "Presentation",
];

export default function MyFiles() {
  const navigate = useNavigate();

  const [files, setFiles] = useState(initialFiles);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All files");
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [recipient, setRecipient] = useState("");
  const [showShare, setShowShare] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [message, setMessage] = useState("");

  const filteredFiles = files.filter((file) => {
    const matchesSearch = file.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === "All files" || file.type === activeFilter;

    return matchesSearch && matchesFilter;
  });

  function handleDownload(file) {
    console.log("Download clicked:", file.name);

    setOpenMenu(null);

    setMessage(`Download requested: ${file.name}`);
  }

  function handleShare(file) {
    setSelectedFile(file);
    setRecipient("");
    setOpenMenu(null);
    setShowShare(true);
  }

  function handleDelete(file) {
    setSelectedFile(file);
    setOpenMenu(null);
    setShowDelete(true);
  }

  function confirmShare(event) {
    event.preventDefault();

    if (!recipient.trim()) return;

    setShowShare(false);
    setMessage(
      `Share request for ${selectedFile.name} is ready. Backend integration is pending.`,
    );
    setRecipient("");
  }

  function confirmDelete() {
    setFiles((currentFiles) =>
      currentFiles.filter((file) => file.id !== selectedFile.id),
    );

    setShowDelete(false);
    setMessage(`${selectedFile.name} was removed from this preview.`);
  }

  return (
    <div className="space-y-8">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-[#64806c]">
            YOUR WORKSPACE
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-[#202923]">
            My Files
          </h1>
          <p className="mt-2 text-sm text-[#788179]">
            All your uploaded files in one place.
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

      {/* Summary */}
      <section className="flex items-center justify-between rounded-xl border border-[#e6e9e4] bg-white px-6 py-5">
        <div>
          <p className="text-sm text-[#788179]">Total files</p>
          <h2 className="mt-1 text-2xl font-semibold text-[#202923]">
            {files.length}
          </h2>
        </div>
        <div className="rounded-lg bg-[#edf3ee] p-3 text-[#245c45]">
          <FolderOpen size={23} />
        </div>
      </section>

      {/* Feedback message */}
      {message && (
        <div className="flex items-start justify-between gap-3 rounded-lg border border-[#dce7dc] bg-[#f0f5ef] px-4 py-3">
          <p className="text-sm text-[#42664b]">{message}</p>
          <button onClick={() => setMessage("")} aria-label="Dismiss message">
            <X size={17} className="text-[#64806c]" />
          </button>
        </div>
      )}

      {/* Search */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#89928a]"
            />
            <input
              type="text"
              placeholder="Search your files..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-lg border border-[#e6e9e4] bg-white py-3 pl-11 pr-4 text-sm outline-none placeholder:text-[#a0a79f] focus:border-[#789b82]"
            />
          </div>

          <div className="flex items-center gap-2 text-sm text-[#788179]">
            <SlidersHorizontal size={17} />
            Filter by type
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                activeFilter === filter
                  ? "bg-[#245c45] text-white"
                  : "border border-[#e6e9e4] bg-white text-[#69736b] hover:bg-[#f1f4ef]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* File table */}
      <section className="overflow-visible rounded-xl border border-[#e6e9e4] bg-white">
        <div className="flex items-center justify-between border-b border-[#edf0eb] px-6 py-5">
          <div>
            <h2 className="font-semibold text-[#202923]">All files</h2>
            <p className="mt-1 text-xs text-[#89928a]">
              {filteredFiles.length} files found
            </p>
          </div>
        </div>

        {filteredFiles.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-[#fafbf8]">
                <tr className="text-xs font-medium text-[#89928a]">
                  <th className="px-6 py-4">File name</th>
                  <th className="px-5 py-4">File type</th>
                  <th className="px-5 py-4">Size</th>
                  <th className="px-5 py-4">Date uploaded</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#edf0eb]">
                {filteredFiles.map((file) => {
                  const Icon = file.icon;

                  return (
                    <tr key={file.id} className="transition hover:bg-[#fafbf8]">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-[#f1f4ef] p-2.5 text-[#64806c]">
                            <Icon size={19} strokeWidth={1.7} />
                          </div>
                          <span className="text-sm font-medium text-[#303a32]">
                            {file.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-[#788179]">
                        {file.type}
                      </td>
                      <td className="px-5 py-4 text-sm text-[#788179]">
                        {file.size}
                      </td>
                      <td className="px-5 py-4 text-sm text-[#788179]">
                        {file.date}
                      </td>

                      <td className="relative px-5 py-4 text-right">
                        <button
                          onClick={() =>
                            setOpenMenu(openMenu === file.id ? null : file.id)
                          }
                          aria-label={`Actions for ${file.name}`}
                          className="rounded-lg p-2 text-[#788179] hover:bg-[#edf3ee] hover:text-[#245c45]"
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {openMenu === file.id && (
                          <div className="absolute right-10 top-12 z-10 w-44 rounded-lg border border-[#e6e9e4] bg-white p-1 text-left shadow-lg">
                            <button
                              onClick={() => handleDownload(file)}
                              className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#48534a] hover:bg-[#f5f7f2]"
                            >
                              <Download size={16} /> Download
                            </button>

                            <button
                              onClick={() => handleShare(file)}
                              className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[#48534a] hover:bg-[#f5f7f2]"
                            >
                              <Share2 size={16} /> Share
                            </button>

                            <div className="my-1 border-t border-[#edf0eb]" />

                            <button
                              onClick={() => handleDelete(file)}
                              className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"
                            >
                              <Trash2 size={16} /> Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-4 rounded-full bg-[#edf3ee] p-4 text-[#64806c]">
              <FolderOpen size={28} />
            </div>
            <h3 className="font-semibold text-[#303a32]">No files found</h3>
            <p className="mt-2 text-sm text-[#89928a]">
              Try another search or select a different file type.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveFilter("All files");
              }}
              className="mt-4 text-sm font-medium text-[#245c45] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="border-t border-[#edf0eb] px-6 py-4">
          <p className="text-xs text-[#89928a]">
            Sample records for interface preview. Live file data will be
            retrieved from the backend.
          </p>
        </div>
      </section>

      {/* Share dialog */}
      {showShare && selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#e6e9e4] bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#202923]">
                Share file
              </h2>
              <button onClick={() => setShowShare(false)} aria-label="Close">
                <X size={20} className="text-[#788179]" />
              </button>
            </div>

            <p className="mb-5 text-sm text-[#788179]">
              Share{" "}
              <strong className="text-[#303a32]">{selectedFile.name}</strong>
            </p>

            <form onSubmit={confirmShare}>
              <label className="mb-2 block text-sm font-medium text-[#48534a]">
                Recipient's email
              </label>

              <div className="flex items-center gap-2 rounded-lg border border-[#e6e9e4] px-3">
                <Mail size={17} className="text-[#89928a]" />
                <input
                  type="email"
                  required
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                  placeholder="name@example.com"
                  className="w-full py-3 text-sm outline-none"
                />
              </div>

              <p className="mt-3 text-xs text-[#89928a]">
                Actual access permissions will be applied after backend
                integration.
              </p>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowShare(false)}
                  className="rounded-lg border border-[#e6e9e4] px-4 py-2.5 text-sm text-[#69736b]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#245c45] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#194b36]"
                >
                  Continue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {showDelete && selectedFile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#e6e9e4] bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#202923]">
                Remove file?
              </h2>
              <button onClick={() => setShowDelete(false)} aria-label="Close">
                <X size={20} className="text-[#788179]" />
              </button>
            </div>

            <p className="text-sm leading-6 text-[#788179]">
              Are you sure you want to remove{" "}
              <strong className="text-[#303a32]">{selectedFile.name}</strong>{" "}
              from this preview?
            </p>

            <p className="mt-3 text-xs text-[#a16b45]">
              This only removes the sample record from the current screen. It
              does not delete an actual stored file.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowDelete(false)}
                className="rounded-lg border border-[#e6e9e4] px-4 py-2.5 text-sm text-[#69736b]"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
