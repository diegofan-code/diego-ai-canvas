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

// Import the MDX content directly (just the content part, no frontmatter)
import transformersRaw from '../content/articles/transformers-ai-revolution.mdx?raw';

// Extract content without frontmatter
const extractContent = (rawContent: string): string => {
  // Find the end of frontmatter (second ---)
  const lines = rawContent.split('\n');
  let contentStart = 0;
  let dashCount = 0;
  
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      dashCount++;
      if (dashCount === 2) {
        contentStart = i + 1;
        break;
      }
    }
  }
  
  return lines.slice(contentStart).join('\n').trim();
};

// Pre-defined articles with metadata and content
export const articlesData: Record<string, ArticleData> = {
  'transformers-ai-revolution': {
    slug: 'transformers-ai-revolution',
    frontmatter: {
      title: "The Day AI Walked Out of Line—and Walked Into a Room Full of Roundtables",
      subtitle: "(How a Single Idea Rewired AI—and Why Transparency Matters More Than Ever)",
      date: "2024-12-05",
      readTime: "15 min read",
      tags: ["AI", "Transformers", "Machine Learning", "NLP", "Ethics"],
      excerpt: "For decades, whenever a computer tried to understand language, it behaved like a person reading a sentence out loud, one word at a time, while trying to remember everything they'd just said. Then, in 2017, a team at Google asked a quietly revolutionary question: What if no one had to wait in line?",
      featured: true,
      author: "Diego Fan"
    },
    content: extractContent(transformersRaw)
  }
};

// Function to get article by slug
export const getArticleData = (slug: string): ArticleData | null => {
  return articlesData[slug] || null;
};

// Function to get all articles
export const getAllArticlesData = (): ArticleData[] => {
  return Object.values(articlesData);
};