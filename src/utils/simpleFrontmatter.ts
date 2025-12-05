export interface ParsedContent {
  data: Record<string, any>;
  content: string;
}

export const parseFrontmatter = (fileContent: string): ParsedContent => {
  // Check if content starts with frontmatter
  if (!fileContent.startsWith('---')) {
    return {
      data: {},
      content: fileContent
    };
  }

  // Find the end of frontmatter
  const lines = fileContent.split('\n');
  let frontmatterEnd = -1;
  
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '---') {
      frontmatterEnd = i;
      break;
    }
  }

  if (frontmatterEnd === -1) {
    return {
      data: {},
      content: fileContent
    };
  }

  // Extract frontmatter and content
  const frontmatterLines = lines.slice(1, frontmatterEnd);
  const contentLines = lines.slice(frontmatterEnd + 1);
  
  // Parse frontmatter (simple YAML-like parsing)
  const data: Record<string, any> = {};
  
  for (const line of frontmatterLines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    
    const colonIndex = trimmed.indexOf(':');
    if (colonIndex === -1) continue;
    
    const key = trimmed.substring(0, colonIndex).trim();
    let value: any = trimmed.substring(colonIndex + 1).trim();
    
    // Remove quotes
    if ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    
    // Parse arrays (simple format: ["item1", "item2"])
    if (value.startsWith('[') && value.endsWith(']')) {
      try {
        value = JSON.parse(value);
      } catch {
        // If JSON parsing fails, keep as string
      }
    }
    
    // Parse booleans
    if (value === 'true') value = true;
    if (value === 'false') value = false;
    
    data[key] = value;
  }

  return {
    data,
    content: contentLines.join('\n').trim()
  };
};