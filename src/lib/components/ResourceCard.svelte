<script lang="ts">
  import { Youtube, GraduationCap, Map, BookOpen, Wrench, Link as LinkIcon, ExternalLink } from 'lucide-svelte';

  export let title: string;
  export let url: string;
  export let type: string;
  export let author: string | undefined = undefined;

  function getTypeIcon(type: string) {
    switch (type) {
      case 'youtube':
        return Youtube;
      case 'course':
        return GraduationCap;
      case 'roadmap':
        return Map;
      case 'tutorial':
        return BookOpen;
      case 'tool':
        return Wrench;
      default:
        return LinkIcon;
    }
  }

  function getTypeColor(type: string): string {
    switch (type) {
      case 'youtube':
        return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800';
      case 'course':
        return 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      case 'roadmap':
        return 'bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400 border-purple-200 dark:border-purple-800';
      case 'tutorial':
        return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800';
      case 'tool':
        return 'bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-800';
      default:
        return 'bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600';
    }
  }

  const IconComponent = getTypeIcon(type);
  const typeColor = getTypeColor(type);
</script>

<a
  href={url}
  target="_blank"
  rel="noopener noreferrer"
  class="group block p-6 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-800 hover:bg-gradient-to-br hover:from-blue-50 hover:to-white dark:hover:from-blue-900/20 dark:hover:to-gray-800"
>
  <div class="flex items-start justify-between gap-3 mb-4">
    <div class="flex items-center gap-3">
      <div class="p-2 rounded-lg {typeColor}">
        <svelte:component this={IconComponent} size={20} class="stroke-current" />
      </div>
      <span class="text-xs font-semibold px-3 py-1 rounded-full border {typeColor} uppercase tracking-wide">
        {type}
      </span>
    </div>
    <ExternalLink 
      size={16} 
      class="text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex-shrink-0 mt-1" 
    />
  </div>
  
  <h3 class="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2 text-lg leading-tight">
    {title}
  </h3>
  
  {#if author}
    <p class="text-sm text-gray-500 dark:text-gray-400 italic mb-3">by {author}</p>
  {/if}
  
  <div class="mt-4 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300">
    <span>Visit resource</span>
    <ExternalLink 
      size={14} 
      class="ml-2 group-hover:translate-x-1 transition-transform" 
    />
  </div>
</a>

