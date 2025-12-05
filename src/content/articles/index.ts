export interface ArticleMetadata {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  featured: boolean;
  author: string;
  slug: string;
}

export const articles: ArticleMetadata[] = [
  {
    id: "transformers-ai-revolution",
    title: "The Day AI Walked Out of Line—and Walked Into a Room Full of Roundtables",
    subtitle: "(How a Single Idea Rewired AI—and Why Transparency Matters More Than Ever)",
    date: "2024-12-05",
    readTime: "15 min read",
    tags: ["AI", "Transformers", "Machine Learning", "NLP", "Ethics"],
    excerpt: "For decades, whenever a computer tried to understand language, it behaved like a person reading a sentence out loud, one word at a time, while trying to remember everything they'd just said. Then, in 2017, a team at Google asked a quietly revolutionary question: What if no one had to wait in line?",
    featured: true,
    author: "Diego Fan",
    slug: "transformers-ai-revolution"
  }
];

// Function to get article by slug
export const getArticleBySlug = (slug: string): ArticleMetadata | undefined => {
  return articles.find(article => article.slug === slug);
};

// Function to get featured articles
export const getFeaturedArticles = (): ArticleMetadata[] => {
  return articles.filter(article => article.featured);
};

// Function to get all articles sorted by date (newest first)
export const getAllArticles = (): ArticleMetadata[] => {
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};