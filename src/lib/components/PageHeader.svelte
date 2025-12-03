<script lang="ts">
  import { BookOpen, Sun, Moon } from 'lucide-svelte';
  import { theme } from '$lib/stores/theme';
</script>

<header class="text-center mb-16 py-12 relative">
  <!-- Theme Toggle Button -->
  <div class="absolute top-0 right-0">
    <button
      on:click={() => theme.toggle()}
      class="p-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors shadow-md hover:shadow-lg"
      aria-label="Toggle theme"
      title="Toggle dark/light mode"
    >
      {#key $theme}
        {#if $theme === 'dark'}
          <Sun size={20} class="text-yellow-500" />
        {:else}
          <Moon size={20} class="text-gray-700 dark:text-gray-300" />
        {/if}
      {/key}
    </button>
  </div>

  <div class="flex items-center justify-center gap-4 mb-6">
    <div class="p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
      <BookOpen size={40} class="text-white" />
    </div>
  </div>
  <h1 class="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
    Learning Resources
  </h1>
  <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
    Curated collection of educational resources for developers
  </p>
</header>

