// Fallback data for when Supabase is unavailable
// This mirrors the seeded database content exactly

import { Faith, GameMode, Category, Question } from "./supabase";

const FAITH_ID = "muslim-001";
const MODE_IDS = {
  "most-likely-to": "mode-001",
  "would-you-rather": "mode-002",
  "never-have-i-ever": "mode-003",
  "truth-or-dare": "mode-004",
  "hotter-takes": "mode-005",
};
const CAT_IDS = {
  funny: "cat-001",
  deep: "cat-002",
  "halal-spicy": "cat-003",
  mixed: "cat-004",
};

export const fallbackFaiths: Faith[] = [
  { id: FAITH_ID, name: "Muslim", slug: "muslim", emoji: "🕌", description: "For the ummah — faith-flavored fun with your Muslim crew", is_active: true, display_order: 1 },
  { id: "christian-001", name: "Christian", slug: "christian", emoji: "⛪", description: "Sunday school memories meet real talk", is_active: false, display_order: 2 },
  { id: "jewish-001", name: "Jewish", slug: "jewish", emoji: "✡️", description: "From Shabbat to everyday — connect with your community", is_active: false, display_order: 3 },
  { id: "hindu-001", name: "Hindu", slug: "hindu", emoji: "🕉️", description: "Temple vibes and life truths with your squad", is_active: false, display_order: 4 },
  { id: "sikh-001", name: "Sikh", slug: "sikh", emoji: "🪯", description: "Langar laughs and deep conversations", is_active: false, display_order: 5 },
  { id: "buddhist-001", name: "Buddhist", slug: "buddhist", emoji: "☸️", description: "Mindful moments and real connections", is_active: false, display_order: 6 },
];

export const fallbackGameModes: GameMode[] = [
  { id: MODE_IDS["most-likely-to"], name: "Most Likely To", slug: "most-likely-to", description: "Point at the friend who fits best", icon: "👆", instructions: "Read the prompt out loud. On the count of 3, everyone points at who they think fits best. Whoever gets the most fingers pointed at them has to explain themselves!", display_order: 1 },
  { id: MODE_IDS["would-you-rather"], name: "Would You Rather", slug: "would-you-rather", description: "Two choices, one answer — defend your pick", icon: "⚖️", instructions: "Read both options. Everyone picks a side. The minority has to defend their choice to the group!", display_order: 2 },
  { id: MODE_IDS["never-have-i-ever"], name: "Never Have I Ever", slug: "never-have-i-ever", description: "Confess or stay silent", icon: "🙈", instructions: "Read the statement. If you HAVE done it, put a finger down (or take a sip). Last person standing wins!", display_order: 3 },
  { id: MODE_IDS["truth-or-dare"], name: "Truth or Dare", slug: "truth-or-dare", description: "Reveal or face the challenge", icon: "🔥", instructions: "Pick truth or dare before seeing the prompt. No backing out! The group decides if your answer counts.", display_order: 4 },
  { id: MODE_IDS["hotter-takes"], name: "Hotter Takes", slug: "hotter-takes", description: "Hot opinions — pick a side and debate", icon: "🌶️", instructions: "Read the take. Everyone says if they agree or disagree. Then debate! No hard feelings.", display_order: 5 },
];

export const fallbackCategories: Category[] = [
  { id: CAT_IDS["funny"], name: "Funny", slug: "funny", emoji: "😂", description: "Light-hearted laughs and silly moments", display_order: 1 },
  { id: CAT_IDS["deep"], name: "Deep", slug: "deep", emoji: "💭", description: "Thought-provoking questions that spark real conversations", display_order: 2 },
  { id: CAT_IDS["halal-spicy"], name: "Halal Spicy", slug: "halal-spicy", emoji: "🌶️", description: "Cheeky but clean — pushing boundaries respectfully", display_order: 3 },
  { id: CAT_IDS["mixed"], name: "Mixed", slug: "mixed", emoji: "🎲", description: "A shuffle of everything — you never know what you'll get", display_order: 4 },
];

let qid = 0;
const q = (modeSlug: string, catSlug: string, text: string, optA?: string, optB?: string, isDare?: boolean): Question => ({
  id: `q-${++qid}`,
  faith_id: FAITH_ID,
  game_mode_id: MODE_IDS[modeSlug as keyof typeof MODE_IDS],
  category_id: CAT_IDS[catSlug as keyof typeof CAT_IDS],
  question_text: text,
  option_a: optA || null,
  option_b: optB || null,
  is_dare: isDare ?? null,
});

export const fallbackQuestions: Question[] = [
  // ===== MOST LIKELY TO — Funny =====
  q("most-likely-to", "funny", "Who is most likely to fall asleep during Taraweeh?"),
  q("most-likely-to", "funny", "Who is most likely to \"accidentally\" eat before Maghrib?"),
  q("most-likely-to", "funny", "Who is most likely to set 5 alarms for Fajr and sleep through all of them?"),
  q("most-likely-to", "funny", "Who is most likely to show up to Eid prayer in mismatched socks?"),
  q("most-likely-to", "funny", "Who is most likely to take the longest wudu known to mankind?"),
  q("most-likely-to", "funny", "Who is most likely to Google \"dua for exam\" five minutes before a test?"),
  q("most-likely-to", "funny", "Who is most likely to argue about moon sighting every single Ramadan?"),
  q("most-likely-to", "funny", "Who is most likely to bring the best biryani to a potluck?"),
  q("most-likely-to", "funny", "Who is most likely to pretend they finished the Quran when they didn't?"),
  q("most-likely-to", "funny", "Who is most likely to say \"Wallahi\" for the most unnecessary things?"),

  // ===== MOST LIKELY TO — Deep =====
  q("most-likely-to", "deep", "Who is most likely to give up everything to go live in Madinah?"),
  q("most-likely-to", "deep", "Who is most likely to memorize the entire Quran one day?"),
  q("most-likely-to", "deep", "Who is most likely to be the friend that reminds everyone to pray?"),
  q("most-likely-to", "deep", "Who is most likely to cry during a powerful khutbah?"),
  q("most-likely-to", "deep", "Who is most likely to secretly make dua for everyone in this room?"),
  q("most-likely-to", "deep", "Who is most likely to have the strongest faith during a hardship?"),
  q("most-likely-to", "deep", "Who is most likely to become a community leader at the masjid?"),
  q("most-likely-to", "deep", "Who is most likely to drop everything to help a stranger?"),

  // ===== MOST LIKELY TO — Halal Spicy =====
  q("most-likely-to", "halal-spicy", "Who is most likely to have a secret talking stage nobody knows about?"),
  q("most-likely-to", "halal-spicy", "Who is most likely to get a marriage proposal at the masjid?"),
  q("most-likely-to", "halal-spicy", "Who is most likely to have their parents find someone before they do?"),
  q("most-likely-to", "halal-spicy", "Who is most likely to slide into someone's DMs after seeing them at Jummah?"),
  q("most-likely-to", "halal-spicy", "Who is most likely to stalk their future spouse on social media for months?"),
  q("most-likely-to", "halal-spicy", "Who is most likely to catch feelings at an Islamic event?"),

  // ===== WOULD YOU RATHER — Funny =====
  q("would-you-rather", "funny", "Would you rather...", "Only eat iftar food for the rest of your life", "Never have biryani again"),
  q("would-you-rather", "funny", "Would you rather...", "Have your phone go off with a loud nasheed in a silent room", "Trip and fall in front of everyone at the masjid"),
  q("would-you-rather", "funny", "Would you rather...", "Accidentally say \"Ameen\" at the wrong time during salah", "Forget which rakah you're on every single prayer"),
  q("would-you-rather", "funny", "Would you rather...", "Have an auntie comment on your weight at every gathering", "Have an uncle ask \"so when are you getting married?\" every time"),
  q("would-you-rather", "funny", "Would you rather...", "Be known as the person who always brings store-bought food to potlucks", "Be known as the person who takes the most food home"),
  q("would-you-rather", "funny", "Would you rather...", "Have to explain to your parents what a meme is every day", "Have your parents join every WhatsApp group you're in"),
  q("would-you-rather", "funny", "Would you rather...", "Accidentally like a 3-year-old photo of someone from the masjid", "Send a voice note meant for your friend to the family group chat"),
  q("would-you-rather", "funny", "Would you rather...", "Have to wear your Eid outfit to work/school for a week", "Have to eat sahoor food for every meal for a month"),

  // ===== WOULD YOU RATHER — Deep =====
  q("would-you-rather", "deep", "Would you rather...", "Know the exact date of your death", "Know nothing but have full tawakkul"),
  q("would-you-rather", "deep", "Would you rather...", "Have your good deeds shown to everyone", "Have your sins shown to everyone"),
  q("would-you-rather", "deep", "Would you rather...", "Live a short life with strong iman", "Live a long life with average iman"),
  q("would-you-rather", "deep", "Would you rather...", "Have the ability to speak every language to spread dawah", "Have unlimited wealth to build mosques worldwide"),
  q("would-you-rather", "deep", "Would you rather...", "Be remembered for your kindness", "Be remembered for your knowledge"),
  q("would-you-rather", "deep", "Would you rather...", "Give up social media for a year and focus on worship", "Keep social media but use it only for dawah"),

  // ===== WOULD YOU RATHER — Halal Spicy =====
  q("would-you-rather", "halal-spicy", "Would you rather...", "Have your parents choose your spouse", "Find your own spouse but your parents have to approve every date activity"),
  q("would-you-rather", "halal-spicy", "Would you rather...", "Marry someone your family loves but you're not attracted to", "Marry someone you're crazy about but your family is unsure about"),
  q("would-you-rather", "halal-spicy", "Would you rather...", "Have your search history shown at a family gathering", "Have your DMs read aloud at the masjid"),
  q("would-you-rather", "halal-spicy", "Would you rather...", "Be known as the flirty one in the friend group", "Be known as the one who's secretly planning their wedding"),
  q("would-you-rather", "halal-spicy", "Would you rather...", "Have to tell your parents about every person you've ever talked to", "Have your friends expose your biggest crush to the group right now"),

  // ===== NEVER HAVE I EVER — Funny =====
  q("never-have-i-ever", "funny", "Never have I ever forgotten I was fasting and ate something"),
  q("never-have-i-ever", "funny", "Never have I ever pretended to know a surah I definitely did not know"),
  q("never-have-i-ever", "funny", "Never have I ever rushed through salah to get back to what I was doing"),
  q("never-have-i-ever", "funny", "Never have I ever made wudu and then immediately needed the bathroom"),
  q("never-have-i-ever", "funny", "Never have I ever used \"I'm fasting\" as an excuse to get out of something"),
  q("never-have-i-ever", "funny", "Never have I ever fallen asleep during a khutbah"),
  q("never-have-i-ever", "funny", "Never have I ever sent \"JazakAllah Khair\" to end a conversation I didn't want to be in"),
  q("never-have-i-ever", "funny", "Never have I ever Googled if something is halal while eating it"),
  q("never-have-i-ever", "funny", "Never have I ever said \"Inshallah\" knowing full well I had no intention of doing the thing"),
  q("never-have-i-ever", "funny", "Never have I ever blamed shaytaan for something that was 100% my choice"),

  // ===== NEVER HAVE I EVER — Deep =====
  q("never-have-i-ever", "deep", "Never have I ever questioned my faith and felt guilty about it"),
  q("never-have-i-ever", "deep", "Never have I ever felt like I wasn't Muslim enough compared to others"),
  q("never-have-i-ever", "deep", "Never have I ever cried during a dua without knowing why"),
  q("never-have-i-ever", "deep", "Never have I ever hidden my prayer from people to avoid judgement"),
  q("never-have-i-ever", "deep", "Never have I ever wished I could start over as a better Muslim"),
  q("never-have-i-ever", "deep", "Never have I ever felt a moment where I genuinely felt Allah was answering my dua"),
  q("never-have-i-ever", "deep", "Never have I ever stayed up for tahajjud when I was going through something heavy"),
  q("never-have-i-ever", "deep", "Never have I ever lost someone and it changed how I see dunya"),

  // ===== NEVER HAVE I EVER — Halal Spicy =====
  q("never-have-i-ever", "halal-spicy", "Never have I ever lowered my gaze... and then looked right back"),
  q("never-have-i-ever", "halal-spicy", "Never have I ever stalked someone's profile after seeing them at the masjid"),
  q("never-have-i-ever", "halal-spicy", "Never have I ever had a talking stage that nobody in this room knows about"),
  q("never-have-i-ever", "halal-spicy", "Never have I ever thought about marriage after one good conversation"),
  q("never-have-i-ever", "halal-spicy", "Never have I ever been told \"you need to get married\" by a random auntie"),
  q("never-have-i-ever", "halal-spicy", "Never have I ever made istikhara about a person I had no business thinking about"),

  // ===== TRUTH OR DARE — Funny (Truths) =====
  q("truth-or-dare", "funny", "What's the longest you've gone without praying and what broke the streak?", undefined, undefined, false),
  q("truth-or-dare", "funny", "What's the most haram thing you've Googled?", undefined, undefined, false),
  q("truth-or-dare", "funny", "Which auntie at the masjid are you secretly scared of?", undefined, undefined, false),
  q("truth-or-dare", "funny", "What's the most creative excuse you've used to skip a family gathering?", undefined, undefined, false),
  q("truth-or-dare", "funny", "What's the weirdest food combo you eat during sahoor?", undefined, undefined, false),

  // ===== TRUTH OR DARE — Funny (Dares) =====
  q("truth-or-dare", "funny", "Do your best impression of the imam at your local masjid", undefined, undefined, true),
  q("truth-or-dare", "funny", "Call your mom right now and tell her you're thinking about getting married", undefined, undefined, true),
  q("truth-or-dare", "funny", "Send \"Assalamu Alaikum, I need to talk to you about something important\" to a random contact", undefined, undefined, true),
  q("truth-or-dare", "funny", "Recite the last surah you memorized — no mistakes allowed or the group picks a punishment", undefined, undefined, true),
  q("truth-or-dare", "funny", "Post an Instagram story saying \"Making big life changes, please make dua\" with no context", undefined, undefined, true),

  // ===== TRUTH OR DARE — Deep (Truths) =====
  q("truth-or-dare", "deep", "What's one thing about Islam you struggled to accept but eventually came to peace with?", undefined, undefined, false),
  q("truth-or-dare", "deep", "When was the last time you genuinely felt close to Allah?", undefined, undefined, false),
  q("truth-or-dare", "deep", "What's a sin you keep going back to even though you know better?", undefined, undefined, false),
  q("truth-or-dare", "deep", "If you could ask Allah one question right now, what would it be?", undefined, undefined, false),
  q("truth-or-dare", "deep", "What's something you wish the Muslim community talked about more openly?", undefined, undefined, false),

  // ===== TRUTH OR DARE — Deep (Dares) =====
  q("truth-or-dare", "deep", "Text someone you've wronged and genuinely apologize right now", undefined, undefined, true),
  q("truth-or-dare", "deep", "Share one thing you've never told anyone in this group about your faith journey", undefined, undefined, true),
  q("truth-or-dare", "deep", "Make a genuine dua out loud for someone in this room", undefined, undefined, true),

  // ===== TRUTH OR DARE — Halal Spicy =====
  q("truth-or-dare", "halal-spicy", "What's your biggest dealbreaker in a potential spouse?", undefined, undefined, false),
  q("truth-or-dare", "halal-spicy", "Have you ever caught feelings for someone at an Islamic event? Spill.", undefined, undefined, false),
  q("truth-or-dare", "halal-spicy", "What's the most sus thing on your phone right now?", undefined, undefined, false),
  q("truth-or-dare", "halal-spicy", "Let the group go through your \"following\" list and you have to explain one person they pick", undefined, undefined, true),
  q("truth-or-dare", "halal-spicy", "Show the last person you searched on Instagram/TikTok", undefined, undefined, true),

  // ===== HOTTER TAKES — Funny =====
  q("hotter-takes", "funny", "Biryani is overrated — agree or disagree?"),
  q("hotter-takes", "funny", "The best part of Ramadan is the food, not the spirituality"),
  q("hotter-takes", "funny", "WhatsApp uncles with \"good morning\" messages are an essential part of the ummah"),
  q("hotter-takes", "funny", "Eid money should have a minimum amount — anything under £10 is disrespectful"),
  q("hotter-takes", "funny", "Mosque parking lots are more dangerous than any Formula 1 race"),
  q("hotter-takes", "funny", "The family WhatsApp group chat is a form of sabr training"),

  // ===== HOTTER TAKES — Deep =====
  q("hotter-takes", "deep", "Muslims focus too much on haram policing and not enough on personal growth"),
  q("hotter-takes", "deep", "You can be a good Muslim without praying 5 times a day"),
  q("hotter-takes", "deep", "The Muslim community is harder on women than men — and it's not even close"),
  q("hotter-takes", "deep", "Cultural expectations have become more important than actual Islamic values in our community"),
  q("hotter-takes", "deep", "Mental health is just as important as spiritual health and the ummah needs to accept that"),
  q("hotter-takes", "deep", "It's okay to take a break from religion when you're struggling — it doesn't mean you've lost your faith"),
  q("hotter-takes", "deep", "The pressure to get married young does more harm than good"),

  // ===== HOTTER TAKES — Halal Spicy =====
  q("hotter-takes", "halal-spicy", "There's nothing wrong with talking to someone before involving families"),
  q("hotter-takes", "halal-spicy", "Muslim dating apps have done more good than harm for the community"),
  q("hotter-takes", "halal-spicy", "Attraction matters just as much as deen when choosing a spouse"),
  q("hotter-takes", "halal-spicy", "If you're not ready to talk about money, you're not ready to talk about marriage"),
  q("hotter-takes", "halal-spicy", "The \"lower your gaze\" advice is used selectively and unfairly"),
];
