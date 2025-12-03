export interface Resource {
  title: string;
  url: string;
  type: string;
  author?: string;
}

export interface Category {
  name: string;
  resources: Resource[];
}

export interface ResourcesData {
  categories: Category[];
}

