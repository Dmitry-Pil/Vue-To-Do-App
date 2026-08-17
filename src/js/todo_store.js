import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// default todos used only when localStorage is empty (first ever load)
const DEFAULT_TODOS = [
  {
    id: '1',
    title: 'Set up the project',
    description: 'Initialize Vue 3 with Vite, install dependencies, configure the router and Pinia.',
    deadline: '2026-03-01',
    status: 'finished',
  },
  {
    id: '2',
    title: 'Design the SCSS structure',
    description: 'Set up abstracts, base, layout, components and pages folders. Define variables and mixins.',
    deadline: '2026-03-10',
    status: 'finished',
  },
  {
    id: '3',
    title: 'Build the Pinia store',
    description: 'Define state, actions and getters in todo_store.js. Hook up localStorage persistence.',
    deadline: '2026-04-01',
    status: 'pending',
  },
  {
    id: '4',
    title: 'Write form validation',
    description: 'Add validation logic to the create page — required title, min length, valid date check.',
    deadline: '2026-04-25',
    status: 'pending',
  },
  {
    id: '5',
    title: 'Deploy to Vercel',
    description: 'Connect the repo to Vercel and push a production build.',
    deadline: '2026-03-15',
    status: 'pending',
  },
]

export const useTodoStore = defineStore('todos', () => {

  // --- STATE ---

  // use localStorage if it exists, otherwise seed with defaults
  const stored = localStorage.getItem('todos')
  const todos = ref(stored ? JSON.parse(stored) : [...DEFAULT_TODOS])

  // --- HELPERS ---

  // keep localStorage in sync after every mutation
  function persist() {
    localStorage.setItem('todos', JSON.stringify(todos.value))
  }

  // --- ACTIONS ---

  function addTodo(todo) {
    todo.id = Date.now().toString()
    todos.value.push(todo)
    persist()
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
    persist()
  }

  function markDone(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.status = 'finished'
      persist()
    }
  }

  // --- GETTERS ---

  const pendingTodos = computed(() =>
    todos.value.filter(t => t.status === 'pending')
  )

  const finishedTodos = computed(() =>
    todos.value.filter(t => t.status === 'finished')
  )

  const overdueTodos = computed(() =>
    todos.value.filter(t => {
      if (t.status === 'finished' || !t.deadline) return false
      return new Date(t.deadline) < new Date()
    })
  )

  function todoById(id) {
    return todos.value.find(t => t.id === id) || null
  }

  const totalCount = computed(() => todos.value.length)
  const pendingCount = computed(() => pendingTodos.value.length)

  return {
    todos,
    addTodo,
    deleteTodo,
    markDone,
    todoById,
    pendingTodos,
    finishedTodos,
    overdueTodos,
    totalCount,
    pendingCount,
  }
})