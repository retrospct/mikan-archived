export function SettingsPage() {
  return (
    <div className="space-y-6">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-lg font-light text-gray-600">Preferences</span>
      </div>

      <div className="space-y-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-mono font-medium text-gray-800">AI Assistance</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm text-gray-700">Enable proactive suggestions</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm text-gray-700">Smart task prioritization</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-gray-700">Auto-schedule appointments</span>
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-mono font-medium text-gray-800">Notifications</h3>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input type="checkbox" defaultChecked className="rounded" />
              <span className="text-sm text-gray-700">Daily reminders</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="rounded" />
              <span className="text-sm text-gray-700">Task deadline alerts</span>
            </label>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <h3 className="mb-4 font-mono font-medium text-gray-800">Appearance</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Theme</span>
              <select className="rounded border border-gray-300 px-3 py-1 text-sm">
                <option>Light</option>
                <option>Dark</option>
                <option>Auto</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Font Size</span>
              <select className="rounded border border-gray-300 px-3 py-1 text-sm">
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 