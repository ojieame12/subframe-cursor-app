import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/ui/components/Button';
import { useSiteContent } from '@/context/SiteContentContext';
import { IntakeData, NeutralRedPalette, STYLE_PALETTES } from '@/types/SiteContent';
import { useNavigate } from 'react-router-dom';
import { FeatherUploadCloud, FeatherUser, FeatherMail, FeatherFile, FeatherPalette, FeatherCheck } from '@subframe/core';

interface Step {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const steps: Step[] = [
  { id: 1, title: 'Profile Photo', description: 'Upload a professional headshot', icon: <FeatherUser /> },
  { id: 2, title: 'Personal Info', description: 'Name and contact details', icon: <FeatherMail /> },
  { id: 3, title: 'Resume', description: 'Upload your resume for AI parsing', icon: <FeatherFile /> },
  { id: 4, title: 'Style', description: 'Choose your portfolio style', icon: <FeatherPalette /> },
  { id: 5, title: 'Review', description: 'Configure sections and integrations', icon: <FeatherCheck /> },
];

const styleOptions = [
  { id: 'modern', name: 'Modern', description: 'Clean and contemporary' },
  { id: 'classic', name: 'Classic', description: 'Timeless and professional' },
  { id: 'bold', name: 'Bold', description: 'Stand out with vibrant colors' },
  { id: 'minimal', name: 'Minimal', description: 'Focus on content' },
  { id: 'elegant', name: 'Elegant', description: 'Sophisticated and refined' },
];

export function IntakeForm() {
  const navigate = useNavigate();
  const { setIntake } = useSiteContent();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<Partial<IntakeData>>({
    styleId: 'elegant',
    accent: NeutralRedPalette.defaultAccent,
    preferences: {
      contactsMode: 'contact_me',
      eduMode: 'education',
      showTestimonials: true,
      showReferrals: false,
    },
    integrations: {
      calendarProvider: null,
    },
  });

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      // Save to context and navigate to review
      setIntake(() => formData as IntakeData);
      navigate('/review');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFileUpload = (field: 'profilePhotoUrl' | 'resumeUrl') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In production, upload to Supabase storage
      // For now, create a local URL
      const url = URL.createObjectURL(file);
      setFormData({ ...formData, [field]: url });
    }
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-neutral-200 z-50">
        <motion.div
          className="h-full bg-brand-primary"
          initial={{ width: '0%' }}
          animate={{ width: `${(currentStep / steps.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Header */}
      <div className="sticky top-1 bg-white/80 backdrop-blur-md border-b border-neutral-200 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-neutral-900">Portfolio Generator</h1>
            <span className="text-sm text-neutral-500">
              Step {currentStep} of {steps.length}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {steps.map((step) => (
              <div
                key={step.id}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  step.id === currentStep
                    ? 'bg-brand-primary text-white scale-110'
                    : step.id < currentStep
                    ? 'bg-green-500 text-white'
                    : 'bg-neutral-200 text-neutral-400'
                }`}
              >
                {step.id < currentStep ? '✓' : step.id}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-2xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait" custom={currentStep}>
          <motion.div
            key={currentStep}
            custom={currentStep}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-2">
                {steps[currentStep - 1].title}
              </h2>
              <p className="text-lg text-neutral-600">
                {steps[currentStep - 1].description}
              </p>
            </div>

            {/* Step 1: Profile Photo */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center">
                  {formData.profilePhotoUrl ? (
                    <div className="space-y-4">
                      <img
                        src={formData.profilePhotoUrl}
                        alt="Profile"
                        className="w-32 h-32 rounded-full mx-auto object-cover"
                      />
                      <p className="text-sm text-neutral-600">Photo uploaded successfully</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <FeatherUploadCloud className="w-12 h-12 mx-auto text-neutral-400" />
                      <p className="text-neutral-600">
                        Drag and drop your photo here, or click to browse
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload('profilePhotoUrl')}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="inline-block mt-4 px-4 py-2 bg-neutral-900 text-white rounded cursor-pointer hover:bg-neutral-800 transition"
                  >
                    Choose Photo
                  </label>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-800">
                    <strong>Tip:</strong> Use a high-quality headshot with good lighting.
                    Our AI will generate multiple professional variations for your portfolio.
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Personal Info */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      First Name
                    </label>
                    <input
                      type="text"
                      value={formData.firstName || ''}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Last Name
                    </label>
                    <input
                      type="text"
                      value={formData.lastName || ''}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
            )}

            {/* Step 3: Resume Upload */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="border-2 border-dashed border-neutral-300 rounded-lg p-8 text-center">
                  {formData.resumeUrl ? (
                    <div className="space-y-4">
                      <FeatherFile className="w-12 h-12 mx-auto text-green-500" />
                      <p className="text-sm text-neutral-600">Resume uploaded successfully</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <FeatherUploadCloud className="w-12 h-12 mx-auto text-neutral-400" />
                      <p className="text-neutral-600">
                        Upload your resume (PDF, DOC, or DOCX)
                      </p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileUpload('resumeUrl')}
                    className="hidden"
                    id="resume-upload"
                  />
                  <label
                    htmlFor="resume-upload"
                    className="inline-block mt-4 px-4 py-2 bg-neutral-900 text-white rounded cursor-pointer hover:bg-neutral-800 transition"
                  >
                    Choose Resume
                  </label>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-800">
                    <strong>AI Magic:</strong> We'll extract your experience, achievements, and skills
                    to create compelling content for your portfolio.
                  </p>
                </div>
              </div>
            )}

            {/* Step 4: Style Selection */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  {styleOptions.map((style) => (
                    <div
                      key={style.id}
                      onClick={() => setFormData({ ...formData, styleId: style.id })}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition ${
                        formData.styleId === style.id
                          ? 'border-brand-primary bg-brand-50'
                          : 'border-neutral-300 hover:border-neutral-400'
                      }`}
                    >
                      <h3 className="font-semibold text-neutral-900">{style.name}</h3>
                      <p className="text-sm text-neutral-600 mt-1">{style.description}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">
                    Accent Color
                  </label>
                  <div className="flex gap-2">
                    {(STYLE_PALETTES[formData.styleId as keyof typeof STYLE_PALETTES] || STYLE_PALETTES.elegant).map((color) => (
                      <button
                        key={color}
                        onClick={() => setFormData({ ...formData, accent: color })}
                        className={`w-12 h-12 rounded-lg border-2 ${
                          formData.accent === color ? 'border-neutral-900' : 'border-neutral-300'
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                    <input
                      type="color"
                      value={formData.accent}
                      onChange={(e) => setFormData({ ...formData, accent: e.target.value })}
                      className="w-12 h-12 rounded-lg border-2 border-neutral-300 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Review & Configure */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="bg-neutral-50 rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-neutral-900">Section Configuration</h3>

                  <div className="space-y-3">
                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.preferences?.showTestimonials}
                        onChange={(e) => setFormData({
                          ...formData,
                          preferences: {
                            ...formData.preferences!,
                            showTestimonials: e.target.checked
                          }
                        })}
                        className="w-4 h-4"
                      />
                      <span>Enable Testimonials</span>
                    </label>

                    <label className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={formData.preferences?.showReferrals}
                        onChange={(e) => setFormData({
                          ...formData,
                          preferences: {
                            ...formData.preferences!,
                            showReferrals: e.target.checked
                          }
                        })}
                        className="w-4 h-4"
                      />
                      <span>Enable Referral Collection</span>
                    </label>
                  </div>

                  <div className="pt-4 border-t">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Education/Certification Display
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="eduMode"
                          value="education"
                          checked={formData.preferences?.eduMode === 'education'}
                          onChange={(e) => setFormData({
                            ...formData,
                            preferences: {
                              ...formData.preferences!,
                              eduMode: e.target.value as 'education' | 'certifications'
                            }
                          })}
                        />
                        <span>Education</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="eduMode"
                          value="certifications"
                          checked={formData.preferences?.eduMode === 'certifications'}
                          onChange={(e) => setFormData({
                            ...formData,
                            preferences: {
                              ...formData.preferences!,
                              eduMode: e.target.value as 'education' | 'certifications'
                            }
                          })}
                        />
                        <span>Certifications</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Contact Preference
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="contactMode"
                          value="contact_me"
                          checked={formData.preferences?.contactsMode === 'contact_me'}
                          onChange={(e) => setFormData({
                            ...formData,
                            preferences: {
                              ...formData.preferences!,
                              contactsMode: e.target.value as 'mailing_list' | 'contact_me'
                            }
                          })}
                        />
                        <span>Contact Form</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="contactMode"
                          value="mailing_list"
                          checked={formData.preferences?.contactsMode === 'mailing_list'}
                          onChange={(e) => setFormData({
                            ...formData,
                            preferences: {
                              ...formData.preferences!,
                              contactsMode: e.target.value as 'mailing_list' | 'contact_me'
                            }
                          })}
                        />
                        <span>Mailing List</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12">
          <Button
            onClick={handleBack}
            disabled={currentStep === 1}
            className="px-8 bg-neutral-200 text-neutral-700 hover:bg-neutral-300"
          >
            Back
          </Button>
          <Button
            onClick={handleNext}
            className="px-8"
          >
            {currentStep === steps.length ? 'Generate Portfolio' : 'Next'}
          </Button>
        </div>
      </div>
    </div>
  );
}