import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Star,
  Trophy,
  Map as MapIcon,
  CheckCircle,
  Hammer,
  MapPin,
  Check,
  X,
  ShoppingBag,
  DollarSign,
  HelpCircle,
  MoveRight,
  MessageCircle,
  CloudSun,
  Thermometer,
  Shirt,
  Utensils,
} from 'lucide-react';

// ==================== 1. DATA ARCHITECTURE ====================

const courseData = [
  {
    id: 1,
    title: "It's Time for School",
    icon: '🎒',
    color: 'from-blue-400 to-indigo-500',
    vocab: ['breakfast', 'shower', 'school', 'homework', 'dinner', 'teeth'],
    games: [
      {
        id: 'u1g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the daily routine words!',
        data: {
          words: [
            'breakfast',
            'shower',
            'school',
            'homework',
            'dinner',
            'teeth',
          ],
          emojis: ['🍳', '🚿', '🏫', '📝', '🍽️', '🦷'],
        },
      },
      {
        id: 'u1g2',
        type: 'match-pairs',
        title: 'Clock Master',
        description: 'Match the time to the clock.',
        data: {
          pairs: [
            { id: 1, content: '🕑', match: "It's two o'clock" },
            { id: 2, content: '🕟', match: "It's four thirty" },
            { id: 3, content: '🕘', match: "It's nine o'clock" },
            { id: 4, content: '🕕', match: "It's six o'clock" },
          ],
        },
      },
      {
        id: 'u1g3',
        type: 'sequence',
        title: 'Routine Sequencer',
        description: 'Put the day in order!',
        data: {
          items: [
            'Wake Up ☀️',
            'Eat Breakfast 🍳',
            'Go to School 🏫',
            'Do Homework 📝',
            'Sleep 🌙',
          ],
        },
      },
    ],
  },
  {
    id: 2,
    title: 'This Is My Town',
    icon: '🏙️',
    color: 'from-emerald-400 to-teal-500',
    vocab: ['museum', 'library', 'hospital', 'cinema', 'park', 'supermarket'],
    games: [
      {
        id: 'u2g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the places in town!',
        data: {
          words: [
            'museum',
            'library',
            'hospital',
            'cinema',
            'park',
            'supermarket',
          ],
          emojis: ['🏛️', '📚', '🏥', '🎬', '🌳', '🛒'],
        },
      },
      {
        id: 'u2g2',
        type: 'preposition-builder',
        title: 'City Planner',
        description: 'Master: Behind, In front of, Next to, Between.',
        data: {
          challenges: [
            {
              instruction: 'Build the Park BEHIND the School.',
              refIcon: '🏫',
              layout: [
                '.',
                '.',
                '🏠',
                '.',
                '.',
                '.',
                '.',
                '.',
                '.',
                '.',
                '.',
                '🏥',
                '🏫',
                '.',
                '🛒',
                '.',
                '.',
                '📚',
                '.',
                '.',
                '.',
                '.',
                '🎬',
                '.',
                '.',
              ],
              targetIndex: 7,
            },
            {
              instruction:
                'Build the Cinema BETWEEN the Hospital and the Library.',
              refIcon: '🎬',
              layout: [
                '.',
                '.',
                '🌳',
                '.',
                '.',
                '.',
                '.',
                '🏠',
                '.',
                '.',
                '.',
                '🏥',
                '.',
                '📚',
                '.',
                '.',
                '.',
                '🏫',
                '.',
                '.',
                '.',
                '.',
                '🛒',
                '.',
                '.',
              ],
              targetIndex: 12,
            },
            {
              instruction: 'Build the Supermarket IN FRONT OF the Museum.',
              refIcon: '🏛️',
              layout: [
                '.',
                '.',
                '.',
                '.',
                '.',
                '.',
                '.',
                '🏛️',
                '.',
                '.',
                '.',
                '🏠',
                '.',
                '📚',
                '.',
                '.',
                '.',
                '🏥',
                '.',
                '.',
                '.',
                '.',
                '🎬',
                '.',
                '.',
              ],
              targetIndex: 12,
            },
            {
              instruction: 'Build the House NEXT TO the Hospital.',
              refIcon: '🏠',
              layout: [
                '.',
                '.',
                '🌳',
                '.',
                '.',
                '.',
                '.',
                '📚',
                '.',
                '.',
                '.',
                '🛒',
                '🏥',
                '.',
                '.',
                '.',
                '.',
                '🏫',
                '.',
                '🎬',
                '.',
                '.',
                '.',
                '.',
                '.',
              ],
              targetIndex: 13,
            },
          ],
        },
      },
      {
        id: 'u2g3',
        type: 'true-false-visual',
        title: 'Map Inspector',
        description: 'Look at the map. Is it True or False?',
        data: {
          questions: [
            {
              text: 'The Hospital is BEHIND the School.',
              answer: false,
              layout: ['.', '.', '.', '🏥', '🏫', '.', '.', '.', '.'],
            },
            {
              text: 'The Park is NEXT TO the Museum.',
              answer: true,
              layout: ['.', '.', '.', '.', '🌳', '🏛️', '.', '.', '.'],
            },
            {
              text: 'The Cinema is IN FRONT OF the Supermarket.',
              answer: true,
              layout: ['.', '🛒', '.', '.', '🎬', '.', '.', '.', '.'],
            },
            {
              text: 'The Library is BETWEEN the School and the Park.',
              answer: false,
              layout: ['.', '.', '.', '🏫', '📚', '.', '.', '.', '.'],
            },
          ],
        },
      },
    ],
  },
  {
    id: 3,
    title: 'Wildlife Adventures',
    icon: '🦁',
    color: 'from-orange-400 to-red-500',
    vocab: ['ostrich', 'rhino', 'giraffe', 'crocodile', 'zebra', 'monkey'],
    games: [
      {
        id: 'u3g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the animal names!',
        data: {
          words: [
            'ostrich',
            'rhino',
            'giraffe',
            'crocodile',
            'zebra',
            'monkey',
          ],
          emojis: ['🐦', '🦏', '🦒', '🐊', '🦓', '🐒'],
        },
      },
      {
        id: 'u3g2',
        type: 'sorting',
        title: 'Ability Sorter',
        description: 'Sort animals by what they can do.',
        data: {
          buckets: ['Fly 🦅', 'Swim 🏊', 'Run 🏃'],
          items: [
            { id: 1, text: 'Eagle', bucket: 'Fly 🦅' },
            { id: 2, text: 'Shark', bucket: 'Swim 🏊' },
            { id: 3, text: 'Cheetah', bucket: 'Run 🏃' },
            { id: 4, text: 'Parrot', bucket: 'Fly 🦅' },
          ],
        },
      },
      {
        id: 'u3g3',
        type: 'quiz',
        title: 'Jungle Quiz',
        description: 'Guess the animal.',
        data: {
          questions: [
            {
              q: 'I have a very long neck and I eat leaves.',
              options: ['Giraffe 🦒', 'Monkey 🐒', 'Rhino 🦏'],
              answer: 'Giraffe 🦒',
            },
            {
              q: 'I am big, grey, and have a horn on my nose.',
              options: ['Rhino 🦏', 'Hippo 🦛', 'Elephant 🐘'],
              answer: 'Rhino 🦏',
            },
          ],
        },
      },
    ],
  },
  {
    id: 4,
    title: 'What to Wear',
    icon: '👔',
    color: 'from-pink-400 to-rose-500',
    vocab: ['gloves', 'scarf', 'jeans', 'coat', 'sweater', 'sunglasses'],
    games: [
      {
        id: 'u4g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the clothes!',
        data: {
          words: ['gloves', 'scarf', 'jeans', 'coat', 'sweater', 'sunglasses'],
          emojis: ['🧤', '🧣', '👖', '🧥', '🧶', '🕶️'],
        },
      },
      {
        id: 'u4g2',
        type: 'shop-grammar',
        title: 'The Shopkeeper',
        description: 'Answer: How much is this / are these?',
        data: {
          questions: [
            {
              item: 'Scarf 🧣',
              price: '15',
              question: 'How much is this scarf?',
              options: ["It's $15.", "They're $15.", 'It $15.'],
              answer: "It's $15.",
            },
            {
              item: 'Gloves 🧤',
              price: '20',
              question: 'How much are these gloves?',
              options: ["It's $20.", "They're $20.", "He's $20."],
              answer: "They're $20.",
            },
            {
              item: 'Jeans 👖',
              price: '40',
              question: 'How much are those jeans?',
              options: ["They're $40.", "It's $40.", 'This is $40.'],
              answer: "They're $40.",
            },
            {
              item: 'Coat 🧥',
              price: '80',
              question: 'How much is that coat?',
              options: ["They're $80.", 'Those are $80.', "It's $80."],
              answer: "It's $80.",
            },
          ],
        },
      },
      {
        id: 'u4g3',
        type: 'whose-response',
        title: 'Q&A Practice',
        description: 'Choose the correct answer!',
        data: {
          challenges: [
            {
              owner: '👦',
              item: '🧤',
              distance: 'near',
              question: 'Whose gloves are these?',
              options: ['They are his.', 'It is his.', 'They are hers.'],
              answer: 'They are his.',
            },
            {
              owner: '👧',
              item: '🧣',
              distance: 'far',
              question: 'Whose scarf is that?',
              options: ['It is hers.', 'They are hers.', 'It is his.'],
              answer: 'It is hers.',
            },
            {
              owner: '👫',
              item: '🏠',
              distance: 'near',
              question: 'Whose house is this?',
              options: ['It is theirs.', 'They are theirs.', 'It is hers.'],
              answer: 'It is theirs.',
            },
            {
              owner: '👦',
              item: '👟',
              distance: 'far',
              question: 'Whose shoes are those?',
              options: ['They are his.', 'It is his.', 'That is his.'],
              answer: 'They are his.',
            },
            {
              owner: '👩',
              item: '👒',
              distance: 'near',
              question: 'Whose hat is this?',
              options: [
                "It's Adriana's.",
                "They are Adriana's.",
                "It's hers hat.",
              ],
              answer: "It's Adriana's.",
            },
            {
              owner: '👨',
              item: '👢',
              distance: 'far',
              question: 'Whose boots are those?',
              options: [
                "They're Marcos's.",
                "It's Marcos's.",
                "That is Marcos's.",
              ],
              answer: "They're Marcos's.",
            },
            {
              owner: '👧',
              item: '🎒',
              distance: 'far',
              question: 'Whose bag is that?',
              options: [
                "It's Sofia's.",
                "They're Sofia's.",
                "Those are Sofia's.",
              ],
              answer: "It's Sofia's.",
            },
          ],
        },
      },
      {
        id: 'u4g4',
        type: 'whose-grammar',
        title: 'Whose is it?',
        description: 'Find the correct question!',
        data: {
          challenges: [
            {
              owner: '👦',
              item: '🧤',
              distance: 'far',
              statement: 'Those gloves are his.',
              options: [
                'Whose gloves are those?',
                'Whose gloves are these?',
                "Who's gloves is that?",
              ],
              answer: 'Whose gloves are those?',
            },
            {
              owner: '👧',
              item: '🧣',
              distance: 'near',
              statement: 'This scarf is hers.',
              options: [
                'Whose scarf is this?',
                'Whose scarf is that?',
                'Whose scarf are these?',
              ],
              answer: 'Whose scarf is this?',
            },
            {
              owner: '👫',
              item: '🧥',
              distance: 'far',
              statement: 'That coat is theirs.',
              options: [
                'Whose coat is that?',
                'Whose coat are those?',
                'Whose coat is this?',
              ],
              answer: 'Whose coat is that?',
            },
            {
              owner: '👦',
              item: '🕶️',
              distance: 'near',
              statement: 'These sunglasses are his.',
              options: [
                'Whose sunglasses are these?',
                'Whose sunglasses is this?',
                'Whose sunglasses are those?',
              ],
              answer: 'Whose sunglasses are these?',
            },
          ],
        },
      },
    ],
  },
  {
    id: 5,
    title: 'Changing Seasons',
    icon: '🌸',
    color: 'from-cyan-400 to-blue-500',
    vocab: ['spring', 'summer', 'winter', 'windy', 'snowy', 'sunny'],
    games: [
      {
        id: 'u5g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the weather words!',
        data: {
          words: ['spring', 'summer', 'winter', 'windy', 'snowy', 'sunny'],
          emojis: ['🌱', '☀️', '❄️', '💨', '🌨️', '😎'],
        },
      },
      {
        id: 'u5g2',
        type: 'match-pairs',
        title: 'Weather Reporter',
        description: 'Match the icon to the word.',
        data: {
          pairs: [
            { id: 1, content: '☀️', match: 'Sunny' },
            { id: 2, content: '🌧️', match: 'Rainy' },
            { id: 3, content: '❄️', match: 'Snowy' },
            { id: 4, content: '💨', match: 'Windy' },
          ],
        },
      },
      {
        id: 'u5g3',
        type: 'sorting',
        title: 'Weather Sorter',
        description: 'Sort items into the correct weather.',
        data: {
          buckets: ['Sunny ☀️', 'Rainy 🌧️', 'Snowy ❄️'],
          items: [
            { id: 1, text: 'Sunglasses 🕶️', bucket: 'Sunny ☀️' },
            { id: 2, text: 'Raincoat 🧥', bucket: 'Rainy 🌧️' },
            { id: 3, text: 'Mittens 🧤', bucket: 'Snowy ❄️' },
            { id: 4, text: 'Cap 🧢', bucket: 'Sunny ☀️' },
            { id: 5, text: 'Umbrella ☂️', bucket: 'Rainy 🌧️' },
            { id: 6, text: 'Scarf 🧣', bucket: 'Snowy ❄️' },
          ],
        },
      },
      {
        id: 'u5g4',
        type: 'season-grammar',
        title: 'Season Reporter',
        description: 'Complete the weather report!',
        data: {
          questions: [
            {
              type: 'weather',
              season: 'Summer ☀️',
              prompt: "How's the weather in Summer?",
              options: [
                "It's sunny and hot.",
                "It's snowy and cold.",
                "It's windy and cool.",
              ],
              answer: "It's sunny and hot.",
            },
            {
              type: 'clothes-neg',
              season: 'Summer ☀️',
              prompt: 'In Summer...',
              options: [
                "they don't wear coats.",
                "they don't wear shorts.",
                "they don't wear t-shirts.",
              ],
              answer: "they don't wear coats.",
            },
            {
              type: 'weather',
              season: 'Winter ❄️',
              prompt: "How's the weather in Winter?",
              options: [
                "It's very cold.",
                "It's sunny and hot.",
                "It's rainy and warm.",
              ],
              answer: "It's very cold.",
            },
            {
              type: 'clothes-pos',
              season: 'Winter ❄️',
              prompt: 'In Winter...',
              options: [
                'they wear boots.',
                'they wear sandals.',
                "they don't wear scarves.",
              ],
              answer: 'they wear boots.',
            },
            {
              type: 'weather',
              season: 'Spring 🌸',
              prompt: "How's the weather in Spring?",
              options: [
                "It's warm and rainy.",
                "It's freezing cold.",
                "It's snowy.",
              ],
              answer: "It's warm and rainy.",
            },
            {
              type: 'clothes-pos',
              season: 'Spring 🌸',
              prompt: 'In Spring...',
              options: [
                'they wear raincoats.',
                'they wear gloves.',
                "they don't wear jackets.",
              ],
              answer: 'they wear raincoats.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 6,
    title: "That's Delicious",
    icon: '🍕',
    color: 'from-red-400 to-orange-500',
    vocab: ['avocado', 'cheese', 'tomato', 'cookie', 'broccoli', 'milk'],
    games: [
      {
        id: 'u6g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the food!',
        data: {
          words: ['avocado', 'cheese', 'tomato', 'cookie', 'broccoli', 'milk'],
          emojis: ['🥑', '🧀', '🍅', '🍪', '🥦', '🥛'],
        },
      },
      {
        id: 'u6g2',
        type: 'quiz',
        title: 'Fridge Inspector',
        description: 'Some or Any?',
        data: {
          questions: [
            {
              q: 'We have ___ apples. 🍎',
              options: ['some', 'any'],
              answer: 'some',
            },
            {
              q: 'Do we have ___ milk? 🥛',
              options: ['some', 'any'],
              answer: 'any',
            },
            {
              q: "There aren't ___ bananas. 🍌",
              options: ['some', 'any'],
              answer: 'any',
            },
            {
              q: 'There is ___ cheese. 🧀',
              options: ['some', 'any'],
              answer: 'some',
            },
            {
              q: 'Are there ___ carrots? 🥕',
              options: ['some', 'any'],
              answer: 'any',
            },
            {
              q: 'We need ___ water. 💧',
              options: ['some', 'any'],
              answer: 'some',
            },
          ],
        },
      },
      {
        id: 'u6g3',
        type: 'sorting',
        title: 'Menu Maker',
        description: 'Sort the food.',
        data: {
          buckets: ['Fruit 🍎', 'Vegetable 🥦', 'Drink 🥤'],
          items: [
            { id: 1, text: 'Apple', bucket: 'Fruit 🍎' },
            { id: 2, text: 'Carrot', bucket: 'Vegetable 🥦' },
            { id: 3, text: 'Juice', bucket: 'Drink 🥤' },
            { id: 4, text: 'Banana', bucket: 'Fruit 🍎' },
          ],
        },
      },
      {
        id: 'u6g4',
        type: 'dialogue-game', // <--- NUEVO JUEGO (DINNER TALK)
        title: 'Dinner Talk',
        description: 'Complete the polite conversation.',
        data: {
          scenarios: [
            {
              speaker1: '👦',
              speaker2: '👩',
              item: '🍅',
              context: 'He wants a tomato.',
              q1: {
                text: '___ I have a tomato, please?',
                options: ['Can', 'Do', 'Am'],
                answer: 'Can',
              },
              q2: {
                text: 'Here you ___.',
                options: ['go', 'have', 'take'],
                answer: 'go',
              },
              q3: {
                text: 'Thank ___!',
                options: ['you', 'please', 'me'],
                answer: 'you',
              },
            },
            {
              speaker1: '👧',
              speaker2: '👨',
              item: '🥛',
              context: 'She wants milk.',
              q1: {
                text: 'Can I ___ some milk?',
                options: ['have', 'has', 'do'],
                answer: 'have',
              },
              q2: {
                text: 'Here ___ go.',
                options: ['you', 'we', 'they'],
                answer: 'you',
              },
              q3: {
                text: '___ you!',
                options: ['Thank', 'Thanks', 'Please'],
                answer: 'Thank',
              },
            },
            {
              speaker1: '👱‍♂️',
              speaker2: '👵',
              item: '🍪',
              context: 'He wants a cookie.',
              q1: {
                text: 'Can I have ___ cookie?',
                options: ['a', 'an', 'some'],
                answer: 'a',
              },
              q2: {
                text: 'Yes, here you ___.',
                options: ['go', 'are', 'is'],
                answer: 'go',
              },
              q3: {
                text: 'Thanks!',
                options: ["You're welcome", 'Yes please', 'No thanks'],
                answer: "You're welcome",
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 7,
    title: 'Great Job',
    icon: '👨‍⚕️',
    color: 'from-indigo-400 to-purple-500',
    vocab: ['doctor', 'pilot', 'chef', 'nurse', 'vet', 'teacher'],
    games: [
      {
        id: 'u7g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the jobs!',
        data: {
          words: ['doctor', 'pilot', 'chef', 'nurse', 'vet', 'teacher'],
          emojis: ['🩺', '✈️', '🍳', '🏥', '🐶', '🏫'],
        },
      },
      {
        id: 'u7g2',
        type: 'match-pairs',
        title: 'Job Match',
        description: 'Match the tool to the job.',
        data: {
          pairs: [
            { id: 1, content: 'Stethoscope 🩺', match: 'Doctor' },
            { id: 2, content: 'Plane ✈️', match: 'Pilot' },
            { id: 3, content: 'Pan 🍳', match: 'Chef' },
            { id: 4, content: 'Chalkboard 📝', match: 'Teacher' },
          ],
        },
      },
      {
        id: 'u7g3',
        type: 'sequence',
        title: 'Hero Maker',
        description: 'Build the sentence.',
        data: { items: ['I', 'want', 'to', 'be', 'a', 'pilot', '✈️'] },
      },
    ],
  },
  {
    id: 8,
    title: 'Free-Time Activities',
    icon: '🎮',
    color: 'from-purple-400 to-fuchsia-500',
    vocab: ['karate', 'guitar', 'painting', 'reading', 'gaming', 'shopping'],
    games: [
      {
        id: 'u8g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the hobbies!',
        data: {
          words: [
            'karate',
            'guitar',
            'painting',
            'reading',
            'gaming',
            'shopping',
          ],
          emojis: ['🥋', '🎸', '🎨', '📖', '🎮', '🛍️'],
        },
      },
      {
        id: 'u8g2',
        type: 'match-pairs',
        title: 'Hobby Emoji',
        description: 'Match phrase to emoji.',
        data: {
          pairs: [
            { id: 1, content: 'Riding a bike', match: '🚴' },
            { id: 2, content: 'Playing guitar', match: '🎸' },
            { id: 3, content: 'Painting', match: '🎨' },
            { id: 4, content: 'Reading', match: '📖' },
          ],
        },
      },
      {
        id: 'u8g3',
        type: 'sorting',
        title: 'Like/Dislike Sorter',
        description: 'Sort based on the face.',
        data: {
          buckets: ['Likes 😊', 'Dislikes ☹️'],
          items: [
            { id: 1, text: 'Pizza (Yum!)', bucket: 'Likes 😊' },
            { id: 2, text: 'Homework (Boring)', bucket: 'Dislikes ☹️' },
            { id: 3, text: 'Video Games (Fun)', bucket: 'Likes 😊' },
            { id: 4, text: 'Cleaning (Tired)', bucket: 'Dislikes ☹️' },
          ],
        },
      },
    ],
  },
  {
    id: 9,
    title: "It's A Date",
    icon: '📅',
    color: 'from-green-500 to-emerald-600',
    vocab: ['january', 'august', 'may', 'first', 'second', 'third'],
    games: [
      {
        id: 'u9g1',
        type: 'spelling',
        title: 'Spelling Bee',
        description: 'Spell the calendar words!',
        data: {
          words: ['january', 'august', 'may', 'first', 'second', 'third'],
          emojis: ['❄️', '☀️', '🌸', '1️⃣', '2️⃣', '3️⃣'],
        },
      },
      {
        id: 'u9g2',
        type: 'sequence',
        title: 'Calendar Order',
        description: 'Order the months.',
        data: {
          items: ['January', 'February', 'March', 'April', 'May', 'June'],
        },
      },
      {
        id: 'u9g3',
        type: 'match-pairs',
        title: 'Ordinal Challenge',
        description: 'Match number to ordinal.',
        data: {
          pairs: [
            { id: 1, content: '1', match: '1st' },
            { id: 2, content: '2', match: '2nd' },
            { id: 3, content: '3', match: '3rd' },
            { id: 4, content: '4', match: '4th' },
          ],
        },
      },
    ],
  },
];

// ==================== 2. MAIN APP COMPONENT ====================

export default function App() {
  const [view, setView] = useState('map'); // map, unit, game
  const [currentUnit, setCurrentUnit] = useState(null);
  const [currentGame, setCurrentGame] = useState(null);
  const [progress, setProgress] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('sophia_odyssey_progress');
    if (saved) setProgress(JSON.parse(saved));
  }, []);

  const saveProgress = (gameId, score) => {
    const newProgress = { ...progress, [gameId]: score };
    setProgress(newProgress);
    localStorage.setItem(
      'sophia_odyssey_progress',
      JSON.stringify(newProgress)
    );
  };

  const handleUnitSelect = (unit) => {
    setCurrentUnit(unit);
    setView('unit');
  };

  const handleGameSelect = (game) => {
    setCurrentGame(game);
    setView('game');
  };

  const goHome = () => {
    setView('map');
    setCurrentUnit(null);
    setCurrentGame(null);
  };

  const goBackToUnit = () => {
    setView('unit');
    setCurrentGame(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      {view === 'map' && (
        <UnitMap
          units={courseData}
          onSelect={handleUnitSelect}
          progress={progress}
        />
      )}
      {view === 'unit' && currentUnit && (
        <UnitView
          unit={currentUnit}
          onBack={goHome}
          onSelectGame={handleGameSelect}
          progress={progress}
        />
      )}
      {view === 'game' && currentGame && (
        <GameEngine
          game={currentGame}
          onBack={goBackToUnit}
          onComplete={(score) => saveProgress(currentGame.id, score)}
        />
      )}
    </div>
  );
}

// ==================== 3. VIEW COMPONENTS ====================

function UnitMap({ units, onSelect, progress }) {
  const totalStars = Object.values(progress).reduce(
    (a, b) => a + (b > 0 ? 1 : 0),
    0
  );

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row justify-between items-center mb-10 bg-white p-6 rounded-[2rem] shadow-xl border-4 border-slate-100 gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-2xl">
            <MapIcon className="text-purple-600 w-8 h-8 md:w-10 md:h-10" />
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500 tracking-tight">
              Sophia's Odyssey
            </h1>
            <p className="text-slate-500 font-medium">
              Level 2 English Adventure
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-yellow-50 px-6 py-3 rounded-full border-2 border-yellow-200 shadow-sm">
          <Trophy className="text-yellow-500 w-6 h-6 fill-yellow-500" />
          <span className="font-black text-2xl text-yellow-700">
            {totalStars} / {units.reduce((sum, u) => sum + u.games.length, 0)}
          </span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {units.map((unit) => {
          const completedCount = unit.games.filter(
            (g) => progress[g.id] > 0
          ).length;
          const totalGames = unit.games.length;

          return (
            <button
              key={unit.id}
              onClick={() => onSelect(unit)}
              className={`relative overflow-hidden group rounded-[2.5rem] p-8 text-left transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl shadow-lg bg-gradient-to-br ${unit.color} border-b-8 border-black/10`}
            >
              <div className="absolute -top-4 -right-4 p-4 opacity-20 text-9xl group-hover:scale-110 group-hover:rotate-12 transition-transform select-none">
                {unit.icon}
              </div>
              <div className="relative z-10">
                <div className="text-5xl mb-6 filter drop-shadow-md">
                  {unit.icon}
                </div>
                <h3 className="text-white text-2xl md:text-3xl font-black mb-2 shadow-black drop-shadow-md leading-tight">
                  {unit.title}
                </h3>
                <p className="text-white/90 font-bold mb-6 uppercase tracking-wider text-sm opacity-80">
                  Unit {unit.id}
                </p>

                <div className="flex gap-2 bg-black/20 w-fit p-2 rounded-xl backdrop-blur-sm">
                  {[...Array(totalGames)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-6 h-6 transition-all ${
                        i < completedCount
                          ? 'fill-yellow-300 text-yellow-300 scale-110'
                          : 'fill-black/20 text-transparent scale-90'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function UnitView({ unit, onBack, onSelectGame, progress }) {
  return (
    <div className={`min-h-screen bg-gradient-to-br ${unit.color} p-4 md:p-8`}>
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-8 bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-full flex items-center gap-3 font-bold backdrop-blur-md transition-all hover:scale-105 shadow-lg"
        >
          <ArrowLeft className="w-6 h-6" /> Back to Map
        </button>

        <div className="text-center text-white mb-12">
          <div className="text-9xl mb-6 animate-bounce filter drop-shadow-2xl">
            {unit.icon}
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4 drop-shadow-lg tracking-tight">
            {unit.title}
          </h1>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {unit.vocab.map((word) => (
              <span
                key={word}
                className="bg-white/20 px-4 py-2 rounded-xl text-base font-bold backdrop-blur-md border border-white/20"
              >
                {word}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          {unit.games.map((game, idx) => {
            const isCompleted = progress[game.id] > 0;
            return (
              <button
                key={game.id}
                onClick={() => onSelectGame(game)}
                className="group bg-white p-6 rounded-[2rem] shadow-xl flex items-center justify-between hover:shadow-2xl transition-all hover:-translate-y-1 active:scale-[0.98] border-b-4 border-slate-200 active:border-b-0 active:translate-y-1"
              >
                <div className="flex items-center gap-6">
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center font-black text-2xl transition-colors ${
                      isCompleted
                        ? 'bg-green-100 text-green-600'
                        : 'bg-slate-100 text-slate-500 group-hover:bg-purple-100 group-hover:text-purple-600'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-xl md:text-2xl text-slate-800 mb-1">
                      {game.title}
                    </h3>
                    <p className="text-slate-500 font-medium">
                      {game.description}
                    </p>
                  </div>
                </div>
                {isCompleted ? (
                  <CheckCircle className="text-green-500 w-10 h-10 fill-green-100" />
                ) : (
                  <div className="w-10 h-10 rounded-full border-4 border-slate-100 group-hover:border-purple-200" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ==================== 4. GAME ENGINE ====================

function GameEngine({ game, onBack, onComplete }) {
  const [gameState, setGameState] = useState('playing'); // playing, success

  const handleWin = () => {
    setGameState('success');
    onComplete(100);
  };

  return (
    <div className="h-screen bg-slate-50 flex flex-col overflow-hidden">
      {/* Top Bar */}
      <div className="px-6 py-4 bg-white shadow-sm flex justify-between items-center z-10 border-b border-slate-200 shrink-0">
        <button
          onClick={onBack}
          className="p-3 hover:bg-slate-100 rounded-2xl transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-slate-600" />
        </button>
        <h2 className="font-extrabold text-xl text-slate-700 tracking-tight">
          {game.title}
        </h2>
        <div className="w-12" />
      </div>

      {/* Main Game Area */}
      <div className="flex-1 overflow-y-auto flex flex-col items-center pt-10 p-4 bg-slate-50 relative">
        {gameState === 'success' ? (
          <div className="text-center animate-in zoom-in duration-500 bg-white p-12 rounded-[3rem] shadow-2xl max-w-lg mx-auto mt-20">
            <div className="text-9xl mb-6 animate-bounce">🎉</div>
            <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600 mb-4">
              Great Job!
            </h2>
            <p className="text-slate-500 text-xl mb-10 font-medium">
              You completed this activity!
            </p>
            <button
              onClick={onBack}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl font-bold text-xl shadow-[0_4px_0_rgb(21,128,61)] active:shadow-none active:translate-y-1 transition-all"
            >
              Continue
            </button>
          </div>
        ) : (
          <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
            {game.type === 'spelling' && (
              <SpellingGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'match-pairs' && (
              <MatchGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'sequence' && (
              <SequenceGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'sorting' && (
              <SortingGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'quiz' && (
              <QuizGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'preposition-builder' && (
              <PrepositionBuilderGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'true-false-visual' && (
              <TrueFalseGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'shop-grammar' && (
              <ShopGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'whose-response' && (
              <WhoseResponseGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'whose-grammar' && (
              <WhoseGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'season-grammar' && (
              <SeasonGrammarGame data={game.data} onWin={handleWin} />
            )}
            {game.type === 'dialogue-game' && (
              <DialogueGame data={game.data} onWin={handleWin} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== 5. GAME COMPONENT LOGIC ====================

function SpellingGame({ data, onWin }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentSlots, setCurrentSlots] = useState([]);
  const [scrambledLetters, setScrambledLetters] = useState([]);
  const [feedback, setFeedback] = useState('neutral'); // neutral, correct, wrong

  const currentWord = data.words[wordIndex];
  const currentEmoji = data.emojis[wordIndex];

  useEffect(() => {
    if (!currentWord) return;
    const letters = currentWord.split('').map((l, i) => ({ id: i, char: l }));
    setScrambledLetters([...letters].sort(() => Math.random() - 0.5));
    setCurrentSlots(Array(currentWord.length).fill(null));
    setFeedback('neutral');
  }, [wordIndex, currentWord]);

  const handleLetterClick = (letterObj) => {
    if (feedback !== 'neutral') return;

    const firstEmptyIndex = currentSlots.findIndex((s) => s === null);
    if (firstEmptyIndex === -1) return;

    const newSlots = [...currentSlots];
    newSlots[firstEmptyIndex] = letterObj;
    setCurrentSlots(newSlots);
    setScrambledLetters(scrambledLetters.filter((l) => l.id !== letterObj.id));

    if (firstEmptyIndex === currentWord.length - 1) {
      const formedWord = newSlots.map((s) => s.char).join('') + letterObj.char;
      checkWord(newSlots, letterObj);
    }
  };

  const checkWord = (finalSlots) => {
    const attempt = finalSlots.map((s) => s.char).join('');
    if (attempt === currentWord) {
      setFeedback('correct');
      setTimeout(() => {
        if (wordIndex < data.words.length - 1) {
          setWordIndex((prev) => prev + 1);
        } else {
          onWin();
        }
      }, 1500);
    } else {
      setFeedback('wrong');
      setTimeout(() => {
        const letters = currentWord
          .split('')
          .map((l, i) => ({ id: i, char: l }));
        setScrambledLetters([...letters].sort(() => Math.random() - 0.5));
        setCurrentSlots(Array(currentWord.length).fill(null));
        setFeedback('neutral');
      }, 1000);
    }
  };

  return (
    <div className="w-full max-w-4xl text-center flex flex-col items-center">
      <div className="mb-12 transition-all transform hover:scale-110 duration-300">
        <div className="text-[9rem] md:text-[12rem] leading-none filter drop-shadow-2xl animate-bounce">
          {currentEmoji}
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 max-w-full px-4">
        {currentSlots.map((slot, i) => (
          <div
            key={i}
            className={`
              w-14 h-16 md:w-20 md:h-24 
              rounded-2xl border-b-4 text-3xl md:text-5xl font-black 
              flex items-center justify-center transition-all duration-300 shadow-md
              ${
                feedback === 'correct'
                  ? 'bg-green-400 border-green-600 text-white scale-110'
                  : feedback === 'wrong'
                  ? 'bg-red-100 border-red-300 text-red-500 animate-shake'
                  : 'bg-white border-slate-200 text-slate-700'
              }
            `}
          >
            {slot ? slot.char : ''}
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-3xl">
        {scrambledLetters.map((letter) => (
          <button
            key={letter.id}
            onClick={() => handleLetterClick(letter)}
            className="
              w-14 h-14 md:w-16 md:h-16 
              bg-gradient-to-b from-indigo-400 to-indigo-600 
              text-white rounded-2xl 
              shadow-[0_4px_0_rgb(67,56,202)] 
              active:shadow-none active:translate-y-1 
              text-2xl md:text-3xl font-bold transition-all 
              hover:brightness-110
            "
          >
            {letter.char}
          </button>
        ))}
      </div>

      <div className="mt-12 text-slate-400 font-medium bg-slate-100 px-6 py-2 rounded-full">
        Tap the letters in the correct order
      </div>
    </div>
  );
}

function MatchGame({ data, onWin }) {
  const [selected, setSelected] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const mixed = [
      ...data.pairs.map((p) => ({
        id: p.id,
        text: p.content,
        type: 'content',
      })),
      ...data.pairs.map((p) => ({ id: p.id, text: p.match, type: 'match' })),
    ].sort(() => Math.random() - 0.5);
    setItems(mixed);
  }, [data]);

  const handleSelect = (item) => {
    if (matchedIds.includes(item.id)) return;

    if (!selected) {
      setSelected(item);
    } else {
      if (selected.id === item.id && selected.type !== item.type) {
        const newMatched = [...matchedIds, item.id];
        setMatchedIds(newMatched);
        setSelected(null);
        if (newMatched.length === data.pairs.length) {
          setTimeout(onWin, 500);
        }
      } else {
        setSelected(null);
      }
    }
  };

  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-3xl">
      {items.map((item, idx) => {
        const isMatched = matchedIds.includes(item.id);
        const isSelected = selected && selected.text === item.text;

        return (
          <button
            key={idx}
            onClick={() => handleSelect(item)}
            disabled={isMatched}
            className={`
              p-6 md:p-8 rounded-[1.5rem] text-xl md:text-2xl font-bold shadow-md transition-all duration-200 border-b-4
              ${
                isMatched
                  ? 'bg-green-100 border-green-200 text-green-400 opacity-50 scale-95'
                  : isSelected
                  ? 'bg-blue-500 border-blue-700 text-white scale-105 shadow-xl'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-1'
              }
            `}
          >
            {item.text}
          </button>
        );
      })}
    </div>
  );
}

function SequenceGame({ data, onWin }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems([...data.items].sort(() => Math.random() - 0.5));
  }, [data]);

  const moveItem = (index, direction) => {
    const newItems = [...items];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    [newItems[index], newItems[targetIndex]] = [
      newItems[targetIndex],
      newItems[index],
    ];
    setItems(newItems);
  };

  const checkOrder = () => {
    const isCorrect = items.every((item, index) => item === data.items[index]);
    if (isCorrect) onWin();
    else alert('Not quite right yet!');
  };

  return (
    <div className="w-full max-w-lg">
      <div className="space-y-4 mb-8">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="bg-white p-6 rounded-2xl shadow-sm flex items-center justify-between border-l-8 border-purple-400 transition-all hover:shadow-md"
          >
            <span className="font-bold text-xl text-slate-700">{item}</span>
            <div className="flex gap-2">
              <button
                onClick={() => moveItem(idx, -1)}
                className="p-3 bg-slate-100 rounded-xl hover:bg-slate-200 active:scale-95 transition"
              >
                ⬆️
              </button>
              <button
                onClick={() => moveItem(idx, 1)}
                className="p-3 bg-slate-100 rounded-xl hover:bg-slate-200 active:scale-95 transition"
              >
                ⬇️
              </button>
            </div>
          </div>
        ))}
      </div>
      <button
        onClick={checkOrder}
        className="w-full py-5 bg-purple-500 text-white rounded-[1.5rem] font-bold text-2xl hover:bg-purple-600 shadow-[0_4px_0_rgb(147,51,234)] active:shadow-none active:translate-y-1 transition-all"
      >
        Check Order
      </button>
    </div>
  );
}

function QuizGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);

  const handleAnswer = (option) => {
    if (option === data.questions[qIndex].answer) {
      if (qIndex < data.questions.length - 1) {
        setQIndex((prev) => prev + 1);
      } else {
        onWin();
      }
    }
  };

  const currentQ = data.questions[qIndex];

  return (
    <div className="w-full max-w-2xl bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl text-center border-b-8 border-slate-100">
      <h3 className="text-2xl md:text-3xl font-black mb-10 text-slate-800 leading-snug">
        {currentQ.q}
      </h3>
      <div className="grid gap-4">
        {currentQ.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(opt)}
            className="w-full p-6 text-left bg-slate-50 hover:bg-blue-500 hover:text-white border-2 border-slate-200 hover:border-blue-600 rounded-2xl font-bold transition-all text-xl shadow-sm hover:shadow-lg"
          >
            {opt}
          </button>
        ))}
      </div>
      <div className="mt-8 text-slate-400 font-bold uppercase tracking-wider text-sm">
        Question {qIndex + 1} of {data.questions.length}
      </div>
    </div>
  );
}

// === PREPOSITION BUILDER GAME (CITY PLANNER) ===
function PrepositionBuilderGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);
  const [showError, setShowError] = useState(false);
  const currentChallenge = data.challenges[qIndex];

  const handleGridClick = (index, content) => {
    if (content !== '.') return;

    if (index === currentChallenge.targetIndex) {
      if (qIndex < data.challenges.length - 1) {
        setQIndex((prev) => prev + 1);
        setShowError(false);
      } else {
        onWin();
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-4xl flex flex-col items-center">
      {/* MISSION CARD (FLOATING STYLE) */}
      <div
        className={`
        relative mt-4 mb-8 w-full max-w-2xl
        bg-slate-100 rounded-2xl shadow-xl border-l-8 overflow-hidden transition-all duration-300
        ${
          showError
            ? 'border-red-500 shadow-red-100'
            : 'border-purple-500 shadow-purple-100'
        }
      `}
      >
        <div className="p-6 flex items-center gap-6">
          <div className="bg-purple-100 p-4 rounded-2xl flex-shrink-0">
            <span className="text-5xl">{currentChallenge.refIcon}</span>
          </div>
          <div className="flex-1">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
              CURRENT MISSION:
            </h4>
            <div className="text-xl md:text-2xl font-bold text-slate-700 leading-tight">
              {currentChallenge.instruction.split(' ').map((word, i) => {
                const isPrep = [
                  'BEHIND',
                  'IN',
                  'FRONT',
                  'NEXT',
                  'TO',
                  'BETWEEN',
                ].includes(word.replace(/[^A-Z]/g, ''));
                return (
                  <span
                    key={i}
                    className={
                      isPrep ? 'text-purple-600 bg-purple-200 px-1 rounded' : ''
                    }
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full bg-slate-200">
          <div
            className="h-full bg-purple-500 transition-all duration-500"
            style={{ width: `${(qIndex / data.challenges.length) * 100}%` }}
          />
        </div>
      </div>

      {/* MAP GRID (5x5) */}
      <div className="bg-slate-200 p-4 md:p-8 rounded-[2.5rem] shadow-inner border-8 border-slate-300 w-full max-w-xl aspect-square relative">
        <div className="absolute top-2 left-0 w-full text-center font-bold text-slate-400 text-[10px] md:text-xs tracking-widest uppercase">
          ⬆️ BACK (BEHIND) ⬆️
        </div>
        <div className="absolute bottom-2 left-0 w-full text-center font-bold text-slate-400 text-[10px] md:text-xs tracking-widest uppercase">
          ⬇️ FRONT (IN FRONT OF) ⬇️
        </div>

        <div className="grid grid-cols-5 grid-rows-5 gap-2 md:gap-3 h-full pt-6 pb-6">
          {currentChallenge.layout.map((item, index) => {
            if (item === '.') {
              return (
                <button
                  key={index}
                  onClick={() => handleGridClick(index, item)}
                  className="group w-full h-full rounded-xl md:rounded-2xl border-2 md:border-4 border-dashed border-slate-300 hover:border-purple-400 hover:bg-purple-50 transition-all flex items-center justify-center bg-white/30"
                >
                  <Hammer className="text-slate-300 group-hover:text-purple-400 w-5 h-5 md:w-6 md:h-6" />
                </button>
              );
            } else {
              const isRef = item === currentChallenge.refIcon;
              return (
                <div
                  key={index}
                  className={`flex flex-col items-center justify-center w-full h-full rounded-xl md:rounded-2xl shadow-sm border-2 md:border-4 ${
                    isRef
                      ? 'bg-white border-purple-400 z-10 ring-4 ring-purple-100'
                      : 'bg-slate-100 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="text-3xl md:text-5xl">{item}</div>
                </div>
              );
            }
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 text-slate-400 font-bold bg-white px-4 py-2 rounded-full text-sm shadow-sm border border-slate-100">
        <MapPin className="w-4 h-4 text-purple-400" /> TAP AN EMPTY SLOT TO
        BUILD
      </div>
    </div>
  );
}

// === TRUE OR FALSE GAME (VISUAL) ===
function TrueFalseGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);
  const [showError, setShowError] = useState(false);

  const currentQ = data.questions[qIndex];

  const handleAnswer = (boolAnswer) => {
    if (boolAnswer === currentQ.answer) {
      if (qIndex < data.questions.length - 1) {
        setQIndex((prev) => prev + 1);
        setShowError(false);
      } else {
        onWin();
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center">
      {/* Statement Card */}
      <div
        className={`w-full p-8 rounded-[2rem] bg-white shadow-xl border-b-8 mb-8 text-center transition-colors ${
          showError ? 'border-red-200 bg-red-50' : 'border-slate-100'
        }`}
      >
        <h3 className="text-2xl font-black text-slate-700">{currentQ.text}</h3>
      </div>

      {/* Mini Map Scene */}
      <div className="bg-slate-200 p-6 rounded-[2.5rem] border-8 border-slate-300 mb-8 relative w-full max-w-sm aspect-square">
        <div className="absolute top-2 left-0 w-full text-center font-bold text-slate-400 text-xs tracking-widest uppercase">
          BACK (BEHIND)
        </div>
        <div className="absolute bottom-2 left-0 w-full text-center font-bold text-slate-400 text-xs tracking-widest uppercase">
          FRONT (IN FRONT OF)
        </div>

        <div className="grid grid-cols-3 grid-rows-3 gap-3 h-full pt-6 pb-6">
          {currentQ.layout.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-2xl flex items-center justify-center text-5xl border-4 ${
                item === '.'
                  ? 'border-transparent'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              {item === '.' ? '' : item}
            </div>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-4 w-full">
        <button
          onClick={() => handleAnswer(true)}
          className="flex-1 bg-green-500 hover:bg-green-600 text-white p-6 rounded-3xl font-black text-2xl shadow-[0_6px_0_rgb(21,128,61)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
        >
          <Check className="w-8 h-8" /> TRUE
        </button>
        <button
          onClick={() => handleAnswer(false)}
          className="flex-1 bg-red-500 hover:bg-red-600 text-white p-6 rounded-3xl font-black text-2xl shadow-[0_6px_0_rgb(185,28,28)] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
        >
          <X className="w-8 h-8" /> FALSE
        </button>
      </div>
    </div>
  );
}

// === SHOP GAME (GRAMMAR FOCUS) ===
function ShopGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);
  const [showError, setShowError] = useState(false);
  const currentQ = data.questions[qIndex];

  const handleOption = (selected) => {
    if (selected === currentQ.answer) {
      if (qIndex < data.questions.length - 1) {
        setQIndex((prev) => prev + 1);
        setShowError(false);
      } else {
        onWin();
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center">
      <div className="relative w-full bg-white p-8 rounded-[3rem] shadow-xl border-b-8 border-slate-100 mb-8 flex flex-col items-center">
        <div className="absolute -top-6 bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg font-bold text-lg animate-bounce">
          {currentQ.question}
        </div>
        <div className="mt-8 mb-4 relative">
          <div className="text-[10rem] filter drop-shadow-2xl">
            {currentQ.item.split(' ')[1]}
          </div>
          <div className="absolute -right-4 bottom-4 bg-yellow-400 text-yellow-900 font-black text-3xl px-4 py-2 rounded-xl rotate-12 shadow-lg border-2 border-yellow-200 flex items-center gap-1">
            <DollarSign className="w-6 h-6" />
            {currentQ.price}
          </div>
        </div>
        <div className="text-slate-400 font-bold uppercase tracking-wider">
          {currentQ.item.split(' ')[0]}
        </div>
      </div>

      <div
        className={`grid gap-4 w-full transition-all ${
          showError ? 'animate-shake' : ''
        }`}
      >
        {currentQ.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOption(opt)}
            className="bg-white hover:bg-blue-50 border-4 border-slate-100 hover:border-blue-400 p-6 rounded-3xl text-xl font-bold text-slate-700 shadow-md transition-all active:scale-95 flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 font-black">
              {['A', 'B', 'C'][idx]}
            </div>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// === NEW: WHOSE RESPONSE GAME (QUESTION -> ANSWER) ===
function WhoseResponseGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);
  const [showError, setShowError] = useState(false);
  const challenge = data.challenges[qIndex];

  const handleOption = (selected) => {
    if (selected === challenge.answer) {
      if (qIndex < data.challenges.length - 1) {
        setQIndex((prev) => prev + 1);
        setShowError(false);
      } else {
        onWin();
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center">
      {/* SCENE CONTAINER */}
      <div className="w-full bg-slate-100 p-8 rounded-[3rem] shadow-inner border-4 border-slate-200 mb-8">
        {/* Visual Scene */}
        <div className="flex items-center justify-center mb-8 h-40">
          <div className="text-[7rem] filter drop-shadow-lg">
            {challenge.owner}
          </div>

          {/* Distance Indicator */}
          <div
            className={`flex items-center justify-center transition-all duration-500 ${
              challenge.distance === 'far'
                ? 'w-48 opacity-100'
                : 'w-4 opacity-50'
            }`}
          >
            {challenge.distance === 'far' && (
              <div className="w-full border-b-4 border-dashed border-slate-400 relative">
                <MoveRight className="absolute -right-2 -top-3 w-6 h-6 text-slate-400" />
              </div>
            )}
          </div>

          <div className="text-[6rem] filter drop-shadow-lg">
            {challenge.item}
          </div>
        </div>

        {/* The Question */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border-2 border-blue-100 text-center">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">
            THE QUESTION IS:
          </p>
          <h2 className="text-2xl md:text-3xl font-black text-blue-600">
            "{challenge.question}"
          </h2>
        </div>
      </div>

      {/* PROMPT */}
      <div className="mb-6 flex items-center gap-2 text-slate-500 font-bold">
        <MessageCircle className="w-6 h-6" /> Choose the correct answer:
      </div>

      {/* OPTIONS */}
      <div
        className={`grid gap-4 w-full transition-all ${
          showError ? 'animate-shake' : ''
        }`}
      >
        {challenge.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOption(opt)}
            className="bg-white hover:bg-blue-50 border-4 border-slate-100 hover:border-blue-400 p-5 rounded-2xl text-lg font-bold text-slate-700 shadow-sm transition-all active:scale-95 text-left"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// === NEW: WHOSE QUESTION GAME (ANSWER -> QUESTION) ===
function WhoseGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);
  const [showError, setShowError] = useState(false);
  const challenge = data.challenges[qIndex];

  const handleOption = (selected) => {
    if (selected === challenge.answer) {
      if (qIndex < data.challenges.length - 1) {
        setQIndex((prev) => prev + 1);
        setShowError(false);
      } else {
        onWin();
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center">
      {/* SCENE CONTAINER */}
      <div className="w-full bg-slate-100 p-8 rounded-[3rem] shadow-inner border-4 border-slate-200 mb-8">
        {/* Visual Scene */}
        <div className="flex items-center justify-center mb-8 h-40">
          <div className="text-[7rem] filter drop-shadow-lg">
            {challenge.owner}
          </div>

          {/* Distance Indicator */}
          <div
            className={`flex items-center justify-center transition-all duration-500 ${
              challenge.distance === 'far'
                ? 'w-48 opacity-100'
                : 'w-4 opacity-50'
            }`}
          >
            {challenge.distance === 'far' && (
              <div className="w-full border-b-4 border-dashed border-slate-400 relative">
                <MoveRight className="absolute -right-2 -top-3 w-6 h-6 text-slate-400" />
              </div>
            )}
          </div>

          <div className="text-[6rem] filter drop-shadow-lg">
            {challenge.item}
          </div>
        </div>

        {/* The Statement (Answer) */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border-2 border-purple-100 text-center">
          <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">
            THE ANSWER IS:
          </p>
          <h2 className="text-2xl md:text-3xl font-black text-purple-600">
            "{challenge.statement}"
          </h2>
        </div>
      </div>

      {/* QUESTION PROMPT */}
      <div className="mb-6 flex items-center gap-2 text-slate-500 font-bold">
        <HelpCircle className="w-6 h-6" /> What is the correct question?
      </div>

      {/* OPTIONS */}
      <div
        className={`grid gap-4 w-full transition-all ${
          showError ? 'animate-shake' : ''
        }`}
      >
        {challenge.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOption(opt)}
            className="bg-white hover:bg-purple-50 border-4 border-slate-100 hover:border-purple-400 p-5 rounded-2xl text-lg font-bold text-slate-700 shadow-sm transition-all active:scale-95 text-left"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// === NEW: SEASON REPORTER (GRAMMAR GAME) ===
function SeasonGrammarGame({ data, onWin }) {
  const [qIndex, setQIndex] = useState(0);
  const [showError, setShowError] = useState(false);
  const question = data.questions[qIndex];

  const handleOption = (selected) => {
    if (selected === question.answer) {
      if (qIndex < data.questions.length - 1) {
        setQIndex((prev) => prev + 1);
        setShowError(false);
      } else {
        onWin();
      }
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center">
      {/* REPORT CARD */}
      <div className="relative w-full bg-white p-8 rounded-[3rem] shadow-xl border-b-8 border-slate-100 mb-8 flex flex-col items-center overflow-hidden">
        {/* Decorative Header */}
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-10"></div>

        {/* Season Icon */}
        <div className="text-[8rem] mb-4 filter drop-shadow-lg z-10 animate-bounce-slow">
          {question.season.split(' ')[1]}
        </div>

        <h2 className="text-3xl font-black text-slate-800 mb-2 z-10">
          {question.season.split(' ')[0]}
        </h2>

        {/* Question Bubble */}
        <div className="bg-blue-50 px-6 py-3 rounded-2xl mt-4 border-2 border-blue-100">
          <p className="text-blue-600 font-bold text-lg flex items-center gap-2">
            {question.type.includes('weather') ? (
              <CloudSun className="w-5 h-5" />
            ) : (
              <Shirt className="w-5 h-5" />
            )}
            {question.prompt}
          </p>
        </div>
      </div>

      {/* OPTIONS */}
      <div
        className={`grid gap-4 w-full transition-all ${
          showError ? 'animate-shake' : ''
        }`}
      >
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOption(opt)}
            className="bg-white hover:bg-indigo-50 border-4 border-slate-100 hover:border-indigo-400 p-6 rounded-3xl text-xl font-bold text-slate-700 shadow-md transition-all active:scale-95 flex items-center gap-4 text-left"
          >
            <div className="w-10 h-10 rounded-full bg-slate-100 flex-shrink-0 flex items-center justify-center text-slate-400 font-black">
              {['A', 'B', 'C'][idx]}
            </div>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// === NUEVO JUEGO: DIALOGUE GAME (DINNER TALK) ===
function DialogueGame({ data, onWin }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0); // 0, 1, 2 (Question 1, 2, 3)
  const [showError, setShowError] = useState(false);

  const scenario = data.scenarios[scenarioIndex];

  // Current question object based on step
  const currentQ =
    step === 0 ? scenario.q1 : step === 1 ? scenario.q2 : scenario.q3;

  const handleOption = (selected) => {
    if (selected === currentQ.answer) {
      if (step < 2) {
        setStep((prev) => prev + 1);
      } else {
        // Scenario finished
        if (scenarioIndex < data.scenarios.length - 1) {
          setScenarioIndex((prev) => prev + 1);
          setStep(0);
        } else {
          onWin();
        }
      }
      setShowError(false);
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 1000);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center">
      {/* SCENE HEADER */}
      <div className="w-full flex justify-between items-center bg-white p-4 rounded-full shadow-sm mb-6 border border-slate-100">
        <div className="flex items-center gap-2 font-bold text-slate-400 text-sm">
          <Utensils className="w-4 h-4" /> DINNER TIME
        </div>
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= scenarioIndex ? 'bg-green-400' : 'bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="w-full bg-slate-50 p-6 rounded-[2.5rem] border-4 border-slate-200 flex flex-col gap-6 mb-8 min-h-[300px]">
        {/* Context Bubble (Always visible) */}
        <div className="self-center bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-bold shadow-sm mb-4">
          {scenario.context}
        </div>

        {/* Message 1: The Request */}
        <div
          className={`flex gap-4 items-end ${
            step === 0 ? 'opacity-100' : 'opacity-50'
          }`}
        >
          <div className="text-5xl">{scenario.speaker1}</div>
          <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-md border-2 border-slate-100 text-lg font-bold text-slate-700 max-w-[80%]">
            {step > 0
              ? scenario.q1.text.replace('___', scenario.q1.answer)
              : scenario.q1.text}
            {step === 0 && (
              <span className="inline-block w-2 h-4 bg-blue-400 animate-pulse ml-1" />
            )}
          </div>
        </div>

        {/* Message 2: The Action (Appears after step 0) */}
        {step >= 1 && (
          <div
            className={`flex gap-4 items-end justify-end ${
              step === 1 ? 'opacity-100' : 'opacity-50'
            }`}
          >
            <div className="bg-blue-100 p-4 rounded-2xl rounded-br-none shadow-md border-2 border-blue-200 text-lg font-bold text-blue-800 max-w-[80%] text-right">
              {step > 1
                ? scenario.q2.text.replace('___', scenario.q2.answer)
                : scenario.q2.text}
              {step === 1 && (
                <span className="inline-block w-2 h-4 bg-blue-400 animate-pulse ml-1" />
              )}
            </div>
            <div className="text-5xl">{scenario.speaker2}</div>
          </div>
        )}

        {/* Message 3: The Thanks (Appears after step 1) */}
        {step >= 2 && (
          <div className="flex gap-4 items-end">
            <div className="text-5xl">{scenario.speaker1}</div>
            <div className="bg-white p-4 rounded-2xl rounded-bl-none shadow-md border-2 border-slate-100 text-lg font-bold text-slate-700 max-w-[80%]">
              {scenario.q3.text}
              <span className="inline-block w-2 h-4 bg-blue-400 animate-pulse ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* OPTIONS */}
      <div
        className={`grid grid-cols-3 gap-3 w-full transition-all ${
          showError ? 'animate-shake' : ''
        }`}
      >
        {currentQ.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleOption(opt)}
            className="bg-white hover:bg-purple-50 border-b-8 border-slate-200 hover:border-purple-300 p-4 rounded-2xl text-lg font-bold text-slate-600 active:border-b-0 active:translate-y-2 transition-all"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function SortingGame({ data, onWin }) {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const currentItem = data.items[currentItemIndex] || {};

  const handleBucketClick = (bucketName) => {
    if (currentItem.bucket === bucketName) {
      if (currentItemIndex < data.items.length - 1) {
        setCurrentItemIndex((prev) => prev + 1);
      } else {
        onWin();
      }
    }
  };

  return (
    <div className="w-full max-w-4xl flex flex-col items-center">
      <div className="mb-16">
        <div className="bg-white px-10 py-8 rounded-[2rem] shadow-2xl border-b-8 border-orange-400 text-4xl font-black animate-bounce text-slate-800">
          {currentItem.text}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 w-full px-4">
        {data.buckets.map((bucket, idx) => (
          <button
            key={idx}
            onClick={() => handleBucketClick(bucket)}
            className="h-48 bg-slate-100 rounded-[2rem] border-4 border-slate-200 hover:border-orange-400 hover:bg-orange-50 flex flex-col items-center justify-center p-4 transition-all hover:-translate-y-2 hover:shadow-xl group"
          >
            <div className="text-2xl font-bold text-slate-600 text-center group-hover:text-orange-600">
              {bucket}
            </div>
            <div className="text-5xl mt-4 opacity-50 group-hover:opacity-100 transition-opacity">
              📥
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
