import { Server, HardDrive, Activity } from 'lucide-react'

const nodes = [
  { id: 'A', name: 'Node A', status: 'Online', files: 12, peer: 'Peer ID pending' },
  { id: 'B', name: 'Node B', status: 'Online', files: 12, peer: 'Peer ID pending' },
  { id: 'C', name: 'Node C', status: 'Offline', files: 11, peer: 'Peer ID pending' },
]

export default function StorageNodes() {
  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Storage Nodes</h1>
        <p className="text-slate-500 mt-1">
          Monitor the health and availability of your IPFS storage nodes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {nodes.map((node) => (
          <div key={node.id} className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center">
              <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                <Server size={24} />
              </div>

              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                node.status === 'Online'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {node.status}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-800 mt-5">
              {node.name}
            </h2>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500 flex gap-2">
                  <HardDrive size={17} /> Pinned files
                </span>
                <span className="font-semibold">{node.files}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-500 flex gap-2">
                  <Activity size={17} /> Peer identity
                </span>
                <span className="font-medium">{node.peer}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="font-semibold text-slate-800 text-lg">
          Replica Distribution
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Illustrative replica counts. Actual IPFS pin status will come from the backend.
        </p>

        <div className="overflow-x-auto mt-5">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="p-3">Node</th>
                <th className="p-3">Status</th>
                <th className="p-3">Pinned files</th>
                <th className="p-3">Availability</th>
              </tr>
            </thead>

            <tbody>
              {nodes.map((node) => (
                <tr key={node.id} className="border-t border-slate-100">
                  <td className="p-3 font-medium">{node.name}</td>
                  <td className="p-3">{node.status}</td>
                  <td className="p-3">{node.files}</td>
                  <td className="p-3">
                    {node.status === 'Online' ? 'Available' : 'Unavailable'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}