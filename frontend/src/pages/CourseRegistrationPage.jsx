import React from 'react';
import CourseRegistrationForm from '../components/CourseRegistrationForm';

const CourseRegistrationPage = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Course Registration</h1>
      <CourseRegistrationForm />
    </div>
  );
};

export default CourseRegistrationPage;