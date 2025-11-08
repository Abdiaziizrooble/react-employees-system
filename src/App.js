// import './App.css';



// function App() {
//   return (
//     <div className="App">
     
//     </div>
//   );
// }

// export default App;
// src/App.jsx
// import EmployeeCard from "./components/EmployeeCard";

// const employees = [
//   { name: "Ahmed Ali", email: "ahmed@company.com" },
//   { name: "Farhia Yusuf", email: "farhia@company.com" },
//   { name: "ilyaas xasan", email: "ilyaas@company.com" },
//    { name: "maxamed ali", email: "maxamed@company.com" },
//   { name: "xaliimo xasan", email: "xaliimo@company.com" },
//   { name: "siraaji maxamed ", email: "siraaji@company.com" },
//    { name: "Abdiqani Abdi", email: "abdi@company.com" },
//   { name: "Elmi", email: "elmi@company.com" },
//   { name: "Jama Mohamed", email: "jama@company.com" },
//    { name: "Omar ibraahim", email: "ahmed@company.com" },
//   { name: "Farhia Yusuf", email: "farhia@company.com" },
//   { name: "Abdifitah farah", email: "jama@company.com" },
//    { name: "Ahmed Ali", email: "ahmed@company.com" },
//   { name: "Ali Abdi", email: "ali@company.com" },
//   { name: "Jama Mohamed", email: "jama@company.com" },
//   // ... repeated entries can remain the same or be trimmed
// ];

// function App() {
//   return (
    
//       <div className="App">
       
//       </div>
  
//   );
// }

// export default App;
// import React from 'react';
// import useCounter from './components/UserCounter';

// function App() {
//   const [count, increment, decrement] = useCounter();

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
//       <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm text-center">
//         <h1 className="text-3xl font-bold mb-6">Counter: {count}</h1>
//         <div className="space-x-4">
//           <button
//             onClick={increment}
//             className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
//           >
//             Increment
//           </button>
//           <button
//             onClick={decrement}
//             className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl"
//           >
//             Decrement
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default App;
// StudentApp.js
// import React from 'react';
// // import useStudentInfo from './useStudentInfo';
// import useStudentInfo from './components/useStudentInfo';


// function App() {
//   const {
//     name,
//     course,
//     updateName,
//     updateCourse,
//     resetInfo,
//   } = useStudentInfo();

 
//   return (
//   <div className="min-h-screen flex items-center justify-center bg-gray-100">
//     <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
//       <h2 className="text-2xl font-bold text-center text-blue-600 mb-6">
//         Student Info
//       </h2>

//       <div className="mb-4">
//         <label className="block text-sm font-medium text-gray-700">Name:</label>
//         <input
//           type="text"
//           placeholder="Enter name"
//           value={name}
//           onChange={(e) => updateName(e.target.value)}
//           className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-200"
//         />
//       </div>

//       <div className="mb-4">
//         <label className="block text-sm font-medium text-gray-700">Course:</label>
//         <input
//           type="text"
//           placeholder="Enter course"
//           value={course}
//           onChange={(e) => updateCourse(e.target.value)}
//           className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring focus:ring-blue-200"
//         />
//       </div>

//       <div className="flex justify-between mt-6">
//         <button
//           onClick={resetInfo}
//           className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded"
//         >
//           Reset
//         </button>
//         <button
//           disabled
//           className="bg-green-500 text-white py-2 px-4 rounded opacity-70 cursor-not-allowed"
//         >
//           Saved!
//         </button>
//       </div>

//       <div className="mt-6 p-4 bg-gray-50 border rounded">
//         <p><span className="font-semibold">Current Name:</span> {name}</p>
//         <p><span className="font-semibold">Current Course:</span> {course}</p>
//       </div>
//     </div>
//   </div>
// );

// }

// export default App;
import React, { useState } from 'react';
import useStudentInfo from './components/useStudentInfo';

function App() {
  const {
    name,
    course,
    updateName,
    updateCourse,
    resetInfo,
  } = useStudentInfo();

  const [students, setStudents] = useState([]);

  const handleSave = () => {
    if (name && course) {
      setStudents([...students, { name, course }]);
      resetInfo(); // Clear inputs
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-blue-600 text-center mb-4">Student Info</h2>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Name:</label>
          <input
            type="text"
            placeholder="Enter name"
            value={name}
            onChange={(e) => updateName(e.target.value)}
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700">Course:</label>
          <input
            type="text"
            placeholder="Enter course"
            value={course}
            onChange={(e) => updateCourse(e.target.value)}
            className="w-full px-4 py-2 mt-1 border border-gray-300 rounded focus:ring focus:ring-blue-200"
          />
        </div>

        <div className="flex justify-between">
          <button
            onClick={handleSave}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded"
          >
            Save
          </button>
          <button
            onClick={resetInfo}
            className="bg-gray-400 hover:bg-gray-500 text-white py-2 px-4 rounded"
          >
            Reset
          </button>
        </div>

        {/* Student List */}
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Saved Students</h3>
          {students.length === 0 ? (
            <p className="text-sm text-gray-500">No students saved yet.</p>
          ) : (
            <ul className="space-y-2">
              {students.map((student, index) => (
                <li
                  key={index}
                  className="bg-blue-50 border border-blue-200 p-2 rounded"
                >
                  <span className="font-medium">Name:</span> {student.name}, 
                  <span className="font-medium ml-2">Course:</span> {student.course}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;





