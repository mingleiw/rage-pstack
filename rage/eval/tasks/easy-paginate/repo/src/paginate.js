// Returns one page of items. Pages are 1-based.
export function paginate(items, page, size) {
  const pages = Math.floor(items.length / size);
  const start = page * size;
  return { items: items.slice(start, start + size), page, pages, hasNext: page < pages };
}
