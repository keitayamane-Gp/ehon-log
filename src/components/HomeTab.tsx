import { BookOpen, Flame, Star, TrendingUp } from 'lucide-react';
import type { Book, ReadSession } from '../types';
import { calcStreak, toDateStr, formatDateJa } from '../utils/date';

interface Props {
  books: Book[];
  sessions: ReadSession[];
  onGoRecord: () => void;
}

const REACTION_EMOJI = { great: '🤩', good: '😊', meh: '😐' } as const;

export function HomeTab({ books, sessions, onGoRecord }: Props) {
  const today = toDateStr();
  const todaySessions = sessions.filter((s) => s.date === today);
  const streak = calcStreak(sessions.map((s) => s.date));
  const totalSessions = sessions.length;
  const uniqueBooks = new Set(sessions.map((s) => s.bookId)).size;

  // 最近読んだセッション (最大5件)
  const recent = [...sessions]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* 今日の状況 */}
      <div className="bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl p-5 text-white shadow-lg">
        <p className="text-sm font-medium opacity-90">{formatDateJa(today)}</p>
        <h2 className="text-2xl font-bold mt-1">
          {todaySessions.length === 0
            ? '今日はまだ読んでないよ！'
            : `今日は ${todaySessions.length} 冊読んだ ✨`}
        </h2>
        {todaySessions.length === 0 && (
          <button
            onClick={onGoRecord}
            className="mt-3 bg-white text-orange-500 font-bold px-4 py-2 rounded-full text-sm shadow hover:bg-orange-50 transition-colors"
          >
            📖 記録する
          </button>
        )}
      </div>

      {/* ストリーク＋統計 */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard
          icon={<Flame className="w-5 h-5 text-orange-500" />}
          label="連続日数"
          value={`${streak}日`}
          bg="bg-orange-50"
        />
        <StatCard
          icon={<BookOpen className="w-5 h-5 text-blue-500" />}
          label="総回数"
          value={`${totalSessions}回`}
          bg="bg-blue-50"
        />
        <StatCard
          icon={<Star className="w-5 h-5 text-purple-500" />}
          label="読んだ本"
          value={`${uniqueBooks}冊`}
          bg="bg-purple-50"
        />
      </div>

      {/* 最近の読み聞かせ */}
      <section>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-gray-500" />
          <h3 className="font-semibold text-gray-700">最近の読み聞かせ</h3>
        </div>
        {recent.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p className="text-4xl mb-2">📚</p>
            <p className="text-sm">まだ記録がありません</p>
            <p className="text-sm">本を登録して読み聞かせを始めよう！</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {recent.map((s) => {
              const book = books.find((b) => b.id === s.bookId);
              return (
                <li key={s.id} className="flex items-center gap-3 bg-white rounded-xl p-3 shadow-sm border border-gray-100">
                  <span className="text-2xl">{book?.coverEmoji ?? '📖'}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-800 truncate">
                      {book?.title ?? '（削除された本）'}
                    </p>
                    <p className="text-xs text-gray-400">{formatDateJa(s.date)}</p>
                  </div>
                  <span className="text-xl">{REACTION_EMOJI[s.childReaction]}</span>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* 本が0冊のときの誘導 */}
      {books.length === 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-center text-sm text-amber-700">
          まずは「ライブラリ」タブから<br />本を登録してみてね！
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  bg,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  bg: string;
}) {
  return (
    <div className={`${bg} rounded-xl p-3 text-center`}>
      <div className="flex justify-center mb-1">{icon}</div>
      <p className="text-lg font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}
