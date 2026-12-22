// Items, colours and themes. Shapes live in art.js, keyed by item id.
(function (root) {
  'use strict';

  var SKINS = ['#ffe0c7', '#f5c6a0', '#e0a579', '#bd7f52', '#8f5a36', '#5e3a24'];
  var EYES = ['#5b3a24', '#2f6fb5', '#3b8a5a', '#2b2b35', '#8a5bb5'];
  var COLORS = ['#ff5fa2', '#e8323f', '#ff9138', '#ffd23f', '#52c46b', '#2fc4c9',
    '#3d8bfd', '#8b5cf6', '#ffffff', '#b9c1cf', '#8a5a3b', '#2b2b35'];
  var HAIR_COLORS = ['#2b2b35', '#5b3a24', '#a5642f', '#f2cc6b', '#d9472f', '#ff7ac0', '#7a5cf0', '#38bdd1'];

  var CATS = [
    { id: 'body', name: 'Me', icon: '🙂' },
    { id: 'hair', name: 'Hair', icon: '💇' },
    { id: 'top', name: 'Tops', icon: '👚' },
    { id: 'bottom', name: 'Bottoms', icon: '👖' },
    { id: 'dress', name: 'Dresses', icon: '👗' },
    { id: 'shoes', name: 'Shoes', icon: '👟' },
    { id: 'acc', name: 'Extras', icon: '👑' }
  ];

  var ITEMS = [];
  // slot is where it is worn; unlock is the total stars needed.
  function add(cat, slot, id, name, color, tags, unlock) {
    ITEMS.push({ id: id, cat: cat, slot: slot, name: name, color: color, tags: tags.split(' '), unlock: unlock || 0 });
  }

  add('hair', 'hair', 'hair-long', 'Long', '#5b3a24', 'fancy flower');
  add('hair', 'hair', 'hair-bob', 'Bob', '#2b2b35', 'cool');
  add('hair', 'hair', 'hair-pony', 'Ponytail', '#a5642f', 'sporty summer');
  add('hair', 'hair', 'hair-buns', 'Space buns', '#2b2b35', 'fun space party');
  add('hair', 'hair', 'hair-curls', 'Curls', '#5b3a24', 'fun party');
  add('hair', 'hair', 'hair-braids', 'Braids', '#f2cc6b', 'flower cozy');
  add('hair', 'hair', 'hair-pixie', 'Short', '#a5642f', 'cool sporty');
  add('hair', 'hair', 'hair-mermaid', 'Sea waves', '#38bdd1', 'ocean fairy', 30);

  add('top', 'top', 'top-tee', 'T-shirt', '#3d8bfd', 'summer sporty');
  add('top', 'top', 'top-sweater', 'Jumper', '#ff9138', 'warm cozy rain');
  add('top', 'top', 'top-star', 'Star top', '#8b5cf6', 'space sparkly party rock');
  add('top', 'top', 'top-tank', 'Vest top', '#2fc4c9', 'beach summer sporty ocean');
  add('top', 'top', 'top-ruffle', 'Frilly top', '#ffffff', 'fancy flower royal fairy');
  add('top', 'top', 'top-pyjama', 'PJ top', '#ff5fa2', 'sleep cozy');
  add('top', 'top', 'top-jacket', 'Biker jacket', '#2b2b35', 'rock cool rain', 15);
  add('top', 'top', 'top-sequin', 'Sequin top', '#ffd23f', 'sparkly party fancy rock', 60);

  add('bottom', 'bottom', 'bot-jeans', 'Jeans', '#3d8bfd', 'cool rock rain warm');
  add('bottom', 'bottom', 'bot-shorts', 'Shorts', '#ffd23f', 'summer beach sporty');
  add('bottom', 'bottom', 'bot-skirt', 'Skirt', '#ff5fa2', 'party flower fun');
  add('bottom', 'bottom', 'bot-tutu', 'Tutu', '#ff5fa2', 'fairy party sparkly');
  add('bottom', 'bottom', 'bot-joggers', 'Joggers', '#b9c1cf', 'sporty cozy warm');
  add('bottom', 'bottom', 'bot-pyjama', 'PJ trousers', '#ff5fa2', 'sleep cozy');
  add('bottom', 'bottom', 'bot-mermaid', 'Mermaid skirt', '#2fc4c9', 'ocean sparkly', 20);

  add('dress', 'dress', 'dress-party', 'Party dress', '#ff5fa2', 'party fun sparkly');
  add('dress', 'dress', 'dress-sun', 'Sun dress', '#ffd23f', 'summer flower beach');
  add('dress', 'dress', 'dress-gown', 'Ball gown', '#8b5cf6', 'royal fancy');
  add('dress', 'dress', 'dress-fairy', 'Petal dress', '#52c46b', 'fairy flower');
  add('dress', 'dress', 'dress-space', 'Space suit', '#b9c1cf', 'space cool');
  add('dress', 'dress', 'dress-wave', 'Ocean gown', '#2fc4c9', 'ocean fancy sparkly', 45);
  add('dress', 'dress', 'dress-galaxy', 'Galaxy gown', '#2b2b35', 'space sparkly fancy royal', 90);

  add('shoes', 'shoes', 'shoe-sneaker', 'Trainers', '#ffffff', 'sporty cool');
  add('shoes', 'shoes', 'shoe-flats', 'Flats', '#ff5fa2', 'party flower fairy');
  add('shoes', 'shoes', 'shoe-boots', 'Boots', '#8a5a3b', 'warm rain rock');
  add('shoes', 'shoes', 'shoe-sandals', 'Sandals', '#ff9138', 'summer beach ocean');
  add('shoes', 'shoes', 'shoe-slippers', 'Slippers', '#ff5fa2', 'sleep cozy');
  add('shoes', 'shoes', 'shoe-heels', 'Sparkle heels', '#ffd23f', 'fancy royal sparkly', 25);

  add('acc', 'head', 'head-crown', 'Tiara', '#ffd23f', 'royal fancy sparkly');
  add('acc', 'head', 'head-party', 'Party hat', '#3d8bfd', 'party fun');
  add('acc', 'head', 'head-beanie', 'Bobble hat', '#e8323f', 'warm cozy');
  add('acc', 'head', 'head-sunhat', 'Sun hat', '#ffd23f', 'summer beach flower');
  add('acc', 'head', 'head-flowers', 'Flower crown', '#ff5fa2', 'flower fairy summer');
  add('acc', 'head', 'head-phones', 'Headphones', '#2b2b35', 'rock cool space', 10);
  add('acc', 'face', 'face-glasses', 'Shades', '#2b2b35', 'cool beach rock summer');
  add('acc', 'face', 'face-mask', 'Sleep mask', '#8b5cf6', 'sleep cozy');
  add('acc', 'neck', 'neck-scarf', 'Scarf', '#3d8bfd', 'warm rain cozy');
  add('acc', 'neck', 'neck-pearls', 'Pearls', '#ffffff', 'fancy royal ocean');
  add('acc', 'hand', 'hand-balloon', 'Balloon', '#e8323f', 'party fun');
  add('acc', 'hand', 'hand-umbrella', 'Umbrella', '#ffd23f', 'rain');
  add('acc', 'hand', 'hand-cocoa', 'Cocoa', '#e8323f', 'warm cozy sleep');
  add('acc', 'hand', 'hand-wand', 'Star wand', '#ffd23f', 'fairy sparkly space');
  add('acc', 'hand', 'hand-teddy', 'Teddy', '#8a5a3b', 'sleep cozy');
  add('acc', 'hand', 'hand-guitar', 'Guitar', '#e8323f', 'rock cool', 35);
  add('acc', 'back', 'back-wings', 'Wings', '#8b5cf6', 'fairy sparkly', 75);
  add('acc', 'back', 'back-cape', 'Cape', '#e8323f', 'royal space', 50);

  function theme(id, name, icon, tags, colors, hint) {
    return { id: id, name: name, icon: icon, tags: tags.split(' '), colors: colors, hint: hint };
  }
  var THEMES = [
    theme('birthday', 'Birthday Party', '🎂', 'party fun', ['#ff5fa2', '#ffd23f', '#8b5cf6', '#3d8bfd', '#e8323f'], 'Bright party colours'),
    theme('mermaid', 'Under the Sea', '🐚', 'ocean sparkly', ['#2fc4c9', '#3d8bfd', '#8b5cf6', '#52c46b', '#ffffff'], 'Sea blues and greens'),
    theme('snow', 'Snow Day', '⛄', 'warm cozy', ['#3d8bfd', '#ffffff', '#e8323f', '#2fc4c9', '#8b5cf6'], 'Wrap up warm'),
    theme('beach', 'Beach Day', '🏖️', 'beach summer', ['#ffd23f', '#ff9138', '#2fc4c9', '#ff5fa2', '#ffffff'], 'Sunny colours'),
    theme('ball', 'Royal Ball', '👑', 'royal fancy', ['#8b5cf6', '#ffd23f', '#e8323f', '#ffffff', '#3d8bfd'], 'Look like royalty'),
    theme('rock', 'Rock Star', '🎸', 'rock cool', ['#2b2b35', '#e8323f', '#8b5cf6', '#b9c1cf', '#ffd23f'], 'Bold and loud'),
    theme('sports', 'Sports Day', '🏅', 'sporty', ['#e8323f', '#3d8bfd', '#52c46b', '#ffd23f', '#ffffff'], 'Ready to run'),
    theme('garden', 'Garden Picnic', '🌷', 'flower summer', ['#ff5fa2', '#52c46b', '#ffd23f', '#ffffff', '#ff9138'], 'Flowery and fresh'),
    theme('space', 'Space Mission', '🚀', 'space', ['#b9c1cf', '#2b2b35', '#8b5cf6', '#ffffff', '#3d8bfd'], 'Out of this world'),
    theme('sleepover', 'Sleepover', '🌙', 'sleep cozy', ['#ff5fa2', '#8b5cf6', '#3d8bfd', '#2fc4c9', '#ffffff'], 'Snuggly things'),
    theme('rain', 'Rainy Walk', '☔', 'rain warm', ['#ffd23f', '#3d8bfd', '#52c46b', '#e8323f', '#2fc4c9'], 'Stay dry'),
    theme('fairy', 'Fairy Forest', '🧚', 'fairy flower', ['#52c46b', '#ff5fa2', '#8b5cf6', '#2fc4c9', '#ffd23f'], 'Magic and petals')
  ];

  var api = { SKINS: SKINS, EYES: EYES, COLORS: COLORS, HAIR_COLORS: HAIR_COLORS, CATS: CATS, ITEMS: ITEMS, THEMES: THEMES };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_DATA = api;
})(this);
