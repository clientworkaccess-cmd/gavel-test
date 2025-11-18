
import React, { useState } from 'react';
import type { JobDetailsData } from '../types';

interface JobFormProps {
  onSubmit: (data: JobDetailsData) => void;
}

const JobForm: React.FC<JobFormProps> = ({ onSubmit }) => {
  const [jobPosition, setJobPosition] = useState<'frontend' | 'backend'>('frontend');
  const [language, setLanguage] = useState<'english' | 'spanish'>('english');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ jobPosition, language });
  };

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-2xl w-full max-w-md">
      <h2 className="text-3xl font-bold mb-6 text-center text-purple-400">Job Details</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="jobPosition" className="block text-sm font-medium text-gray-300">Job Position</label>
          <select
            id="jobPosition"
            value={jobPosition}
            onChange={(e) => setJobPosition(e.target.value as 'frontend' | 'backend')}
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="frontend">Frontend Developer</option>
            <option value="backend">Backend Developer</option>
          </select>
        </div>
        <div>
          <label htmlFor="language" className="block text-sm font-medium text-gray-300">Language</label>
          <select
            id="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value as 'english' | 'spanish')}
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-purple-500 focus:border-purple-500"
          >
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-gray-800 transition-colors"
        >
          Start Voice Interview
        </button>
      </form>
    </div>
  );
};

export default JobForm;
