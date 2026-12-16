const select = selector => document.querySelector(selector);
const names = {cat: '三花貓', dog: '流浪犬', wildlife: '野生動物'};
const routes = Object.keys(names);
const pick = list => list[Math.floor(Math.random() * list.length)];
const storageKey = 'nccu-animal-dex.endings.v1';
const collected = new Set();
let games;

function readAlbum() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(ids)) ids.forEach(id => collected.add(id));
  } catch {
    select('#notice').textContent = '無法讀取圖鑑，請確認瀏覽器允許儲存資料。';
  }
}

function collect(id) {
  readAlbum();
  const fresh = !collected.has(id);
  collected.add(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...collected]));
  } catch {
    select('#notice').textContent = '目前只能暫存圖鑑，關閉或重新整理頁面後可能會失去這次的收藏。';
  }
  return fresh;
}

function goHome() {
  screenFor('home');
}

function screenFor(id) {
  document.body.classList.toggle('landing', id === 'home');
  for (const page of document.querySelectorAll('main > section')) {
    page.hidden = page.id !== id;
  }
  select('#back').hidden = id === 'home';
  select('#' + id + ' h1').focus({preventScroll:true});
  window.scrollTo(0, 0);
}

async function loadAndRun(action) {
  const triggers = [select('#start'), select('#book')];
  triggers.forEach(button => button.disabled = true);
  select('#notice').textContent = '';
  try {
    if (!games) {
      const entries = await Promise.all(routes.map(async key => {
        const response = await fetch('./data/' + key + '.json');
        if (!response.ok) throw new Error(key);
        return [key, await response.json()];
      }));
      games = Object.fromEntries(entries);
    }
  } catch {
    select('#notice').textContent = location.protocol === 'file:'
      ? '請透過本機網頁伺服器開啟遊戲。' : '無法載入故事，請再試一次。';
    return;
  } finally {
    triggers.forEach(button => button.disabled = false);
  }
  action();
}

function identityFor(route, id) {
  if (route !== 'wildlife') return {species:route, name:names[route]};
  return {
    species:id.slice(route.length + 1),
    name:games[route].scenes[id].title.replace(/^你是一隻/, '')
  };
}

function scoreText(scene) {
  return typeof scene.score === 'number' ? `幸福指數 ${scene.score} 分` : '';
}

function buttonFor(label, action, style = '') {
  const button = document.createElement('button');
  button.textContent = label;
  button.className = style;
  button.onclick = action;
  return button;
}

function start() {
  const route = pick(routes);
  const game = games[route];
  let identity;
  function showScene(id) {
    const scene = game.scenes[id];
    if (scene.randomNext) return showScene(pick(scene.randomNext));
    identity ??= identityFor(route, id);
    const {species, name} = identity;
    select('#play .picture').innerHTML = illustrate(id, species);
    select('#title').textContent = scene.title;
    select('#story').textContent = scene.text ?? '';
    select('#score').textContent = scoreText(scene);
    const choices = select('#choices');
    choices.replaceChildren();
    if (scene.choices) {
      select('#chapter').textContent = name;
      for (const choice of scene.choices) {
        const style = scene.choices.length === 1 ? 'primary forward' : 'forward';
        choices.append(buttonFor(choice.label, () => showScene(choice.next), style));
      }
    } else {
      const fresh = collect(species + '/' + id);
      select('#chapter').textContent = name + (fresh ? ' ・ 新結局已收錄' : ' ・ 已收藏');
      choices.append(buttonFor('查看結局圖鑑', showAlbum, 'primary forward'), buttonFor('再玩一次', goHome));
    }
    screenFor('play');
  }
  showScene(game.start);
}

function showDetail(id, identity, scene) {
  select('#detail .picture').innerHTML = illustrate(id, identity.species);
  select('#detail small').textContent = [identity.name, scoreText(scene)].filter(Boolean).join(' ・ ');
  select('#detailTitle').textContent = scene.title;
  select('#detail p').textContent = scene.text ?? '';
  select('#detail').showModal();
}

function showAlbum() {
  readAlbum();
  const pages = select('#pages');
  pages.replaceChildren();
  let found = 0, total = 0;
  const sections = [];
  for (const route of routes) {
    const {scenes, start} = games[route];
    const openings = route === 'wildlife' ? scenes[start].randomNext : [start];
    const heading = document.createElement('h2');
    heading.textContent = names[route];
    const grid = document.createElement('div');
    grid.className = 'grid';
    for (const opening of openings) {
      const identity = identityFor(route, opening);
      for (const [id, scene] of Object.entries(scenes)) {
        if (scene.choices || scene.randomNext) continue;
        total++;
        if (collected.has(identity.species + '/' + id)) {
          found++;
          const card = buttonFor('', () => showDetail(id, identity, scene), 'card');
          card.innerHTML = illustrate(id, identity.species);
          const tags = document.createElement('span');
          tags.className = 'card-tags';
          if (typeof scene.score === 'number') {
            const score = document.createElement('span');
            score.className = 'score-tag';
            score.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill="currentColor" d="M12 22C9 19 1 14 1 8C1 2 8 0 12 6C16 0 23 2 23 8C23 14 15 20 12 22Z"/></svg>';
            score.append(String(scene.score));
            score.title = scoreText(scene);
            tags.append(score);
          }
          const tag = document.createElement('span');
          tag.className = 'species-tag';
          tag.textContent = identity.name;
          tags.append(tag);
          card.setAttribute('aria-label', [identity.name, scoreText(scene), scene.title].filter(Boolean).join('，'));
          const label = document.createElement('span');
          label.textContent = scene.title;
          card.prepend(tags);
          card.append(label);
          grid.prepend(card);
        } else {
          const locked = document.createElement('div');
          locked.className = 'locked';
          locked.textContent = '未收錄';
          grid.append(locked);
        }
      }
    }
    sections.push({heading, grid, unlocked: grid.querySelectorAll('.card').length});
  }
  // Keep collected pictures above groups that are still completely locked.
  sections.sort((a,b) => Number(b.unlocked > 0) - Number(a.unlocked > 0));
  for (const {heading, grid} of sections) pages.append(heading, grid);
  select('#count').textContent = `已收藏 ${found} / ${total} 張` + (found ? '' : '，第一張會是哪個故事呢？');
  screenFor('album');
}

select('#cover').innerHTML = illustrate('cover');
select('#start').onclick = () => loadAndRun(start);
select('#book').onclick = () => loadAndRun(showAlbum);
select('#again').onclick = goHome;
select('#back').onclick = goHome;
select('#help').onclick = () => select('#instructions').showModal();
