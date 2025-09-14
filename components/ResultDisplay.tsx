
import React from 'react';
import type { QueryResult, Source } from '../types';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface ResultDisplayProps {
  isLoading: boolean;
  queryResult: QueryResult | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, queryResult }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-gray-800 rounded-lg border border-gray-700">
        <SpinnerIcon className="w-12 h-12 text-blue-500" />
        <p className="mt-4 text-lg font-semibold text-gray-300">Analyzing 10-K Filings...</p>
        <p className="text-gray-400">The agent is decomposing the query and synthesizing the answer.</p>
      </div>
    );
  }

  if (!queryResult) {
    return null;
  }

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-lg p-6 sm:p-8 animate-fade-in">
      <section className="mb-6">
        <h2 className="text-sm font-semibold uppercase text-gray-400 tracking-wider mb-2">Original Query</h2>
        <p className="text-lg text-gray-300 italic">"{queryResult.query}"</p>
      </section>

      <div className="border-t border-gray-700 my-6"></div>

      <section className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-green-400 mb-3">Synthesized Answer</h2>
        <p className="text-gray-200 text-base leading-relaxed whitespace-pre-wrap">{queryResult.answer}</p>
      </section>
      
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <section>
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Reasoning & Sub-Queries</h3>
          <div className="bg-gray-900/50 p-4 rounded-md border border-gray-700">
            <p className="text-gray-300 mb-4 italic">{queryResult.reasoning}</p>
            <ul className="list-disc list-inside space-y-2 pl-2">
              {queryResult.sub_queries.map((subQuery, index) => (
                <li key={index} className="text-gray-300">{subQuery}</li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-blue-400 mb-3">Sources</h3>
          <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
            {queryResult.sources.map((source, index) => (
              <SourceCard key={index} source={source} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const SourceCard: React.FC<{ source: Source }> = ({ source }) => (
  <div className="bg-gray-900/50 p-4 rounded-md border border-gray-700 transition-all duration-300 hover:border-blue-500">
    <div className="flex justify-between items-center mb-2">
      <span className="font-bold text-blue-400">{source.company} - {source.year}</span>
      {source.page && <span className="text-xs text-gray-500">Page: {source.page}</span>}
    </div>
    <p className="text-sm text-gray-400 italic">"{source.excerpt}"</p>
  </div>
);

export default ResultDisplay;
