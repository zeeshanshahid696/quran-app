/**
 * Bookmark Routes
 * User bookmark management
 */

const express = require('express');
const router = express.Router();
const { Bookmark, BookmarkFolder } = require('../models');
const { authenticate } = require('../middleware/auth');
const { createBookmarkValidation } = require('../middleware/validation');

// Get all bookmarks
router.get('/', authenticate, async (req, res) => {
  try {
    const { folderId, isFavorite, page = 1, limit = 50 } = req.query;

    const where = { userId: req.userId };
    if (folderId) where.folderId = folderId;
    if (isFavorite !== undefined) where.isFavorite = isFavorite === 'true';

    const bookmarks = await Bookmark.findAndCountAll({
      where,
      order: [['createdAt', 'DESC']],
      offset: (page - 1) * limit,
      limit: parseInt(limit),
    });

    res.json({
      success: true,
      data: {
        bookmarks: bookmarks.rows,
        total: bookmarks.count,
        page: parseInt(page),
        totalPages: Math.ceil(bookmarks.count / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch bookmarks.',
    });
  }
});

// Create bookmark
router.post('/', authenticate, createBookmarkValidation, async (req, res) => {
  try {
    const { verseKey, surahNumber, ayahNumber, note, folderId, tags, color } = req.body;

    // Check if already bookmarked
    const existing = await Bookmark.findOne({
      where: { userId: req.userId, verseKey },
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'This verse is already bookmarked.',
      });
    }

    const bookmark = await Bookmark.create({
      userId: req.userId,
      verseKey,
      surahNumber,
      ayahNumber,
      note,
      folderId,
      tags,
      color,
    });

    res.status(201).json({
      success: true,
      message: 'Bookmark created successfully.',
      data: { bookmark },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create bookmark.',
    });
  }
});

// Update bookmark
router.patch('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { note, folderId, tags, color, isFavorite } = req.body;

    const bookmark = await Bookmark.findOne({
      where: { id, userId: req.userId },
    });

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: 'Bookmark not found.',
      });
    }

    if (note !== undefined) bookmark.note = note;
    if (folderId !== undefined) bookmark.folderId = folderId;
    if (tags !== undefined) bookmark.tags = tags;
    if (color !== undefined) bookmark.color = color;
    if (isFavorite !== undefined) bookmark.isFavorite = isFavorite;

    await bookmark.save();

    res.json({
      success: true,
      message: 'Bookmark updated successfully.',
      data: { bookmark },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update bookmark.',
    });
  }
});

// Delete bookmark
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;

    const bookmark = await Bookmark.findOne({
      where: { id, userId: req.userId },
    });

    if (!bookmark) {
      return res.status(404).json({
        success: false,
        message: 'Bookmark not found.',
      });
    }

    await bookmark.destroy();

    res.json({
      success: true,
      message: 'Bookmark deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete bookmark.',
    });
  }
});

// Get bookmark folders
router.get('/folders', authenticate, async (req, res) => {
  try {
    const folders = await BookmarkFolder.findAll({
      where: { userId: req.userId },
      order: [['sortOrder', 'ASC'], ['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: { folders },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch folders.',
    });
  }
});

// Create folder
router.post('/folders', authenticate, async (req, res) => {
  try {
    const { name, description, color, icon } = req.body;

    const folder = await BookmarkFolder.create({
      userId: req.userId,
      name,
      description,
      color,
      icon,
    });

    res.status(201).json({
      success: true,
      message: 'Folder created successfully.',
      data: { folder },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create folder.',
    });
  }
});

// Update folder
router.patch('/folders/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, color, icon, sortOrder } = req.body;

    const folder = await BookmarkFolder.findOne({
      where: { id, userId: req.userId },
    });

    if (!folder) {
      return res.status(404).json({
        success: false,
        message: 'Folder not found.',
      });
    }

    if (name !== undefined) folder.name = name;
    if (description !== undefined) folder.description = description;
    if (color !== undefined) folder.color = color;
    if (icon !== undefined) folder.icon = icon;
    if (sortOrder !== undefined) folder.sortOrder = sortOrder;

    await folder.save();

    res.json({
      success: true,
      message: 'Folder updated successfully.',
      data: { folder },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update folder.',
    });
  }
});

// Delete folder
router.delete('/folders/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;

    const folder = await BookmarkFolder.findOne({
      where: { id, userId: req.userId },
    });

    if (!folder) {
      return res.status(404).json({
        success: false,
        message: 'Folder not found.',
      });
    }

    if (folder.isDefault) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete default folder.',
      });
    }

    await folder.destroy();

    res.json({
      success: true,
      message: 'Folder deleted successfully.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete folder.',
    });
  }
});

module.exports = router;
