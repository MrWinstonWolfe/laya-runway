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
    { id: 'acc', name: 'Extras', icon: '👑' },
    { id: 'pet', name: 'Pets', icon: '🐶' }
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

  add('hair', 'hair', 'hair-afro', 'Afro', '#2b2b35', 'disco fun cool');
  add('hair', 'hair', 'hair-topbun', 'Top bun', '#5b3a24', 'dance fancy sporty');
  add('hair', 'hair', 'hair-twin', 'Twin tails', '#d9472f', 'fun candy party');
  add('hair', 'hair', 'hair-sidebraid', 'Side braid', '#a5642f', 'cowboy flower dance');
  add('hair', 'hair', 'hair-lob', 'Wavy lob', '#f2cc6b', 'summer disco');
  add('hair', 'hair', 'hair-straight', 'Straight + fringe', '#2b2b35', 'spooky rock cool');
  add('hair', 'hair', 'hair-bow', 'Bow style', '#5b3a24', 'party candy dance royal');
  add('hair', 'hair', 'hair-spikes', 'Spikes', '#38bdd1', 'rock hero pirate', 40);
  add('hair', 'hair', 'hair-rainbow', 'Rainbow', '#ff7ac0', 'candy party fairy', 65);
  add('top', 'top', 'top-hoodie', 'Hoodie', '#8b5cf6', 'cozy sporty rain sleep');
  add('top', 'top', 'top-stripes', 'Stripy top', '#e8323f', 'pirate beach candy');
  add('top', 'top', 'top-crop', 'Crop top', '#ff5fa2', 'disco summer dance party');
  add('top', 'top', 'top-hero', 'Hero top', '#3d8bfd', 'hero sporty space');
  add('top', 'top', 'top-pirate', 'Pirate shirt', '#ffffff', 'pirate spooky');
  add('top', 'top', 'top-cowboy', 'Check shirt', '#e8323f', 'cowboy warm');
  add('bottom', 'bottom', 'bot-leggings', 'Leggings', '#2b2b35', 'dance sporty spooky hero');
  add('bottom', 'bottom', 'bot-longskirt', 'Long skirt', '#52c46b', 'flower fancy cowboy');
  add('bottom', 'bottom', 'bot-cargo', 'Cargo trousers', '#52c46b', 'pirate cool rain');
  add('bottom', 'bottom', 'bot-denim', 'Denim skirt', '#3d8bfd', 'cowboy summer');
  add('bottom', 'bottom', 'bot-flares', 'Disco flares', '#ffd23f', 'disco rock party');
  add('dress', 'dress', 'dress-rainbow', 'Rainbow dress', '#ff5fa2', 'candy party fun');
  add('dress', 'dress', 'dress-princess', 'Princess dress', '#ff5fa2', 'royal fancy fairy');
  add('dress', 'dress', 'dress-ballet', 'Ballerina', '#ff9ecb', 'dance fancy fairy');
  add('dress', 'dress', 'dress-pumpkin', 'Pumpkin dress', '#ff9138', 'spooky fun');
  add('dress', 'dress', 'dress-candy', 'Sweetie dress', '#ff5fa2', 'candy party');
  add('dress', 'dress', 'dress-hero', 'Superhero suit', '#e8323f', 'hero space');
  add('dress', 'dress', 'dress-disco', 'Disco jumpsuit', '#8b5cf6', 'disco sparkly rock');
  add('dress', 'dress', 'dress-coat', 'Winter coat', '#3d8bfd', 'warm cozy rain');
  add('dress', 'dress', 'dress-tropical', 'Island dress', '#2fc4c9', 'beach summer flower');
  add('dress', 'dress', 'dress-witch', 'Witch dress', '#2b2b35', 'spooky');
  add('dress', 'dress', 'dress-cowgirl', 'Cowgirl dress', '#8a5a3b', 'cowboy', 30);
  add('dress', 'dress', 'dress-phoenix', 'Flame gown', '#e8323f', 'fancy royal sparkly', 80);
  add('shoes', 'shoes', 'shoe-skates', 'Roller skates', '#ff5fa2', 'disco fun sporty');
  add('shoes', 'shoes', 'shoe-cowboy', 'Cowboy boots', '#8a5a3b', 'cowboy');
  add('shoes', 'shoes', 'shoe-ballet', 'Ballet shoes', '#ff9ecb', 'dance fairy');
  add('shoes', 'shoes', 'shoe-wellies', 'Wellies', '#ffd23f', 'rain pirate');
  add('shoes', 'shoes', 'shoe-platform', 'Platforms', '#8b5cf6', 'disco rock candy');
  add('shoes', 'shoes', 'shoe-pirate', 'Buckle boots', '#2b2b35', 'pirate spooky hero');
  add('acc', 'head', 'head-bow', 'Big bow', '#ff5fa2', 'party dance candy');
  add('acc', 'head', 'head-catears', 'Cat ears', '#2b2b35', 'spooky fun');
  add('acc', 'head', 'head-unicorn', 'Unicorn band', '#ffd23f', 'candy fairy party');
  add('acc', 'head', 'head-witch', 'Witch hat', '#2b2b35', 'spooky');
  add('acc', 'head', 'head-cowboy', 'Cowboy hat', '#8a5a3b', 'cowboy');
  add('acc', 'head', 'head-pirate', 'Pirate hat', '#2b2b35', 'pirate');
  add('acc', 'face', 'face-hearts', 'Heart glasses', '#ff5fa2', 'disco candy summer');
  add('acc', 'face', 'face-hero', 'Hero mask', '#e8323f', 'hero');
  add('acc', 'neck', 'neck-heart', 'Heart necklace', '#e8323f', 'party fancy dance');
  add('acc', 'neck', 'neck-lei', 'Flower lei', '#ff5fa2', 'beach flower summer');
  add('acc', 'hand', 'hand-bag', 'Handbag', '#ff5fa2', 'fancy disco cool');
  add('acc', 'hand', 'hand-icecream', 'Ice cream', '#ff9ecb', 'summer candy beach');
  add('acc', 'hand', 'hand-bouquet', 'Bouquet', '#ff5fa2', 'flower dance royal');
  add('acc', 'hand', 'hand-mic', 'Microphone', '#8b5cf6', 'rock disco party');
  add('acc', 'hand', 'hand-lolly', 'Lollipop', '#ff5fa2', 'candy fun');
  add('acc', 'hand', 'hand-spyglass', 'Telescope', '#ffd23f', 'pirate space');
  add('acc', 'back', 'back-backpack', 'Backpack', '#3d8bfd', 'sporty cowboy rain');
  add('acc', 'back', 'back-butterfly', 'Butterfly wings', '#ff5fa2', 'fairy candy dance', 55);
  add('pet', 'pet', 'pet-puppy', 'Puppy', '#8a5a3b', 'fun sporty cowboy');
  add('pet', 'pet', 'pet-kitten', 'Kitten', '#ff9138', 'cozy spooky sleep');
  add('pet', 'pet', 'pet-bunny', 'Bunny', '#ffffff', 'flower fairy candy');
  add('pet', 'pet', 'pet-penguin', 'Penguin', '#2b2b35', 'warm ocean');
  add('pet', 'pet', 'pet-parrot', 'Parrot', '#e8323f', 'pirate beach summer');
  add('pet', 'pet', 'pet-turtle', 'Turtle', '#52c46b', 'ocean beach');
  add('pet', 'pet', 'pet-fish', 'Goldfish', '#ff9138', 'ocean');
  add('pet', 'pet', 'pet-hamster', 'Hamster', '#ffd23f', 'cozy fun');
  add('pet', 'pet', 'pet-panda', 'Panda', '#ffffff', 'dance cool');
  add('pet', 'pet', 'pet-fox', 'Fox', '#ff9138', 'flower cool', 20);
  add('pet', 'pet', 'pet-unicorn', 'Unicorn', '#ffffff', 'candy fairy royal sparkly', 50);
  add('pet', 'pet', 'pet-dragon', 'Baby dragon', '#8b5cf6', 'space hero royal', 70);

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
    theme('fairy', 'Fairy Forest', '🧚', 'fairy flower', ['#52c46b', '#ff5fa2', '#8b5cf6', '#2fc4c9', '#ffd23f'], 'Magic and petals'),
    theme('superhero', 'Superhero', '⚡', 'hero', ['#e8323f', '#3d8bfd', '#ffd23f', '#2b2b35', '#8b5cf6'], 'Bold hero colours'),
    theme('spooky', 'Spooky Party', '🎃', 'spooky', ['#ff9138', '#2b2b35', '#8b5cf6', '#52c46b', '#ffffff'], 'Orange, black and purple'),
    theme('disco', 'Disco Night', '💿', 'disco', ['#8b5cf6', '#ff5fa2', '#ffd23f', '#2fc4c9', '#b9c1cf'], 'Shiny and bright'),
    theme('candy', 'Candy Land', '🍭', 'candy', ['#ff5fa2', '#2fc4c9', '#ffd23f', '#ffffff', '#8b5cf6'], 'Sweet colours'),
    theme('pirate', 'Pirate Adventure', '⚓', 'pirate', ['#2b2b35', '#e8323f', '#ffffff', '#8a5a3b', '#ffd23f'], 'Ship-shape colours'),
    theme('cowboy', 'Wild West', '🤠', 'cowboy', ['#8a5a3b', '#e8323f', '#3d8bfd', '#ffd23f', '#ffffff'], 'Yee-haw colours'),
    theme('ballet', 'Ballet Show', '🎀', 'dance', ['#ff5fa2', '#ffffff', '#8b5cf6', '#2b2b35', '#2fc4c9'], 'Graceful and soft')
  ];

  var api = { SKINS: SKINS, EYES: EYES, COLORS: COLORS, HAIR_COLORS: HAIR_COLORS, CATS: CATS, ITEMS: ITEMS, THEMES: THEMES };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_DATA = api;
})(this);
