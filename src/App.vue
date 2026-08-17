<template>
  <div id="app">
    <nav class="app-nav">
      <router-link to="/" class="nav-logo">△ TASKS</router-link>
      <div class="nav-links">
        <router-link to="/">Home</router-link>
        <router-link to="/create">Create</router-link>
        <router-link to="/about">About</router-link>
      </div>
    </nav>
    <main class="app-main">
      <!-- router-view wrapped in transition — onEnter/onLeave use GSAP -->
      <router-view v-slot="{ Component, route }">
        <transition
          :css="false"
          mode="out-in"
          @enter="onEnter"
          @leave="onLeave"
        >
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { gsap } from 'gsap'

// page leaving — fade + slide up slightly, then gone
function onLeave(el, done) {
  gsap.to(el, {
    opacity: 0,
    y: -12,
    duration: 0.2,
    ease: 'power2.in',
    onComplete: done,
  })
}

// page entering — start below, ease up into place
function onEnter(el, done) {
  gsap.fromTo(
    el,
    { opacity: 0, y: 16 },
    {
      opacity: 1,
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: done,
    }
  )
}
</script>