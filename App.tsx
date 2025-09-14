
import React, { useState, useCallback } from 'react';
import type { QueryResult } from './types';
import { SAMPLE_QUERIES } from './constants';
import { callFinancialAgent } from './services/geminiService';
import QueryInput from './components/QueryInput';
import ResultDisplay from './components/ResultDisplay';
import SampleQueries from './components/SampleQueries';
import { BotIcon } from './components/icons/BotIcon';

const App: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleQuerySubmit = useCallback(async (currentQuery: string) => {
    if (!currentQuery.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setQueryResult(null);

    try {
      const result = await callFinancialAgent(currentQuery);
      setQueryResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const handleSampleQueryClick = (sampleQuery: string) => {
    setQuery(sampleQuery);
    handleQuerySubmit(sampleQuery);
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <BotIcon className="w-12 h-12 text-blue-500" />
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-green-400 text-transparent bg-clip-text">
              Financial 10-K Q&A Agent
            </h1>
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Ask complex financial questions about Google, Microsoft, and NVIDIA based on their 2022-2024 10-K filings.
          </p>
        </header>

        <main className="flex flex-col gap-8">
          <QueryInput
            query={query}
            setQuery={setQuery}
            onSubmit={handleQuerySubmit}
            isLoading={isLoading}
          />
          
          <SampleQueries 
            onQueryClick={handleSampleQueryClick}
            isLoading={isLoading}
          />

          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
              <p className="font-semibold">Error</p>
              <p>{error}</p>
            </div>
          )}

          <ResultDisplay isLoading={isLoading} queryResult={queryResult} />
        </main>
        
        <footer className="text-center mt-12 text-gray-600 text-sm">
          <p>Powered by Gemini. All data is synthesized based on public 10-K filings for demonstration purposes.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
