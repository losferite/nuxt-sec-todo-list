import fs from 'node:fs/promises';
import path from 'node:path';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { title, content } = body;

  if (!title || !content) {
    throw createError({ statusCode: 400, statusMessage: 'Title and content are required' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-*|-*$/g, '');
  const filePath = path.join(process.cwd(), 'content', `${slug}.md`);

  const markdownContent = `---
title: "${title}"
---

${content}
`;

  try {
    await fs.writeFile(filePath, markdownContent);
    return { message: 'Post created successfully' };
  } catch (error) {
    console.error('Error writing content file:', error);
    throw createError({ statusCode: 500, statusMessage: 'Failed to save content' });
  }
});
