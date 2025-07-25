import { TaskIcon } from '@mikan/ui/task-icon'
import { TaskStatusSelector } from '@mikan/ui/task-status-selector'
import type { Task, TaskStatus } from '@mikan/ui/task-types'
import { useState } from 'react'
import { useRouter } from '@tanstack/react-router'

export function TodayPage() {
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([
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
  ])

  const [newTask, setNewTask] = useState('')
  const [showAISuggestions, setShowAISuggestions] = useState(false)
  const [selectorState, setSelectorState] = useState<{
    isVisible: boolean
    taskId: string | null
    position: { x: number; y: number }
  }>({
    isVisible: false,
    taskId: null,
    position: { x: 0, y: 0 }
  })

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    const updatedTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, status: newStatus } : task
    )
    setTasks(updatedTasks)
    setSelectorState({ isVisible: false, taskId: null, position: { x: 0, y: 0 } })
  }

  const hideSelector = () => {
    setSelectorState({ isVisible: false, taskId: null, position: { x: 0, y: 0 } })
  }

  const addTask = () => {
    if (newTask.trim()) {
      const newTaskObj: Task = {
        id: Date.now().toString(),
        text: newTask.trim(),
        status: 'todo'
      }
      setTasks([...tasks, newTaskObj])
      setNewTask('')
    }
  }

  const openTaskDetail = (task: Task) => {
    router.navigate({ to: '/task/$taskId', params: { taskId: task.id } })
  }

  const aiSuggestions = [
    "Based on your schedule, consider moving the 'Design new packaging' task to tomorrow for better focus.",
    'You have two calls today - would you like me to set reminders 5 minutes before each?',
    "The 'Email Zach' task has been pending. Should I draft a follow-up reminder?",
    'Your creative tasks are clustered. Consider spacing them out for better productivity.'
  ]

  return (
    <>
      {/* AI Suggestions */}
      <div className="mb-8">
        <button
          onClick={() => setShowAISuggestions(!showAISuggestions)}
          className="mb-4 flex items-center gap-2 text-sm text-blue-600 transition-colors hover:text-blue-800"
        >
          AI Insights {showAISuggestions ? '(Hide)' : '(Show)'}
        </button>

        {showAISuggestions && (
          <div className="mb-6 rounded-r-lg border-l-4 border-blue-200 bg-blue-50 p-4">
            <div className="space-y-2">
              {aiSuggestions.slice(0, 2).map((suggestion, index) => (
                <p key={index} className="text-sm text-blue-800">
                  • {suggestion}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Task List */}
      <div className="space-y-6">
        {tasks.map((task) => (
          <div key={task.id} className="group relative">
            <div className="flex items-center gap-4">
              <TaskIcon
                status={task.status}
                onStatusChange={(newStatus: TaskStatus) =>
                  updateTaskStatus(task.id, newStatus)
                }
                onShowSelector={() => {
                  const element = document.getElementById(`task-${task.id}`)
                  if (element) {
                    const rect = element.getBoundingClientRect()
                    setSelectorState({
                      isVisible: true,
                      taskId: task.id,
                      position: {
                        x: rect.right + 10,
                        y: rect.top + rect.height / 2
                      }
                    })
                  }
                }}
                onHideSelector={hideSelector}
              />
              <div className="flex-1" id={`task-${task.id}`}>
                <button
                  onClick={() => openTaskDetail(task)}
                  className={`w-full text-left text-lg font-light transition-colors hover:text-blue-600 ${task.status === 'complete' ? 'text-gray-500 line-through' : 'text-gray-800'}`}
                >
                  {task.text}
                </button>
                <div className="mt-2 h-px bg-gray-300"></div>
              </div>
            </div>

            {/* AI Suggestion for specific tasks */}
            {task.aiSuggestion && showAISuggestions && (
              <div className="mt-2 ml-10 text-xs text-blue-600 italic opacity-0 transition-opacity group-hover:opacity-100">
                💡 {task.aiSuggestion}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add New Task */}
      <div className="mt-12">
        <div className="flex-1">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            placeholder="Add a new task..."
            className="w-full border-none bg-transparent text-lg font-light text-gray-800 placeholder-gray-400 outline-none"
          />
          <div className="mt-2 h-px bg-gray-300"></div>
        </div>
      </div>

      {/* Task Status Selector */}
      <TaskStatusSelector
        currentStatus={
          selectorState.taskId
            ? tasks.find((t) => t.id === selectorState.taskId)?.status || 'todo'
            : 'todo'
        }
        onSelect={(status: TaskStatus) => {
          if (selectorState.taskId) {
            updateTaskStatus(selectorState.taskId, status)
          }
        }}
        isVisible={selectorState.isVisible}
        position={selectorState.position}
      />
    </>
  )
} 