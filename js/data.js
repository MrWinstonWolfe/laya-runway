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
    { id: 'world', name: 'World', icon: '🌍' },
    { id: 'shoes', name: 'Shoes', icon: '👟' },
    { id: 'jewel', name: 'Jewels', icon: '💍' },
    { id: 'acc', name: 'Extras', icon: '👑' },
    { id: 'pet', name: 'Pets', icon: '🐶' }
  ];

  var ITEMS = [];
  // slot is where it is worn; unlock is the total stars needed.
  function add(cat, slot, id, name, color, tags, unlock) {
    // Head coverings take clothing colours, not hair colours.
    ITEMS.push({ id: id, cat: cat, slot: slot, name: name, color: color, tags: tags.split(' '), unlock: unlock || 0, cloth: id === 'hair-hijab' || id === 'hair-wrap' });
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
  add('jewel', 'neck', 'neck-pearls', 'Pearls', '#ffffff', 'fancy royal ocean');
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
  add('jewel', 'neck', 'neck-heart', 'Heart necklace', '#e8323f', 'party fancy dance');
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

  add('dress', 'dress', 'dress-dots', 'Polka dot dress', '#e8323f', 'party fun candy');
  add('dress', 'dress', 'dress-hearts', 'Heart dress', '#ff5fa2', 'party candy dance');
  add('dress', 'dress', 'dress-starry', 'Starry night dress', '#2b2b35', 'space sparkly disco');
  add('dress', 'dress', 'dress-daisy', 'Daisy dress', '#52c46b', 'flower summer fairy');
  add('dress', 'dress', 'dress-sailor', 'Sailor dress', '#3d8bfd', 'pirate ocean');
  add('dress', 'dress', 'dress-tiered', 'Ruffle tiers', '#8b5cf6', 'party fancy dance');
  add('dress', 'dress', 'dress-snowqueen', 'Snow queen gown', '#2fc4c9', 'warm royal sparkly', 45);
  add('dress', 'dress', 'dress-redcarpet', 'Red carpet gown', '#e8323f', 'fancy royal sparkly', 25);
  add('dress', 'dress', 'dress-tennis', 'Tennis dress', '#ffffff', 'sporty summer');
  add('dress', 'dress', 'dress-nightie', 'Nightie', '#8b5cf6', 'sleep cozy');
  add('dress', 'dress', 'dress-jumper', 'Jumper dress', '#ff9138', 'warm cozy rain');
  add('dress', 'dress', 'dress-stripy', 'Stripy dress', '#2fc4c9', 'beach candy summer');
  add('dress', 'dress', 'dress-butterfly', 'Butterfly gown', '#ff5fa2', 'fairy fancy flower', 35);
  add('dress', 'dress', 'dress-popstar', 'Pop star dress', '#8b5cf6', 'rock disco sparkly');
  add('dress', 'dress', 'dress-cherry', 'Cherry dress', '#ffffff', 'candy fun summer');
  add('dress', 'dress', 'dress-golden', 'Golden gown', '#ffd23f', 'royal fancy sparkly', 95);
  add('dress', 'dress', 'dress-cowprint', 'Cow print dress', '#ffffff', 'cowboy fun');
  add('dress', 'dress', 'dress-prom', 'Prom dress', '#3d8bfd', 'fancy dance');
  add('dress', 'dress', 'dress-pinafore', 'Pinafore', '#3d8bfd', 'flower cozy');
  add('dress', 'dress', 'dress-mystic', 'Moon gown', '#2b2b35', 'spooky space', 20);
  add('dress', 'dress', 'dress-jungle', 'Explorer dress', '#52c46b', 'cool pirate');
  add('dress', 'dress', 'dress-unicorn', 'Unicorn dream dress', '#ff9ecb', 'candy fairy party', 55);
  add('top', 'top', 'top-heart', 'Heart tee', '#ffffff', 'party candy dance');
  add('top', 'top', 'top-flower', 'Flower blouse', '#ff9ecb', 'flower fairy summer');
  add('top', 'top', 'top-dots', 'Spotty top', '#3d8bfd', 'fun party');
  add('top', 'top', 'top-jersey', 'Team jersey', '#e8323f', 'sporty');
  add('top', 'top', 'top-rainbow', 'Rainbow tee', '#ffffff', 'candy fun disco');
  add('top', 'top', 'top-bolt', 'Lightning top', '#2b2b35', 'hero rock');
  add('top', 'top', 'top-cat', 'Kitty sweater', '#ff9138', 'cozy spooky fun');
  add('top', 'top', 'top-school', 'Smart shirt', '#ffffff', 'fancy cool');
  add('top', 'top', 'top-tiedye', 'Tie-dye tee', '#8b5cf6', 'summer disco beach');
  add('top', 'top', 'top-fluffy', 'Fluffy jumper', '#ff5fa2', 'warm cozy sleep');
  add('top', 'top', 'top-corset', 'Ribbon top', '#8b5cf6', 'royal fancy dance');
  add('top', 'top', 'top-glitter', 'Glitter top', '#2fc4c9', 'sparkly disco ocean', 30);
  add('bottom', 'bottom', 'bot-pleated', 'Pleated skirt', '#e8323f', 'dance fancy');
  add('bottom', 'bottom', 'bot-tiered', 'Ra-ra skirt', '#8b5cf6', 'party disco fun');
  add('bottom', 'bottom', 'bot-hearts', 'Heart shorts', '#ff5fa2', 'candy summer');
  add('bottom', 'bottom', 'bot-striped', 'Stripy trousers', '#e8323f', 'pirate candy');
  add('bottom', 'bottom', 'bot-sparkle', 'Sparkle skirt', '#ffd23f', 'sparkly disco party');
  add('bottom', 'bottom', 'bot-leather', 'Leather skirt', '#2b2b35', 'rock cool');
  add('bottom', 'bottom', 'bot-tiedye', 'Tie-dye leggings', '#2fc4c9', 'beach sporty fun');
  add('bottom', 'bottom', 'bot-trackies', 'Sporty shorts', '#3d8bfd', 'sporty');
  add('shoes', 'shoes', 'shoe-hitop', 'Hi-tops', '#e8323f', 'sporty cool');
  add('shoes', 'shoes', 'shoe-lightup', 'Light-up trainers', '#2b2b35', 'disco fun space');
  add('shoes', 'shoes', 'shoe-maryjane', 'Mary Janes', '#2b2b35', 'fancy dance');
  add('shoes', 'shoes', 'shoe-ankle', 'Ankle boots', '#2b2b35', 'rock cool rain');
  add('shoes', 'shoes', 'shoe-knee', 'Long boots', '#e8323f', 'hero rock warm');
  add('shoes', 'shoes', 'shoe-glitter', 'Glitter boots', '#8b5cf6', 'sparkly disco party');
  add('shoes', 'shoes', 'shoe-flipflop', 'Flip-flops', '#2fc4c9', 'beach summer ocean');
  add('shoes', 'shoes', 'shoe-football', 'Football boots', '#52c46b', 'sporty');
  add('shoes', 'shoes', 'shoe-bunny', 'Bunny slippers', '#ffffff', 'sleep cozy');
  add('shoes', 'shoes', 'shoe-daisy', 'Daisy sandals', '#ff9ecb', 'flower fairy summer');
  add('shoes', 'shoes', 'shoe-wedge', 'Wedges', '#ff9138', 'summer beach');
  add('shoes', 'shoes', 'shoe-loafer', 'Loafers', '#8a5a3b', 'cool fancy');
  add('shoes', 'shoes', 'shoe-rainbow', 'Rainbow trainers', '#ffffff', 'candy fun sporty', 20);
  add('shoes', 'shoes', 'shoe-crystal', 'Crystal slippers', '#bfeaff', 'royal sparkly fancy', 60);
  add('shoes', 'shoes', 'shoe-snow', 'Snow boots', '#ff9ecb', 'warm cozy');
  add('shoes', 'shoes', 'shoe-wing', 'Winged shoes', '#ffd23f', 'fairy hero', 45);
  add('pet', 'pet', 'pet-pony', 'Pony', '#8a5a3b', 'cowboy flower');
  add('pet', 'pet', 'pet-koala', 'Koala', '#b9c1cf', 'cozy sleep');
  add('pet', 'pet', 'pet-duck', 'Duckling', '#ffd23f', 'rain fun');
  add('pet', 'pet', 'pet-frog', 'Frog', '#52c46b', 'rain fairy');
  add('pet', 'pet', 'pet-owl', 'Owl', '#8a5a3b', 'spooky space');
  add('pet', 'pet', 'pet-pig', 'Piglet', '#ff9ecb', 'fun candy');
  add('pet', 'pet', 'pet-monkey', 'Monkey', '#8a5a3b', 'fun sporty');
  add('pet', 'pet', 'pet-lamb', 'Lamb', '#ffffff', 'flower cozy');
  add('pet', 'pet', 'pet-tiger', 'Tiger cub', '#ff9138', 'cool hero', 15);
  add('pet', 'pet', 'pet-hedgehog', 'Hedgehog', '#8a5a3b', 'cozy flower');
  add('pet', 'pet', 'pet-seal', 'Baby seal', '#b9c1cf', 'ocean warm');
  add('pet', 'pet', 'pet-axolotl', 'Axolotl', '#ff9ecb', 'ocean candy', 40);
  add('jewel', 'ears', 'ears-studs', 'Star studs', '#ffd23f', 'sparkly space');
  add('jewel', 'ears', 'ears-hoops', 'Hoops', '#ffd23f', 'disco cool');
  add('jewel', 'ears', 'ears-pearl', 'Pearl earrings', '#ffffff', 'fancy royal ocean');
  add('jewel', 'ears', 'ears-hearts', 'Heart drops', '#e8323f', 'party candy');
  add('jewel', 'ears', 'ears-flower', 'Flower studs', '#ff5fa2', 'flower summer');
  add('jewel', 'ears', 'ears-diamond', 'Diamond drops', '#bfeaff', 'royal sparkly fancy', 30);
  add('jewel', 'ears', 'ears-cherry', 'Cherry earrings', '#e8323f', 'candy fun');
  add('jewel', 'neck', 'neck-chain', 'Gold chain', '#ffd23f', 'disco rock cool');
  add('jewel', 'neck', 'neck-choker', 'Ribbon choker', '#2b2b35', 'rock spooky dance');
  add('jewel', 'neck', 'neck-beads', 'Bead necklace', '#2fc4c9', 'beach summer');
  add('jewel', 'neck', 'neck-star', 'Star pendant', '#ffd23f', 'space hero');
  add('jewel', 'neck', 'neck-diamond', 'Diamond necklace', '#bfeaff', 'royal sparkly fancy', 50);
  add('jewel', 'neck', 'neck-shell', 'Shell necklace', '#ff9ecb', 'ocean beach pirate');
  add('jewel', 'neck', 'neck-locket', 'Locket', '#ffd23f', 'fancy cowboy');
  add('jewel', 'neck', 'neck-gems', 'Rainbow gems', '#8b5cf6', 'candy sparkly party', 25);
  add('jewel', 'wrist', 'wrist-bangles', 'Bangles', '#ffd23f', 'disco party');
  add('jewel', 'wrist', 'wrist-beads', 'Bead bracelets', '#ff5fa2', 'beach fun candy');
  add('jewel', 'wrist', 'wrist-watch', 'Watch', '#3d8bfd', 'sporty cool');
  add('jewel', 'wrist', 'wrist-pearls', 'Pearl bracelets', '#ffffff', 'fancy royal');
  add('jewel', 'wrist', 'wrist-friend', 'Friendship bands', '#52c46b', 'fun sporty');
  add('jewel', 'wrist', 'wrist-cuffs', 'Hero cuffs', '#b9c1cf', 'hero space');
  add('jewel', 'wrist', 'wrist-flowers', 'Flower bracelets', '#ff9ecb', 'flower fairy');

  add('world', 'dress', 'world-kimono', 'Kimono · Japan', '#e8323f', 'world blossom fancy');
  add('world', 'dress', 'world-hanbok', 'Hanbok · Korea', '#ff5fa2', 'world lunar fancy blossom');
  add('world', 'dress', 'world-qipao', 'Qipao · China', '#e8323f', 'world lunar fancy');
  add('world', 'dress', 'world-aodai', 'Áo dài · Vietnam', '#2fc4c9', 'world lunar blossom');
  add('world', 'dress', 'world-sari', 'Sari · India', '#8b5cf6', 'world diwali wedding fancy');
  add('world', 'dress', 'world-lehenga', 'Lehenga · India', '#ff5fa2', 'world diwali wedding sparkly');
  add('world', 'dress', 'world-salwar', 'Salwar kameez · Pakistan', '#52c46b', 'world diwali');
  add('world', 'dress', 'world-thai', 'Chut Thai · Thailand', '#ffd23f', 'world royal wedding');
  add('world', 'dress', 'world-deel', 'Deel · Mongolia', '#3d8bfd', 'world warm camping');
  add('world', 'dress', 'world-filipiniana', 'Filipiniana · Philippines', '#ffd23f', 'world wedding fancy');
  add('world', 'dress', 'world-kente', 'Kente dress · Ghana', '#ffd23f', 'world carnival art');
  add('world', 'dress', 'world-ankara', 'Ankara dress · Nigeria', '#ff9138', 'world carnival art wedding');
  add('world', 'dress', 'world-shuka', 'Shuka · Kenya', '#e8323f', 'world safari');
  add('world', 'dress', 'world-kaftan', 'Kaftan · Morocco', '#2fc4c9', 'world wedding diwali');
  add('world', 'dress', 'world-flamenco', 'Flamenco · Spain', '#e8323f', 'world carnival dance');
  add('world', 'dress', 'world-dirndl', 'Dirndl · Germany', '#52c46b', 'world camping');
  add('world', 'dress', 'world-kilt', 'Kilt · Scotland', '#3d8bfd', 'world camping');
  add('world', 'dress', 'world-irish', 'Dance dress · Ireland', '#52c46b', 'world dance');
  add('world', 'dress', 'world-welsh', 'Welsh dress · Wales', '#e8323f', 'world');
  add('world', 'dress', 'world-vyshyvanka', 'Vyshyvanka · Ukraine', '#e8323f', 'world blossom art');
  add('world', 'dress', 'world-dutch', 'Folk dress · Netherlands', '#3d8bfd', 'world');
  add('world', 'dress', 'world-folklorico', 'Folklórico · Mexico', '#ff5fa2', 'world carnival dance art');
  add('world', 'dress', 'world-pollera', 'Pollera · Peru', '#ff9138', 'world carnival camping');
  add('world', 'dress', 'world-muumuu', 'Muumuu · Hawaii', '#3d8bfd', 'world beach blossom');
  add('world', 'dress', 'world-quadrille', 'Quadrille dress · Jamaica', '#e8323f', 'world carnival dance');
  add('world', 'dress', 'world-samba', 'Samba costume · Brazil', '#ff5fa2', 'world carnival sparkly');
  add('hair', 'hair', 'hair-boxbraids', 'Box braids', '#2b2b35', 'cool art safari');
  add('hair', 'hair', 'hair-cornrows', 'Cornrows', '#2b2b35', 'sporty safari carnival');
  add('hair', 'hair', 'hair-locs', 'Locs', '#5b3a24', 'cool art camping');
  add('hair', 'hair', 'hair-bantu', 'Bantu knots', '#2b2b35', 'art carnival');
  add('hair', 'hair', 'hair-puffs', 'Natural puffs', '#2b2b35', 'fun safari');
  add('hair', 'hair', 'hair-french', 'French plait', '#a5642f', 'sporty camping');
  add('hair', 'hair', 'hair-ribbons', 'Ribbon plaits', '#5b3a24', 'lunar art');
  add('hair', 'hair', 'hair-hijab', 'Hijab', '#8b5cf6', 'world wedding cozy');
  add('hair', 'hair', 'hair-wrap', 'Head wrap', '#ff9138', 'world carnival wedding');
  add('hair', 'hair', 'hair-highpony', 'Long ponytail', '#f2cc6b', 'sporty dance');
  add('hair', 'hair', 'hair-flowerbun', 'Flower bun', '#2b2b35', 'blossom wedding diwali lunar');
  add('hair', 'hair', 'hair-waves', 'Vintage waves', '#d9472f', 'wedding fancy');
  add('hair', 'hair', 'hair-fishtail', 'Fishtail plait', '#f2cc6b', 'camping beach');
  add('hair', 'hair', 'hair-crownbraid', 'Crown braid', '#a5642f', 'royal wedding blossom');
  add('hair', 'hair', 'hair-messybun', 'Messy bun', '#5b3a24', 'art cozy');
  add('acc', 'head', 'head-kanzashi', 'Kanzashi · Japan', '#ff5fa2', 'blossom world');
  add('acc', 'head', 'head-gele', 'Gele · Nigeria', '#8b5cf6', 'world wedding carnival');
  add('acc', 'head', 'head-tikka', 'Tikka · India', '#ffd23f', 'diwali wedding world');
  add('acc', 'head', 'head-comb', 'Flower comb · Spain', '#e8323f', 'carnival world dance');
  add('acc', 'head', 'head-welsh', 'Welsh hat', '#2b2b35', 'world');
  add('acc', 'head', 'head-bonnet', 'Bonnet · Netherlands', '#ffffff', 'world');
  add('acc', 'head', 'head-blossom', 'Blossom sprig', '#ff9ecb', 'blossom wedding');
  add('acc', 'head', 'head-feathers', 'Carnival feathers', '#2fc4c9', 'carnival');
  add('acc', 'head', 'head-safari', 'Explorer hat', '#8a5a3b', 'safari camping');
  add('acc', 'face', 'face-bindi', 'Bindi · India', '#e8323f', 'diwali world');
  add('acc', 'hand', 'hand-fan', 'Folding fan', '#e8323f', 'lunar world blossom');
  add('acc', 'hand', 'hand-lantern', 'Paper lantern', '#e8323f', 'lunar camping');
  add('acc', 'hand', 'hand-diya', 'Diya lamp', '#ff9138', 'diwali');
  add('acc', 'hand', 'hand-brush', 'Paint brush', '#3d8bfd', 'art');
  add('acc', 'hand', 'hand-binoculars', 'Binoculars', '#2b2b35', 'safari camping');
  add('shoes', 'shoes', 'shoe-geta', 'Geta · Japan', '#e8323f', 'blossom world');
  add('shoes', 'shoes', 'shoe-jutti', 'Jutti · India', '#ffd23f', 'diwali world wedding');
  add('shoes', 'shoes', 'shoe-clogs', 'Clogs · Netherlands', '#ffd23f', 'world art');
  add('shoes', 'shoes', 'shoe-hiking', 'Hiking boots', '#8a5a3b', 'safari camping');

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
    theme('ballet', 'Ballet Show', '🎀', 'dance', ['#ff5fa2', '#ffffff', '#8b5cf6', '#2b2b35', '#2fc4c9'], 'Graceful and soft'),
    theme('world', 'World Festival', '🌍', 'world', ['#e8323f', '#ffd23f', '#3d8bfd', '#52c46b', '#ff5fa2'], 'Bright festival colours'),
    theme('lunar', 'Lunar New Year', '🏮', 'lunar', ['#e8323f', '#ffd23f', '#ff5fa2', '#ff9138', '#2fc4c9'], 'Lucky red and gold'),
    theme('diwali', 'Diwali Lights', '✨', 'diwali', ['#ff9138', '#ffd23f', '#ff5fa2', '#8b5cf6', '#e8323f'], 'Warm, glowing colours'),
    theme('carnival', 'Carnival', '🎊', 'carnival', ['#ff5fa2', '#ffd23f', '#2fc4c9', '#ff9138', '#8b5cf6'], 'The brighter the better'),
    theme('blossom', 'Cherry Blossom Day', '🌸', 'blossom', ['#ff5fa2', '#ffffff', '#2fc4c9', '#8b5cf6', '#e8323f'], 'Soft spring colours'),
    theme('wedding', 'Wedding Guest', '💐', 'wedding', ['#8b5cf6', '#ffd23f', '#ff5fa2', '#2fc4c9', '#3d8bfd'], 'Elegant colours'),
    theme('safari', 'Safari', '🦒', 'safari', ['#8a5a3b', '#52c46b', '#ffd23f', '#ff9138', '#ffffff'], 'Earthy colours'),
    theme('camping', 'Camping Trip', '⛺', 'camping', ['#52c46b', '#8a5a3b', '#3d8bfd', '#e8323f', '#ff9138'], 'Ready for outdoors'),
    theme('art', 'Art Day', '🎨', 'art', ['#e8323f', '#3d8bfd', '#ffd23f', '#52c46b', '#ff9138'], 'Splash on some colour')
  ];

  var api = { SKINS: SKINS, EYES: EYES, COLORS: COLORS, HAIR_COLORS: HAIR_COLORS, CATS: CATS, ITEMS: ITEMS, THEMES: THEMES };
  if (typeof module !== 'undefined') module.exports = api; else root.RS_DATA = api;
})(this);
