// useStudentInfo.js
import { useState } from 'react';

function useStudentInfo(initialName = '', initialCourse = '') {
  const [name, setName] = useState(initialName);
  const [course, setCourse] = useState(initialCourse);

  const updateName = (newName) => setName(newName);
  const updateCourse = (newCourse) => setCourse(newCourse);
  const resetInfo = () => {
    setName('');
    setCourse('');
  };

  // ✅ Return the values and functions
  return {
    name,
    course,
    updateName,
    updateCourse,
    resetInfo,
  };
}

export default useStudentInfo;

