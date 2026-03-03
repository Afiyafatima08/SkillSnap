import React, { useState } from "react";
import {
  Layout,
  Card,
  Button,
  Input,
  Select,
  ProgressBar,
  StepIndicator,
  ResourceCard
} from "../components/ui";

function Home() {
  const username = localStorage.getItem("username") || "Student";

  /* =========================
     STATE MANAGEMENT
  ========================== */
  const [currentView, setCurrentView] = useState('dashboard'); // dashboard, assessment, results, feedback
  const [assessmentStep, setAssessmentStep] = useState(1);

  const [formData, setFormData] = useState({
    subject: "",
    topic: "",
    learningStyle: "",
    confidenceBefore: "",
    goal: ""
  });

  const [recommendation, setRecommendation] = useState(null);
  const [feedbackData, setFeedbackData] = useState({
    confidenceAfter: "",
    rating: "",
    tryAnotherFormat: false
  });
  const [alternativeResources, setAlternativeResources] = useState([]);

  const topicOptions = {
    Mathematics: [
      "algebra",
      "quadratic equations", 
      "trigonometry",
      "linear equations"
    ],
    Science: [
      "motion",
      "chemical reaction",
      "biology cell structure"
    ],
    English: [
      "grammar",
      "writing skills"
    ]
  };

  const assessmentSteps = ['Subject', 'Learning Style', 'Confidence', 'Goal'];

  /* =========================
     HANDLERS
  ========================== */
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "subject") {
      setFormData({
        ...formData,
        subject: value,
        topic: ""
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleFeedbackChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFeedbackData({
      ...feedbackData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleAssessmentNext = () => {
    if (assessmentStep < assessmentSteps.length) {
      setAssessmentStep(assessmentStep + 1);
    }
  };

  const handleAssessmentBack = () => {
    if (assessmentStep > 1) {
      setAssessmentStep(assessmentStep - 1);
    }
  };

  const canProceedFromAssessmentStep = () => {
    switch (assessmentStep) {
      case 1:
        return formData.subject && formData.topic;
      case 2:
        return formData.learningStyle;
      case 3:
        return formData.confidenceBefore;
      case 4:
        return formData.goal;
      default:
        return true;
    }
  };

  const handleGeneratePlan = async () => {
    if (
      !formData.subject ||
      !formData.topic ||
      !formData.learningStyle ||
      !formData.confidenceBefore ||
      !formData.goal
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, username })
      });

      const data = await response.json();

      if (response.ok) {
        setRecommendation(data.recommendation);
        setCurrentView('results');
        setAssessmentStep(1); // Reset for next time
      } else {
        alert("Server error");
      }
    } catch (error) {
      alert("Backend not responding");
    }
  };

  const handleSubmitFeedback = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          topic: formData.topic,
          subject: formData.subject,
          learningStyle: formData.learningStyle,
          confidenceAfter: feedbackData.confidenceAfter,
          rating: feedbackData.rating,
          tryAnotherFormat: feedbackData.tryAnotherFormat
        })
      });

      const data = await response.json();

      if (response.ok) {
        setAlternativeResources(data.alternativeResources || []);
        setCurrentView('dashboard');
        // Reset forms
        setFormData({
          subject: "",
          topic: "",
          learningStyle: "",
          confidenceBefore: "",
          goal: ""
        });
        setFeedbackData({
          confidenceAfter: "",
          rating: "",
          tryAnotherFormat: false
        });
      }
    } catch (error) {
      console.error("Feedback submission error:", error);
    }
  };

  /* =========================
     COMPUTED VALUES
  ========================== */
  const before = Number(formData.confidenceBefore || 0);
  const after = Number(feedbackData.confidenceAfter || 0);
  const beforePercent = before * 10;
  const afterPercent = after * 10;
  const improvement = after > 0 ? afterPercent - beforePercent : null;

  /* =========================
     RENDER FUNCTIONS
  ========================== */
  const renderDashboard = () => (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-neutral-900 mb-2 font-serif">
          Welcome back, {username}
        </h1>
        <p className="text-neutral-600">Ready to continue your learning journey?</p>
      </div>

      {/* Progress Overview */}
      <Card className="animate-slide-up">
        <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Learning Progress</h2>

        {!formData.subject ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-neutral-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-neutral-700 mb-2">No active learning session</h3>
            <p className="text-neutral-500">Start your first assessment to get personalized recommendations</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-sm text-neutral-500 mb-1">Current Subject</p>
              <p className="text-xl font-semibold text-neutral-900">{formData.subject}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-neutral-500 mb-1">Topic</p>
              <p className="text-xl font-semibold text-neutral-900">{formData.topic}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-neutral-500 mb-1">Initial Confidence</p>
              <p className="text-3xl font-bold text-primary-600">{beforePercent}%</p>
            </div>
            {after > 0 && (
              <div className="text-center">
                <p className="text-sm text-neutral-500 mb-1">Improvement</p>
                <p className={`text-3xl font-bold ${improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {improvement >= 0 ? '+' : ''}{improvement}%
                </p>
              </div>
            )}
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="text-center animate-slide-up">
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-neutral-900 mb-2">Take Assessment</h3>
          <p className="text-neutral-600 mb-6">Get personalized learning recommendations based on your needs</p>
          <Button onClick={() => setCurrentView('assessment')} size="lg" className="w-full">
            Start New Assessment
          </Button>
        </Card>

        {alternativeResources.length > 0 && (
          <Card className="text-center animate-slide-up">
            <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-accent-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-neutral-900 mb-2">Alternative Resources</h3>
            <p className="text-neutral-600 mb-6">New resources are available based on your feedback</p>
            <Button variant="accent" onClick={() => setCurrentView('alternatives')} size="lg" className="w-full">
              View Resources
            </Button>
          </Card>
        )}
      </div>
    </div>
  );

  const renderAssessment = () => (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <Card padding="xl" className="mb-8">
        <div className="mb-8">
          <StepIndicator steps={assessmentSteps} currentStep={assessmentStep} />
        </div>

        {assessmentStep === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Choose Your Subject & Topic</h2>
              <p className="text-neutral-600">What would you like to learn today?</p>
            </div>

            <Select
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              options={['Mathematics', 'Science', 'English']}
              placeholder="Choose a subject"
            />

            {formData.subject && (
              <Select
                label="Topic"
                name="topic"
                value={formData.topic}
                onChange={handleChange}
                options={topicOptions[formData.subject] || []}
                placeholder="Select a specific topic"
              />
            )}
          </div>
        )}

        {assessmentStep === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Learning Style Preference</h2>
              <p className="text-neutral-600">How do you learn best?</p>
            </div>

            <div className="grid gap-4">
              {[
                { value: 'Videos', icon: '🎥', description: 'Visual and auditory learning through video content' },
                { value: 'Reading', icon: '📚', description: 'Text-based materials and written explanations' },
                { value: 'Practice', icon: '✏️', description: 'Hands-on exercises and problem solving' }
              ].map((style) => (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, learningStyle: style.value })}
                  className={`p-4 border-2 rounded-xl text-left transition-all duration-200 ${formData.learningStyle === style.value
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{style.icon}</span>
                    <div>
                      <h3 className="font-semibold text-neutral-900">{style.value}</h3>
                      <p className="text-sm text-neutral-600">{style.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {assessmentStep === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Current Confidence Level</h2>
              <p className="text-neutral-600">How confident are you with {formData.topic}?</p>
            </div>

            <div className="space-y-4">
              <Input
                label="Confidence Level (1-10)"
                name="confidenceBefore"
                type="number"
                min="1"
                max="10"
                value={formData.confidenceBefore}
                onChange={handleChange}
                placeholder="Rate your confidence from 1 to 10"
              />

              {formData.confidenceBefore && (
                <div className="mt-4">
                  <ProgressBar
                    value={formData.confidenceBefore * 10}
                    showLabel
                    label="Your Confidence"
                    color="primary"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {assessmentStep === 4 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Learning Goal</h2>
              <p className="text-neutral-600">What do you want to achieve?</p>
            </div>

            <Select
              label="Primary Goal"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              options={[
                'Board Exam Preparation',
                'Concept Mastery',
                'Certification Preparation'
              ]}
              placeholder="Choose your learning goal"
            />
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between pt-8">
          <Button
            variant="ghost"
            onClick={assessmentStep === 1 ? () => setCurrentView('dashboard') : handleAssessmentBack}
          >
            {assessmentStep === 1 ? 'Cancel' : 'Back'}
          </Button>

          {assessmentStep < assessmentSteps.length ? (
            <Button
              onClick={handleAssessmentNext}
              disabled={!canProceedFromAssessmentStep()}
            >
              Continue
            </Button>
          ) : (
            <Button
              onClick={handleGeneratePlan}
              disabled={!canProceedFromAssessmentStep()}
            >
              Generate Plan
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
  const renderResults = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-slide-up">
      <Card padding="xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">{recommendation?.title || 'Your Learning Plan'}</h2>
          <p className="text-neutral-600">Personalized recommendations based on your assessment</p>
        </div>

        {/* Plan Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center p-6 bg-neutral-50 rounded-xl">
            <h3 className="text-sm font-medium text-neutral-500 mb-1">Priority Level</h3>
            <p className="text-xl font-bold text-neutral-900">{recommendation?.priority}</p>
          </div>
          <div className="text-center p-6 bg-neutral-50 rounded-xl">
            <h3 className="text-sm font-medium text-neutral-500 mb-1">Estimated Duration</h3>
            <p className="text-xl font-bold text-neutral-900">{recommendation?.estimatedDuration}</p>
          </div>
          <div className="text-center p-6 bg-neutral-50 rounded-xl">
            <h3 className="text-sm font-medium text-neutral-500 mb-1">Study Format</h3>
            <p className="text-xl font-bold text-neutral-900">{recommendation?.studyFormat}</p>
          </div>
        </div>

        {/* Resources */}
        <div className="space-y-8">
          {recommendation?.videos?.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">📹 Recommended Videos</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {recommendation.videos.map((video, i) => (
                  <ResourceCard
                    key={i}
                    type="Video"
                    title={video.title}
                    link={video.link}
                    actionLabel="Watch Now"
                  />
                ))}
              </div>
            </div>
          )}

          {recommendation?.books?.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">📚 Recommended Books</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {recommendation.books.map((book, i) => (
                  <ResourceCard
                    key={i}
                    type="Book"
                    title={book.title}
                    link={book.link}
                    actionLabel="Read Now"
                  />
                ))}
              </div>
            </div>
          )}

          {recommendation?.quizzes?.length > 0 && (
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">✏️ Practice Quizzes</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {recommendation.quizzes.map((quiz, i) => (
                  <ResourceCard
                    key={i}
                    type="Quiz"
                    title={quiz.title}
                    actionLabel="Start Quiz"
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-center pt-8">
          <Button onClick={() => setCurrentView('feedback')} size="lg">
            Mark as Completed
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderFeedback = () => (
    <div className="max-w-2xl mx-auto animate-slide-up">
      <Card padding="xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">How did it go?</h2>
          <p className="text-neutral-600">Your feedback helps us improve future recommendations</p>
        </div>

        <div className="space-y-6">
          <Input
            label="Updated Confidence Level (1-10)"
            name="confidenceAfter"
            type="number"
            min="1"
            max="10"
            value={feedbackData.confidenceAfter}
            onChange={handleFeedbackChange}
            placeholder="How confident are you now?"
          />

          {feedbackData.confidenceAfter && (
            <div className="space-y-2">
              <ProgressBar
                value={feedbackData.confidenceAfter * 10}
                showLabel
                label="Updated Confidence"
                color="success"
              />
              {improvement !== null && (
                <p className={`text-center text-sm font-medium ${improvement >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {improvement >= 0 ? '+' : ''}{improvement}% improvement
                </p>
              )}
            </div>
          )}

          <Select
            label="Rate the Learning Materials (1-5)"
            name="rating"
            value={feedbackData.rating}
            onChange={handleFeedbackChange}
            options={[
              { value: '5', label: '⭐⭐⭐⭐⭐ Excellent' },
              { value: '4', label: '⭐⭐⭐⭐ Good' },
              { value: '3', label: '⭐⭐⭐ Average' },
              { value: '2', label: '⭐⭐ Poor' },
              { value: '1', label: '⭐ Very Poor' }
            ]}
            placeholder="How would you rate the materials?"
          />

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="tryAnotherFormat"
              name="tryAnotherFormat"
              checked={feedbackData.tryAnotherFormat}
              onChange={handleFeedbackChange}
              className="rounded border-neutral-300 text-primary-600 focus:ring-primary-500"
            />
            <label htmlFor="tryAnotherFormat" className="text-sm font-medium text-neutral-700">
              I'd like to try a different learning format
            </label>
          </div>
        </div>

        <div className="flex justify-between pt-8">
          <Button variant="ghost" onClick={() => setCurrentView('results')}>
            Back to Plan
          </Button>
          <Button onClick={handleSubmitFeedback}>
            Submit Feedback
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderAlternatives = () => (
    <div className="max-w-4xl mx-auto animate-slide-up">
      <Card padding="xl">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-neutral-900 mb-2">Alternative Resources</h2>
          <p className="text-neutral-600">Based on your feedback, here are some different learning materials</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alternativeResources.map((resource, i) => (
            <ResourceCard
              key={i}
              type={resource.type || 'Book'}
              title={resource.title}
              link={resource.link}
              actionLabel="Try This"
            />
          ))}
        </div>

        <div className="flex justify-center pt-8">
          <Button onClick={() => setCurrentView('dashboard')} variant="outline">
            Back to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  );

  /* =========================
     MAIN RENDER
  ========================== */
  return (
    <Layout className="py-12">
      {currentView === 'dashboard' && renderDashboard()}
      {currentView === 'assessment' && renderAssessment()}
      {currentView === 'results' && renderResults()}
      {currentView === 'feedback' && renderFeedback()}
      {currentView === 'alternatives' && renderAlternatives()}
    </Layout>
  );
}

export default Home;