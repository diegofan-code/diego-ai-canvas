import matter from 'gray-matter';

export interface ArticleData {
  slug: string;
  frontmatter: {
    title: string;
    subtitle?: string;
    date: string;
    readTime: string;
    tags: string[];
    excerpt: string;
    featured: boolean;
    author: string;
  };
  content: string;
}

export const loadArticle = async (slug: string): Promise<ArticleData | null> => {
  try {
    // For development, we'll use dynamic imports with ?raw suffix
    const module = await import(`../content/articles/${slug}.mdx?raw`);
    const fileContent = module.default;
    const { data: frontmatter, content } = matter(fileContent);
    
    return {
      slug,
      frontmatter: frontmatter as ArticleData['frontmatter'],
      content
    };
  } catch (error) {
    console.error(`Error loading article ${slug}:`, error);
    return null;
  }
};

export const loadAllArticles = async (): Promise<ArticleData[]> => {
  // For now, we'll manually list the articles
  // In a real implementation, you might scan the directory
  const articleSlugs = ['transformers-ai-revolution'];
  
  const articles = await Promise.all(
    articleSlugs.map(slug => loadArticle(slug))
  );
  
  return articles.filter((article): article is ArticleData => article !== null);
};