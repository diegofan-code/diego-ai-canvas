import { parseFrontmatter } from './simpleFrontmatter';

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

// Function to load all articles from public/articles/
export const loadAllArticles = async (): Promise<ArticleData[]> => {
  const articles: ArticleData[] = [];
  
  // List of known articles (you can add more here as you create them)
  const articleSlugs = [
    'transformers-ai-revolution'
    // Add more article slugs here as you create them
  ];
  
  for (const slug of articleSlugs) {
    try {
      const response = await fetch(`/articles/${slug}.mdx`);
      if (response.ok) {
        const content = await response.text();
        const parsed = parseFrontmatter(content);
        
        articles.push({
          slug,
          frontmatter: parsed.data as ArticleData['frontmatter'],
          content: parsed.content
        });
      }
    } catch (error) {
      console.warn(`Failed to load article: ${slug}`, error);
    }
  }
  
  return articles.sort((a, b) => 
    new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
};

// Function to get article by slug
export const getArticleBySlug = async (slug: string): Promise<ArticleData | null> => {
  try {
    const response = await fetch(`/articles/${slug}.mdx`);
    if (!response.ok) return null;
    
    const content = await response.text();
    const parsed = parseFrontmatter(content);
    
    return {
      slug,
      frontmatter: parsed.data as ArticleData['frontmatter'],
      content: parsed.content
    };
  } catch (error) {
    console.error(`Error loading article ${slug}:`, error);
    return null;
  }
};