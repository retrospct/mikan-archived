export function SomedayPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-lg font-light text-gray-600">Future Ideas</span>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-2 font-mono font-medium text-gray-800">Learning Goals</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>• Learn a new programming language</div>
            <div>• Take a photography course</div>
            <div>• Read more books on design</div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-2 font-mono font-medium text-gray-800">Travel & Experiences</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>• Visit Japan</div>
            <div>• Go on a hiking trip</div>
            <div>• Attend a design conference</div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-2 font-mono font-medium text-gray-800">Projects</h3>
          <div className="space-y-2 text-sm text-gray-600">
            <div>• Build a personal website</div>
            <div>• Start a side project</div>
            <div>• Write a blog</div>
          </div>
        </div>
      </div>
    </div>
  )
}
