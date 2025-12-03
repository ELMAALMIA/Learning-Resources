<script lang="ts">
  import ResourceCard from './ResourceCard.svelte';

  interface Resource {
    title: string;
    url: string;
    type: string;
    author?: string;
  }

  export let name: string;
  export let resources: Resource[];
</script>

<section class="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-8 border border-gray-100 dark:border-gray-700">
  <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-8 pb-4 border-b-2 border-gray-200 dark:border-gray-700">
    {name}
  </h2>
  
  <div class="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
    {#each resources as resource (resource.url)}
      <ResourceCard
        title={resource.title}
        url={resource.url}
        type={resource.type}
        author={resource.author}
      />
    {/each}
  </div>
</section>

