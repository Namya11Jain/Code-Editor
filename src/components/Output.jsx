import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { API_BASE_URL } from '../config';

const Output = ({ editorRef, lang, output, setoutput, problemId, problemTitle, difficulty }) => {
  const [wrong, setwrong] = useState(false);
  const { token } = useAuth();

  const onSubmit = async () => {
    try {
      if (!editorRef.current) {
        console.error("Editor reference is null!");
        setoutput("Editor is not loaded. Please try again.");
        setwrong(true);
        return;
      }

      const code = editorRef.current.getValue();
      const lan = lang;

      const headers = { "Content-Type": "application/json" };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      // If problemId exists, call /verify endpoint
      const endpoint = problemId ? `${API_BASE_URL}/verify` : `${API_BASE_URL}/`;
      const payload = problemId
        ? {
            code,
            lan,
            input: { nums: [2, 7, 11, 15], target: 9 },
            expectedOutput: [0, 1],
            problemId,
            problemTitle,
            difficulty,
          }
        : { code, lan };

      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      if (problemId) {
        if (result.correct) {
          setwrong(false);
          setoutput(`✅ Testcase Passed!\nOutput: [${result.output.join(", ")}]`);
        } else {
          setwrong(true);
          setoutput(`❌ Testcase Failed!\nError/Output: ${result.error || result.output}`);
        }
      } else {
        if (result.output) {
          setwrong(false);
          setoutput(result.output.replace(/\\n/g, '\n'));
        } else {
          setwrong(true);
          setoutput(result.error || "Unknown error occurred.");
        }
      }
    } catch (error) {
      console.error('Error submitting data:', error);
      setwrong(true);
      setoutput("Error connecting to the server. Please check your backend.");
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white dark:bg-gray-900 border dark:border-gray-700 rounded-lg shadow-md p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-lg font-semibold text-purple-700 dark:text-purple-400">
          {problemId ? "Submit & Verify Testcase" : "Output"}
        </h2>
        <button
          onClick={onSubmit}
          className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-4 py-1.5 rounded shadow transition"
        >
          {problemId ? "Submit Code" : "Run Code"}
        </button>
      </div>

      {/* Output Display */}
      <div
        className={`flex-1 p-3 rounded-md text-sm font-mono whitespace-pre-wrap overflow-y-auto border 
        ${
          wrong
            ? "bg-red-50 dark:bg-red-950 border-red-400 text-red-700 dark:text-red-400"
            : "bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-800 dark:text-gray-100"
        }`}
      >
        {output ? output : problemId ? "Click 'Submit Code' to run against test cases." : "Click 'Run Code' to see output here."}
      </div>
    </div>
  );
};

export default Output;
