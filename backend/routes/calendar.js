/**
 * Calendar Routes
 * Islamic Hijri calendar and events
 */

const express = require('express');
const router = express.Router();
const moment = require('moment');

// Get current Hijri date
router.get('/today', async (req, res) => {
  try {
    const today = new Date();
    
    // Simple approximation - in production, use a proper Hijri library
    const hijriYear = Math.floor((today.getTime() - new Date('622-07-16').getTime()) / (354.367 * 24 * 60 * 60 * 1000)) + 1;
    const hijriMonth = ((today.getMonth() + 1) % 12) || 12;
    const hijriDay = today.getDate();

    res.json({
      success: true,
      data: {
        gregorian: {
          date: today.toISOString().split('T')[0],
          day: today.getDate(),
          month: today.getMonth() + 1,
          year: today.getFullYear(),
          dayName: today.toLocaleDateString('en-US', { weekday: 'long' }),
        },
        hijri: {
          day: hijriDay,
          month: hijriMonth,
          year: hijriYear,
          monthName: getHijriMonthName(hijriMonth),
          dayName: today.toLocaleDateString('ar-SA', { weekday: 'long' }),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch date.',
    });
  }
});

// Get Islamic events
router.get('/events', async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;

    const events = [
      {
        name: 'Islamic New Year',
        arabicName: 'رأس السنة الهجرية',
        date: `${year}-07-19`,
        hijriDate: '1 Muharram',
        type: 'holiday',
      },
      {
        name: 'Day of Ashura',
        arabicName: 'يوم عاشوراء',
        date: `${year}-07-28`,
        hijriDate: '10 Muharram',
        type: 'fasting',
      },
      {
        name: 'Mawlid al-Nabi',
        arabicName: 'المولد النبوي',
        date: `${year}-09-27`,
        hijriDate: '12 Rabi al-Awwal',
        type: 'holiday',
      },
      {
        name: 'Start of Ramadan',
        arabicName: 'بداية رمضان',
        date: `${year}-03-11`,
        hijriDate: '1 Ramadan',
        type: 'fasting',
      },
      {
        name: 'Laylat al-Qadr',
        arabicName: 'ليلة القدر',
        date: `${year}-04-06`,
        hijriDate: '27 Ramadan',
        type: 'special',
      },
      {
        name: 'Eid al-Fitr',
        arabicName: 'عيد الفطر',
        date: `${year}-04-10`,
        hijriDate: '1 Shawwal',
        type: 'holiday',
      },
      {
        name: 'Day of Arafah',
        arabicName: 'يوم عرفة',
        date: `${year}-06-16`,
        hijriDate: '9 Dhu al-Hijjah',
        type: 'fasting',
      },
      {
        name: 'Eid al-Adha',
        arabicName: 'عيد الأضحى',
        date: `${year}-06-17`,
        hijriDate: '10 Dhu al-Hijjah',
        type: 'holiday',
      },
    ];

    res.json({
      success: true,
      data: { events },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch events.',
    });
  }
});

// Convert Gregorian to Hijri
router.post('/convert', async (req, res) => {
  try {
    const { date } = req.body;
    const gregorianDate = new Date(date);

    // Simple approximation
    const hijriYear = Math.floor((gregorianDate.getTime() - new Date('622-07-16').getTime()) / (354.367 * 24 * 60 * 60 * 1000)) + 1;
    const hijriMonth = ((gregorianDate.getMonth() + 1) % 12) || 12;
    const hijriDay = gregorianDate.getDate();

    res.json({
      success: true,
      data: {
        gregorian: {
          date: gregorianDate.toISOString().split('T')[0],
          day: gregorianDate.getDate(),
          month: gregorianDate.getMonth() + 1,
          year: gregorianDate.getFullYear(),
        },
        hijri: {
          day: hijriDay,
          month: hijriMonth,
          year: hijriYear,
          monthName: getHijriMonthName(hijriMonth),
        },
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to convert date.',
    });
  }
});

function getHijriMonthName(month) {
  const months = [
    'Muharram',
    'Safar',
    'Rabi al-Awwal',
    'Rabi al-Thani',
    'Jumada al-Awwal',
    'Jumada al-Thani',
    'Rajab',
    'Shaban',
    'Ramadan',
    'Shawwal',
    'Dhu al-Qadah',
    'Dhu al-Hijjah',
  ];
  return months[month - 1];
}

module.exports = router;
