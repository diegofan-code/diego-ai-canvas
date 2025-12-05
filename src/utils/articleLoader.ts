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

export const loadArticleFromPublic = async (slug: string): Promise<ArticleData | null> => {
  try {
    console.log(`Loading article: ${slug}`);
    const url = `/articles/${slug}.mdx`;
    console.log(`Fetching from: ${url}`);
    
    const response = await fetch(url);
    console.log(`Response status: ${response.status} ${response.statusText}`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const fileContent = await response.text();
    console.log(`File content length: ${fileContent.length}`);
    console.log(`First 100 chars: ${fileContent.substring(0, 100)}`);
    
    const { data: frontmatter, content } = matter(fileContent);
    console.log(`Parsed frontmatter:`, frontmatter);
    console.log(`Content length: ${content.length}`);
    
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