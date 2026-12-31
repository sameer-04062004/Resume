import { useState } from 'react';
import { Check, Copy, ExternalLink, Printer } from 'lucide-react';
import { ResumeDocument } from './components/ResumeDocument';
import { resumeData } from './data/resume';

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy email address:', resumeData.email);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#eef2f6] print:bg-white">
      {/* Screen-only toolbar */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-[8.5in] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-0">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {resumeData.name}
            </p>
            <p className="truncate text-xs text-slate-500">
              {resumeData.headline}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Email
                </>
              )}
            </button>

            <a
              href={resumeData.github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              GitHub
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#1f4e8c] px-3.5 py-1.5 text-xs font-medium text-white shadow-xs transition hover:bg-[#193f72]"
            >
              <Printer className="h-3.5 w-3.5" />
              Download PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main resume canvas */}
      <main className="px-3 py-6 sm:px-6 sm:py-8 print:p-0">
        <ResumeDocument data={resumeData} />

        <p className="mx-auto mt-5 max-w-[8.5in] text-center text-xs text-slate-500 print:hidden">
          Tip: Click <strong className="font-medium text-slate-700">Download PDF</strong> and choose &ldquo;Save as PDF&rdquo; with margins set to Default/None for a single-page print layout.
        </p>
      </main>
    </div>
  );
}
