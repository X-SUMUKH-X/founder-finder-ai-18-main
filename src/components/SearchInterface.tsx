import { useState } from "react";
import { Search, Send, Sparkles, Users, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { completeFounders, type Founder } from "@/data/founders";

interface SearchResult {
  founder: Founder;
  score: number;
  matchedFields: string[];
  snippet: string;
}

export const SearchInterface = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedResults, setExpandedResults] = useState<Set<string>>(new Set());

  // Intelligent text matching function - simulates RAG behavior
  const searchFounders = (searchQuery: string): SearchResult[] => {
    if (!searchQuery.trim()) return [];

    const queryLower = searchQuery.toLowerCase();
    const queryTerms = queryLower.split(/\s+/);
    
    const scoredResults = completeFounders.map(founder => {
      let score = 0;
      const matchedFields: string[] = [];
      let snippet = "";

      // Search across all text fields with different weights
      const searchFields = [
        { field: 'founder_name', content: founder.founder_name, weight: 3 },
        { field: 'company', content: founder.company, weight: 3 },
        { field: 'idea', content: founder.idea, weight: 2.5 },
        { field: 'about', content: founder.about, weight: 2 },
        { field: 'keywords', content: founder.keywords, weight: 2.5 },
        { field: 'role', content: founder.role, weight: 1.5 },
        { field: 'location', content: founder.location, weight: 1.5 },
        { field: 'stage', content: founder.stage, weight: 1 },
        { field: 'notes', content: founder.notes || '', weight: 1 }
      ];

      searchFields.forEach(({ field, content, weight }) => {
        const contentLower = content.toLowerCase();
        
        // Exact phrase match (highest score)
        if (contentLower.includes(queryLower)) {
          score += weight * 3;
          matchedFields.push(field);
          if (!snippet && field !== 'keywords') {
            snippet = content.slice(0, 120) + "...";
          }
        }
        
        // Individual term matches
        queryTerms.forEach(term => {
          if (term.length > 2 && contentLower.includes(term)) {
            score += weight;
            if (!matchedFields.includes(field)) {
              matchedFields.push(field);
            }
          }
        });
      });

      // Boost for exact keyword matches
      const keywords = founder.keywords.toLowerCase().split(',').map(k => k.trim());
      queryTerms.forEach(term => {
        if (keywords.some(keyword => keyword.includes(term))) {
          score += 2;
        }
      });

      // Generate contextual snippet if none found
      if (!snippet && matchedFields.length > 0) {
        snippet = founder.about.slice(0, 120) + "...";
      }

      return {
        founder,
        score,
        matchedFields,
        snippet: snippet || founder.idea.slice(0, 120) + "..."
      };
    });

    return scoredResults
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5); // Top 5 results
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    
    // Simulate network delay for realistic feel
    setTimeout(() => {
      const searchResults = searchFounders(query);
      setResults(searchResults);
      setIsLoading(false);
    }, 800);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const toggleExpanded = (founderId: string) => {
    const newExpanded = new Set(expandedResults);
    if (newExpanded.has(founderId)) {
      newExpanded.delete(founderId);
    } else {
      newExpanded.add(founderId);
    }
    setExpandedResults(newExpanded);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-gradient-primary">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Founder RAG Search
              </h1>
              <p className="text-muted-foreground">
                AI-powered founder discovery with 700+ startup profiles
              </p>
            </div>
          </div>

          {/* Search Input */}
          <div className="relative max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything: 'AI founders in healthcare' or 'Series A fintech startups in Asia'..."
                className="pl-12 pr-16 h-14 text-lg gradient-card border-border/50 focus:border-primary/50 focus:shadow-glow transition-all"
              />
              <Button
                onClick={handleSearch}
                disabled={!query.trim() || isLoading}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-10 px-4 bg-gradient-primary hover:shadow-glow transition-all"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-8">
        {results.length > 0 && (
          <div className="mb-6 flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>Found {results.length} matching founders</span>
          </div>
        )}

        <div className="space-y-6">
          {results.map((result, index) => {
            const isExpanded = expandedResults.has(result.founder.id);
            return (
              <Card key={result.founder.id} className="gradient-result shadow-result border-border/50 transition-all hover:shadow-card">
                <div className="p-6">
                  {/* Result Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          {result.founder.founder_name}
                        </h3>
                        <Badge variant="outline" className="text-xs">
                          {result.founder.role}
                        </Badge>
                        <Badge 
                          variant="secondary" 
                          className={`text-xs ${
                            result.founder.stage === 'growth' ? 'bg-accent/20 text-accent' :
                            result.founder.stage === 'series A' ? 'bg-primary/20 text-primary' :
                            result.founder.stage === 'seed' ? 'bg-secondary' :
                            'bg-muted'
                          }`}
                        >
                          {result.founder.stage}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center gap-4 text-muted-foreground mb-3">
                        <span className="font-medium text-foreground">
                          {result.founder.company}
                        </span>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span className="text-sm">{result.founder.location}</span>
                        </div>
                        <span className="text-xs bg-muted px-2 py-1 rounded">
                          ID: {result.founder.id}
                        </span>
                      </div>

                      {/* Match Explanation */}
                      <div className="mb-4">
                        <p className="text-muted-foreground mb-2">{result.snippet}</p>
                        <div className="flex flex-wrap gap-1">
                          <span className="text-xs text-muted-foreground">Matched on:</span>
                          {result.matchedFields.map((field) => (
                            <Badge key={field} variant="outline" className="text-xs">
                              {field.replace('_', ' ')}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-border/30 space-y-4">
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Company Idea</h4>
                        <p className="text-muted-foreground">{result.founder.idea}</p>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-2 text-accent">About</h4>
                        <p className="text-muted-foreground">{result.founder.about}</p>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2 text-accent">Keywords</h4>
                        <div className="flex flex-wrap gap-1">
                          {result.founder.keywords.split(',').map((keyword, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {keyword.trim()}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <h4 className="font-semibold mb-2 text-accent">Contact</h4>
                          <p className="text-sm text-muted-foreground mb-1">{result.founder.email}</p>
                          <a 
                            href={result.founder.linked_in} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            LinkedIn Profile
                          </a>
                        </div>
                        
                        {result.founder.notes && (
                          <div>
                            <h4 className="font-semibold mb-2 text-accent">Notes</h4>
                            <p className="text-sm text-muted-foreground">{result.founder.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Show More Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleExpanded(result.founder.id)}
                    className="mt-4 text-primary hover:text-primary/80"
                  >
                    {isExpanded ? 'Show Less' : 'Show More'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* No Results */}
        {results.length === 0 && query && !isLoading && (
          <div className="text-center py-12">
            <div className="max-w-md mx-auto">
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No matches found</h3>
              <p className="text-muted-foreground mb-4">
                Try different keywords or broaden your search criteria.
              </p>
              <p className="text-sm text-muted-foreground">
                Example queries: "healthcare AI", "fintech seed stage", "San Francisco founders"
              </p>
            </div>
          </div>
        )}

        {/* Welcome Message */}
        {results.length === 0 && !query && !isLoading && (
          <div className="text-center py-12">
            <div className="max-w-2xl mx-auto">
              <div className="p-4 rounded-full bg-gradient-primary/10 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-4">Discover Amazing Founders</h2>
              <p className="text-muted-foreground mb-6">
                Search through 700+ startup founders using natural language. Find the perfect co-founder, 
                investor, or collaborator for your next venture.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="p-4 rounded-lg bg-muted/30">
                  <h4 className="font-semibold mb-2">Try searching:</h4>
                  <p className="text-muted-foreground">"AI founders in healthcare"</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <h4 className="font-semibold mb-2">Or by location:</h4>
                  <p className="text-muted-foreground">"Series A startups in Europe"</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <h4 className="font-semibold mb-2">By industry:</h4>
                  <p className="text-muted-foreground">"Climate tech pre-seed"</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};