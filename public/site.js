// The small things on the page that react: the Sunken Quay, the folk and the map. Nothing is stored or sent.
const $ = id => document.getElementById(id);

/* The Sunken Quay (chapter 1). The deck is the one every new hero starts with. */
const WAYS = [
  { skill: 'Persuasion', has: 2, ok: 'He laughs despite himself and lets you through.', fail: '“Nice try.” He cracks his knuckles.' },
  { skill: 'Intimidation', has: 1, ok: 'He swallows and suddenly finds his boots very interesting.', fail: 'He does not care for that at all.' },
  { skill: 'Stealth', has: 3, ok: 'You slip in through a melt-hole. Inside, you hear Mira say she wears “the blue stone” at her throat.', fail: 'You knock over an empty barrel. It booms through the whole quay.' }
];
const NEEDS = 3;
const DECK = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, -1, -1, -1, -1, -1, -2, 2, 'miss', 'double'];
const KIND = c => typeof c === 'string' ? c : c > 0 ? 'up' : c < 0 ? 'down' : '';
const FACE = c => c === 'miss' ? '✕' : c === 'double' ? '×2' : (c < 0 ? '−' : '+') + Math.abs(c);
const ways = [...document.querySelectorAll('[data-way]')];
const scene = $('scene').innerHTML;
let way = null, won = false;

const see = (el, block) => { const b = el.getBoundingClientRect(); if (b.top < 0 || b.bottom > innerHeight) el.scrollIntoView({ block }); };

// The skill, a card you still have to draw, and the difficulty.
function choose(i) {
  way = WAYS[i];
  ways.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  $('testOf').textContent = 'Test of';
  $('testName').textContent = way.skill;
  $('mine').className = 'shield big ' + way.skill.toLowerCase();
  $('mine').querySelector('b').textContent = way.has;
  $('mineName').textContent = 'Your ' + way.skill;
  $('hint').textContent = 'Tap the card to draw from your Fate Deck.';
  fresh();
  $('card').disabled = false;
  see($('test'), 'end');
  $('card').focus({ preventScroll: true });
}
function fresh() {
  $('card').classList.remove('on');
  $('card').disabled = true;
  $('hint').hidden = false;
  $('result').hidden = $('continue').hidden = true;
}

function draw() {
  const c = DECK[Math.floor(Math.random() * DECK.length)];
  const total = c === 'miss' ? null : c === 'double' ? way.has * 2 : way.has + c;
  won = total !== null && total >= NEEDS;
  $('value').textContent = FACE(c);
  $('face').className = 'face front ' + KIND(c);
  $('card').classList.add('on');
  $('card').disabled = true;
  const [sum, against] = $('total').children, text = $('verdict').querySelector('span');
  sum.textContent = total === null ? 'Miss' : `${way.has} ${c === 'double' ? '×2' : (c < 0 ? '− ' : '+ ') + Math.abs(c)} = ${total}`;
  against.textContent = `${won ? '≥' : '<'} ${NEEDS}`;
  text.textContent = won ? 'Success' : 'Failure';
  $('verdict').className = 'chip ' + (won ? 'good' : 'bad');
  $('tick').setAttribute('d', won ? 'M5 12.5 10 17 19 7' : 'M5 12h14');
  $('note').textContent = typeof c === 'string' ? 'The deck is reshuffled after this check.' : FACE(c) + ' goes to the discard pile.';
  $('hint').hidden = true;
  $('result').hidden = $('continue').hidden = false;
  see($('test'), 'end');
  $('continue').focus({ preventScroll: true });
}

// Back in the story: read how it went, and try something else if you like.
function goOn() {
  $('scene').textContent = won ? way.ok : way.fail;
  ways.forEach(b => { b.hidden = true; });
  $('back').hidden = false;
  rest('Try another way to draw a new card.');
  see($('moment'), 'center');
  $('back').focus({ preventScroll: true });
}
function again() {
  $('scene').innerHTML = scene;
  ways.forEach(b => { b.hidden = false; b.setAttribute('aria-pressed', false); });
  $('back').hidden = true;
  rest('Every test draws a card from your own deck. Choose what you do.');
  ways[0].focus({ preventScroll: true });
}
// No test at the moment: the deck lies ready.
function rest(hint) {
  $('testOf').textContent = 'Your fate';
  $('testName').textContent = 'The Fate Deck';
  $('mine').className = 'shield big';
  $('mine').querySelector('b').textContent = '?';
  $('mineName').textContent = 'Your skill';
  $('hint').textContent = hint;
  fresh();
}

ways.forEach((b, i) => { b.onclick = () => choose(i); });
$('card').onclick = draw;
$('continue').onclick = goOn;
$('back').onclick = again;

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
