export function blogArticleUrl(contentPath: string): string {
  return contentPath.replace(/^\/articles(?=\/|$)/, '/article')
}

export function blogContentPath(slug: string | string[]): string {
  return '/articles/' + (Array.isArray(slug) ? slug.join('/') : slug)
}
