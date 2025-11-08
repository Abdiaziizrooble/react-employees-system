// // src/components/EmployeeCard.jsx
// const EmployeeCard = ({ name, role, email }) => {
//   return (
//     <div className="bg-white rounded-xl shadow-md p-4 w-64 m-2">
//       <h2 className="text-lg font-bold text-gray-800">{name}</h2>
//       <p className="text-sm text-gray-600">{role}</p>
//       <p className="text-xs text-gray-400 mt-2">{email}</p>
//     </div>
//   );
// };

// export default EmployeeCard;
// src/components/EmployeeCard.jsx
const EmployeeCard = ({ name, role, email }) => {
  return (
    <div className="bg-blue-600 rounded-xl shadow-md p-4 w-64 m-2 text-white">
      <h2 className="text-lg font-bold">{name}</h2>
      <p className="text-sm">{role}</p>
      <p className="text-xs mt-2">{email}</p>
    </div>
  );
};

export default EmployeeCard;
