"use client";

import { DocumentUpload } from "@/components/DocumentUpload";
import { ChatInterface } from "@/components/ChatInterface";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <header className="mb-8 shrink-0 text-center">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
          Document Q&A
        </h1>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Upload a document and ask questions about it
        </p>
      </header>
      <main className="flex w-full max-w-2xl flex-1 flex-col items-center gap-8">
        <DocumentUpload />
        <div className="flex min-h-0 flex-1 flex-col items-stretch">
          <ChatInterface />
        </div>
      </main>
    </div>
  );
}
