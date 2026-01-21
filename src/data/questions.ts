import type { Category } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
    {
        id: 'food',
        title: 'Can I have a piece?',
        questions: [
            {
                id: 'food-100',
                value: 100,
                type: 'tier-list',
                prompt: 'Create a tier list of my favorite snacks!',
                tierItems: [
                    { id: 'doritos', name: 'Doritos', imageUrl: '/snacks/doritos.png' },
                    { id: 'thin-mints', name: 'Thin Mints', imageUrl: '/snacks/thin-mints.png' },
                    { id: 'ice-cream', name: 'Ice Cream', imageUrl: '/snacks/ice-cream.png' },
                    { id: 'greek-yogurt', name: 'Greek Yogurt', imageUrl: '/snacks/greek-yogurt.png' },
                    { id: 'takis', name: 'Takis', imageUrl: '/snacks/takis.png' },
                    { id: 'cereal', name: 'Cereal', imageUrl: '/snacks/cereal.png' },
                    { id: 'potato-chips', name: 'Potato Chips', imageUrl: '/snacks/potato-chips.png' },
                    { id: 'oreos', name: 'Oreos', imageUrl: '/snacks/oreos.png' },
                    { id: 'reeses', name: 'Reeses Cups', imageUrl: '/snacks/reeses.png' },
                    { id: 'jordan-s', name: 'Jordan S.', imageUrl: '/snacks/jordan-s.jpg' },
                    { id: 'pretzels', name: 'Pretzels', imageUrl: '/snacks/pretzels.png' },
                    { id: 'popcorn', name: 'Popcorn', imageUrl: '/snacks/popcorn.png' },
                    { id: 'apples', name: 'Apples', imageUrl: '/snacks/apples.png' },
                    { id: 'watermelon', name: 'Watermelon', imageUrl: '/snacks/watermelon.png' },
                    { id: 'beef-jerky', name: 'Beef Jerky', imageUrl: '/snacks/beef-jerky.png' },
                    { id: 'twinkies', name: 'Twinkies', imageUrl: '/snacks/twinkies.png' },
                ],
                correctTiers: {
                    'S': ['takis', 'thin-mints', 'jordan-s', 'watermelon'],
                    'A': ['ice-cream', 'oreos', 'reeses', 'popcorn', 'beef-jerky'],
                    'B': ['doritos', 'cereal', 'potato-chips', 'pretzels', 'apples'],
                    'F': ['greek-yogurt', 'twinkies']
                }
            },
            {
                id: 'food-200',
                value: 101,
                type: 'tier-list',
                prompt: 'Rank these cocktails based on my preference!',
                tierItems: [
                    { id: 'margarita', name: '🍸 Margarita' },
                    { id: 'mojito', name: '🌿 Mojito' },
                    { id: 'old-fashioned', name: '🥃 Old Fashioned' },
                    { id: 'martini', name: '🍸 Martini' },
                    { id: 'cosmopolitan', name: '🍸 Cosmopolitan' },
                    { id: 'daiquiri', name: '🍹 Daiquiri' },
                    { id: 'manhattan', name: '🥃 Manhattan' },
                    { id: 'moscow-mule', name: '🍺 Moscow Mule' },
                    { id: 'pina-colada', name: '🍍 Pina Colada' },
                    { id: 'whiskey-sour', name: '🍋 Whiskey Sour' },
                ],
                correctTiers: {
                    'S': ['margarita', 'old-fashioned', 'moscow-mule'],
                    'A': ['mojito', 'whiskey-sour', 'daiquiri'],
                    'B': ['martini', 'manhattan'],
                    'F': ['cosmopolitan', 'pina-colada']
                }
            },
            {
                id: 'food-300',
                value: 102,
                type: 'open-ended',
                prompt: 'Describe your perfect dinner date in and dinner date out.',
            }
        ]
    },
    {
        id: 'house',
        title: "Let's play house",
        questions: [
            {
                id: 'house-100',
                value: 100,
                type: 'tier-list',
                prompt: 'Rank these house features by importance',
                tierItems: [
                    { id: 'mountain-view', name: '🏔️ Mountain view' },
                    { id: 'hot-tub', name: '🛁 Hot tub' },
                    { id: 'deck', name: '🪵 Deck' },
                    { id: 'garage', name: '🚗 Big garage' },
                    { id: 'master-bedroom', name: '🛏️ Masterful master bedroom' },
                    { id: 'master-bathroom', name: '🚿 Master bathroom' },
                    { id: 'kitchen', name: '🍳 Kitchen space' },
                    { id: 'home-tech', name: '🤖 Home tech' },
                    { id: 'backyard', name: '🌳 Backyard' },
                    { id: 'open-layout', name: '🏠 Open layout' },
                    { id: 'pantry', name: '🥫 Walk-in pantry' },
                    { id: 'hardwood', name: '🪵 Hardwood' },
                    { id: 'carpet', name: '🧶 Carpet' },
                    { id: 'basement', name: '🪜 Basement' },
                    { id: 'ceiling', name: '🛋️ Ceiling height' },
                    { id: 'pool', name: '🏊 Pool' },
                    { id: 'office', name: '💻 Home office' },
                    { id: 'natural-light', name: '☀️ Natural light' },
                ],
                correctTiers: {
                    'S': ['kitchen', 'master-bathroom', 'natural-light', 'backyard', 'garage'],
                    'A': ['mountain-view', 'deck', 'open-layout', 'pantry', 'master-bedroom'],
                    'B': ['hardwood', 'office', 'basement', 'ceiling', 'hot-tub'],
                    'F': ['carpet', 'pool', 'home-tech']
                }
            },
            {
                id: 'house-200',
                value: 101,
                type: 'tier-list',
                prompt: 'Rank these mountain houses and rooms',
                tierItems: [
                    { id: 'a-frame', name: '🏠 A-Frame Cabin' },
                    { id: 'glass-house', name: '🪟 Modern Glass House' },
                    { id: 'log-cabin', name: '🪵 Rustic Log Cabin' },
                    { id: 'stone-cottage', name: '🪨 Stone Cottage' },
                    { id: 'treehouse', name: '🌲 Treehouse Loft' },
                    { id: 'fireplace', name: '🔥 Cozy Fireplace Room' },
                    { id: 'view-bedroom', name: '🛌 Panoramic View Bedroom' },
                    { id: 'hot-tub-deck', name: '🛁 Outdoor Hot Tub Deck' },
                    { id: 'library', name: '📚 Library with View' },
                    { id: 'wine-cellar', name: '🍷 Stone Wine Cellar' },
                    { id: 'pizza-oven', name: '🍕 Wood-Fired Kitchen' },
                    { id: 'sunroom', name: '☀️ Sunroom' },
                    { id: 'game-room', name: '🎱 Game Room' },
                    { id: 'bunk-room', name: '🛌 Bunk Room' },
                    { id: 'master-bath', name: '🛁 Master Bath Soaking Tub' },
                ],
                correctTiers: {
                    'S': ['a-frame', 'glass-house', 'view-bedroom', 'library'],
                    'A': ['hot-tub-deck', 'fireplace', 'master-bath', 'sunroom'],
                    'B': ['log-cabin', 'stone-cottage', 'pizza-oven', 'treehouse'],
                    'F': ['bunk-room', 'game-room', 'wine-cellar']
                }
            },
            {
                id: 'house-300',
                value: 102,
                type: 'open-ended',
                prompt: 'What is your favorite "house date" activity?',
            }
        ]
    },
    {
        id: 'ick',
        title: 'Sick or Ick',
        questions: [
            {
                id: 'ick-100',
                value: 100,
                type: 'open-ended',
                prompt: 'Name one of my hidden talents.',
            },
            {
                id: 'ick-200',
                value: 101,
                type: 'multiple-choice',
                prompt: 'Which of these gives me the "ick"?',
                options: ['Loud chewing', 'Slow walkers', 'Bad Tipper', 'All of the above'],
                correctAnswer: 'All of the above'
            },
            {
                id: 'ick-300',
                value: 102,
                type: 'open-ended',
                prompt: 'What is the "baddest" thing I have ever done?',
            }
        ]
    },
    {
        id: 'love',
        title: 'Would you still love me if I was a worm?',
        questions: [
            {
                id: 'love-100',
                value: 100,
                type: 'multi-select',
                prompt: 'Who were my childhood crushes and/or sexual awakenings?',
                options: [
                    'Princess Leia (Star Wars)',
                    'Lara Croft (Tomb Raider)',
                    'Halle Berry (The Flintstones, Catwoman)',
                    'Hermione Granger (Harry Potter)',
                    'Dana Scully (The X-Files)',
                    'Catwoman (Batman Returns)',
                    'Buffy Summers (Buffy the Vampire Slayer)',
                    "Evelyn O'Connell (The Mummy)",
                    'Xena (Xena: Warrior Princess)',
                    'Jessica Rabbit (Who Framed Roger Rabbit)',
                    'Princess Jasmine (Aladdin)',
                    'Lola Bunny (Space Jam)',
                    'Ariel (The Little Mermaid)',
                    'Shego (Kim Possible)',
                    "The Hex Girls (Scooby-Doo! and the Witch's Ghost)",
                    'Chel (The Road to El Dorado)',
                    'The Mum (The Incredibles)'
                ],
                correctAnswers: ['Shego (Kim Possible)', "The Hex Girls (Scooby-Doo! and the Witch's Ghost)"]
            },
            {
                id: 'love-200',
                value: 101,
                type: 'ranking',
                prompt: 'Rank my Love Languages',
                correctOrder: ['Quality Time', 'Physical Touch', 'Acts of Service', 'Words of Affirmation']
            },
            {
                id: 'love-300',
                value: 102,
                type: 'open-ended',
                prompt: 'What do I do if someone gifts me something I do not like?',
            }
        ]
    }
];
