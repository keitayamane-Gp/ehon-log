import { useState, useEffect, useRef } from 'react';
import { CheckCircle } from 'lucide-react';
import type { Book, ReadSession } from '../types';
import { toDateStr } from '../utils/date';

interface Props {
  books: Book[];
  sessions: ReadSession[];
  onAddSession: (data: Omit<ReadSession, 'id' | 'createdAt'>) => void;
  onGoLibrary: () => void;
}

type Reaction = ReadSession['childReaction'];

const REACTIONS: { value: Reaction; emoji: string; label: string }[] = [
  { value: 'great', emoji: '🤩', label: '大喜び！' },
  { value: 'good', emoji: '😊', label: 'よろこんだ' },
  { value: 'meh', emoji: '😐', label: 'ふつう' },
];

export function RecordTab({ books, sessions, onAddSession, onGoLibrary }: Props) {
  const [bookId, setBookId] = useState('');
  const [date, setDate] = useState(toDateStr());
  const [reaction, setReaction] = useState<Reaction>('good');
  const [memo, setMemo] = useState('');
  const [done, setDone] = useState(false);
  const doneTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (doneTimerRef.current !== null) clearTimeout(doneTimerRef.current);
    };
  }, []);

  const todayCount = sessions.filter((s) => s.date === toDateStr()).length;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!bookId) return;
    onAddSession({ bookId, date, childReaction: reaction, memo });
    setBookId('');
    setMemo('');
    setReaction('good');
    setDate(toDateStr());
    setDone(true);
    doneTimerRef.current = setTimeout(() => setDone(false), 2000);
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-16 space-y-4">
        <p className="text-5xl">📚</p>
        <p className="text-gray-600 font-medium">まず本を登録しよう！</p>
        <p className="text-sm text-gray-400">ライブラリタブで本を追加すると<br />ここで記録できるよ</p>
        <button
          onClick={onGoLibrary}
          className="mt-2 bg-amber-400 hover:bg-amber-500 text-white font-bold px-6 py-3 rounded-full shadow transition-colors"
        >
          本を追加する
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">読み聞かせを記録</h2>
        {todayCount > 0 && (
          <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
            今日 {todayCount}冊 ✓
          </span>
        )}
      </div>

      {done && (
        <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm font-medium">
          <CheckCircle className="w-5 h-5 flex-shrink-0" />
          記録しました！
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* 本の選択 */}
        <div>
          <label htmlFor="book-select" className="block text-sm font-semibold text-gray-700 mb-2">
            どの本を読んだ？ <span className="text-red-400">*</span>
          </label>
          <select
            id="book-select"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            required
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          >
            <option value="">-- 本を選ぶ --</option>
            {books.map((b) => (
              <option key={b.id} value={b.id}>
                {b.coverEmoji} {b.title}
              </option>
            ))}
          </select>
        </div>

        {/* 日付 */}
        <div>
          <label htmlFor="read-date" className="block text-sm font-semibold text-gray-700 mb-2">
            いつ読んだ？
          </label>
          <input
            id="read-date"
            type="date"
            value={date}
            max={toDateStr()}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* 反応 */}
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-2">子どもの反応は？</p>
          <div className="grid grid-cols-3 gap-2">
            {REACTIONS.map((r) => (
              <button
                key={r.value}
                type="button"
                onClick={() => setReaction(r.value)}
                className={`flex flex-col items-center py-3 rounded-xl border-2 transition-all ${
                  reaction === r.value
                    ? 'border-amber-400 bg-amber-50 scale-105'
                    : 'border-gray-200 bg-white'
                }`}
              >
                <span className="text-2xl">{r.emoji}</span>
                <span className="text-xs text-gray-600 mt-1">{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* メモ */}
        <div>
          <label htmlFor="memo" className="block text-sm font-semibold text-gray-700 mb-2">
            メモ（任意）
          </label>
          <textarea
            id="memo"
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="「ここ面白い！」って言ってた、など"
            rows={3}
            maxLength={200}
            className="w-full border border-gray-200 rounded-xl px-4 py-3 text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
          />
          <p className="text-right text-xs text-gray-400 mt-1">{memo.length}/200</p>
        </div>

        <button
          type="submit"
          disabled={!bookId}
          className="w-full bg-amber-400 hover:bg-amber-500 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-4 rounded-2xl shadow-md transition-colors text-base"
        >
          📖 記録する
        </button>
      </form>

      {/* 今日の記録一覧 */}
      {todayCount > 0 && (
        <section>
          <h3 className="text-sm font-semibold text-gray-500 mb-2">今日の記録</h3>
          <ul className="space-y-2">
            {sessions
              .filter((s) => s.date === toDateStr())
              .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
              .map((s) => {
                const book = books.find((b) => b.id === s.bookId);
                const reactionInfo = REACTIONS.find((r) => r.value === s.childReaction);
                return (
                  <li key={s.id} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                    <span className="text-2xl">{book?.coverEmoji ?? '📖'}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-800 truncate">{book?.title ?? '（削除）'}</p>
                      {s.memo && <p className="text-xs text-gray-400 truncate">{s.memo}</p>}
                    </div>
                    <span className="text-xl">{reactionInfo?.emoji}</span>
                  </li>
                );
              })}
          </ul>
        </section>
      )}
    </div>
  );
}
