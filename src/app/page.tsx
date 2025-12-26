"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search, Clock, Timer, Settings } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const ClockDisplay = () => {
  const [time, setTime] = React.useState<Date | null>(null);

  React.useEffect(() => {
    setTime(new Date());
    const intervalId = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="text-6xl font-bold font-mono">
      {time ? time.toLocaleTimeString() : "00:00:00"}
    </div>
  );
};

const TimerDisplay = () => {
  const [mounted, setMounted] = React.useState(false);
  const [seconds, setSeconds] = React.useState(600);
  const [isActive, setIsActive] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    let interval: NodeJS.Timeout | null = null;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((seconds) => seconds - 1);
      }, 1000);
    } else if (!isActive && seconds !== 0) {
      if(interval) clearInterval(interval);
    }
     if (seconds === 0 && interval) {
        clearInterval(interval);
    }
    return () => {
      if(interval) clearInterval(interval)
    };
  }, [isActive, seconds]);

  const toggle = () => {
    setIsActive(!isActive);
  };

  const reset = () => {
    setSeconds(600);
    setIsActive(false);
  };
  
  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (!mounted) {
    return (
        <div className="text-center">
            <div className="text-6xl font-bold font-mono mb-4">10:00</div>
            <div className="space-x-4">
                <Button>Start</Button>
                <Button variant="secondary">Reset</Button>
            </div>
        </div>
    );
  }

  return (
    <div className="text-center">
        <div className="text-6xl font-bold font-mono mb-4">{formatTime()}</div>
        <div className="space-x-4">
            <Button onClick={toggle}>{isActive ? 'Pause' : 'Start'}</Button>
            <Button onClick={reset} variant="secondary">Reset</Button>
        </div>
    </div>
  );
};


export default function Home() {
  const [searchQuery, setSearchQuery] = React.useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="absolute top-4 right-4 flex gap-2">
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon"><Clock className="h-5 w-5"/></Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Clock</DialogTitle>
                </DialogHeader>
                <ClockDisplay />
            </DialogContent>
        </Dialog>
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon"><Timer className="h-5 w-5"/></Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Timer</DialogTitle>
                </DialogHeader>
                <TimerDisplay />
            </DialogContent>
        </Dialog>
      </div>
      <header className="text-center mb-8">
        <h1 className="text-8xl font-bold tracking-tight text-primary font-headline">
          Aarav
        </h1>
      </header>

      <form onSubmit={handleSearch} className="w-full max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            id="search"
            type="search"
            placeholder="Search the web..."
            className="pl-10 text-base h-12 rounded-full shadow-lg"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search the web"
          />
        </div>
        <div className="flex justify-center mt-6 gap-4">
            <Button type="submit" size="lg">Aarav Search</Button>
            <Button type="button" size="lg" variant="secondary" onClick={() => router.push(`/search?q=${encodeURIComponent("I'm Feeling Lucky")}`)}>I'm Feeling Lucky</Button>
        </div>
      </form>
    </main>
  );
}
