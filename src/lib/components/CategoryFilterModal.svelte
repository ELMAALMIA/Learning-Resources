<script lang="ts">
  import { X, Check, Layers, Search as SearchIcon } from 'lucide-svelte';
  import { createEventDispatcher } from 'svelte';

  export let isOpen = false;
  export let availableCategories: string[] = [];
  export let selectedCategories: Set<string> = new Set();
  export let categoryCounts: Record<string, number> = {};

  const dispatch = createEventDispatcher();

  let searchFilter = '';

  function toggleCategory(category: string) {
    const newSet = new Set(selectedCategories);
    if (newSet.has(category)) {
      newSet.delete(category);
    } else {
      newSet.add(category);
    }
    selectedCategories = newSet;
    dispatch('update', { selectedCategories: newSet });
  }

  function selectAll() {
    const newSet = new Set(availableCategories);
    selectedCategories = newSet;
    dispatch('update', { selectedCategories: newSet });
  }

  function clearAll() {
    selectedCategories = new Set();
    dispatch('update', { selectedCategories: new Set() });
  }

  function closeModal() {
    isOpen = false;
    dispatch('close');
  }

  function handleBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      closeModal();
    }
  }

  $: filteredCategories = availableCategories.filter((cat) =>
    cat.toLowerCase().includes(searchFilter.toLowerCase())
  );

  $: categoryDescriptions = {
    'APIs': 'Learn how to build and consume REST APIs, GraphQL, and web services',
    'Algorithms': 'Master data structures, algorithms, and problem-solving techniques',
    'Computer Networking': 'Understand network protocols, TCP/IP, and network architecture',
    'DevOps': 'CI/CD pipelines, Docker, Kubernetes, and deployment strategies',
    'AWS & Cloud': 'Cloud computing, AWS services, and infrastructure as code',
    'NGINX for Backend': 'Web server configuration, reverse proxy, and load balancing',
    'System Design': 'Scalable system architecture and design patterns',
    'Machine Learning': 'AI/ML fundamentals, neural networks, and data science',
    'Agentic AI': 'AI agents, autonomous systems, and advanced AI concepts',
    'C++': 'Learn C++ programming from basics to advanced concepts and best practices'
  };
</script>

{#if isOpen}
  <!-- Backdrop -->
  <button
    type="button"
    class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200 cursor-default"
    on:click={handleBackdropClick}
    on:keydown={handleKeyDown}
    aria-label="Close modal"
    aria-modal="true"
  >
    <!-- Modal -->
    <div
      class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden animate-in slide-in-from-bottom duration-300 transform"
      role="document"
      on:click|stopPropagation
    >
      <!-- Header -->
      <div class="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30">
        <div class="flex items-center gap-3">
          <div class="p-2 bg-blue-600 rounded-lg">
            <Layers size={24} class="text-white" />
          </div>
          <div>
            <h2 id="filter-modal-title" class="text-2xl font-bold text-gray-900 dark:text-white">
              Filter by Category
            </h2>
            <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">
              Select one or more categories to filter resources
            </p>
          </div>
        </div>
        <button
          on:click={closeModal}
          type="button"
          class="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Close filter modal"
        >
          <X size={24} class="text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      <!-- Search within categories -->
      <div class="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <div class="relative">
          <SearchIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500" size={20} />
          <input
            type="text"
            placeholder="Search categories..."
            bind:value={searchFilter}
            class="w-full pl-10 pr-4 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900/50 outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            aria-label="Search categories"
          />
        </div>
      </div>

      <!-- Quick Actions -->
      <div class="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div class="text-sm text-gray-600 dark:text-gray-300">
          <span class="font-semibold text-gray-900 dark:text-white">{selectedCategories.size}</span> of{' '}
          <span class="font-semibold text-gray-900 dark:text-white">{availableCategories.length}</span> categories selected
        </div>
        <div class="flex gap-2">
          <button
            on:click={selectAll}
            type="button"
            class="px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
          >
            Select All
          </button>
          <button
            on:click={clearAll}
            type="button"
            class="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            Clear All
          </button>
        </div>
      </div>

      <!-- Categories List -->
      <div class="overflow-y-auto max-h-[50vh] p-4">
        {#if filteredCategories.length === 0}
          <div class="text-center py-12">
            <p class="text-gray-500 dark:text-gray-400">No categories found matching "{searchFilter}"</p>
          </div>
        {:else}
          <div class="grid gap-3">
            {#each filteredCategories as category}
              <button
                on:click={() => toggleCategory(category)}
                type="button"
                class="w-full text-left p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md {selectedCategories.has(category)
                  ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30 shadow-sm'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'}"
                aria-pressed={selectedCategories.has(category)}
              >
                <div class="flex items-start justify-between gap-4">
                  <div class="flex-1">
                    <div class="flex items-center gap-3 mb-2">
                      {#if selectedCategories.has(category)}
                        <div class="p-1 bg-blue-600 rounded">
                          <Check size={16} class="text-white" />
                        </div>
                      {:else}
                        <div class="w-6 h-6 border-2 border-gray-300 rounded"></div>
                      {/if}
                      <h3 class="font-semibold text-gray-900 dark:text-white text-lg">{category}</h3>
                    </div>
                    {#if categoryDescriptions[category]}
                      <p class="text-sm text-gray-600 dark:text-gray-300 ml-9 mb-2">
                        {categoryDescriptions[category]}
                      </p>
                    {/if}
                    {#if categoryCounts[category] !== undefined}
                      <div class="flex items-center gap-2 ml-9">
                        <span class="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                          {categoryCounts[category]} resource{categoryCounts[category] !== 1 ? 's' : ''}
                        </span>
                      </div>
                    {/if}
                  </div>
                </div>
              </button>
            {/each}
          </div>
        {/if}
      </div>

      <!-- Footer -->
      <div class="flex items-center justify-between p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50">
        <button
          on:click={closeModal}
          type="button"
          class="px-6 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          on:click={closeModal}
          type="button"
          class="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors shadow-md"
        >
          Apply Filters ({selectedCategories.size})
        </button>
      </div>
    </div>
  </button>
{/if}

<style>
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slide-in-from-bottom {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-in {
    animation: fade-in 0.2s ease-out;
  }

  .fade-in {
    animation: fade-in 0.2s ease-out;
  }

  .slide-in-from-bottom {
    animation: slide-in-from-bottom 0.3s ease-out;
  }
</style>

