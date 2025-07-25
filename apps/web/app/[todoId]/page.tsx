'use client'

import { TaskIcon } from '@mikan/ui/task-icon'
import { TaskStatusSelector } from '@mikan/ui/task-status-selector'
import type { Task, TaskStatus } from '@mikan/ui/task-types'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { use, useEffect, useState } from 'react'

// Mock data - in a real app this would come from a database or API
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

interface TaskDetailPageProps {
  params: Promise<{
    todoId: string
  }>
}

export default function TaskDetailPage(props: TaskDetailPageProps) {
  const params = use(props.params)
  const router = useRouter()
  const [task, setTask] = useState<Task | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editedText, setEditedText] = useState('')
  const [editedTime, setEditedTime] = useState('')
  const [showStatusSelector, setShowStatusSelector] = useState(false)

  useEffect(() => {
    // Find the task by ID
    const foundTask = mockTasks.find((t) => t.id === params.todoId)
    if (foundTask) {
      setTask(foundTask)
      setEditedText(foundTask.text)
      setEditedTime(foundTask.time || '')
    }
  }, [params.todoId])

  if (!task) {
    return (
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              ← Back to tasks
            </Link>
          </div>
          <div className="text-center">
            <h1 className="mb-4 text-2xl font-light text-gray-800">Task not found</h1>
            <p className="text-gray-600">The task you&apos;re looking for doesn&apos;t exist.</p>
          </div>
        </div>
      </div>
    )
  }

  const handleSave = () => {
    // In a real app, this would save to a database
    setTask({
      ...task,
      text: editedText,
      time: editedTime || undefined
    })
    setIsEditing(false)
  }

  const handleStatusChange = (newStatus: TaskStatus) => {
    setTask({
      ...task,
      status: newStatus
    })
    setShowStatusSelector(false)
  }

  const today = new Date()
  const formattedDate = `${(today.getMonth() + 1).toString().padStart(2, '0')}.${today.getDate().toString().padStart(2, '0')}.${today.getFullYear().toString().slice(-2)}`

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-[family-name:var(--font-geist-sans)]">
      <div className="mx-auto max-w-2xl">
        {/* Header with back navigation */}
        <div className="mb-12 flex items-center justify-between">
          <Link href="/" className="text-blue-600 transition-colors hover:text-blue-800">
            ← Back to tasks
          </Link>
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-light text-gray-600 italic">{formattedDate}</h3>
            <div className="h-[0.25px] w-full bg-gray-800" />
          </div>
        </div>

        {/* Task Detail */}
        <div className="space-y-8">
          {/* Main task info */}
          <div className="rounded-lg border border-gray-200 bg-white p-6">
            <div className="mb-6 flex items-start gap-4">
              <TaskIcon
                status={task.status}
                onStatusChange={handleStatusChange}
                onShowSelector={() => setShowStatusSelector(true)}
                onHideSelector={() => setShowStatusSelector(false)}
              />
              <div className="flex-1">
                {isEditing ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editedText}
                      onChange={(e) => setEditedText(e.target.value)}
                      className="w-full border-none bg-transparent text-2xl font-light text-gray-800 outline-none"
                      autoFocus
                    />
                    {(task.status === 'appointment' || editedTime) && (
                      <input
                        type="text"
                        value={editedTime}
                        onChange={(e) => setEditedTime(e.target.value)}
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
                  if (isEditing) {
                    handleSave()
                  } else {
                    setIsEditing(true)
                  }
                }}
                className="px-4 py-2 text-sm text-blue-600 transition-colors hover:text-blue-800"
              >
                {isEditing ? 'Save' : 'Edit'}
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
              onClick={() => setShowStatusSelector(true)}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-white transition-colors hover:bg-blue-700"
            >
              Change Status
            </button>
            <button
              onClick={() => {
                // In a real app, this would delete the task
                router.push('/')
              }}
              className="rounded-lg border border-red-300 px-4 py-3 text-red-600 transition-colors hover:bg-red-50"
            >
              Delete Task
            </button>
          </div>
        </div>

        {/* Status Selector Modal */}
        <TaskStatusSelector
          currentStatus={task.status}
          onSelect={handleStatusChange}
          isVisible={showStatusSelector}
          position={{ x: 0, y: 0 }}
        />
      </div>
    </div>
  )
}
