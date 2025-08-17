const express = require('express');
const { PrismaClient } = require('@prisma/client');
const authMiddleware = require('../middleware/auth');

const prisma = new PrismaClient();
const router = express.Router();

// Get user profile
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        age: true,
        gender: true,
        bio: true,
        location: true,
        religion: true,
        caste: true,
        interests: true,
        language: true,
        profilePic: true,
        coverPhoto: true,
        createdAt: true,
      },
    });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Update user profile
router.put('/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;
  const { name, age, gender, bio, location, religion, caste, interests, language, profilePic, coverPhoto } = req.body;

  if (req.userData.userId !== id) {
    return res.status(403).json({ error: 'You are not authorized to update this profile' });
  }

  try {
    const user = await prisma.user.update({
      where: { id },
      data: {
        name,
        age,
        gender,
        bio,
        location,
        religion,
        caste,
        interests,
        language,
        profilePic,
        coverPhoto,
      },
    });
    res.json({ message: 'Profile updated successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong' });
  }
});

module.exports = router;
