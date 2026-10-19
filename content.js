/*
  ================================================================
   EDIT THIS FILE to add your photos and messages.
  ================================================================

  PHOTOS: put image files in the "images" folder, then type the
  file name below, e.g.  photo: "images/beach-trip.jpg"
  Leave photo as "" to keep showing the placeholder.

  "photo" is the cover shown on the tile. To show different photos
  in the pop-up, add  popup: ["images/a.jpg", "images/b.jpg"]
  (otherwise the pop-up just shows the cover photo).
  To crop pop-up photos to one shape, add  popupShape: "2 / 3"  and give each
  photo a focus, e.g.  { src: "images/a.jpg", focus: "50% 30%" }.

  NO PHOTO? Leave photo out and add  envelope: "💌"  (any emoji) to show
  a sealed-letter card instead.

  MESSAGES: use  message: "..."  for a single note, or
  messages: [{ text: "...", from: "Name" }, ...]  for several.
  Use  signoff: "..."  instead of  from  to write the sign-off exactly as typed.
*/

// Background music (file sits in the main website folder). Leave "" for no music.
const SONG = "Zindagi Kaisi Hai Paheli Manna Dey Anand Rajesh Khanna Classic Hindi Song.mp3";

const HERO_PHOTO = "images/Papa.png"; // e.g. "images/papa.jpg"  (the big photo at the top)

const MEMORIES = [
  {
    photo: "images/B-1.jpeg",
    popup: ["images/B-2.jpeg", "images/B-3.jpeg"],
    title: "From Usha Bua & Pushpa Bua",
    messages: [
      {
        text: "What do I even say about you? I am truly speechless. I feel incredibly lucky and grateful to have such a loving, respectful and caring brother like you, who is always there to stand by me. You have a beautiful way of making the environment so warm and wholesome whenever we are together. I'm truly blessed to have you. May you always be happy, healthy. Lots of love and blessings from me. Wishing you a very happy birthday dear Munnu ❤️",
        from: "Usha Bua",
      },
      {
        text: "The one we can relay in any situation, with whom we always experience peace, love, care and support, the one who adds beauty to everyone's life, my heart felt birthday wishes to such a wonderful brother ❤️.\n\nWish you a very happy birthday dear bhaiya 💐❤️",
        from: "Pushpa Bua",
      },
    ],
  },
  {
    photo: "images/S-1.jpeg",
    popup: ["images/S-2.png", "images/S-3.jpg"],
    title: "From Mom",
    messages: [{ text: "Happy Birthday Mr. Singh", from: "Mom" }],
  },
  {
    photo: "images/A-1.jpg",
    popup: ["images/A-2.jpg", "images/A-3.jpg"],
    title: "From Anu",
    messages: [
      {
        text: "Thank you papa for being the brightest light in our lives, for always guiding us, teaching us right from wrong, and for always being our biggest supporter. We wouldn’t be who we are today without you",
        from: "Anu",
      },
    ],
  },
  {
    photo: "images/D-1.jpeg",
    coverFocus: "center 70%", // shift the square tile crop down so both faces fit
    popup: ["images/D-2.jpeg", "images/D-3.jpeg"],
    title: "From Deepa",
    messages: [
      {
        text: "Everyday I am grateful the universe birthed me in this earthly form at the same time as my Papa, who taught me how to be patient, love others, let the little things go, and live in the present moment - the only thing there is.\n\nMy love for my Papa is endless and forever! I hope you are my Papa in every lifetime.",
        from: "Deepa",
      },
    ],
  },
  {
    photo: "images/H-1.jpeg",
    popup: ["images/H-2.jpeg", "images/H-3.jpeg"],
    title: "From Himanshu",
    messages: [
      {
        text: "Dear Papa,\n\nThank you for everything you have done for us and for always having my back. I can't express how lucky I am to experience your wisdom and knowledge in life. I would not be half the person I am if I did not have your guidance and love. Words can't express how much I love you.",
        signoff: "Your son,\nHimanshu", // written exactly as given (no "—" in front)
      },
    ],
  },
  {
    photo: "images/Oscar-1.jpeg",
    popup: [
      { src: "images/Oscar-2.jpeg", focus: "45% 50%" },
      { src: "images/Oscar-3.jpeg", focus: "50% 57%" },
    ],
    popupShape: "2 / 3", // crop pop-up photos to the same shape so they sit side by side
    title: "From Oscar 🐾",
    messages: [
      {
        text: "Ahroooooo roooo\n\nTo my dad who always plays with me after his meetings and deals with my barking whenever a stranger comes to the house. You always make my tail wag\n\nHappy birth.....biscuit?!?!!.....day!",
        from: "Oscar AKA Mr. John AKA Demetrius AKA Nalav AKA Sala",
      },
    ],
  },
  {
    photo: "images/Ollie-1.jpeg",
    coverFocus: "center 55%",
    popup: ["images/Ollie-2.jpeg", "images/Ollie-3.jpeg"],
    title: "From Ollie 🐱",
    messages: [
      {
        text: "I wanted a new cat tree so I intentionally would bother you during work so thanks for that or whatever....in the process of bothering you I learnt a lot about I guess it's called AWS? I don't know it was on that shining thing you would stare at for hours. I was told to write a message or else I won't be getting my cat food tonight so happy birthday to my non-biological dad",
        from: "Professor Ollie AKA Sala #2",
      },
    ],
  },
  {
    envelope: "💌",
    title: "From Shibbu",
    messages: [
      {
        text: "Happy birthday, Mamaji!! ❤️\n\nYou have always been someone I have deeply admired and looked up to. Growing up I’ve also come to see for myself the kind of person you are—calm, wise, caring, responsible, and always there for the people you love.\n\nEver since Nanaji passed away, I think about him in a different way. The way he took care of everyone and loved each one of us so deeply—those qualities are something I now see so beautifully reflected in you as well. In many ways, you carry that same warmth, strength, and sense of responsibility that made Nanaji so special to all of us.\n\nI feel very lucky to have you as my Mamaji, and I truly hope to reflect some of these qualities in my own life. ❤️\n\nWishing you a very, very happy birthday! May you always be blessed with good health, happiness, peace, and lots of love. May you continue to be the pillar of strength and warmth for our family, just as you have always been.\n\nLots of love and hugs! ❤️\nHappy Birthday, Mamaji! 🎂🥳",
        from: "Shibbu",
      },
    ],
  },
  {
    envelope: "🎂",
    title: "From Anuradha",
    messages: [
      {
        text: "Happy Birthday, Mamaji!! ❤️\n\nWishing you a very happy birthday and a wonderful year ahead! You’ve always been such a warm, caring person, and it’s always lovely being around you.\n\nI feel lucky to be a part of the family and to have someone like you who is always so welcoming and kind. May you always stay happy, healthy, and blessed with lots of love and happiness.\n\nHave a fantastic birthday, Mamaji! 🎂🥳❤️\nLots of love!",
        from: "Anuradha",
      },
    ],
  },
  {
    photo: "images/didi-1.jpeg",
    coverFit: "contain", // wide photo: show it whole on the square tile instead of cropping faces
    coverBg: "linear-gradient(#feeaf6, #f4e0ef)", // matches the top/bottom edges of the photo
    popup: ["images/didi-1.jpeg"],
    title: "From Chanchal",
    messages: [
      {
        text: "Happy birthday, Mama ji!!\n\nYou have always been a great inspiration to us. I have grown up hearing so many wonderful stories about you from Mummy, each one reflecting your calmness, wisdom, sharpness, and so many other admirable qualities. I truly admire you and hope to incorporate those qualities into my own life.\nOnce again, wishing you a very happy birthday! May you always be blessed with good health, happiness, and lots of love. ❤️\n\nAnd a special little wish from my baccha party Pihu and Erali:\nHappy birthday, Baba Ji\nHappy birthday, Nana Ji😍",
        from: "Chanchal",
      },
    ],
  },
  {
    envelope: "🎈",
    title: "From Prithvi",
    messages: [
      {
        text: "Happy Birthday Mamaji!♥️\n\nWishing you lots of happiness, great health and beautiful moments always. Lucky to have you in our lives. Lots of love!",
        from: "Prithvi",
      },
    ],
  },
  {
    photo: "images/Calvin.jpeg",
    coverFocus: "center 0%", // tall photo: keep the faces at the top in view
    popup: [{ src: "images/Calvin.jpeg", focus: "50% 0%" }],
    popupShape: "4 / 5",
    title: "From Calvin",
    messages: [
      {
        text: "Happy Happy Birthday!!!!!!\n\nI hope your day is as excellent as you are and is filled with joy and laughter. You are one of the best people I know, thank you for being part of my life!!\n\nI can’t wait to be back in Sharon to see you and everyone soon! Have a great time celebrating 🥳🥳🥳",
        from: "Calvin",
      },
    ],
  },
  {
    photo: "images/disha.jpeg",
    coverFit: "contain", // wide photo of four kids: show it whole rather than crop someone out
    coverBg: "#ece6da",
    popup: ["images/disha.jpeg"],
    title: "From Disha",
    messages: [
      {
        text: "Happy birthday Girija Uncle!\n\nAs you probably know, one of the biggest highlights of my childhood was my friendship with Deepa - this was in part possible because of how you and Seema Aunty always opened your home to me and made me feel like another Singh family member :)\n\nFor that I am forever grateful!\n\nI hope you have a wonderful day celebrating another year around the sun!",
        from: "Disha",
      },
    ],
  },
];

// The final tile, revealed by the "Click for a surprise" button.
const SURPRISE = {
  photo: "images/uncle.jpeg",
  popup: [{ src: "images/uncle.jpeg", focus: "50% 20%" }],
  popupShape: "4 / 5",
  title: "From Walia Uncle & Monica Aunty",
  messages: [
    {
      text: "Happy birthday, Girija!\n\n30+ years and you’re still putting up with us. That’s either loyalty or poor judgment. Cheers from us both!!",
      from: "Walia Uncle and Monica Aunty",
    },
  ],
};
