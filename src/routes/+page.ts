import type { PageLoad } from './$types';
import resourcesData from '$lib/resources.json';

export const prerender = true;

export const load: PageLoad = () => {
  return {
    categories: resourcesData.categories
  };
};

