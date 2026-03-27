import { useState } from 'react';
import { Home, BookOpen, Library, BarChart2 } from 'lucide-react';
import { useEhonLog } from './hooks/useEhonLog';
import { HomeTab } from './components/HomeTab';
import { RecordTab } from './components/RecordTab';
import { LibraryTab } from './components/LibraryTab';
import { StatsTab } from './components/StatsTab';
import type { Tab } from './types';

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'ホーム', icon: <Home className="w-5 h-5" /> },
  { id: 'record', label: '記録', icon: <BookOpen className="w-5 h-5" /> },
  { id: 'library', label: 'ライブラリ', icon: <Library className="w-5 h-5" /> },
  { id: 'stats', label: '統計', icon: <BarChart2 className="w-5 h-5" /> },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('home');
  const { books, sessions, addBook, deleteBook, addSession } = useEhonLog();

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col">
      {/* ヘッダー */}
      <header className="bg-white border-b border-amber-100 px-4 py-3 flex items-center gap-2 sticky top-0 z-10 shadow-sm">
        <span className="text-2xl">📚</span>
        <h1 className="text-xl font-bold text-amber-600 tracking-tight">えほんログ</h1>
        <span className="text-xs text-gray-400 ml-auto">読み聞かせ記録アプリ</span>
      </header>

      {/* メインコンテンツ */}
      <main className="flex-1 overflow-y-auto px-4 py-5 pb-24 max-w-md mx-auto w-full">
        {tab === 'home' && (
          <HomeTab
            books={books}
            sessions={sessions}
            onGoRecord={() => setTab('record')}
          />
        )}
        {tab === 'record' && (
          <RecordTab
            books={books}
            sessions={sessions}
            onAddSession={addSession}
            onGoLibrary={() => setTab('library')}
          />
        )}
        {tab === 'library' && (
          <LibraryTab
            books={books}
            sessions={sessions}
            onAddBook={addBook}
            onDeleteBook={deleteBook}
          />
        )}
        {tab === 'stats' && (
          <StatsTab books={books} sessions={sessions} />
        )}
      </main>

      {/* ボトムナビ */}
      <nav
        className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-10"
        aria-label="メインナビゲーション"
      >
        <ul className="flex max-w-md mx-auto">
          {TABS.map(({ id, label, icon }) => (
            <li key={id} className="flex-1">
              <button
                onClick={() => setTab(id)}
                aria-current={tab === id ? 'page' : undefined}
                className={`w-full flex flex-col items-center py-2 gap-0.5 text-xs font-medium transition-colors ${
                  tab === id
                    ? 'text-amber-500'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                {icon}
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
