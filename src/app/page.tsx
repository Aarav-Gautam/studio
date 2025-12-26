"use client";

import * as React from "react";
import { Search, FileCode2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const initialHtmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <title>Sample Document</title>
</head>
<body>
    <h1>Welcome to HTML Search Buddy</h1>
    <p>This is a simple tool to demonstrate <strong>client-side search</strong> within an HTML document. You can edit this HTML content in the text area.</p>
    
    <h2>How It Works</h2>
    <p>Just type a query in the search box above. The tool will instantly highlight all occurrences in this preview pane. It's fast, efficient, and happens entirely in your browser.</p>
    
    <h3>Features:</h3>
    <ul>
        <li>Fast searching capabilities</li>
        <li>Real-time highlighting of matches</li>
        <li>Works offline without a server</li>
    </ul>
    
    <p>Try searching for words like "HTML", "search", or "highlight". See how quickly the content updates!</p>
</body>
</html>
`;

export default function Home() {
  const [htmlContent, setHtmlContent] = React.useState(initialHtmlContent);
  const [searchQuery, setSearchQuery] = React.useState("");
  const contentRef = React.useRef<HTMLDivElement>(null);
  const [matchCount, setMatchCount] = React.useState(0);

  React.useEffect(() => {
    const contentElement = contentRef.current;
    if (!contentElement) return;

    // 1. Unhighlight previous results by replacing <mark> tags with their text content
    const unhighlight = (node: Element) => {
      const marks = node.querySelectorAll('mark');
      marks.forEach(mark => {
        const parent = mark.parentNode;
        if (parent) {
          while (mark.firstChild) {
            parent.insertBefore(mark.firstChild, mark);
          }
          parent.removeChild(mark);
          parent.normalize(); // Merge adjacent text nodes
        }
      });
    };
    unhighlight(contentElement);

    if (!searchQuery.trim()) {
      setMatchCount(0);
      return;
    }

    // 2. Highlight new results using a TreeWalker for safe DOM traversal
    let count = 0;
    const highlight = (node: Node, query: string) => {
      const regex = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
      const nodesToProcess: Text[] = [];
      let currentNode;
      
      while (currentNode = walker.nextNode()) {
        const parentTag = currentNode.parentElement?.tagName.toLowerCase();
        // Avoid traversing script and style tags
        if (parentTag !== 'script' && parentTag !== 'style') {
          nodesToProcess.push(currentNode as Text);
        }
      }

      nodesToProcess.forEach(textNode => {
        const text = textNode.nodeValue;
        if (!text) return;

        const matches = [...text.matchAll(regex)];
        if (matches.length > 0) {
          count += matches.length;
          const parent = textNode.parentNode;
          if (parent) {
            const fragment = document.createDocumentFragment();
            let lastIndex = 0;
            matches.forEach(match => {
              const index = match.index!;
              const matchedText = match[0];
              if (index > lastIndex) {
                fragment.appendChild(document.createTextNode(text.substring(lastIndex, index)));
              }
              const mark = document.createElement('mark');
              mark.appendChild(document.createTextNode(matchedText));
              fragment.appendChild(mark);
              lastIndex = index + matchedText.length;
            });

            if (lastIndex < text.length) {
              fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
            }
            parent.replaceChild(fragment, textNode);
          }
        }
      });
    };

    highlight(contentElement, searchQuery);
    setMatchCount(count);
  }, [searchQuery, htmlContent]); // Re-run when search query or HTML content changes

  return (
    <main className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            HTML Search Buddy
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Instantly search through any HTML content. Paste your code, type your query, and see the magic happen.
          </p>
        </header>

        <div className="mb-8 max-w-2xl mx-auto">
          <Label htmlFor="search" className="sr-only">Search</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              id="search"
              type="search"
              placeholder="Search content..."
              className="pl-10 text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search content"
            />
             {searchQuery && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                {matchCount} {matchCount === 1 ? 'match' : 'matches'}
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="shadow-lg">
            <CardHeader>
              <div className="flex items-center gap-3">
                <FileCode2 className="h-6 w-6 text-primary" />
                <CardTitle className="text-2xl font-headline">HTML Input</CardTitle>
              </div>
              <CardDescription>Paste your HTML content below to get started.</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={htmlContent}
                onChange={(e) => setHtmlContent(e.target.value)}
                placeholder="Paste your HTML here..."
                className="h-[60vh] font-mono text-sm resize-y"
                aria-label="HTML content input"
              />
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader>
               <CardTitle className="text-2xl font-headline">Preview & Results</CardTitle>
              <CardDescription>
                Your rendered HTML with search results highlighted.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                ref={contentRef}
                className="h-[60vh] overflow-auto rounded-lg border bg-white p-4"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
                aria-live="polite"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
