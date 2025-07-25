import { TaskIcon } from '@mikan/ui/task-icon'
import { TaskStatusSelector } from '@mikan/ui/task-status-selector'
import type { Task, TaskStatus } from '@mikan/ui/task-types'
import { useParams, useRouter } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

// Mock task data - in a real app this would come from a store/context
const mockTasks: Task[] = [
  {
    id: '1',
    text: 'Finalize reward tiers',
    status: 'in_progress',
    aiSuggestion: 'Consider breaking this into smaller tasks for better progress tracking'
  },
  {
    id: '2',
    text: 'Design new packaging',
    status: 'todo',
    aiSuggestion: 'Schedule a design review meeting with the team'
  },
  {
    id: '3',
    text: 'Email Zach - audio mix',
    status: 'todo'
  },
  {
    id: '4',
    text: '10:30am - call w/ Jack',
    status: 'appointment',
    time: '10:30am'
  },
  {
    id: '5',
    text: 'Shoot photos of new tees',
    status: 'complete'
  },
  {
    id: '6',
    text: 'Resize web graphics',
    status: 'delegated'
  },
  {
    id: '7',
    text: '2:00pm - Christine',
    status: 'appointment',
    time: '2:00pm'
  },
  {
    id: '8',
    text: 'Order new custom tape',
    status: 'todo'
  }
]

export function TaskDetailPage() {
  const { taskId } = useParams({ from: '/task/$taskId' })
  const router = useRouter()

  const [task, setTask] = useState<Task | null>(null)
  const [isEditingTask, setIsEditingTask] = useState(false)
  const [editedTaskText, setEditedTaskText] = useState('')
  const [editedTaskTime, setEditedTaskTime] = useState('')
  const [selectorState, setSelectorState] = useState<{
    isVisible: boolean
    position: { x: number; y: number }
  }>({
    isVisible: false,
    position: { x: 0, y: 0 }
  })

  useEffect(() => {
    const foundTask = mockTasks.find((t) => t.id === taskId)
    if (foundTask) {
      setTask(foundTask)
      setEditedTaskText(foundTask.text)
      setEditedTaskTime(foundTask.time || '')
    } else {
      // Task not found, redirect to home
      router.navigate({ to: '/' })
    }
  }, [taskId, router])

  if (!task) {
    return <div>Loading...</div>
  }

  const updateTaskStatus = (newStatus: TaskStatus) => {
    const updatedTask = { ...task, status: newStatus }
    setTask(updatedTask)
    setSelectorState({ isVisible: false, position: { x: 0, y: 0 } })
  }

  const saveTaskEdit = () => {
    const updatedTask = {
      ...task,
      text: editedTaskText,
      time: editedTaskTime || undefined
    }
    setTask(updatedTask)
    setIsEditingTask(false)
  }

  const deleteTask = () => {
    // In a real app, this would update the store/context
    router.navigate({ to: '/' })
  }

  return (
    <div className="space-y-8">
      {/* Main task info */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <div className="mb-6 flex items-start gap-4">
          <TaskIcon
            status={task.status}
            onStatusChange={updateTaskStatus}
            onShowSelector={() => {
              setSelectorState({
                isVisible: true,
                position: { x: 100, y: 100 }
              })
            }}
            onHideSelector={() => setSelectorState({ isVisible: false, position: { x: 0, y: 0 } })}
          />
          <div className="flex-1">
            {isEditingTask ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editedTaskText}
                  onChange={(e) => setEditedTaskText(e.target.value)}
                  className="w-full border-none bg-transparent text-2xl font-light text-gray-800 outline-none"
                  autoFocus
                />
                {(task.status === 'appointment' || editedTaskTime) && (
                  <input
                    type="text"
                    value={editedTaskTime}
                    onChange={(e) => setEditedTaskTime(e.target.value)}
                    placeholder="Time (e.g., 10:30am)"
                    className="w-full border-none bg-transparent text-lg text-gray-600 outline-none"
                  />
                )}
              </div>
            ) : (
              <div>
                <h1
                  className={`mb-2 text-2xl font-light ${
                    task.status === 'complete' ? 'text-gray-500 line-through' : 'text-gray-800'
                  }`}
                >
                  {task.text}
                </h1>
                {task.time && <p className="text-lg text-gray-600">{task.time}</p>}
              </div>
            )}
          </div>
          <button
            onClick={() => {
              if (isEditingTask) {
                saveTaskEdit()
              } else {
                setIsEditingTask(true)
              }
            }}
            className="px-4 py-2 text-sm text-blue-600 transition-colors hover:text-blue-800"
          >
            {isEditingTask ? 'Save' : 'Edit'}
          </button>
        </div>

        {/* Status info */}
        <div className="border-t border-gray-200 pt-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Status:</span>
            <span className="text-gray-700 capitalize">{task.status.replace('_', ' ')}</span>
          </div>
        </div>
      </div>

      {/* AI Suggestion */}
      {task.aiSuggestion && (
        <div className="rounded-lg border-l-4 border-blue-200 bg-blue-50 p-4">
          <h3 className="mb-2 text-sm font-medium text-blue-800">💡 AI Suggestion</h3>
          <p className="text-sm text-blue-700">{task.aiSuggestion}</p>
        </div>
      )}

      {/* Task Metadata */}
      <div className="rounded-lg border border-gray-200 bg-white p-6">
        <h3 className="mb-4 text-lg font-medium text-gray-800">Task Details</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Task ID:</span>
            <span className="font-mono text-gray-700">{task.id}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Created:</span>
            <span className="text-gray-700">Today</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500">Last Modified:</span>
            <span className="text-gray-700">Today</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <button
          onClick={() => {
            setSelectorState({
              isVisible: true,
              position: { x: 200, y: 200 }
            })
          }}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-white transition-colors hover:bg-blue-700"
        >
          Change Status
        </button>
        <button
          onClick={deleteTask}
          className="rounded-lg border border-red-300 px-4 py-3 text-red-600 transition-colors hover:bg-red-50"
        >
          Delete Task
        </button>
      </div>

      {/* Task Status Selector */}
      <TaskStatusSelector
        currentStatus={task.status}
        onSelect={updateTaskStatus}
        isVisible={selectorState.isVisible}
        position={selectorState.position}
      />
    </div>
  )
}
