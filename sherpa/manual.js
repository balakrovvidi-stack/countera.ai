(() => {
  const search = document.getElementById('search');
  const articles = Array.from(document.querySelectorAll('article'));
  const modules = Array.from(document.querySelectorAll('.module'));
  const links = Array.from(document.querySelectorAll('nav a'));
  const results = document.getElementById('results');
  const empty = document.getElementById('empty');
  const print = document.getElementById('print');
  const normalize = (value) => value.toLocaleLowerCase().normalize('NFKC');
  const filter = () => {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let count = 0;
    articles.forEach((article) => {
      const module = article.closest('.module');
      const content = normalize(`${module.querySelector('h2').textContent} ${article.textContent}`);
      article.hidden = !terms.every((term) => content.includes(term));
      if (!article.hidden) count += 1;
    });
    modules.forEach((module) => {
      module.hidden = !Array.from(module.querySelectorAll('article')).some((article) => !article.hidden);
    });
    links.forEach((link) => {
      link.hidden = document.getElementById(link.hash.slice(1)).hidden;
    });
    empty.hidden = count > 0;
    results.textContent = terms.length ? `${count} of ${articles.length} guides found` : `${articles.length} step-by-step guides`;
  };
  const revealHash = () => {
    let target;
    try {
      target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      return;
    }
    if (!target) return;
    if (target.hidden || target.closest('[hidden]')) {
      search.value = '';
      filter();
    }
    const activeModule = target.closest('.module');
    links.forEach((link) => {
      if (activeModule && link.hash === `#${activeModule.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    target.scrollIntoView();
  };
  search.addEventListener('input', filter);
  document.getElementById('clear').addEventListener('click', () => {
    search.value = '';
    filter();
    search.focus();
  });
  print.hidden = false;
  print.addEventListener('click', () => window.print());
  window.addEventListener('hashchange', revealHash);
  filter();
  if (location.hash) revealHash();
})();
