// src/utils/badWordsFilter.js
const BAD_WORDS = [
  // Hindi Gaaliyan
  "madarchod", "bc", "bhenchod", "chutiya", "gandu", "randi", "chut", "loda", "lund", "bhosdike",
  "harami", "kamina", "saala", "saali", "kutiya", "bhosda", "lawde", "chodu", "behen ke lawde",
  "maa ki chut", "bhosdike", "gaandu", "chutiye", "randwa", "bhadwa", "bhosdi ke", "loda lele",
  
  // English
  "fuck", "motherfucker", "cunt", "bitch", "asshole", "nigger", "faggot", "bastard", "dick", "pussy",
  "shit", "fucking", "fck", "fuk", "fuking", "fucker", "whore", "slut", "cock", "nigga",

  // Hinglish + Short Forms
  "mc", "bc", "bkl", "bk", "mkc", "mkc", "bhen ke lode", "bkl", "madarchod", "behnchod",
  "chutya", "gand mara", "gand fat gyi", "gand marao", "gand mein danda", "sala kutta", "kutta kamina",
  
  // Extra Spam Words
  "free money", "earn daily", "1000 rs daily", "join link", "click here", "whatsapp group", "sex chat",
  "nude", "porn", "xxx", "desi randi", "call girl", "escort", "paid sex"
];

// Ye function caption check karega
export const containsBadWord = (text) => {
  if (!text) return false;

  const lowerText = text.toLowerCase().replace(/[^a-zA-Z0-9]/g, ''); // remove spaces, symbols

  return BAD_WORDS.some(word => {
    const regex = new RegExp(`\\b${word}\\b`, 'i');
    return regex.test(lowerText) || lowerText.includes(word);
  });
};

// Bonus: Clean version dikhane ke liye (optional)
export const censorBadWords = (text) => {
  let cleaned = text;
  BAD_WORDS.forEach(word => {
    const regex = new RegExp(word, 'gi');
    cleaned = cleaned.replace(regex, '****');
  });
  return cleaned;
};