import { useState } from 'react';

function SumComponent() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);
  const [sum, setSum] = useState(0);

  const calculateSum = () => {
    setSum(num1 + num2);
  };

  return (
    <div className="inline-block bg-white rounded-xl shadow-lg p-6 border-2 border-gray-200">
      <input 
        type="number" 
        value={num1} 
        onChange={(e) => setNum1(Number(e.target.value))}
        className="px-4 py-2 bg-gray-50 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mx-2 mb-4 font-medium"
      />
      <input 
        type="number" 
        value={num2} 
        onChange={(e) => setNum2(Number(e.target.value))}
        className="px-4 py-2 bg-gray-50 border-2 border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all mx-2 mb-4 font-medium"
      />
      <button 
        onClick={calculateSum}
        className="bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold px-6 py-2 rounded-lg hover:from-blue-600 hover:to-blue-700 transform hover:scale-105 transition-all shadow-md hover:shadow-lg"
      >
        Calculate Sum
      </button>
      <p className="text-lg font-bold text-gray-800 mt-4">
        Sum: <span className="text-blue-600 text-2xl">{sum}</span>
      </p>
    </div>
  );
}

export default SumComponent;