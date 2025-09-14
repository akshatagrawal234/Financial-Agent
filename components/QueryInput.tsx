
import React from 'react';
import { SearchIcon } from './icons/SearchIcon';

interface QueryInputProps {
  query: string;
  setQuery: (query: string) => void;
  onSubmit: (query: string) => void;
  isLoading: boolean;
}

const QueryInput: React.FC<QueryInputProps> = ({ query, setQuery, onSubmit, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(query);
  };

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g., Compare cloud revenue growth for all companies from 2022 to 2023"
        className="w-full pl-4 pr-28 py-4 bg-gray-800 border border-gray-700 rounded-full text-lg text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        disabled={isLoading}
      />
      <button
        type="submit"
        disabled={isLoading || !query.trim()}
        className="absolute right-2 top-1/2 -translate-y-1/2 h-12 px-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold text-lg hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors duration-300"
      >
        <SearchIcon className="w-6 h-6 mr-2" />
        <span>Ask</span>
      </button>
    </form>
  );
};

export default QueryInput;
