<script lang="ts">
  import PageHeader from '$lib/components/PageHeader.svelte';
  import CategorySection from '$lib/components/CategorySection.svelte';
  import PageFooter from '$lib/components/PageFooter.svelte';
  import SearchBar from '$lib/components/SearchBar.svelte';

  interface Resource {
    title: string;
    url: string;
    type: string;
    author?: string;
  }

  interface Category {
    name: string;
    resources: Resource[];
  }

  export let data: { categories: Category[] };
  const allCategories: Category[] = data.categories;

  // Search and filter state
  let searchQuery: string = '';
  let selectedCategories: Set<string> = new Set();

  // Get available category names
  $: availableCategories = allCategories.map((cat) => cat.name);

  // Flatten all resources for autocomplete suggestions
  $: allResources = allCategories.flatMap((category) =>
    category.resources.map((resource) => ({
      title: resource.title,
      category: category.name,
      type: resource.type
    }))
  );

  // Filter categories based on search and selected categories
  $: filteredCategories = allCategories.filter((category) => {
    // Filter by selected categories
    if (selectedCategories.size > 0 && !selectedCategories.has(category.name)) {
      return false;
    }

    // Filter by search query
    if (searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase().trim();
      
      // Check if category name matches
      const categoryMatches = category.name.toLowerCase().includes(query);
      
      // Check if any resource in category matches
      const resourceMatches = category.resources.some((resource) => {
        const titleMatch = resource.title.toLowerCase().includes(query);
        const authorMatch = resource.author?.toLowerCase().includes(query);
        return titleMatch || authorMatch;
      });

      // If no matches, filter out this category
      if (!categoryMatches && !resourceMatches) {
        return false;
      }
    }

    return true;
  });

  // Filter resources within each category based on search
  $: filteredCategoriesWithResources = filteredCategories.map((category) => {
    if (searchQuery.trim().length === 0) {
      return category;
    }

    const query = searchQuery.toLowerCase().trim();
    const filteredResources = category.resources.filter((resource) => {
      const titleMatch = resource.title.toLowerCase().includes(query);
      const authorMatch = resource.author?.toLowerCase().includes(query);
      return titleMatch || authorMatch;
    });

    return {
      ...category,
      resources: filteredResources
    };
  }).filter((category) => category.resources.length > 0);

  // Results count
  $: totalResults = filteredCategoriesWithResources.reduce(
    (sum, cat) => sum + cat.resources.length,
    0
  );
</script>

<div class="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
  <div class="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-7xl">
    <PageHeader />

    <SearchBar
      bind:searchQuery
      bind:selectedCategories
      {availableCategories}
      {allResources}
    />

    <!-- Results Count -->
    {#if searchQuery || selectedCategories.size > 0}
      <div class="mb-6 text-gray-600 dark:text-gray-300">
        <span class="font-semibold text-gray-900 dark:text-white">{totalResults}</span> resource{totalResults !== 1 ? 's' : ''} found
        {#if filteredCategoriesWithResources.length > 0}
          in <span class="font-semibold text-gray-900 dark:text-white">{filteredCategoriesWithResources.length}</span> categor{filteredCategoriesWithResources.length !== 1 ? 'ies' : 'y'}
        {/if}
      </div>
    {/if}

    <!-- Filtered Categories -->
    {#if filteredCategoriesWithResources.length > 0}
      <div class="grid gap-10 lg:gap-12">
        {#each filteredCategoriesWithResources as category (category.name)}
          <CategorySection name={category.name} resources={category.resources} />
        {/each}
      </div>
    {:else if searchQuery || selectedCategories.size > 0}
      <!-- No Results -->
      <div class="text-center py-16" role="status" aria-live="polite">
        <div class="text-gray-400 dark:text-gray-500 mb-4" aria-hidden="true">
          <svg
            class="mx-auto h-24 w-24"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 class="text-2xl font-semibold text-gray-900 dark:text-white mb-2">No resources found</h3>
        <p class="text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto">
          {#if searchQuery}
            We couldn't find any resources matching "{searchQuery}". Try:
          {:else}
            No resources match your selected filters. Try:
          {/if}
        </p>
        <ul class="text-left text-gray-600 dark:text-gray-300 mb-6 max-w-md mx-auto space-y-2" role="list">
          <li class="flex items-start gap-2">
            <span class="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>Checking your spelling or trying different keywords</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>Removing some category filters</span>
          </li>
          <li class="flex items-start gap-2">
            <span class="text-blue-600 dark:text-blue-400 font-bold">•</span>
            <span>Using more general search terms</span>
          </li>
        </ul>
        <button
          on:click={() => {
            searchQuery = '';
            selectedCategories = new Set();
          }}
          class="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          aria-label="Clear all search filters and start over"
        >
          Clear all filters
        </button>
      </div>
    {/if}

    <PageFooter />
  </div>
</div>

