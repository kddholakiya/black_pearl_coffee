import fs from 'fs';
import path from 'path';

const blogFiles = {
  "1": "the-art-of-espresso.md",
  "2": "exploring-single-origin-coffees.md", 
  "3": "the-black-pearl-story.md"
};

export async function getBlogPostContent(id: string): Promise<string> {
  const fileName = blogFiles[id as keyof typeof blogFiles];
  if (!fileName) {
    throw new Error(`Blog post ${id} not found`);
  }

  const filePath = path.join(process.cwd(), 'src', 'content', 'blog', fileName);
  const fileContent = fs.readFileSync(filePath, 'utf-8');
  
  // Remove frontmatter (everything between --- markers)
  const contentWithoutFrontmatter = fileContent.replace(/^---[\s\S]*?---\n/, '');
  
  return contentWithoutFrontmatter;
}
