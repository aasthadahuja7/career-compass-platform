
import { useState, useEffect } from 'react';
import { Brain, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface AssessmentProps {
  studentId: string | null;
  onComplete: (result: any) => void;
}

interface Question {
  id: number;
  question: string;
  dimension: string;
  reverseScored: boolean;
}

const Assessment = ({ studentId, onComplete }: AssessmentProps) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingQuestions, setIsFetchingQuestions] = useState(true);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

  // Answer options
  const likertOptions = [
    { value: 'Strongly Disagree', label: 'Strongly Disagree' },
    { value: 'Disagree', label: 'Disagree' },
    { value: 'Neutral', label: 'Neutral' },
    { value: 'Agree', label: 'Agree' },
    { value: 'Strongly Agree', label: 'Strongly Agree' },
  ];

  // Fetch questions from backend
  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        setIsFetchingQuestions(true);
        setError('');

        const response = await fetch(`${API_URL}/api/questions`);

        if (!response.ok) {
          throw new Error(`Failed to fetch questions. Status: ${response.status}`);
        }

        const data = await response.json();

        // Backend returns { success, totalQuestions, questions }
        if (!data.success || !Array.isArray(data.questions)) {
          throw new Error('Invalid questions response from server.');
        }

        setQuestions(data.questions);

      } catch (error) {
        console.error('Error fetching questions:', error);

        setError(
          error instanceof Error
            ? error.message
            : 'Unable to load assessment questions.'
        );
      } finally {
        setIsFetchingQuestions(false);
      }
    };

    fetchQuestions();
  }, []);

  // Save selected answer
  const handleAnswer = (questionId: number, value: string) => {
    setAnswers((previousAnswers) => ({
      ...previousAnswers,
      [questionId]: value,
    }));
  };

  // Move to next question
  const handleNext = () => {
    if (!answers[questions[currentQuestion].id]) {
      return;
    }

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((previous) => previous + 1);
    } else {
      handleSubmitAssessment();
    }
  };

  // Move to previous question
  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((previous) => previous - 1);
    }
  };

  // Submit assessment
  const handleSubmitAssessment = async () => {
    if (!studentId) {
      alert('Student session expired. Please start again.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const answersArray = questions.map((question) => ({
        questionId: question.id,
        answer: answers[question.id],
      }));

      const response = await fetch(`${API_URL}/api/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          studentId,
          answers: answersArray,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to submit assessment.');
      }

      onComplete(result);

    } catch (error) {
      console.error('Assessment submission error:', error);

      const message =
        error instanceof Error
          ? error.message
          : 'Failed to submit assessment. Please try again.';

      setError(message);
      alert(message);

    } finally {
      setIsLoading(false);
    }
  };

  // Progress calculation
  const progress =
    questions.length > 0
      ? ((currentQuestion + 1) / questions.length) * 100
      : 0;

  // No student session
  if (!studentId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-primary-50 to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Session Expired
          </h2>

          <p className="text-gray-600 mb-8">
            Please start the assessment again.
          </p>

          <button
            className="btn-primary"
            onClick={() => (window.location.href = '/')}
          >
            Start Over
          </button>
        </div>
      </div>
    );
  }

  // Loading screen
  if (isFetchingQuestions) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-primary-50 to-secondary-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Loading Assessment
          </h2>

          <p className="text-gray-600">
            Preparing your questions...
          </p>
        </div>
      </div>
    );
  }

  // Error or empty questions
  if (error || questions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-primary-50 to-secondary-50 flex items-center justify-center px-4">
        <div className="text-center">
          <Brain className="w-12 h-12 text-red-500 mx-auto mb-4" />

          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Assessment Unavailable
          </h2>

          <p className="text-gray-600 mb-6">
            {error || 'No questions were received from the server.'}
          </p>

          <button
            className="btn-primary"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const current = questions[currentQuestion];

  // Main assessment screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-primary-50 to-secondary-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Brain className="w-8 h-8 text-primary-600 mr-3" />

            <h1 className="text-3xl font-bold text-gray-900">
              Career Assessment
            </h1>
          </div>

          <p className="text-lg text-gray-600">
            Answer these questions to discover your ideal career path
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span className="text-sm font-medium text-gray-700">
              {Math.round(progress)}% Complete
            </span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="card">
          <div className="mb-6">

            {/* Dimension Label */}
            <div className="flex items-center mb-4">
              <span className="bg-primary-100 text-primary-700 text-sm font-medium px-3 py-1 rounded-full capitalize">
                {current.dimension} Assessment
              </span>
            </div>

            {/* Question */}
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {current.question}
            </h2>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {likertOptions.map((option) => {
              const isSelected = answers[current.id] === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleAnswer(current.id, option.value)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                    isSelected
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div
                      className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                        isSelected
                          ? 'border-primary-500'
                          : 'border-gray-300'
                      }`}
                    >
                      {isSelected && (
                        <CheckCircle className="w-3 h-3 text-primary-500" />
                      )}
                    </div>

                    <span className="text-gray-900">
                      {option.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">

            <button
              type="button"
              onClick={handlePrevious}
              disabled={currentQuestion === 0 || isLoading}
              className="btn-secondary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={!answers[current.id] || isLoading}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <span>
                    {currentQuestion === questions.length - 1
                      ? 'Complete'
                      : 'Next'}
                  </span>

                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Submission Error */}
          {error && (
            <p className="text-red-600 text-sm mt-4">
              {error}
            </p>
          )}
        </div>

        {/* Tips */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Brain className="h-5 w-5 text-blue-600" />
            </div>

            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Tip
              </h3>

              <p className="text-sm text-blue-700 mt-1">
                Be honest with your answers. There are no right or wrong
                responses. This helps us find the best career fit for you.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Assessment;
