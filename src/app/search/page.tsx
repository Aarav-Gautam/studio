"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, Clock, Timer, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const mockResults = [
  {
    title: "Beautiful-React-Hooks - A collection of beautiful and (hopefully) useful React hooks.",
    link: "#",
    displayLink: "github.com",
    snippet: "A collection of beautiful and (hopefully) useful React hooks to speed-up your components and hooks development.",
  },
  {
    title: "React Hooks",
    link: "#",
    displayLink: "reactjs.org",
    snippet: "Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class. This new function `useState` is the first “Hook” we’ll learn about.",
  },
  {
    title: "Awesome React Hooks",
    link: "#",
    displayLink: "github.com",
    snippet: "A curated list about React Hooks. Contribute to rehooks/awesome-react-hooks development by creating an account on GitHub.",
  },
  {
    title: "React Hooks Tutorial for Beginners",
    link: "#",
    displayLink: "youtube.com",
    snippet: "Learn React Hooks in this beginner tutorial. We'll cover useState, useEffect, useContext, and custom hooks.",
  },
   {
    title: "Getting started with React",
    link: "#",
    displayLink: "developer.mozilla.org",
    snippet: "React is a JavaScript library for building user interfaces. Learn what React is, how to get started, and how to build your first React app.",
  },
];


export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") || "";
  const [searchQuery, setSearchQuery] = React.useState(initialQuery);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
        setLoading(false);
    }, 500); // Simulate network delay
    return () => clearTimeout(timer);
  }, [initialQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <main className="min-h-screen p-4 sm:p-6">
       <header className="flex items-center gap-4 mb-6">
        <Link href="/">
            <h1 className="text-2xl font-bold text-primary cursor-pointer">
            Aarav
            </h1>
        </Link>
        <form onSubmit={handleSearch} className="flex-grow max-w-2xl">
            <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                id="search"
                type="search"
                placeholder="Search the web..."
                className="pl-10 text-base bg-background"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search the web"
            />
            </div>
        </form>
      </header>
      <div className="max-w-4xl">
        {loading ? (
            <div className="space-y-6">
                {Array.from({length: 5}).map((_, i) => (
                    <div className="space-y-2" key={i}>
                        <div className="h-4 bg-muted rounded w-1/4 animate-pulse"></div>
                        <div className="h-6 bg-muted rounded w-3/4 animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                        <div className="h-4 bg-muted rounded w-5/6 animate-pulse"></div>
                    </div>
                ))}
            </div>
        ) : (
            <>
                <p className="text-sm text-muted-foreground mb-4">About {mockResults.length} results for "{initialQuery}"</p>
                <div className="space-y-6">
                {mockResults.map((result, index) => (
                    <div key={index}>
                    <a href={result.link} className="group">
                        <p className="text-sm text-foreground">{result.displayLink}</p>
                        <h2 className="text-xl text-primary group-hover:underline">
                        {result.title}
                        </h2>
                    </a>
                    <p className="text-muted-foreground">{result.snippet}</p>
                    </div>
                ))}
                </div>
            </>
        )}
      </div>
    </main>
  );
}
