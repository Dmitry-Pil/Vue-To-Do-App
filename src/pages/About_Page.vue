<template>
  <div class="about-page">
    <h1>About</h1>
    <p class="about-page__tagline">A simple, spec-driven todo app built with Vue 3.</p>

    <section class="about-page__section">
      <h2>What it does</h2>
      <p>Create tasks with a title, description, deadline, and status. Track what's pending, what's done, and what's overdue — at a glance.</p>
    </section>

    <section class="about-page__section">
      <h2>Stack</h2>
      <ul>
        <li>Vue 3 + Vite</li>
        <li>Vue Router</li>
        <li>Pinia</li>
        <li>SCSS</li>
        <li>localStorage</li>
        <li>@vuepic/vue-datepicker</li>
      </ul>
    </section>

    <section class="about-page__section">
      <h2>Creator</h2>
      <p>Dmitrijs Pilipisins</p>
    </section>
  </div>
</template>

<script setup>
// static page — no logic needed
</script>