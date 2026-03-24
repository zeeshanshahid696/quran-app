// Simple seed endpoint for Vercel
const { sequelize, Surah, Reciter, User } = require('../models');

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') {
      return res.status(405).json({ success: false, message: 'Method not allowed' });
    }

    // Sync database (create tables)
    await sequelize.sync({ alter: true });
    console.log('Tables synced');

    // Check if surahs exist
    const surahCount = await Surah.count();
    console.log('Current surah count:', surahCount);

    if (surahCount === 0) {
      // Add initial surahs
      const surahsData = [
        { number: 1, name: 'Al-Fatiha', arabicName: 'الفاتحة', englishName: 'The Opening', revelationType: 'Meccan', verseCount: 7, pageStart: 1, pageEnd: 1, juzStart: 1, juzEnd: 1 },
        { number: 2, name: 'Al-Baqarah', arabicName: 'البقرة', englishName: 'The Cow', revelationType: 'Medinan', verseCount: 286, pageStart: 2, pageEnd: 49, juzStart: 1, juzEnd: 3 },
        { number: 3, name: 'Aal-E-Imran', arabicName: 'آل عمران', englishName: 'The Family of Imran', revelationType: 'Medinan', verseCount: 200, pageStart: 50, pageEnd: 76, juzStart: 3, juzEnd: 4 },
        { number: 4, name: 'An-Nisa', arabicName: 'النساء', englishName: 'The Women', revelationType: 'Medinan', verseCount: 176, pageStart: 77, pageEnd: 106, juzStart: 4, juzEnd: 6 },
        { number: 5, name: 'Al-Maidah', arabicName: 'المائدة', englishName: 'The Table Spread', revelationType: 'Medinan', verseCount: 120, pageStart: 106, pageEnd: 127, juzStart: 6, juzEnd: 7 },
      ];

      await Surah.bulkCreate(surahsData);
      console.log('Surahs created');
    }

    // Add a default admin user
    const adminExists = await User.findOne({ where: { email: 'admin@quranapp.com' } });
    if (!adminExists) {
      const bcrypt = require('bcryptjs');
      await User.create({
        email: 'admin@quranapp.com',
        password: await bcrypt.hash('admin123', 10),
        name: 'Admin',
        role: 'admin',
        isPremium: true,
      });
      console.log('Admin user created');
    }

    const finalCount = await Surah.count();

    res.json({
      success: true,
      message: 'Database initialized successfully',
      tables: {
        surahs: finalCount,
      },
      adminUser: {
        email: 'admin@quranapp.com',
        password: 'admin123'
      }
    });
  } catch (error) {
    console.error('Seed error:', error);
    res.status(500).json({
      success: false,
      message: 'Seeding failed',
      error: error.message
    });
  }
};
