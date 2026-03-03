import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout, Card, Button, Input, Select, StepIndicator } from "../components/ui";

function Welcome() {
  const navigate = useNavigate();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    exam: "",
    goal: ""
  });

  const steps = ['Welcome', 'Basic Details', 'Goals', 'Ready'];

  const examOptions = [
    'SAT/ACT',
    'AP Exams',
    'IB Diploma',
    'A-Levels',
    'High School Finals',
    'College Entrance',
    'Professional Certification',
    'Other'
  ];

  const goalOptions = [
    'Improve grades',
    'Pass upcoming exam',
    'Master difficult concepts',
    'Build confidence',
    'College preparation',
    'Career advancement',
    'Personal growth'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    if (!formData.name || !formData.exam) {
      alert("Please fill in all required fields");
      return;
    }
    navigate("/home", { state: formData });
  };

  const canProceedFromStep = () => {
    switch (currentStep) {
      case 2:
        return formData.name && formData.age;
      case 3:
        return formData.exam && formData.goal;
      default:
        return true;
    }
  };

  if (!showOnboarding) {
    return (
      <Layout className="flex items-center justify-center min-h-screen py-12" background="gradient-bg">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            {/* Hero Section */}
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 font-serif">
              SkillSnap
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4 font-light">
              Your Personalized AI Learning Companion
            </p>
            <p className="text-lg text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Get intelligently curated learning plans tailored to your confidence level,
              learning style, and goals. Transform how you study with AI-powered recommendations.
            </p>
          </div>

          {/* How It Works */}
          <div className="grid md:grid-cols-3 gap-8 mb-16 animate-slide-up">
				<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-white border border-white/20 hover:bg-white/15 transition-all duration-300">
					<div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
						</svg>
					</div>
					<h3 className="font-semibold text-lg mb-3">Assess Your Level</h3>
					<p className="text-sm text-white/80 leading-relaxed">Tell us your current confidence and learning preferences</p>
				</div>
				
				<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-white border border-white/20 hover:bg-white/15 transition-all duration-300">
					<div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
						</svg>
					</div>
					<h3 className="font-semibold text-lg mb-3">Get Personalized Plan</h3>
					<p className="text-sm text-white/80 leading-relaxed">AI curates the perfect learning resources for you</p>
				</div>
				
				<div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-white border border-white/20 hover:bg-white/15 transition-all duration-300">
					<div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
						<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
						</svg>
					</div>
					<h3 className="font-semibold text-lg mb-3">Track Progress</h3>
					<p className="text-sm text-white/80 leading-relaxed">Monitor improvement and get adaptive recommendations</p>
          </div>

          {/* CTA */}
          <div className="animate-slide-up">
            <Button
              variant="accent"
              size="xl"
              onClick={() => setShowOnboarding(true)}
              className="shadow-2xl hover:scale-105 transform transition-all duration-200"
            >
              Start My Learning Journey
            </Button>
          </div>
        </div>
      </div>
      </Layout>
    );
  }

  return (
    <Layout className="flex items-center justify-center min-h-screen py-12">
      <Card className="w-full max-w-lg animate-slide-up" padding="xl">
        <div className="mb-8">
          <StepIndicator steps={steps} currentStep={currentStep} />
        </div>

        {currentStep === 1 && (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-neutral-900">Welcome to SkillSnap!</h2>
            <p className="text-neutral-600">Let's set up your personalized learning journey in just a few simple steps.</p>
            <Button onClick={handleNext} size="lg" className="w-full">
              Let's Get Started
            </Button>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Tell us about yourself</h2>
              <p className="text-neutral-600">This helps us personalize your experience</p>
            </div>

            <Input
              label="Your Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
            />

            <Input
              label="Age"
              name="age"
              type="number"
              value={formData.age}
              onChange={handleChange}
              placeholder="Your age"
            />

            <div className="flex space-x-3 pt-4">
              <Button variant="ghost" onClick={handleBack} className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceedFromStep()}
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">What are your goals?</h2>
              <p className="text-neutral-600">Help us understand what you're working toward</p>
            </div>

            <Select
              label="What exam are you preparing for?"
              name="exam"
              value={formData.exam}
              onChange={handleChange}
              options={examOptions}
              placeholder="Select your exam"
            />

            <Select
              label="What's your primary learning goal?"
              name="goal"
              value={formData.goal}
              onChange={handleChange}
              options={goalOptions}
              placeholder="Choose your goal"
            />

            <div className="flex space-x-3 pt-4">
              <Button variant="ghost" onClick={handleBack} className="flex-1">
                Back
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canProceedFromStep()}
                className="flex-1"
              >
                Continue
              </Button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-neutral-900">You're all set!</h2>
            <p className="text-neutral-600">
              Ready to start your personalized learning journey, {formData.name}?
            </p>
            <div className="bg-neutral-50 rounded-lg p-4 text-left space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-600">Name:</span>
                <span className="font-medium">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Exam:</span>
                <span className="font-medium">{formData.exam}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-600">Goal:</span>
                <span className="font-medium">{formData.goal}</span>
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button variant="ghost" onClick={handleBack} className="flex-1">
                Back
              </Button>
              <Button onClick={handleComplete} size="lg" className="flex-1">
                Start Learning
              </Button>
            </div>
          </div>
        )}
      </Card>
    </Layout>
  );
}

export default Welcome;