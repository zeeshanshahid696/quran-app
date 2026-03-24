/**
 * Database Seed Script
 * Populates the database with initial Quran data
 */

const { sequelize, Surah, Ayah, Reciter, Theme } = require('../models');

// Surah data
const surahsData = [
  { number: 1, name: 'Al-Fatiha', arabicName: 'الفاتحة', englishName: 'The Opening', revelationType: 'Meccan', verseCount: 7, pageStart: 1, pageEnd: 1, juzStart: 1, juzEnd: 1 },
  { number: 2, name: 'Al-Baqarah', arabicName: 'البقرة', englishName: 'The Cow', revelationType: 'Medinan', verseCount: 286, pageStart: 2, pageEnd: 49, juzStart: 1, juzEnd: 3 },
  { number: 3, name: 'Aal-E-Imran', arabicName: 'آل عمران', englishName: 'The Family of Imran', revelationType: 'Medinan', verseCount: 200, pageStart: 50, pageEnd: 76, juzStart: 3, juzEnd: 4 },
  { number: 4, name: 'An-Nisa', arabicName: 'النساء', englishName: 'The Women', revelationType: 'Medinan', verseCount: 176, pageStart: 77, pageEnd: 106, juzStart: 4, juzEnd: 6 },
  { number: 5, name: 'Al-Ma\'idah', arabicName: 'المائدة', englishName: 'The Table Spread', revelationType: 'Medinan', verseCount: 120, pageStart: 106, pageEnd: 127, juzStart: 6, juzEnd: 7 },
  { number: 6, name: 'Al-An\'am', arabicName: 'الأنعام', englishName: 'The Cattle', revelationType: 'Meccan', verseCount: 165, pageStart: 128, pageEnd: 150, juzStart: 7, juzEnd: 8 },
  { number: 7, name: 'Al-A\'raf', arabicName: 'الأعراف', englishName: 'The Heights', revelationType: 'Meccan', verseCount: 206, pageStart: 151, pageEnd: 176, juzStart: 8, juzEnd: 9 },
  { number: 8, name: 'Al-Anfal', arabicName: 'الأنفال', englishName: 'The Spoils of War', revelationType: 'Medinan', verseCount: 75, pageStart: 177, pageEnd: 186, juzStart: 9, juzEnd: 10 },
  { number: 9, name: 'At-Tawbah', arabicName: 'التوبة', englishName: 'The Repentance', revelationType: 'Medinan', verseCount: 129, pageStart: 187, pageEnd: 207, juzStart: 10, juzEnd: 11, bismillahPre: false },
  { number: 10, name: 'Yunus', arabicName: 'يونس', englishName: 'Jonah', revelationType: 'Meccan', verseCount: 109, pageStart: 208, pageEnd: 221, juzStart: 11, juzEnd: 11 },
  // ... Add all 114 surahs
];

// Reciters data
const recitersData = [
  {
    reciterId: 'alafasy',
    name: 'Mishary Rashid Alafasy',
    arabicName: 'مشاري راشد العفاسي',
    riwayah: 'Hafs',
    style: 'Murattal',
    bitrate: '128kbps',
    isFeatured: true,
  },
  {
    reciterId: 'sudais',
    name: 'Abdul Rahman Al-Sudais',
    arabicName: 'عبد الرحمن السديس',
    riwayah: 'Hafs',
    style: 'Mujawwad',
    bitrate: '192kbps',
    isFeatured: true,
  },
  {
    reciterId: 'basit',
    name: 'Abdul Basit Abdul Samad',
    arabicName: 'عبد الباسط عبد الصمد',
    riwayah: 'Hafs',
    style: 'Mujawwad',
    bitrate: '128kbps',
    isFeatured: true,
  },
  {
    reciterId: 'minshawi',
    name: 'Mohamed Siddiq El-Minshawi',
    arabicName: 'محمد صديق المنشاوي',
    riwayah: 'Hafs',
    style: 'Murattal',
    bitrate: '128kbps',
  },
  {
    reciterId: 'shuraim',
    name: 'Saud Al-Shuraim',
    arabicName: 'سعود الشريم',
    riwayah: 'Hafs',
    style: 'Murattal',
    bitrate: '128kbps',
  },
];

// Themes data
const themesData = [
  {
    themeId: 'patience',
    title: 'Patience',
    arabicTitle: 'الصبر',
    description: 'Verses about patience and perseverance',
    keywords: ['patience', 'sabr', 'perseverance', 'endurance'],
    category: 'Akhlaaq',
    color: '#4CAF50',
  },
  {
    themeId: 'mercy',
    title: 'Mercy',
    arabicTitle: 'الرحمة',
    description: 'Verses about Allah\'s mercy and compassion',
    keywords: ['mercy', 'rahmah', 'compassion', 'forgiveness'],
    category: 'Aqeedah',
    color: '#2196F3',
  },
  {
    themeId: 'gratitude',
    title: 'Gratitude',
    arabicTitle: 'الشكر',
    description: 'Verses about being thankful to Allah',
    keywords: ['gratitude', 'shukr', 'thankful', 'thanks'],
    category: 'Ibadah',
    color: '#FF9800',
  },
  {
    themeId: 'charity',
    title: 'Charity',
    arabicTitle: 'الصدقة',
    description: 'Verses about giving and charity',
    keywords: ['charity', 'sadaqah', 'zakat', 'giving', 'help'],
    category: 'Muamalat',
    color: '#9C27B0',
  },
  {
    themeId: 'prayer',
    title: 'Prayer',
    arabicTitle: 'الصلاة',
    description: 'Verses about Salah (prayer)',
    keywords: ['prayer', 'salah', 'namaz', 'worship'],
    category: 'Ibadah',
    color: '#673AB7',
  },
  {
    themeId: 'parents',
    title: 'Parents',
    arabicTitle: 'الوالدين',
    description: 'Verses about kindness to parents',
    keywords: ['parents', 'mother', 'father', 'kindness', 'family'],
    category: 'Akhlaaq',
    color: '#E91E63',
  },
  {
    themeId: 'forgiveness',
    title: 'Forgiveness',
    arabicTitle: 'المغفرة',
    description: 'Verses about seeking forgiveness',
    keywords: ['forgiveness', 'istighfar', 'taubah', 'repentance'],
    category: 'Ibadah',
    color: '#00BCD4',
  },
  {
    themeId: 'justice',
    title: 'Justice',
    arabicTitle: 'العدل',
    description: 'Verses about justice and fairness',
    keywords: ['justice', 'adl', 'fairness', 'equity'],
    category: 'Muamalat',
    color: '#795548',
  },
];

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');

    // Sync database
    await sequelize.sync({ force: true });
    console.log('Database synchronized.');

    // Seed Surahs
    console.log('Seeding Surahs...');
    for (const surah of surahsData) {
      await Surah.create(surah);
    }
    console.log(`Seeded ${surahsData.length} Surahs.`);

    // Seed Reciters
    console.log('Seeding Reciters...');
    for (const reciter of recitersData) {
      await Reciter.create(reciter);
    }
    console.log(`Seeded ${recitersData.length} Reciters.`);

    // Seed Themes
    console.log('Seeding Themes...');
    for (const theme of themesData) {
      await Theme.create(theme);
    }
    console.log(`Seeded ${themesData.length} Themes.`);

    // Create admin user
    const { User, UserSetting } = require('../models');
    const adminUser = await User.create({
      email: 'admin@quranapp.com',
      password: 'Admin@123',
      fullName: 'Admin User',
      role: 'superadmin',
      isEmailVerified: true,
    });

    await UserSetting.create({
      userId: adminUser.id,
    });

    console.log('Admin user created:');
    console.log('Email: admin@quranapp.com');
    console.log('Password: Admin@123');

    console.log('\nDatabase seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
