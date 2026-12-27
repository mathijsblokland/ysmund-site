// The small things on the page that react: the Sunken Quay, the folk and the map. Nothing is stored or sent.
const $ = id => document.getElementById(id);

/* The Sunken Quay (chapter 1). The deck is the one every new hero starts with. */
const WAYS = [
  { skill: 'Persuasion', has: 2, ok: 'He laughs despite himself and lets you through.', fail: '“Nice try.” He cracks his knuckles.' },
  { skill: 'Intimidation', has: 1, ok: 'He swallows and suddenly finds his boots very interesting.', fail: 'He does not care for that at all.' },
  { skill: 'Stealth', has: 3, ok: 'You slip in through a melt-hole.', fail: 'You knock over an empty barrel. It booms through the whole quay.' }
];
const NEEDS = 3;
const DECK = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -2, 2, 'miss', 'double'];
const sign = n => (n < 0 ? '−' : '+') + Math.abs(n);
const start = $('result').innerHTML;
let way = null;

function choose(i) {
  way = WAYS[i];
  document.querySelectorAll('.choice').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('testOf').textContent = 'Test of';
  $('testName').textContent = way.skill;
  $('mine').textContent = way.has;
  $('mine').className = 'shield big ' + way.skill.toLowerCase();
  $('card').classList.remove('on');
  $('card').disabled = false;
  $('again').hidden = true;
  $('result').innerHTML = '<p>Tap the card to draw from your Fate Deck.</p>';
  const box = $('test').getBoundingClientRect();
  if (box.bottom > innerHeight || box.top < 0) $('test').scrollIntoView({ block: 'nearest' });
  $('card').focus({ preventScroll: true });
}

function draw() {
  const c = DECK[Math.floor(Math.random() * DECK.length)];
  const total = c === 'miss' ? 0 : c === 'double' ? way.has * 2 : way.has + c;
  const ok = total >= NEEDS;
  $('face').textContent = c === 'miss' ? '✕' : c === 'double' ? '×2' : sign(c);
  $('face').className = 'face front ' + (typeof c === 'string' ? c : c > 0 ? 'up' : c < 0 ? 'down' : '');
  $('card').classList.add('on');
  $('card').disabled = true;
  $('result').innerHTML = `<b class="${ok ? 'good' : 'bad'}"></b><p></p>`;
  $('result').firstChild.textContent = c === 'miss' ? 'A miss always fails' : `${total} against ${NEEDS}: ${ok ? 'success' : 'not enough'}`;
  $('result').lastChild.textContent = ok ? way.ok : way.fail;
  $('again').hidden = false;
}

function again() {
  document.querySelectorAll('.choice').forEach(b => b.setAttribute('aria-pressed', false));
  $('testOf').textContent = 'Your Fate Deck';
  $('testName').textContent = 'No dice';
  $('mine').textContent = '?';
  $('mine').className = 'shield big';
  $('card').classList.remove('on');
  $('again').hidden = true;
  $('result').innerHTML = start;
  document.querySelector('.choice').focus({ preventScroll: true });
  const top = $('choices').getBoundingClientRect().top;
  if (top < 0) $('choices').scrollIntoView({ block: 'center' });
}

document.querySelectorAll('.choice').forEach((b, i) => { b.onclick = () => choose(i); });
$('card').onclick = draw;
$('again').onclick = again;

/* Buttons of which one is chosen. */
function pickOne(buttons, show) {
  buttons.forEach((b, i) => {
    b.onclick = () => { buttons.forEach(x => x.setAttribute('aria-pressed', x === b)); show(i); };
  });
}

const FOLK = [
  ['The Northfolk built Ysmund, its harbour and its beacon. They are stubborn, practical people who mend nets in a gale.', 'Nobody distrusts you for your face. Doors that close to strangers open a little easier.'],
  ['An old people, tall and fine-boned, who read the ice and the northern lights the way others read letters.', 'You can greet the clans of Hvitmark in their old tongue. In Ysmund you are traded with, and watched.'],
  ['Cat-folk who follow the trade roads and never stay anywhere for long. Charming, curious and very good with a coin purse.', 'Merchants hear you out. They count their spoons afterwards.'],
  ['Calm marsh-dwellers from the fens of Croakwater, with a humour so dry that most people miss it.', 'Where others see a frozen stream, you see a way in: swim beneath the ice.'],
  ['Broad, scaled folk from the mountain holds, with ember in their blood. They keep their oaths and do not forget an insult.', 'People back down for you. You can break up a fight with a look.']
];
pickOne([...$('folk').children], i => { [$('lore').textContent, $('tale').textContent] = FOLK[i]; });

const PLACES = [
  ['ysmund', 'Ysmund', 'Frozen quays, crooked houses and the beacon on its cliff. Home, for now.'],
  ['camp', 'Hvitmark', 'Tents of whalebone and hide on the white plain. The clans trade, and watch.'],
  ['greyhold', 'Greyhold', 'Stone houses stacked up a grey mountainside, forges burning day and night.'],
  ['saltmere', 'Saltmere', 'Colourful merchant houses, striped sails and an abbey full of old star-charts.'],
  ['ruin', 'The Drowned Spire', 'A half-sunken stone tower on a sea stack, reached only at low tide. Built by the same hands as the beacon?']
];
pickOne([...document.querySelectorAll('.pin')], i => {
  const [id, name, text] = PLACES[i];
  $('placeArt').src = `/images/place_${id}.webp`;
  $('placeName').textContent = name;
  $('placeText').textContent = text;
});
