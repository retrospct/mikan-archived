export function NextPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-lg font-light text-gray-600">Upcoming Tasks</span>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-2 font-mono font-medium text-gray-800">This Week</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>• Plan quarterly review meeting</div>
            <div>• Update project documentation</div>
            <div>• Review team feedback</div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-2 font-mono font-medium text-gray-800">Next Week</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>• Prepare presentation slides</div>
            <div>• Schedule client check-ins</div>
            <div>• Order office supplies</div>
          </div>
        </div>
      </div>
    </div>
  )
}
