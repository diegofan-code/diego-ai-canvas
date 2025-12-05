import React from 'react';
import '../styles/highlight.css';

// Custom Table Component
const Table: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="overflow-x-auto my-6">
      <table className="mdx-table">
        {children}
      </table>
    </div>
  );
};

// Custom Code Block Component
const CodeBlock: React.FC<{ 
  children: React.ReactNode; 
  className?: string;
  'data-language'?: string;
}> = ({ children, className, 'data-language': dataLanguage }) => {
  // Extract language from className (e.g., "language-javascript" -> "javascript")
  const language = className?.replace('language-', '') || dataLanguage || 'text';
  
  return (
    <div className="code-block">
      <pre className={className}>
        <code>{children}</code>
      </pre>
      {language !== 'text' && (
        <span className="language-label">{language}</span>
      )}
    </div>
  );
};

// Custom Inline Code Component
const InlineCode: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <code>{children}</code>;
};

// Custom Heading Components with auto-generated IDs
const createHeading = (level: number) => {
  const HeadingComponent: React.FC<{ children: React.ReactNode; id?: string }> = ({ 
    children, 
    id 
  }) => {
    const Tag = `h${level}` as keyof JSX.IntrinsicElements;
    
    // Generate ID from text content if not provided
    const generateId = (text: string) => {
      return text
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .trim();
    };
    
    const headingId = id || (typeof children === 'string' ? generateId(children) : undefined);
    
    return (
      <Tag id={headingId} className="scroll-mt-20">
        {headingId && (
          <a 
            href={`#${headingId}`} 
            className="anchor-link opacity-0 hover:opacity-100 transition-opacity"
            aria-label={`Link to ${children}`}
          >
            #
          </a>
        )}
        {children}
      </Tag>
    );
  };
  
  HeadingComponent.displayName = `Heading${level}`;
  return HeadingComponent;
};

// Custom Blockquote Component
const Blockquote: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <blockquote className="border-l-4 border-blue-500 pl-4 py-2 my-4 bg-blue-50 dark:bg-blue-900/20 italic">
      {children}
    </blockquote>
  );
};

// Custom Link Component
const Link: React.FC<{ 
  href?: string; 
  children: React.ReactNode;
  target?: string;
  rel?: string;
}> = ({ href, children, target, rel }) => {
  const isExternal = href?.startsWith('http');
  
  return (
    <a 
      href={href}
      target={target || (isExternal ? '_blank' : undefined)}
      rel={rel || (isExternal ? 'noopener noreferrer' : undefined)}
      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline transition-colors"
    >
      {children}
    </a>
  );
};

// Custom List Components
const UnorderedList: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <ul className="list-disc list-inside my-4 space-y-2">{children}</ul>;
};

const OrderedList: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <ol className="list-decimal list-inside my-4 space-y-2">{children}</ol>;
};

const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <li className="ml-4">{children}</li>;
};

// Custom Paragraph Component
const Paragraph: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <p className="my-4 leading-relaxed">{children}</p>;
};

// Custom Image Component
const Image: React.FC<{ 
  src?: string; 
  alt?: string; 
  title?: string;
  width?: number;
  height?: number;
}> = ({ src, alt, title, width, height }) => {
  return (
    <figure className="my-6">
      <img 
        src={src} 
        alt={alt} 
        title={title}
        width={width}
        height={height}
        className="max-w-full h-auto rounded-lg shadow-md mx-auto"
        loading="lazy"
      />
      {alt && (
        <figcaption className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">
          {alt}
        </figcaption>
      )}
    </figure>
  );
};

// Custom Horizontal Rule
const HorizontalRule: React.FC = () => {
  return <hr className="my-8 border-gray-300 dark:border-gray-600" />;
};

// Export all components for MDX
export const MDXComponents = {
  // Typography
  h1: createHeading(1),
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),
  h5: createHeading(5),
  h6: createHeading(6),
  p: Paragraph,
  blockquote: Blockquote,
  
  // Lists
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  
  // Links and Media
  a: Link,
  img: Image,
  
  // Code
  pre: CodeBlock,
  code: InlineCode,
  
  // Table
  table: Table,
  
  // Other
  hr: HorizontalRule,
  
  // Wrapper component for the entire MDX content
  wrapper: ({ children }: { children: React.ReactNode }) => (
    <article className="prose prose-lg dark:prose-invert max-w-none">
      {children}
    </article>
  ),
};

export default MDXComponents;