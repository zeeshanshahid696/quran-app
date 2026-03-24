/**
 * Quran Data Seed Script
 * Populates the database with Quran Surahs and Ayahs
 */

const { sequelize, User, Surah, Ayah, Reciter, Translation } = require('../models');

// All 114 Surahs of the Quran
const surahs = [
  { surahNumber: 1, name: "الفاتحة", englishName: "Al-Fatihah", englishTranslation: "The Opening", totalAyahs: 7, revelationType: "meccan" },
  { surahNumber: 2, name: "البقرة", englishName: "Al-Baqarah", englishTranslation: "The Cow", totalAyahs: 286, revelationType: "medinan" },
  { surahNumber: 3, name: "آل عمران", englishName: "Aal-Imran", englishTranslation: "The Family of Imran", totalAyahs: 200, revelationType: "medinan" },
  { surahNumber: 4, name: "النساء", englishName: "An-Nisa", englishTranslation: "The Women", totalAyahs: 176, revelationType: "medinan" },
  { surahNumber: 5, name: "المائدة", englishName: "Al-Ma'idah", englishTranslation: "The Table Spread", totalAyahs: 120, revelationType: "medinan" },
  { surahNumber: 6, name: "الأنعام", englishName: "Al-An'am", englishTranslation: "The Cattle", totalAyahs: 165, revelationType: "meccan" },
  { surahNumber: 7, name: "الأعراف", englishName: "Al-A'raf", englishTranslation: "The Heights", totalAyahs: 206, revelationType: "meccan" },
  { surahNumber: 8, name: "الأنفال", englishName: "Al-Anfal", englishTranslation: "The Spoils of War", totalAyahs: 75, revelationType: "medinan" },
  { surahNumber: 9, name: "التوبة", englishName: "At-Tawbah", englishTranslation: "The Repentance", totalAyahs: 129, revelationType: "medinan" },
  { surahNumber: 10, name: "يونس", englishName: "Yunus", englishTranslation: "Jonah", totalAyahs: 109, revelationType: "meccan" },
  { surahNumber: 11, name: "هود", englishName: "Hud", englishTranslation: "Hud", totalAyahs: 123, revelationType: "meccan" },
  { surahNumber: 12, name: "يوسف", englishName: "Yusuf", englishTranslation: "Joseph", totalAyahs: 111, revelationType: "meccan" },
  { surahNumber: 13, name: "الرعد", englishName: "Ar-Ra'd", englishTranslation: "The Thunder", totalAyahs: 43, revelationType: "medinan" },
  { surahNumber: 14, name: "إبراهيم", englishName: "Ibrahim", englishTranslation: "Abraham", totalAyahs: 52, revelationType: "meccan" },
  { surahNumber: 15, name: "الحجر", englishName: "Al-Hijr", englishTranslation: "The Rocky Tract", totalAyahs: 99, revelationType: "meccan" },
  { surahNumber: 16, name: "النحل", englishName: "An-Nahl", englishTranslation: "The Bee", totalAyahs: 128, revelationType: "meccan" },
  { surahNumber: 17, name: "الإسراء", englishName: "Al-Isra", englishTranslation: "The Night Journey", totalAyahs: 111, revelationType: "meccan" },
  { surahNumber: 18, name: "الكهف", englishName: "Al-Kahf", englishTranslation: "The Cave", totalAyahs: 110, revelationType: "meccan" },
  { surahNumber: 19, name: "مريم", englishName: "Maryam", englishTranslation: "Mary", totalAyahs: 98, revelationType: "meccan" },
  { surahNumber: 20, name: "طه", englishName: "Ta-Ha", englishTranslation: "Ta-Ha", totalAyahs: 135, revelationType: "meccan" },
  { surahNumber: 21, name: "الأنبياء", englishName: "Al-Anbiya", englishTranslation: "The Prophets", totalAyahs: 112, revelationType: "meccan" },
  { surahNumber: 22, name: "الحج", englishName: "Al-Hajj", englishTranslation: "The Pilgrimage", totalAyahs: 78, revelationType: "medinan" },
  { surahNumber: 23, name: "المؤمنون", englishName: "Al-Mu'minun", englishTranslation: "The Believers", totalAyahs: 118, revelationType: "meccan" },
  { surahNumber: 24, name: "النور", englishName: "An-Nur", englishTranslation: "The Light", totalAyahs: 64, revelationType: "medinan" },
  { surahNumber: 25, name: "الفرقان", englishName: "Al-Furqan", englishTranslation: "The Criterion", totalAyahs: 77, revelationType: "meccan" },
  { surahNumber: 26, name: "الشعراء", englishName: "Ash-Shu'ara", englishTranslation: "The Poets", totalAyahs: 227, revelationType: "meccan" },
  { surahNumber: 27, name: "النمل", englishName: "An-Naml", englishTranslation: "The Ant", totalAyahs: 93, revelationType: "meccan" },
  { surahNumber: 28, name: "القصص", englishName: "Al-Qasas", englishTranslation: "The Stories", totalAyahs: 88, revelationType: "meccan" },
  { surahNumber: 29, name: "العنكبوت", englishName: "Al-Ankabut", englishTranslation: "The Spider", totalAyahs: 69, revelationType: "meccan" },
  { surahNumber: 30, name: "الروم", englishName: "Ar-Rum", englishTranslation: "The Romans", totalAyahs: 60, revelationType: "meccan" },
  { surahNumber: 31, name: "لقمان", englishName: "Luqman", englishTranslation: "Luqman", totalAyahs: 34, revelationType: "meccan" },
  { surahNumber: 32, name: "السجدة", englishName: "As-Sajdah", englishTranslation: "The Prostration", totalAyahs: 30, revelationType: "meccan" },
  { surahNumber: 33, name: "الأحزاب", englishName: "Al-Ahzab", englishTranslation: "The Combined Forces", totalAyahs: 73, revelationType: "medinan" },
  { surahNumber: 34, name: "سبأ", englishName: "Saba", englishTranslation: "Sheba", totalAyahs: 54, revelationType: "meccan" },
  { surahNumber: 35, name: "فاطر", englishName: "Fatir", englishTranslation: "Originator", totalAyahs: 45, revelationType: "meccan" },
  { surahNumber: 36, name: "يس", englishName: "Ya-Sin", englishTranslation: "Ya Sin", totalAyahs: 83, revelationType: "meccan" },
  { surahNumber: 37, name: "الصافات", englishName: "As-Saffat", englishTranslation: "Those Who Set The Ranks", totalAyahs: 182, revelationType: "meccan" },
  { surahNumber: 38, name: "ص", englishName: "Sad", englishTranslation: "The Letter Sad", totalAyahs: 88, revelationType: "meccan" },
  { surahNumber: 39, name: "الزمر", englishName: "Az-Zumar", englishTranslation: "The Troops", totalAyahs: 75, revelationType: "meccan" },
  { surahNumber: 40, name: "غافر", englishName: "Ghafir", englishTranslation: "The Forgiver", totalAyahs: 85, revelationType: "meccan" },
  { surahNumber: 41, name: "فصلت", englishName: "Fussilat", englishTranslation: "Explained in Detail", totalAyahs: 54, revelationType: "meccan" },
  { surahNumber: 42, name: "الشورى", englishName: "Ash-Shura", englishTranslation: "The Consultation", totalAyahs: 53, revelationType: "meccan" },
  { surahNumber: 43, name: "الزخرف", englishName: "Az-Zukhruf", englishTranslation: "The Ornaments of Gold", totalAyahs: 89, revelationType: "meccan" },
  { surahNumber: 44, name: "الدخان", englishName: "Ad-Dukhan", englishTranslation: "The Smoke", totalAyahs: 59, revelationType: "meccan" },
  { surahNumber: 45, name: "الجاثية", englishName: "Al-Jathiyah", englishTranslation: "The Crouching", totalAyahs: 37, revelationType: "meccan" },
  { surahNumber: 46, name: "الأحقاف", englishName: "Al-Ahqaf", englishTranslation: "The Wind-Curved Sandhills", totalAyahs: 35, revelationType: "meccan" },
  { surahNumber: 47, name: "محمد", englishName: "Muhammad", englishTranslation: "Muhammad", totalAyahs: 38, revelationType: "medinan" },
  { surahNumber: 48, name: "الفتح", englishName: "Al-Fath", englishTranslation: "The Victory", totalAyahs: 29, revelationType: "medinan" },
  { surahNumber: 49, name: "الحجرات", englishName: "Al-Hujurat", englishTranslation: "The Rooms", totalAyahs: 18, revelationType: "medinan" },
  { surahNumber: 50, name: "ق", englishName: "Qaf", englishTranslation: "The Letter Qaf", totalAyahs: 45, revelationType: "meccan" },
  { surahNumber: 51, name: "الذاريات", englishName: "Adh-Dhariyat", englishTranslation: "The Winnowing Winds", totalAyahs: 60, revelationType: "meccan" },
  { surahNumber: 52, name: "الطور", englishName: "At-Tur", englishTranslation: "The Mount", totalAyahs: 49, revelationType: "meccan" },
  { surahNumber: 53, name: "النجم", englishName: "An-Najm", englishTranslation: "The Star", totalAyahs: 62, revelationType: "meccan" },
  { surahNumber: 54, name: "القمر", englishName: "Al-Qamar", englishTranslation: "The Moon", totalAyahs: 55, revelationType: "meccan" },
  { surahNumber: 55, name: "الرحمن", englishName: "Ar-Rahman", englishTranslation: "The Beneficent", totalAyahs: 78, revelationType: "medinan" },
  { surahNumber: 56, name: "الواقعة", englishName: "Al-Waqi'ah", englishTranslation: "The Inevitable", totalAyahs: 96, revelationType: "meccan" },
  { surahNumber: 57, name: "الحديد", englishName: "Al-Hadid", englishTranslation: "The Iron", totalAyahs: 29, revelationType: "medinan" },
  { surahNumber: 58, name: "المجادلة", englishName: "Al-Mujadila", englishTranslation: "The Pleading Woman", totalAyahs: 22, revelationType: "medinan" },
  { surahNumber: 59, name: "الحشر", englishName: "Al-Hashr", englishTranslation: "The Exile", totalAyahs: 24, revelationType: "medinan" },
  { surahNumber: 60, name: "الممتحنة", englishName: "Al-Mumtahanah", englishTranslation: "She that is to be examined", totalAyahs: 13, revelationType: "medinan" },
  { surahNumber: 61, name: "الصف", englishName: "As-Saff", englishTranslation: "The Ranks", totalAyahs: 14, revelationType: "medinan" },
  { surahNumber: 62, name: "الجمعة", englishName: "Al-Jumu'ah", englishTranslation: "The Congregation", totalAyahs: 11, revelationType: "medinan" },
  { surahNumber: 63, name: "المنافقون", englishName: "Al-Munafiqun", englishTranslation: "The Hypocrites", totalAyahs: 11, revelationType: "medinan" },
  { surahNumber: 64, name: "التغابن", englishName: "At-Taghabun", englishTranslation: "The Mutual Disillusion", totalAyahs: 18, revelationType: "medinan" },
  { surahNumber: 65, name: "الطلاق", englishName: "At-Talaq", englishTranslation: "The Divorce", totalAyahs: 12, revelationType: "medinan" },
  { surahNumber: 66, name: "التحريم", englishName: "At-Tahrim", englishTranslation: "The Prohibition", totalAyahs: 12, revelationType: "medinan" },
  { surahNumber: 67, name: "الملك", englishName: "Al-Mulk", englishTranslation: "The Sovereignty", totalAyahs: 30, revelationType: "meccan" },
  { surahNumber: 68, name: "القلم", englishName: "Al-Qalam", englishTranslation: "The Pen", totalAyahs: 52, revelationType: "meccan" },
  { surahNumber: 69, name: "الحاقة", englishName: "Al-Haqqah", englishTranslation: "The Reality", totalAyahs: 52, revelationType: "meccan" },
  { surahNumber: 70, name: "المعارج", englishName: "Al-Ma'arij", englishTranslation: "The Ascending Stairways", totalAyahs: 44, revelationType: "meccan" },
  { surahNumber: 71, name: "نوح", englishName: "Nuh", englishTranslation: "Noah", totalAyahs: 28, revelationType: "meccan" },
  { surahNumber: 72, name: "الجن", englishName: "Al-Jinn", englishTranslation: "The Jinn", totalAyahs: 28, revelationType: "meccan" },
  { surahNumber: 73, name: "المزمل", englishName: "Al-Muzzammil", englishTranslation: "The Enshrouded One", totalAyahs: 20, revelationType: "meccan" },
  { surahNumber: 74, name: "المدثر", englishName: "Al-Muddaththir", englishTranslation: "The Cloaked One", totalAyahs: 56, revelationType: "meccan" },
  { surahNumber: 75, name: "القيامة", englishName: "Al-Qiyamah", englishTranslation: "The Resurrection", totalAyahs: 40, revelationType: "meccan" },
  { surahNumber: 76, name: "الإنسان", englishName: "Al-Insan", englishTranslation: "The Human", totalAyahs: 31, revelationType: "medinan" },
  { surahNumber: 77, name: "المرسلات", englishName: "Al-Mursalat", englishTranslation: "The Emissaries", totalAyahs: 50, revelationType: "meccan" },
  { surahNumber: 78, name: "النبأ", englishName: "An-Naba", englishTranslation: "The Tidings", totalAyahs: 40, revelationType: "meccan" },
  { surahNumber: 79, name: "النازعات", englishName: "An-Nazi'at", englishTranslation: "Those who drag forth", totalAyahs: 46, revelationType: "meccan" },
  { surahNumber: 80, name: "عبس", englishName: "Abasa", englishTranslation: "He Frowned", totalAyahs: 42, revelationType: "meccan" },
  { surahNumber: 81, name: "التكوير", englishName: "At-Takwir", englishTranslation: "The Overthrowing", totalAyahs: 29, revelationType: "meccan" },
  { surahNumber: 82, name: "الانفطار", englishName: "Al-Infitar", englishTranslation: "The Cleaving", totalAyahs: 19, revelationType: "meccan" },
  { surahNumber: 83, name: "المطففين", englishName: "Al-Mutaffifin", englishTranslation: "The Defrauding", totalAyahs: 36, revelationType: "meccan" },
  { surahNumber: 84, name: "الانشقاق", englishName: "Al-Inshiqaq", englishTranslation: "The Sundering", totalAyahs: 25, revelationType: "meccan" },
  { surahNumber: 85, name: "البروج", englishName: "Al-Buruj", englishTranslation: "The Mansions of the Stars", totalAyahs: 22, revelationType: "meccan" },
  { surahNumber: 86, name: "الطارق", englishName: "At-Tariq", englishTranslation: "The Nightcomer", totalAyahs: 17, revelationType: "meccan" },
  { surahNumber: 87, name: "الأعلى", englishName: "Al-A'la", englishTranslation: "The Most High", totalAyahs: 19, revelationType: "meccan" },
  { surahNumber: 88, name: "الغاشية", englishName: "Al-Ghashiyah", englishTranslation: "The Overwhelming", totalAyahs: 26, revelationType: "meccan" },
  { surahNumber: 89, name: "الفجر", englishName: "Al-Fajr", englishTranslation: "The Dawn", totalAyahs: 30, revelationType: "meccan" },
  { surahNumber: 90, name: "البلد", englishName: "Al-Balad", englishTranslation: "The City", totalAyahs: 20, revelationType: "meccan" },
  { surahNumber: 91, name: "الشمس", englishName: "Ash-Shams", englishTranslation: "The Sun", totalAyahs: 15, revelationType: "meccan" },
  { surahNumber: 92, name: "الليل", englishName: "Al-Layl", englishTranslation: "The Night", totalAyahs: 21, revelationType: "meccan" },
  { surahNumber: 93, name: "الضحى", englishName: "Ad-Duhaa", englishTranslation: "The Morning Hours", totalAyahs: 11, revelationType: "meccan" },
  { surahNumber: 94, name: "الشرح", englishName: "Ash-Sharh", englishTranslation: "The Relief", totalAyahs: 8, revelationType: "meccan" },
  { surahNumber: 95, name: "التين", englishName: "At-Tin", englishTranslation: "The Fig", totalAyahs: 8, revelationType: "meccan" },
  { surahNumber: 96, name: "العلق", englishName: "Al-Alaq", englishTranslation: "The Clot", totalAyahs: 19, revelationType: "meccan" },
  { surahNumber: 97, name: "القدر", englishName: "Al-Qadr", englishTranslation: "The Power", totalAyahs: 5, revelationType: "meccan" },
  { surahNumber: 98, name: "البينة", englishName: "Al-Bayyinah", englishTranslation: "The Clear Proof", totalAyahs: 8, revelationType: "medinan" },
  { surahNumber: 99, name: "الزلزلة", englishName: "Az-Zalzalah", englishTranslation: "The Earthquake", totalAyahs: 8, revelationType: "medinan" },
  { surahNumber: 100, name: "العاديات", englishName: "Al-Adiyat", englishTranslation: "The Courser", totalAyahs: 11, revelationType: "meccan" },
  { surahNumber: 101, name: "القارعة", englishName: "Al-Qari'ah", englishTranslation: "The Calamity", totalAyahs: 11, revelationType: "meccan" },
  { surahNumber: 102, name: "التكاثر", englishName: "At-Takathur", englishTranslation: "The Rivalry in world", totalAyahs: 8, revelationType: "meccan" },
  { surahNumber: 103, name: "العصر", englishName: "Al-Asr", englishTranslation: "The Declining Day", totalAyahs: 3, revelationType: "meccan" },
  { surahNumber: 104, name: "الهمزة", englishName: "Al-Humazah", englishTranslation: "The Traducer", totalAyahs: 9, revelationType: "meccan" },
  { surahNumber: 105, name: "الفيل", englishName: "Al-Fil", englishTranslation: "The Elephant", totalAyahs: 5, revelationType: "meccan" },
  { surahNumber: 106, name: "قريش", englishName: "Quraysh", englishTranslation: "Quraysh", totalAyahs: 4, revelationType: "meccan" },
  { surahNumber: 107, name: "الماعون", englishName: "Al-Ma'un", englishTranslation: "The Small Kindnesses", totalAyahs: 7, revelationType: "meccan" },
  { surahNumber: 108, name: "الكوثر", englishName: "Al-Kawthar", englishTranslation: "The Abundance", totalAyahs: 3, revelationType: "meccan" },
  { surahNumber: 109, name: "الكافرون", englishName: "Al-Kafirun", englishTranslation: "The Disbelievers", totalAyahs: 6, revelationType: "meccan" },
  { surahNumber: 110, name: "النصر", englishName: "An-Nasr", englishTranslation: "The Divine Support", totalAyahs: 3, revelationType: "medinan" },
  { surahNumber: 111, name: "المسد", englishName: "Al-Masad", englishTranslation: "The Palm Fiber", totalAyahs: 5, revelationType: "meccan" },
  { surahNumber: 112, name: "الإخلاص", englishName: "Al-Ikhlas", englishTranslation: "The Sincerity", totalAyahs: 4, revelationType: "meccan" },
  { surahNumber: 113, name: "الفلق", englishName: "Al-Falaq", englishTranslation: "The Daybreak", totalAyahs: 5, revelationType: "meccan" },
  { surahNumber: 114, name: "الناس", englishName: "An-Nas", englishTranslation: "Mankind", totalAyahs: 6, revelationType: "meccan" }
];

// Sample Ayahs for Surah Al-Fatihah
const sampleAyahs = [
  { surahNumber: 1, ayahNumber: 1, text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ", textSimple: "bismi allahi alrrahmani alrrahimi" },
  { surahNumber: 1, ayahNumber: 2, text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ", textSimple: "alhamdu lillahi rabbi alAAalameena" },
  { surahNumber: 1, ayahNumber: 3, text: "الرَّحْمَٰنِ الرَّحِيمِ", textSimple: "alrrahmani alrrahimi" },
  { surahNumber: 1, ayahNumber: 4, text: "مَالِكِ يَوْمِ الدِّينِ", textSimple: "maliki yawmi alddeeni" },
  { surahNumber: 1, ayahNumber: 5, text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ", textSimple: "iyyaka naAAbudu wa-iyyaka nastaAAeenu" },
  { surahNumber: 1, ayahNumber: 6, text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ", textSimple: "ihdina alssirata almustaqeema" },
  { surahNumber: 1, ayahNumber: 7, text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ", textSimple: "sirata allatheena anAAamta AAalayhim ghayri almaghdoobi AAalayhim wala alddalleena" }
];

// Sample reciters
const reciters = [
  { name: "Abdul Basit Abdul Samad", englishName: "Abdul Basit Abdul Samad", style: "murattal", language: "arabic" },
  { name: "Abdul Rahman Al-Sudais", englishName: "Abdul Rahman Al-Sudais", style: "murattal", language: "arabic" },
  { name: "Mishary Rashid Alafasy", englishName: "Mishary Rashid Alafasy", style: "murattal", language: "arabic" },
  { name: "Saoud Al-Shuraim", englishName: "Saoud Al-Shuraim", style: "murattal", language: "arabic" },
  { name: "Maher Al Muaiqly", englishName: "Maher Al Muaiqly", style: "murattal", language: "arabic" }
];

// Sample English translations
const sampleTranslations = [
  { surahNumber: 1, ayahNumber: 1, text: "In the name of Allah, the Most Gracious, the Most Merciful.", translator: "Sahih International", language: "en" },
  { surahNumber: 1, ayahNumber: 2, text: "All praise is due to Allah, Lord of the worlds.", translator: "Sahih International", language: "en" },
  { surahNumber: 1, ayahNumber: 3, text: "The Most Gracious, the Most Merciful.", translator: "Sahih International", language: "en" },
  { surahNumber: 1, ayahNumber: 4, text: "Master of the Day of Judgment.", translator: "Sahih International", language: "en" },
  { surahNumber: 1, ayahNumber: 5, text: "You alone we worship, and You alone we ask for help.", translator: "Sahih International", language: "en" },
  { surahNumber: 1, ayahNumber: 6, text: "Guide us on the Straight Path.", translator: "Sahih International", language: "en" },
  { surahNumber: 1, ayahNumber: 7, text: "The path of those who have received Your grace; not the path of those who have brought down wrath upon themselves, nor the path of those who have gone astray.", translator: "Sahih International", language: "en" }
];

async function seedDatabase() {
  try {
    console.log('Starting database seed...');

    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synced');

    // Create admin user
    const admin = await User.create({
      email: 'admin@quranapp.com',
      password: 'admin123',
      name: 'Admin',
      role: 'admin',
      isPremium: true
    });
    console.log('Admin user created');

    // Create Surahs
    for (const surah of surahs) {
      await Surah.create(surah);
    }
    console.log('114 Surahs created');

    // Create sample Ayahs
    for (const ayah of sampleAyahs) {
      const surah = await Surah.findOne({ where: { surahNumber: ayah.surahNumber } });
      if (surah) {
        await Ayah.create({
          surahId: surah.id,
          ayahNumber: ayah.ayahNumber,
          text: ayah.text,
          textSimple: ayah.textSimple,
          juz: 1,
          page: 1,
          hizb: 1
        });
      }
    }
    console.log('Sample Ayahs created');

    // Create reciters
    for (const reciter of reciters) {
      await Reciter.create(reciter);
    }
    console.log('Reciters created');

    // Create translations
    for (const translation of sampleTranslations) {
      const surah = await Surah.findOne({ where: { surahNumber: translation.surahNumber } });
      const ayah = await Ayah.findOne({ where: { surahId: surah.id, ayahNumber: translation.ayahNumber } });
      if (ayah) {
        await Translation.create({
          ayahId: ayah.id,
          text: translation.text,
          translator: translation.translator,
          language: translation.language
        });
      }
    }
    console.log('Translations created');

    console.log('\n✅ Database seeded successfully!');
    console.log('Admin login: admin@quranapp.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
