const featuredEntriesList = document.querySelector<HTMLElement>('#featured-entries-list');

const featuredEntriesLimit = 3;

const renderFeaturedEntries = () => {
  // Webflow leaves the list out of the page when no entry is featured
  if (!featuredEntriesList) return;

  const featuredEntries = Array.from(featuredEntriesList.children) as HTMLElement[];

  // Hide all entries initially
  featuredEntries.forEach((entry) => {
    entry.style.display = 'none';
  });

  // Get random indices. Never ask for more than exist, or the loop cannot end.
  const limit = Math.min(featuredEntriesLimit, featuredEntries.length);
  const indices = new Set<number>();
  while (indices.size < limit) {
    indices.add(Math.floor(Math.random() * featuredEntries.length));
  }

  // Show only the randomly selected entries
  Array.from(indices).forEach((index) => {
    featuredEntries[index].style.display = 'block';
  });
};

const initFeaturedEntriesLimit = () => {
  renderFeaturedEntries();
};

export { initFeaturedEntriesLimit };
