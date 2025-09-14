
export interface Source {
  company: string;
  year: string;
  excerpt: string;
  page?: number;
}

export interface QueryResult {
  query: string;
  answer: string;
  reasoning: string;
  sub_queries: string[];
  sources: Source[];
}
