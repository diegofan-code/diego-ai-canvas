import React, { useState, useEffect } from 'react';
import { ChevronLeft, Calendar, Clock } from 'lucide-react';
import Navigation from '@/components/Navigation';

interface Article {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  readTime: string;
  tags: string[];
  excerpt: string;
  featured: boolean;
  author: string;
  content: string;
}

const Articles: React.FC = () => {
  const [selectedArticle, setSelectedArticle] = useState<string | null>(null);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);
  const [articles] = useState<Article[]>([
    {
      id: 'transformers-ai-revolution',
      title: 'The Day AI Walked Out of Line—and Walked Into a Room Full of Roundtables',
      subtitle: '(How a Single Idea Rewired AI—and Why Transparency Matters More Than Ever)',
      date: '2024-12-05',
      readTime: '15 min read',
      tags: ['AI', 'Transformers', 'Machine Learning', 'NLP', 'Ethics'],
      excerpt: 'For decades, whenever a computer tried to understand language, it behaved like a person reading a sentence out loud, one word at a time, while trying to remember everything they\'d just said. Then, in 2017, a team at Google asked a quietly revolutionary question: What if no one had to wait in line?',
      featured: true,
      author: 'Diego Fan',
      content: ''
    }
  ]);

  useEffect(() => {
    if (selectedArticle) {
      const article = articles.find(a => a.id === selectedArticle);
      if (article) {
        // Load the MDX content
        fetch(`/articles/${selectedArticle}.mdx`)
          .then(response => response.text())
          .then(content => {
            // Extract frontmatter data
            const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/);
            let updatedArticle = { ...article, content };
            
            if (frontmatterMatch) {
              const frontmatter = frontmatterMatch[1];
              
              // Extract title from frontmatter
              const titleMatch = frontmatter.match(/title:\s*["'](.+?)["']/);
              if (titleMatch) {
                updatedArticle.title = titleMatch[1];
              }
              
              // Extract subtitle from frontmatter
              const subtitleMatch = frontmatter.match(/subtitle:\s*["'](.+?)["']/);
              if (subtitleMatch) {
                updatedArticle.subtitle = subtitleMatch[1];
              }
            }
            
            setCurrentArticle(updatedArticle);
          })
          .catch(error => {
            console.error('Error loading article:', error);
          });
      }
    }
  }, [selectedArticle, articles]);

  // Enhanced markdown processor with proper table and code rendering
  const processMarkdownContent = (content: string): string => {
    let processedContent = content;
    
    // Remove frontmatter
    processedContent = processedContent.replace(/^---[\s\S]*?---\n/, '');
    
    // Process tables with proper markdown table parsing
    processedContent = processedContent.replace(
      /(\|.+\|\s*\n\|[-\s:|]+\|\s*\n(?:\|.+\|\s*\n?)*)/gm,
      (match) => {
        const lines = match.trim().split('\n').filter(line => line.trim());
        
        if (lines.length < 3) return match; // Need at least header, separator, and one data row
        
        let tableHtml = '<div class="table-container"><table class="article-table">';
        
        // Process header row (first line)
        const headerCells = lines[0].split('|')
          .map(cell => cell.trim())
          .filter(cell => cell.length > 0)
          .map(cell => {
            const processedCell = cell
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/\*(.*?)\*/g, '<em>$1</em>')
              .replace(/`([^`]+)`/g, '<code>$1</code>');
            return `<th>${processedCell}</th>`;
          });
        
        tableHtml += `<thead><tr>${headerCells.join('')}</tr></thead>`;
        
        // Skip separator row (second line) and process data rows
        const dataRows = lines.slice(2).map(line => {
          const cells = line.split('|')
            .map(cell => cell.trim())
            .filter(cell => cell.length > 0)
            .map(cell => {
              const processedCell = cell
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/\*(.*?)\*/g, '<em>$1</em>')
                .replace(/`([^`]+)`/g, '<code>$1</code>');
              return `<td>${processedCell}</td>`;
            });
          return `<tr>${cells.join('')}</tr>`;
        });
        
        tableHtml += `<tbody>${dataRows.join('')}</tbody></table></div>`;
        return tableHtml;
      }
    );
    
    // Process code blocks
    processedContent = processedContent.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, language, code) => {
      const lang = language || 'text';
      return `<div class="code-block">
        <div class="code-header">
          <span class="language-label">${lang}</span>
        </div>
        <pre><code>${code.trim()}</code></pre>
      </div>`;
    });
    
    // Process headers
    processedContent = processedContent
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^#### (.*$)/gm, '<h4>$1</h4>');
    
    // Process text formatting
    processedContent = processedContent
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
    
    // Process images
    processedContent = processedContent.replace(/!\[(.*?)\]\((.*?)\)/g, '<img src="$2" alt="$1" class="article-image" />');
    
    // Process links
    processedContent = processedContent.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="article-link">$1</a>');
    
    // Process lists
    processedContent = processedContent.replace(/^- (.*$)/gm, '<li>$1</li>');
    
    // Process paragraphs
    processedContent = processedContent
      .split('\n\n')
      .map(paragraph => {
        paragraph = paragraph.trim();
        if (!paragraph) return '';
        
        // Skip if already processed (contains HTML tags)
        if (paragraph.includes('<')) return paragraph;
        
        return `<p>${paragraph}</p>`;
      })
      .join('\n');
    
    // Clean up list formatting
    processedContent = processedContent.replace(/(<li>.*?<\/li>)/gs, (match) => {
      return `<ul>${match}</ul>`;
    });
    
    return processedContent;
  };

  if (selectedArticle && currentArticle) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background relative overflow-hidden">
        {/* Background Elements - mesmos da página principal */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        </div>
        
        <Navigation />
        
        <div className="container mx-auto px-4 py-24 relative z-10">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSelectedArticle(null)}
                className="flex items-center text-primary hover:text-primary/80 transition-colors glass-effect px-4 py-2 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back to Articles
              </button>
              <span className="text-foreground/50">|</span>
              <button
                onClick={() => window.location.href = '/'}
                className="text-foreground/80 hover:text-primary transition-colors glass-effect px-4 py-2 rounded-lg"
              >
                Home
              </button>
            </div>
          </div>

          <article className="max-w-4xl mx-auto glass-effect rounded-xl p-8 border border-border/20">
            <header className="mb-8">
              <div className="flex items-center text-foreground/70 text-sm mb-4">
                <Calendar className="w-4 h-4 mr-2" />
                <span>{new Date(currentArticle.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
                <Clock className="w-4 h-4 ml-4 mr-2" />
                <span>{currentArticle.readTime}</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                {currentArticle.title}
              </h1>

              {currentArticle.subtitle && (
                <p className="text-xl text-foreground/80 mb-6 leading-relaxed">
                  {currentArticle.subtitle}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mb-6">
                {currentArticle.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full border border-primary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            <div 
              className="article-content"
              dangerouslySetInnerHTML={{ 
                __html: processMarkdownContent(currentArticle.content) 
              }}
            />
          </article>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/5 to-background relative overflow-hidden">
      {/* Background Elements - mesmos da página principal */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-accent/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-3/4 left-1/2 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <Navigation />
      
      <div className="container mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Articles & <span className="gradient-text">Insights</span>
          </h1>
          <p className="text-xl text-foreground/80 max-w-3xl mx-auto">
            Sharing knowledge and insights about AI, Machine Learning, and the future of technology.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Latest Articles</h2>
          <div className="grid gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="glass-effect rounded-xl p-8 hover-glow transition-all duration-300 cursor-pointer border border-border/20"
                onClick={() => setSelectedArticle(article.id)}
              >
                <div className="flex items-center text-foreground/70 text-sm mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(article.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                  <Clock className="w-4 h-4 ml-4 mr-2" />
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-2xl font-bold text-primary mb-2 hover:text-primary/80 transition-colors">
                  {article.title}
                </h3>

                {article.subtitle && (
                  <p className="text-lg text-foreground/80 mb-4">
                    {article.subtitle}
                  </p>
                )}

                <p className="text-foreground/70 mb-6 leading-relaxed">
                  {article.excerpt}
                </p>

                {/* Article preview image */}
                <div className="mb-6">
                  <img
                    src="/images/articles/transformers/bank-roundtable.png"
                    alt="AI Roundtable Discussion"
                    className="w-full h-48 object-cover rounded-lg border border-border/20"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-primary/20 text-primary text-sm rounded-full border border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Articles;