export function validateContent({ profile, projects, categories, awards, profileAnswers }) {
  const ids = new Set();
  const categoryIds = new Set(categories.map(category => category.id));
  if (!/^https:\/\//.test(profile.url)) throw new Error('The production URL must use HTTPS.');
  for (const project of projects) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.id) || ids.has(project.id)) throw new Error(`Invalid or duplicate project ID: ${project.id}`);
    ids.add(project.id);
    if (!categoryIds.has(project.category) || project.category === 'all') throw new Error(`Unknown project category: ${project.category}`);
    const required = ['title', 'summary', 'role', ...(project.featured ? ['challenge', 'outcome', 'discussion'] : [])];
    for (const key of required) {
      if (typeof project[key] !== 'string' || !project[key].trim()) throw new Error(`${project.id} is missing ${key}.`);
    }
    if (project.featured && !project.contributions?.length) throw new Error(`${project.id} needs at least one contribution.`);
    for (const link of project.links) {
      const url = new URL(link.url);
      if (url.protocol !== 'https:') throw new Error(`Only HTTPS evidence links are allowed: ${project.id}`);
    }
  }
  for (const award of awards) {
    if (award.photo && (!/^\/assets\/[a-z0-9-]+\.(webp|png|jpe?g)$/.test(award.photo) || !award.photoAlt)) throw new Error('Award photos require a local asset and descriptive alt text.');
    if (award.source && new URL(award.source).protocol !== 'https:') throw new Error('Award source links must use HTTPS.');
  }
  const answerIds = new Set();
  for (const answer of profileAnswers) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(answer.id) || answerIds.has(answer.id)) throw new Error(`Invalid or duplicate profile answer ID: ${answer.id}`);
    answerIds.add(answer.id);
    if (!answer.question?.trim() || !answer.answer?.trim() || !answer.links.length) throw new Error(`Profile answer ${answer.id} needs a question, answer, and source.`);
    for (const link of answer.links) {
      if (new URL(link.url).protocol !== 'https:') throw new Error('Profile source links must use HTTPS.');
    }
  }
  const publicText = JSON.stringify({ profile, projects, awards, profileAnswers });
  if (/\b[A-Z][A-Z0-9_]*(?:BASE_URL|API_KEY|ACCESS_TOKEN|PASSWORD)\b|https?:\/\/(?:[\w-]+\.)+(?:internal|corp)\b/.test(publicText)) {
    throw new Error('Public content contains an internal configuration or implementation identifier. Remove it before building.');
  }
}
