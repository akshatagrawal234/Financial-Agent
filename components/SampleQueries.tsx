
import React from 'react';
import { SAMPLE_QUERIES } from '../constants';

interface SampleQueriesProps {
  onQueryClick: (query: string) => void;
  isLoading: boolean;
}

const SampleQueries: React.FC<SampleQueriesProps> = ({ onQueryClick, isLoading }) => {
  return (
    <div className="text-center">
        <h3 className="text-gray-400 mb-4">Or try one of these sample queries:</h3>
        <div className="flex flex-wrap justify-center gap-2">
            {SAMPLE_QUERIES.map((q, i) => (
                <button
                    key={i}
                    onClick={() => onQueryClick(q)}
                    disabled={isLoading}
                    className="px-4 py-2 bg-gray-700 text-gray-300 text-sm rounded-full hover:bg-gray-600 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {q}
                </button>
            ))}
        </div>
    </div>
  );
};

export default SampleQueries;
