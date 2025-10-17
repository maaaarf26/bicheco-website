// Verses curated (ESV-like phrasing). You can replace or expand locally without network calls.
const VERSES = [
  { text: "For God so loved the world, that he gave his only Son, that whoever believes in him should not perish but have eternal life.", ref: "John 3:16" },
  { text: "The LORD is my shepherd; I shall not want.", ref: "Psalm 23:1" },
  { text: "I can do all things through him who strengthens me.", ref: "Philippians 4:13" },
  { text: "Trust in the LORD with all your heart, and do not lean on your own understanding.", ref: "Proverbs 3:5" },
  { text: "In the beginning, God created the heavens and the earth.", ref: "Genesis 1:1" },
  { text: "Jesus said to him, 'I am the way, and the truth, and the life.'", ref: "John 14:6" },
  { text: "Your word is a lamp to my feet and a light to my path.", ref: "Psalm 119:105" },
  { text: "Be strong and courageous. Do not be frightened, and do not be dismayed, for the LORD your God is with you wherever you go.", ref: "Joshua 1:9" },
  { text: "Come to me, all who labor and are heavy laden, and I will give you rest.", ref: "Matthew 11:28" },
  { text: "For I know the plans I have for you, declares the LORD, plans for welfare and not for evil, to give you a future and a hope.", ref: "Jeremiah 29:11" },
  { text: "Behold, children are a heritage from the LORD, the fruit of the womb a reward. Like arrows in the hand of a warrior are the children of one's youth.", ref: "Psalm 127:3-4" },
  { text: "Children, obey your parents in the Lord, for this is right. Honor your father and mother (this is the first commandment with a promise), that it may go well with you and that you may live long in the land.", ref: "Ephesians 6:1-3" },
  { text: "Children, obey your parents in the Lord, for this is right. Honor your father and mother (this is the first commandment with a promise), that it may go well with you and that you may live long in the land. Fathers, do not provoke your children to anger, but bring them up in the discipline and instruction of the Lord.", ref: "Ephesians 6:1-4" },
  { text: "Do nothing from selfish ambition or conceit, but in humility count others more significant than yourselves. Let each of you look not only to his own interests, but also to the interests of others.", ref: "Philippians 2:3-4" },
  { text: "And the King will answer them, 'Truly, I say to you, as you did it to one of the least of these my brothers, you did it to me.'", ref: "Matthew 25:40" }
];

function getRandomVerse() {
  const index = Math.floor(Math.random() * VERSES.length);
  return VERSES[index];
}

function renderRandomVerse() {
  const verse = getRandomVerse();
  const verseText = document.getElementById("verseText");
  const verseRef = document.getElementById("verseRef");
  if (verseText && verseRef) {
    verseText.textContent = `“${verse.text}”`;
    verseRef.textContent = verse.ref;
  }
}

function copyCurrentVerseToClipboard() {
  const verseText = document.getElementById("verseText");
  const verseRef = document.getElementById("verseRef");
  const toCopy = verseText && verseRef ? `${verseText.textContent} — ${verseRef.textContent}` : "";
  if (!toCopy) return;
  navigator.clipboard?.writeText(toCopy).then(() => {
    showToast("Verse copied to clipboard");
  }).catch(() => {
    showToast("Copy failed — your browser may block clipboard access.");
  });
}

function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

// Events functionality removed - replaced with Commandments and Symbols sections

function initYearInFooter() {
  const y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const targetId = anchor.getAttribute("href");
      if (targetId && targetId.length > 1) {
        e.preventDefault();
        document.querySelector(targetId)?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

function initHandlers() {
  document.getElementById("newVerseBtn")?.addEventListener("click", renderRandomVerse);
  document.getElementById("copyVerseBtn")?.addEventListener("click", copyCurrentVerseToClipboard);
}

document.addEventListener("DOMContentLoaded", () => {
  initYearInFooter();
  initSmoothScroll();
  initHandlers();
  renderRandomVerse();
});