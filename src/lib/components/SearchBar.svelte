<script lang="ts">
  import { Search, X, Mic, MicOff, Filter, Sparkles, Layers } from 'lucide-svelte';
  import { onMount } from 'svelte';
  import CategoryFilterModal from './CategoryFilterModal.svelte';

  export let searchQuery: string = '';
  export let selectedCategories: Set<string> = new Set();
  export let availableCategories: string[] = [];
  export let allResources: Array<{ title: string; category: string; type: string }> = [];

  // Component state
  let inputElement: HTMLInputElement;
  let showSuggestions = false;
  let selectedSuggestionIndex = -1;
  let isVoiceSearchActive = false;
  let recognition: any = null;
  let showFilters = false;
  let isFocused = false;
  let showCategoryModal = false;

  // Common typos and corrections
  const typoCorrections: Record<string, string> = {
    'algoritm': 'algorithm',
    'algorithem': 'algorithm',
    'algoritms': 'algorithms',
    'api': 'api',
    'apis': 'apis',
    'devops': 'devops',
    'dev ops': 'devops',
    'networking': 'networking',
    'netwroking': 'networking',
    'machine learning': 'machine learning',
    'ml': 'machine learning',
    'system design': 'system design',
    'aws': 'aws',
    'cloud': 'cloud',
    'nginx': 'nginx',
    'agentic ai': 'agentic ai',
    'ai agent': 'agentic ai'
  };

  // Generate suggestions based on query
  $: suggestions = generateSuggestions(searchQuery);

  function generateSuggestions(query: string): Array<{ text: string; type: 'resource' | 'category' | 'correction'; highlight?: string }> {
    if (!query || query.length < 2) return [];

    const queryLower = query.toLowerCase().trim();
    const results: Array<{ text: string; type: 'resource' | 'category' | 'correction'; highlight?: string }> = [];

    // Auto-correct suggestions
    const corrected = typoCorrections[queryLower];
    if (corrected && corrected !== queryLower) {
      results.push({ text: corrected, type: 'correction', highlight: query });
    }

    // Category suggestions
    availableCategories.forEach((category) => {
      if (category.toLowerCase().includes(queryLower)) {
        results.push({ text: category, type: 'category' });
      }
    });

    // Resource suggestions (limit to 5)
    allResources
      .filter((resource) => resource.title.toLowerCase().includes(queryLower))
      .slice(0, 5)
      .forEach((resource) => {
        results.push({ text: resource.title, type: 'resource' });
      });

    return results.slice(0, 8); // Limit total suggestions
  }

  function handleInput(event: Event) {
    const target = event.target as HTMLInputElement;
    searchQuery = target.value;
    showSuggestions = searchQuery.length >= 2;
    selectedSuggestionIndex = -1;
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (!showSuggestions || suggestions.length === 0) {
      if (event.key === 'Escape') {
        showSuggestions = false;
        inputElement?.blur();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        selectedSuggestionIndex = Math.min(selectedSuggestionIndex + 1, suggestions.length - 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        selectedSuggestionIndex = Math.max(selectedSuggestionIndex - 1, -1);
        break;
      case 'Enter':
        event.preventDefault();
        if (selectedSuggestionIndex >= 0 && selectedSuggestionIndex < suggestions.length) {
          selectSuggestion(suggestions[selectedSuggestionIndex]);
        }
        break;
      case 'Escape':
        showSuggestions = false;
        inputElement?.blur();
        break;
    }
  }

  function selectSuggestion(suggestion: { text: string; type: 'resource' | 'category' | 'correction' }) {
    if (suggestion.type === 'category') {
      toggleCategory(suggestion.text);
      searchQuery = '';
    } else {
      searchQuery = suggestion.text;
    }
    showSuggestions = false;
    inputElement?.focus();
  }

  function toggleCategory(category: string) {
    const newSet = new Set(selectedCategories);
    if (newSet.has(category)) {
      newSet.delete(category);
    } else {
      newSet.add(category);
    }
    selectedCategories = newSet;
  }

  function handleCategoryModalUpdate(event: CustomEvent) {
    selectedCategories = event.detail.selectedCategories;
  }

  // Calculate category counts
  $: categoryCounts = availableCategories.reduce((acc, category) => {
    acc[category] = allResources.filter((r) => r.category === category).length;
    return acc;
  }, {} as Record<string, number>);

  function clearFilters() {
    searchQuery = '';
    selectedCategories = new Set();
    showSuggestions = false;
    inputElement?.focus();
  }

  function handleFocus() {
    isFocused = true;
    if (searchQuery.length >= 2) {
      showSuggestions = true;
    }
  }

  function handleBlur() {
    // Delay to allow click events on suggestions
    setTimeout(() => {
      isFocused = false;
      showSuggestions = false;
    }, 200);
  }

  // Voice search setup
  onMount(() => {
    if (typeof window !== 'undefined' && 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        searchQuery = transcript;
        isVoiceSearchActive = false;
        showSuggestions = searchQuery.length >= 2;
      };

      recognition.onerror = () => {
        isVoiceSearchActive = false;
      };

      recognition.onend = () => {
        isVoiceSearchActive = false;
      };
    }
  });

  function toggleVoiceSearch() {
    if (!recognition) {
      alert('Voice search is not supported in your browser');
      return;
    }

    if (isVoiceSearchActive) {
      recognition.stop();
      isVoiceSearchActive = false;
    } else {
      recognition.start();
      isVoiceSearchActive = true;
    }
  }

  function highlightText(text: string, query: string): string {
    if (!query) return text;
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(${escapedQuery})`, 'gi');
    return text.replace(regex, '<mark style="background-color: rgb(254 240 138); padding: 0 2px; border-radius: 2px;">$1</mark>');
  }

  $: hasActiveFilters = searchQuery.length > 0 || selectedCategories.size > 0;
</script>

<div class="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 mb-8 border border-gray-100 dark:border-gray-700">
  <!-- Search Input Section -->
  <div class="flex flex-col sm:flex-row gap-3 mb-4">
    <div class="flex-1 relative">
      <div
        class="relative flex items-center border-2 rounded-xl transition-all duration-200 bg-white dark:bg-gray-700 {isFocused
          ? 'border-blue-500 dark:border-blue-400 shadow-lg shadow-blue-100 dark:shadow-blue-900/50'
          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'}"
      >
        <Search
          class="absolute left-3 sm:left-4 text-gray-400 dark:text-gray-500 transition-colors {isFocused ? 'text-blue-500 dark:text-blue-400' : ''}"
          size={20}
          aria-hidden="true"
        />
        <input
          bind:this={inputElement}
          type="text"
          placeholder="Search resources, categories, or topics..."
          value={searchQuery}
          on:input={handleInput}
          on:keydown={handleKeyDown}
          on:focus={handleFocus}
          on:blur={handleBlur}
          class="w-full pl-10 sm:pl-12 pr-20 sm:pr-24 py-3 sm:py-4 bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 text-base sm:text-lg"
          aria-label="Search resources"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
          aria-controls="suggestions-list"
          role="combobox"
        />
        
        <!-- Voice Search Button -->
        {#if recognition}
          <button
            on:click={toggleVoiceSearch}
            type="button"
            class="absolute right-12 sm:right-16 p-2 rounded-lg transition-all {isVoiceSearchActive
              ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 animate-pulse'
              : 'text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'}"
            aria-label={isVoiceSearchActive ? 'Stop voice search' : 'Start voice search'}
            title={isVoiceSearchActive ? 'Stop voice search' : 'Start voice search'}
          >
            {#if isVoiceSearchActive}
              <MicOff size={18} />
            {:else}
              <Mic size={18} />
            {/if}
          </button>
        {/if}

        <!-- Clear Button -->
        {#if searchQuery}
          <button
            on:click={() => {
              searchQuery = '';
              showSuggestions = false;
              inputElement?.focus();
            }}
            type="button"
            class="absolute right-2 sm:right-3 p-2 rounded-lg text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600 transition-all"
            aria-label="Clear search"
          >
            <X size={18} />
          </button>
        {/if}
      </div>

      <!-- Suggestions Dropdown -->
      {#if showSuggestions && suggestions.length > 0}
        <div
          id="suggestions-list"
          role="listbox"
          class="absolute z-50 w-full mt-2 bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-xl shadow-xl max-h-80 overflow-y-auto"
        >
          {#each suggestions as suggestion, index}
            <button
              type="button"
              role="option"
              aria-selected={selectedSuggestionIndex === index}
              on:click={() => selectSuggestion(suggestion)}
              on:mouseenter={() => (selectedSuggestionIndex = index)}
              class="w-full text-left px-4 py-3 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0 {selectedSuggestionIndex === index
                ? 'bg-blue-50 dark:bg-blue-900/30'
                : ''}"
            >
              <div class="flex items-center gap-3">
                {#if suggestion.type === 'correction'}
                  <Sparkles size={16} class="text-yellow-500 flex-shrink-0" />
                  <span class="text-sm text-gray-500 dark:text-gray-400">Did you mean:</span>
                {:else if suggestion.type === 'category'}
                  <div class="w-2 h-2 rounded-full bg-purple-500 flex-shrink-0"></div>
                {:else}
                  <div class="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0"></div>
                {/if}
                <span class="text-gray-900 dark:text-white font-medium">
                  {@html highlightText(suggestion.text, searchQuery)}
                </span>
              </div>
            </button>
          {/each}
        </div>
      {/if}
    </div>

    <!-- Category Filter Button -->
    <button
      on:click={() => (showCategoryModal = true)}
      type="button"
      class="px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-medium transition-all shadow-md hover:shadow-lg flex items-center gap-2 whitespace-nowrap"
      aria-label="Open category filter"
    >
      <Layers size={18} />
      <span class="hidden sm:inline">
        {selectedCategories.size > 0 ? `Categories (${selectedCategories.size})` : 'Filter Categories'}
      </span>
      <span class="sm:hidden">Filter</span>
      {#if selectedCategories.size > 0}
        <span class="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold">
          {selectedCategories.size}
        </span>
      {/if}
    </button>

    <!-- Clear Filters Button -->
    {#if hasActiveFilters}
      <button
        on:click={clearFilters}
        type="button"
        class="px-4 py-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-xl font-medium transition-colors flex items-center gap-2 whitespace-nowrap"
        aria-label="Clear all filters"
      >
        <X size={16} />
        <span class="hidden sm:inline">Clear</span>
      </button>
    {/if}
  </div>

  <!-- Quick Category Pills (Optional - shown when categories are selected) -->
  {#if selectedCategories.size > 0}
    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
      <div class="flex flex-wrap items-center gap-2">
        <span class="text-sm font-semibold text-gray-600 dark:text-gray-300">Selected categories:</span>
        {#each Array.from(selectedCategories) as category}
          <button
            on:click={() => toggleCategory(category)}
            type="button"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 bg-blue-600 text-white hover:bg-blue-700 shadow-sm flex items-center gap-2"
            aria-label="Remove {category} filter"
          >
            {category}
            <X size={14} />
          </button>
        {/each}
      </div>
    </div>
  {/if}

  <!-- Active Filters Display -->
  {#if hasActiveFilters}
    <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 animate-in fade-in duration-200">
      <div class="flex flex-wrap items-center gap-2 text-sm">
        <span class="text-gray-600 dark:text-gray-300 font-medium">Active filters:</span>
        {#if searchQuery}
          <span
            class="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full flex items-center gap-2 animate-in slide-in-from-left duration-300"
          >
            Search: "{searchQuery}"
            <button
              on:click={() => (searchQuery = '')}
              type="button"
              class="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5"
              aria-label="Remove search filter"
            >
              <X size={12} />
            </button>
          </span>
        {/if}
        {#each Array.from(selectedCategories) as category}
          <span
            class="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full flex items-center gap-2 animate-in slide-in-from-left duration-300"
          >
            {category}
            <button
              on:click={() => toggleCategory(category)}
              type="button"
              class="hover:bg-purple-200 dark:hover:bg-purple-800 rounded-full p-0.5"
              aria-label="Remove {category} filter"
            >
              <X size={12} />
            </button>
          </span>
        {/each}
      </div>
    </div>
  {/if}

  <!-- Category Filter Modal -->
  <CategoryFilterModal
    bind:isOpen={showCategoryModal}
    {availableCategories}
    bind:selectedCategories
    {categoryCounts}
    on:update={handleCategoryModalUpdate}
    on:close={() => (showCategoryModal = false)}
  />
</div>

<style>
  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @keyframes slide-in-from-left {
    from {
      opacity: 0;
      transform: translateX(-10px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  .animate-in {
    animation: fade-in 0.2s ease-out;
  }

  .fade-in {
    animation: fade-in 0.2s ease-out;
  }

  .slide-in-from-left {
    animation: slide-in-from-left 0.3s ease-out;
  }
</style>
