
const express = require('express');
const { Student, Result } = require('../models');

const router = express.Router();

// ==========================================
// 1. PERSONALITY DIMENSIONS
// ==========================================

const dimensions = [
  'analytical',
  'creative',
  'social',
  'practical',
  'business',
];

const dimensionNames = {
  analytical: 'Analytical Thinker',
  creative: 'Creative Thinker',
  social: 'Social Connector',
  practical: 'Practical Problem Solver',
  business: 'Strategic Leader',
};

// ==========================================
// 2. CAREER PROFILES
// These are initial illustrative weights.
// ==========================================

const careerProfiles = [
  {
    name: 'Software Developer',
    analytical: 5,
    creative: 4,
    social: 2,
    practical: 3,
    business: 2,
  },
  {
    name: 'Data Analyst',
    analytical: 5,
    creative: 3,
    social: 2,
    practical: 3,
    business: 3,
  },
  {
    name: 'UI/UX Designer',
    analytical: 3,
    creative: 5,
    social: 4,
    practical: 3,
    business: 2,
  },
  {
    name: 'Graphic Designer',
    analytical: 2,
    creative: 5,
    social: 3,
    practical: 4,
    business: 2,
  },
  {
    name: 'Psychologist',
    analytical: 4,
    creative: 3,
    social: 5,
    practical: 2,
    business: 2,
  },
  {
    name: 'Teacher',
    analytical: 3,
    creative: 4,
    social: 5,
    practical: 3,
    business: 3,
  },
  {
    name: 'Human Resources Manager',
    analytical: 3,
    creative: 3,
    social: 5,
    practical: 2,
    business: 5,
  },
  {
    name: 'Mechanical Engineer',
    analytical: 4,
    creative: 3,
    social: 2,
    practical: 5,
    business: 2,
  },
  {
    name: 'Civil Engineer',
    analytical: 4,
    creative: 3,
    social: 3,
    practical: 5,
    business: 3,
  },
  {
    name: 'Entrepreneur',
    analytical: 4,
    creative: 4,
    social: 5,
    practical: 3,
    business: 5,
  },
  {
    name: 'Marketing Manager',
    analytical: 3,
    creative: 5,
    social: 5,
    practical: 2,
    business: 5,
  },
  {
    name: 'Business Analyst',
    analytical: 5,
    creative: 3,
    social: 3,
    practical: 3,
    business: 4,
  },
  {
    name: 'Product Manager',
    analytical: 4,
    creative: 4,
    social: 4,
    practical: 3,
    business: 5,
  },
  {
    name: 'Research Scientist',
    analytical: 5,
    creative: 4,
    social: 2,
    practical: 3,
    business: 2,
  },
  {
    name: 'Operations Manager',
    analytical: 4,
    creative: 2,
    social: 4,
    practical: 5,
    business: 5,
  },
];

// ==========================================
// 3. PERSONALITY INSIGHTS
// ==========================================

const personalityInsights = {
  analytical:
    'You enjoy logical reasoning, analysing information and solving complex problems. You tend to make decisions using evidence and structured thinking.',

  creative:
    'You enjoy innovation, imagination and exploring new possibilities. You are likely to approach challenges with original ideas and unconventional solutions.',

  social:
    'You value communication, empathy and meaningful relationships. You enjoy collaborating with people, understanding their needs and contributing to a supportive environment.',

  practical:
    'You prefer hands-on experiences, execution and tangible outcomes. You enjoy applying knowledge to real-world situations and solving practical challenges.',

  business:
    'You show an interest in leadership, organisation and strategic decision-making. You enjoy planning, taking initiative and working towards measurable goals.',
};

// ==========================================
// 4. ANSWER SCORING
// ==========================================

const answerScores = {
  'Strongly Agree': 5,
  Agree: 4,
  Neutral: 3,
  Disagree: 2,
  'Strongly Disagree': 1,
};

function calculateAnswerScore(answer, reverseScored = false) {
  const score = answerScores[answer];

  if (score === undefined) {
    throw new Error(`Invalid answer: ${answer}`);
  }

  return reverseScored ? 6 - score : score;
}

// ==========================================
// 5. CALCULATE PERSONALITY SCORES
// ==========================================

function calculatePersonalityScores(questions, answersById) {
  const totals = {};
  const counts = {};

  dimensions.forEach((dimension) => {
    totals[dimension] = 0;
    counts[dimension] = 0;
  });

  questions.forEach((question) => {
    const dimension = question.dimension;

    if (!dimensions.includes(dimension)) {
      throw new Error(
        `Invalid dimension for question ${question.id}`
      );
    }

    const submittedAnswer = answersById.get(Number(question.id));

    if (!submittedAnswer) {
      throw new Error(
        `Answer missing for question ${question.id}`
      );
    }

    const score = calculateAnswerScore(
      submittedAnswer.answer,
      question.reverseScored === true
    );

    totals[dimension] += score;
    counts[dimension]++;
  });

  const scores = {};

  dimensions.forEach((dimension) => {
    if (counts[dimension] !== 5) {
      throw new Error(
        `${dimension} must have exactly 5 questions. Found: ${counts[dimension]}`
      );
    }

    // Average score out of 5
    scores[dimension] = Number(
      (totals[dimension] / counts[dimension]).toFixed(2)
    );
  });

  return scores;
}

// ==========================================
// 6. IDENTIFY PERSONALITY PROFILE
// ==========================================

function analysePersonality(scores) {
  const rankedDimensions = dimensions
    .map((dimension) => ({
      dimension,
      score: scores[dimension],
    }))
    .sort((a, b) => b.score - a.score);

  const strongest = rankedDimensions[0];
  const secondStrongest = rankedDimensions[1];

  const personality =
    strongest.score - secondStrongest.score <= 0.5
      ? `${dimensionNames[strongest.dimension]} + ${dimensionNames[secondStrongest.dimension]}`
      : dimensionNames[strongest.dimension];

  return {
    personality,
    primaryDimension: strongest.dimension,
    secondaryDimension: secondStrongest.dimension,
    rankedDimensions,
  };
}

// ==========================================
// 7. GENERATE PERSONALITY INSIGHTS
// ==========================================

function generateInsight(scores, profile) {
  const primary = profile.primaryDimension;
  const secondary = profile.secondaryDimension;

  return {
    summary: personalityInsights[primary],

    primaryStrength: dimensionNames[primary],

    secondaryStrength: dimensionNames[secondary],

    combinedInsight:
      `Your strongest personality dimensions are ${dimensionNames[primary]} and ${dimensionNames[secondary]}. ` +
      personalityInsights[secondary],

    strengths: profile.rankedDimensions.map((item) => ({
      dimension: item.dimension,
      name: dimensionNames[item.dimension],
      score: item.score,
      level:
        item.score >= 4
          ? 'Strong'
          : item.score >= 3
            ? 'Moderate'
            : 'Developing',
    })),

    developmentAreas: profile.rankedDimensions
      .filter((item) => item.score < 3)
      .map((item) => dimensionNames[item.dimension]),
  };
}

// ==========================================
// 8. CAREER MATCHING ALGORITHM
// ==========================================

function calculateCareerMatches(scores) {
  return careerProfiles
    .map((career) => {
      let weightedScore = 0;
      let totalWeight = 0;

      dimensions.forEach((dimension) => {
        const studentScore = scores[dimension];
        const careerWeight = career[dimension];

        weightedScore += studentScore * careerWeight;
        totalWeight += careerWeight;
      });

      const matchPercentage =
        totalWeight > 0
          ? (weightedScore / (5 * totalWeight)) * 100
          : 0;

      return {
        career: career.name,
        matchPercentage: Number(matchPercentage.toFixed(1)),
      };
    })
    .sort((a, b) => b.matchPercentage - a.matchPercentage)
    .slice(0, 5);
}

// ==========================================
// 9. SUBMIT ASSESSMENT
// POST /api/submit
// ==========================================

router.post('/', async (req, res) => {
  try {
    const { studentId, answers } = req.body;

    // Validate request
    if (!studentId || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: 'Student ID and answers are required.',
      });
    }

    // Verify student
    const student = await Student.findByPk(studentId);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    // Fetch questions from questions API
    const apiBaseUrl = (
      process.env.API_BASE_URL || 'http://localhost:5000'
    ).replace(/\/$/, '');

    const questionsResponse = await fetch(
      `${apiBaseUrl}/api/questions`
    );

    if (!questionsResponse.ok) {
      throw new Error('Unable to fetch assessment questions.');
    }

    const questionsData = await questionsResponse.json();

    // IMPORTANT:
    // questions API returns an object containing a questions array.
    const questions = questionsData.questions;

    if (
      questionsData.success !== true ||
      !Array.isArray(questions) ||
      questions.length !== 25
    ) {
      throw new Error(
        'Invalid questions response. Expected 25 assessment questions.'
      );
    }

    // Validate five questions per dimension
    dimensions.forEach((dimension) => {
      const count = questions.filter(
        (question) => question.dimension === dimension
      ).length;

      if (count !== 5) {
        throw new Error(
          `${dimension} must have exactly 5 questions. Currently: ${count}.`
        );
      }
    });

    // Validate submitted answer count
    if (answers.length !== questions.length) {
      return res.status(400).json({
        success: false,
        message: 'Please answer all assessment questions.',
      });
    }

    // Match answers using question IDs
    const answersById = new Map();

    for (const item of answers) {
      const questionId = Number(item.questionId);

      if (!Number.isInteger(questionId)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid question ID in submitted answers.',
        });
      }

      if (answersById.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: `Duplicate answer for question ${questionId}.`,
        });
      }

      answersById.set(questionId, item);
    }

    // Check every question has an answer
    for (const question of questions) {
      const submittedAnswer = answersById.get(Number(question.id));

      if (!submittedAnswer || !submittedAnswer.answer) {
        return res.status(400).json({
          success: false,
          message: `Answer missing for question ${question.id}.`,
        });
      }

      if (!Object.prototype.hasOwnProperty.call(
        answerScores,
        submittedAnswer.answer
      )) {
        return res.status(400).json({
          success: false,
          message: `Invalid answer for question ${question.id}.`,
        });
      }
    }

    // Check for unknown question IDs
    const validQuestionIds = new Set(
      questions.map((question) => Number(question.id))
    );

    for (const questionId of answersById.keys()) {
      if (!validQuestionIds.has(questionId)) {
        return res.status(400).json({
          success: false,
          message: `Unknown question ID: ${questionId}.`,
        });
      }
    }

    // Calculate five personality scores
    const scores = calculatePersonalityScores(
      questions,
      answersById
    );

    // Analyse personality
    const profile = analysePersonality(scores);

    // Generate insights
    const insight = generateInsight(scores, profile);

    // Generate career recommendations
    const careerMatches = calculateCareerMatches(scores);

    // Save result in PostgreSQL
    const result = await Result.create({
      studentId,
      analytical: scores.analytical,
      creative: scores.creative,
      social: scores.social,
      practical: scores.practical,
      business: scores.business,
      personality: profile.personality,
    });

    // Return complete assessment result
    return res.status(201).json({
      success: true,

      id: result.id,

      student: {
        name: student.name,
        age: student.age,
        education: student.education,
        preferredSubjects: student.preferredSubjects,
      },

      scores,

      personality: profile.personality,

      primaryDimension: profile.primaryDimension,

      secondaryDimension: profile.secondaryDimension,

      rankedDimensions: profile.rankedDimensions,

      description: insight.summary,

      insight,

      careers: careerMatches.map((item) => item.career),

      careerMatches,

      createdAt: result.createdAt,
    });

  } catch (error) {
    console.error('Assessment analysis error:', error);

    return res.status(500).json({
      success: false,
      message: error.message || 'Unable to analyse assessment.',
    });
  }
});

module.exports = router;
