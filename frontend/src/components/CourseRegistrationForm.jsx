import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { registerCourse } from '../features/courses/coursesSlice';

const CourseRegistrationForm = () => {
  const [courseName, setCourseName] = useState('');
  const [courseDescription, setCourseDescription] = useState('');
  const [courseLink, setCourseLink] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(registerCourse({ courseName, courseDescription, courseLink }));
    setCourseName('');
    setCourseDescription('');
    setCourseLink('');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 bg-white rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Register Udemy Course</h2>
      <div className="mb-4">
        <label className="block text-gray-700">Course Name</label>
        <input
          type="text"
          value={courseName}
          onChange={(e) => setCourseName(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded p-2"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Course Description</label>
        <textarea
          value={courseDescription}
          onChange={(e) => setCourseDescription(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded p-2"
          required
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700">Course Link</label>
        <input
          type="url"
          value={courseLink}
          onChange={(e) => setCourseLink(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded p-2"
          required
        />
      </div>
      <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
        Register Course
      </button>
    </form>
  );
};

export default CourseRegistrationForm;