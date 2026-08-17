<template>
  <!-- the whole card is a router-link so the entire area is clickable -->
  <router-link :to="`/todo/${todo.id}`" class="todo-card" :class="urgencyClass">

    <!-- coloured left bar — the only visual indicator of urgency/status -->
    <div class="todo-card__status-bar"></div>

    <div class="todo-card__body">
      <!-- strike through title if the task is finished -->
      <span class="todo-card__title" :class="{ 'todo-card__title--done': todo.status === 'finished' }">
        {{ todo.title }}
      </span>

      <!-- right side: status label + deadline date -->
      <div class="todo-card__meta">
        <span class="todo-card__status">{{ todo.status }}</span>
        <span class="todo-card__deadline" v-if="todo.deadline">
          {{ formatDate(todo.deadline) }}
        </span>
      </div>
    </div>

  </router-link>
</template>

<script setup>
import { computed } from 'vue'

// todo is required — this component doesn't make sense without it
const props = defineProps({
  todo: {
    type: Object,
    required: true,
  },
})

// format to something human-readable on the card
function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}

// colour logic based on deadline proximity:
// green = more than 5 days left, yellow = less than 5, red = overdue
// finished todos always show as grey regardless of deadline
const urgencyClass = computed(() => {
  if (props.todo.status === 'finished') return 'todo-card--done'
  if (!props.todo.deadline) return 'todo-card--green'

  const now      = new Date()
  const deadline = new Date(props.todo.deadline)
  const daysLeft = (deadline - now) / (1000 * 60 * 60 * 24)

  if (daysLeft < 0) return 'todo-card--red'
  if (daysLeft < 5) return 'todo-card--yellow'
  return 'todo-card--green'
})
</script>