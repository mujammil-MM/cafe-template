export const px = (id: number, w = 900, h?: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}${h ? `&h=${h}` : ''}`;

export const IMG = {
  cafe: 35518412,
  cafe2: 34493528,
  cafe3: 15860802,
  cafeWoman: 4916548,
  espresso: 287975,
  latteBlack: 6747870,
  latteBlue: 459489,
  latteMugs: 10206600,
  cappuccinoMarble: 4913342,
  barista: 34255748,
  latteHeart: 31139336,
  latteTop: 11385490,
  dessert: 30427442,
  mango: 31228827,
  bakery: 40408087,
  cakes: 12463133,
  puff: 19498989,
  breads: 3341067,
  beansPack: 9334456,
  beansRed: 29317659,
  baristaBeans: 7541876,
  package1: 38648015,
  package2: 4829069,
  shelf: 37539930,
};

export type Product = {
  id: string;
  name: string;
  price: number;
  img: number;
  origin: string;
  tag?: string;
};

export const products: Product[] = [
  { id: 'p1', name: 'Ethiopia Yirgacheffe', price: 18, img: IMG.beansPack, origin: 'Light roast · Floral & citrus', tag: 'Bestseller' },
  { id: 'p2', name: 'Colombia Huila', price: 16, img: IMG.beansRed, origin: 'Medium roast · Caramel & cocoa' },
  { id: 'p3', name: 'Brazil Santos', price: 15, img: IMG.baristaBeans, origin: 'Medium-dark · Nutty & smooth', tag: 'New' },
  { id: 'p4', name: 'House Corretto Blend', price: 17, img: IMG.package1, origin: 'Dark roast · Bold & rich' },
  { id: 'p5', name: 'Sumatra Mandheling', price: 19, img: IMG.package2, origin: 'Dark roast · Earthy & spicy' },
  { id: 'p6', name: 'Kenya AA Nyeri', price: 21, img: IMG.shelf, origin: 'Light roast · Berry & wine', tag: 'Limited' },
];

export type MenuItem = { name: string; desc: string; price: string };

export const menu: Record<string, { img: number; items: MenuItem[] }> = {
  'Hot Coffee': {
    img: IMG.latteBlack,
    items: [
      { name: 'Espresso', desc: 'Double shot, velvety crema, dark chocolate finish', price: '$3.00' },
      { name: 'Cappuccino', desc: 'Equal parts espresso, steamed milk and silky foam', price: '$4.20' },
      { name: 'Flat White', desc: 'Ristretto shots with micro-foam milk', price: '$4.50' },
      { name: 'Caffè Latte', desc: 'Espresso with plenty of steamed milk and a thin foam', price: '$4.60' },
      { name: 'Caramel Macchiato', desc: 'Vanilla, steamed milk, espresso and caramel drizzle', price: '$5.20' },
      { name: 'Corretto', desc: 'Espresso "corrected" with a splash of grappa', price: '$6.50' },
    ],
  },
  'Cold Coffee': {
    img: IMG.latteTop,
    items: [
      { name: 'Iced Latte', desc: 'Espresso, cold milk and ice, slightly sweet', price: '$4.80' },
      { name: 'Cold Brew', desc: 'Steeped for 18 hours, smooth and low in acidity', price: '$4.50' },
      { name: 'Affogato', desc: 'Vanilla gelato drowned in a hot shot of espresso', price: '$5.50' },
      { name: 'Frappè Mocha', desc: 'Blended espresso, chocolate, milk and whipped cream', price: '$5.80' },
      { name: 'Nitro Cold Brew', desc: 'Cold brew infused with nitrogen, cascading and creamy', price: '$5.20' },
      { name: 'Espresso Tonic', desc: 'Sparkling tonic, espresso, orange peel', price: '$5.00' },
    ],
  },
  'Pastry & Sweets': {
    img: IMG.dessert,
    items: [
      { name: 'Butter Croissant', desc: 'Baked every morning with French butter', price: '$3.40' },
      { name: 'Pain au Chocolat', desc: 'Flaky pastry with two bars of dark chocolate', price: '$3.80' },
      { name: 'Almond Cake', desc: 'Moist almond sponge with toasted flakes', price: '$4.50' },
      { name: 'Tiramisu', desc: 'Mascarpone, savoiardi and our own espresso', price: '$6.00' },
      { name: 'Strawberry Tart', desc: 'Vanilla custard, fresh strawberries, glaze', price: '$5.40' },
      { name: 'Mango Danish', desc: 'Laminated dough with mango cream and fresh fruit', price: '$4.90' },
    ],
  },
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  author: string;
  category: string;
  img: number;
  excerpt: string;
  body: string[];
};

export const posts: Post[] = [
  {
    slug: 'prep-techniques',
    title: 'Prep Techniques',
    date: 'April 12, 2025',
    author: 'Elena Rossi',
    category: 'Brewing',
    img: IMG.barista,
    excerpt: 'Great coffee starts long before the first pour. Learn how grind size, water and timing shape every cup.',
    body: [
      'Great coffee starts long before the first pour. Every barista at Corretto begins the day by weighing beans, checking water temperature and tasting the first shot. These small rituals are what make a cup consistent.',
      'Grind size is the most powerful variable you control. Too fine, and your coffee tastes bitter and heavy; too coarse and it turns sour and thin. We adjust our grinders several times a day to respond to humidity and the age of the beans.',
      'Water makes up about 98% of your cup, so treat it with respect. Filtered water heated to around 93°C extracts sweetness without scorching the grounds. Pour in slow circles, let the coffee bloom for thirty seconds, and be patient.',
    ],
  },
  {
    slug: 'french-press',
    title: 'French Press',
    date: 'March 28, 2025',
    author: 'Marco Bellini',
    category: 'Brewing',
    img: IMG.latteMugs,
    excerpt: 'The humble French press produces a rich, full-bodied cup. Here is our four-minute method for perfection.',
    body: [
      'The French press is one of the simplest ways to brew, and one of the easiest to get wrong. The metal filter lets natural oils through, giving a rounder, fuller body than paper-filtered methods.',
      'Use a coarse grind, similar to sea salt, and a ratio of 1:15 coffee to water. Pour just off the boil, stir gently, and place the lid on without pressing. Four minutes is all it takes.',
      'Press slowly and pour immediately. Leaving the coffee in the carafe means it keeps extracting and turns bitter. Serve with something buttery — a warm croissant is our favourite pairing.',
    ],
  },
  {
    slug: 'turkish-ibrik',
    title: 'Turkish Ibrik',
    date: 'March 09, 2025',
    author: 'Elena Rossi',
    category: 'Culture',
    img: IMG.espresso,
    excerpt: 'A centuries-old tradition in a small copper pot. Discover how to make thick, aromatic Turkish coffee.',
    body: [
      'Turkish coffee is brewed in a small long-handled pot called an ibrik or cezve. The coffee is ground to a powder finer than espresso and simmered together with water, and sugar if you like.',
      'Heat it slowly over low flame. As the foam rises, lift the pot away just before it boils, and repeat two or three times. This builds the signature thick foam on top.',
      'Pour gently into small cups and let the grounds settle before sipping. It is traditionally served with a glass of water and something sweet, and always enjoyed unhurried.',
    ],
  },
  {
    slug: 'the-art-of-latte',
    title: 'The Art of Latte',
    date: 'February 20, 2025',
    author: 'Sofia Marin',
    category: 'Barista Life',
    img: IMG.latteHeart,
    excerpt: 'Hearts, rosettas and tulips — how our baristas pour art into each cup, and how you can too.',
    body: [
      'Latte art is the perfect meeting of science and craft. The secret is not the wrist — it is the milk. Properly steamed milk has the texture of wet paint, glossy and without visible bubbles.',
      'Start your pour high to let the milk dive under the crema, then lower the pitcher to the surface once the cup is half full. A gentle wiggle creates the rosetta; a steady pour makes a heart.',
      'Practise with water and a drop of dish soap if you want to save milk. Every barista has poured hundreds of messy cups before the first beautiful one.',
    ],
  },
  {
    slug: 'sweet-pairings',
    title: 'Sweet Pairings',
    date: 'February 02, 2025',
    author: 'Marco Bellini',
    category: 'Pastry',
    img: IMG.cakes,
    excerpt: 'What to eat with your coffee? Our pastry chef shares the combinations that make flavours sing.',
    body: [
      'A good pairing either mirrors or contrasts. A nutty Brazilian pairs beautifully with almond cake, while a bright Ethiopian cuts through the richness of a buttery croissant.',
      'Dark roasts love chocolate. Try a double espresso next to a square of dark chocolate pastry, and notice how the bitterness softens into something almost fruity.',
      'For light, floral coffees, choose fresh fruit tarts. The acidity in both rises together, and the vanilla custard keeps everything round and gentle.',
    ],
  },
  {
    slug: 'from-bean-to-cup',
    title: 'From Bean to Cup',
    date: 'January 15, 2025',
    author: 'Sofia Marin',
    category: 'Origins',
    img: IMG.baristaBeans,
    excerpt: 'We visited our partner farms in Colombia and Ethiopia. Here is the journey every bean takes to reach you.',
    body: [
      'Every bag we sell starts on a hillside, picked by hand when the cherries are deep red. We have worked with the same families for more than eight years, visiting each harvest to taste and to listen.',
      'After picking, the cherries are washed or dried in the sun, then rested for weeks before being shipped green to our roastery. We roast in small batches, twice a week, so what you drink is always fresh.',
      'It is a long road for something that disappears in a few sips — but that is exactly why we think it deserves care at every step.',
    ],
  },
];
