
const express = require('express');
const router = express.Router();

// =====================================
// CAREER COMPASS - ASSESSMENT QUESTIONS
// Total: 25 questions
// 5 questions per personality dimension
// =====================================

const questions = [
  // =====================================
  // 1. ANALYTICAL
  // =====================================
  {
    id: 1,
    question: "I enjoy solving problems that require logical thinking.",
    dimension: "analytical",
    reverseScored: false,
  },
  {
    id: 2,
    question: "I like working with numbers, data, and statistics.",
    dimension: "analytical",
    reverseScored: false,
  },
  {
    id: 3,
    question: "I find it difficult to identify patterns in information.",
    dimension: "analytical",
    reverseScored: true,
  },
  {
    id: 4,
    question: "I prefer making decisions based on facts and evidence.",
    dimension: "analytical",
    reverseScored: false,
  },
  {
    id: 5,
    question: "I avoid tasks that require detailed analysis.",
    dimension: "analytical",
    reverseScored: true,
  },

  // =====================================
  // 2. CREATIVE
  // =====================================
  {
    id: 6,
    question: "I enjoy coming up with new and original ideas.",
    dimension: "creative",
    reverseScored: false,
  },
  {
    id: 7,
    question: "I like expressing myself through design, art, or writing.",
    dimension: "creative",
    reverseScored: false,
  },
  {
    id: 8,
    question: "I find it difficult to think of alternative solutions.",
    dimension: "creative",
    reverseScored: true,
  },
  {
    id: 9,
    question: "I enjoy experimenting with different approaches to a task.",
    dimension: "creative",
    reverseScored: false,
  },
  {
    id: 10,
    question: "I prefer following fixed instructions rather than exploring new ideas.",
    dimension: "creative",
    reverseScored: true,
  },

  // =====================================
  // 3. SOCIAL
  // =====================================
  {
    id: 11,
    question: "I enjoy communicating and interacting with new people.",
    dimension: "social",
    reverseScored: false,
  },
  {
    id: 12,
    question: "I feel comfortable working in a team.",
    dimension: "social",
    reverseScored: false,
  },
  {
    id: 13,
    question: "I find it difficult to understand other people's feelings.",
    dimension: "social",
    reverseScored: true,
  },
  {
    id: 14,
    question: "I enjoy helping others solve their problems.",
    dimension: "social",
    reverseScored: false,
  },
  {
    id: 15,
    question: "I avoid situations that require me to communicate with others.",
    dimension: "social",
    reverseScored: true,
  },

  // =====================================
  // 4. PRACTICAL
  // =====================================
  {
    id: 16,
    question: "I enjoy working on hands-on tasks and practical projects.",
    dimension: "practical",
    reverseScored: false,
  },
  {
    id: 17,
    question: "I can turn theoretical ideas into working solutions.",
    dimension: "practical",
    reverseScored: false,
  },
  {
    id: 18,
    question: "I struggle to apply what I learn in real-life situations.",
    dimension: "practical",
    reverseScored: true,
  },
  {
    id: 19,
    question: "I prefer learning by doing rather than only reading or listening.",
    dimension: "practical",
    reverseScored: false,
  },
  {
    id: 20,
    question: "I give up easily when a practical task becomes challenging.",
    dimension: "practical",
    reverseScored: true,
  },

  // =====================================
  // 5. BUSINESS
  // =====================================
  {
    id: 21,
    question: "I enjoy taking the lead and organizing people.",
    dimension: "business",
    reverseScored: false,
  },
  {
    id: 22,
    question: "I am interested in entrepreneurship and starting new ventures.",
    dimension: "business",
    reverseScored: false,
  },
  {
    id: 23,
    question: "I hesitate when I have to make important decisions.",
    dimension: "business",
    reverseScored: true,
  },
  {
    id: 24,
    question: "I enjoy planning goals and finding ways to achieve them.",
    dimension: "business",
    reverseScored: false,
  },
  {
    id: 25,
    question: "I find it uncomfortable to take responsibility for a team.",
    dimension: "business",
    reverseScored: true,
  },
];

// =====================================
// GET ALL QUESTIONS
// GET /api/questions
// =====================================

router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    totalQuestions: questions.length,
    questions,
  });
});

module.exports = router;
