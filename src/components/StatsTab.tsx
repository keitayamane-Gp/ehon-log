import type { Book, ReadSession } from '../types';
import { recentDaysCount, formatDateJa } from '../utils/date';

interface Props {
  books: Book[];
  sessions: ReadSession[];
}

const REACTION_EMOJI = { great: '🤩', good: '😊', meh: '😐' } as const;
const REACTION_LABEL = { great: '大喜び', good: 'よろこんだ', meh: 'ふつう' } as const;

export function StatsTab({ books, sessions }: Props) {
  // 直近30日のカレンダーヒートマップ用データ
  const daily = recentDaysCount(sessions.map((s) => s.date), 30);
  const maxCount = Math.max(...daily.map((d) => d.count), 1);

  // 本ランキング（読んだ回数順）
  const bookCounts = books.map((b) => ({
    book: b,
    count: sessions.filter((s) => s.bookId === b.id).length,
  })).sort((a, b) => b.count - a.count).slice(0, 5);

  // 子どもの反応の分布
  const reactionCounts = (['great', 'good', 'meh'] as const).map((r) => ({
    reaction: r,
    count: sessions.filter((s) => s.childReaction === r).length,
  }));
  const totalSessions = sessions.length;

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-gray-800">統計</h2>

      {sessions.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-3">📊</p>
          <p className="text-sm">記録が増えると統計が見られるよ</p>
        </div>
      ) : (
        <>
          {/* 直近30日ヒートマップ */}
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-3">直近30日の読み聞かせ</h3>
            <div className="grid grid-cols-10 gap-1">
              {daily.map(({ date, count }) => {
                const intensity = count === 0 ? 0 : Math.ceil((count / maxCount) * 4);
                const bg = [
                  'bg-gray-100',
                  'bg-amber-100',
                  'bg-amber-200',
                  'bg-amber-300',
                  'bg-amber-400',
                ][intensity];
                return (
                  <div
                    key={date}
                    className={`aspect-square rounded ${bg}`}
                    title={`${formatDateJa(date)}: ${count}回`}
                    role="img"
                    aria-label={`${formatDateJa(date)} ${count}回`}
                  />
                );
              })}
            </div>
            <div className="flex items-center gap-1 mt-2 justify-end">
              <span className="text-xs text-gray-400">少ない</span>
              {['bg-gray-100','bg-amber-100','bg-amber-200','bg-amber-300','bg-amber-400'].map((c) => (
                <div key={c} className={`w-3 h-3 rounded ${c}`} />
              ))}
              <span className="text-xs text-gray-400">多い</span>
            </div>
          </section>

          {/* よく読む本ランキング */}
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-3">よく読む本 TOP5</h3>
            {bookCounts.filter((b) => b.count > 0).length === 0 ? (
              <p className="text-sm text-gray-400">まだデータがありません</p>
            ) : (
              <ul className="space-y-2">
                {bookCounts.filter((b) => b.count > 0).map(({ book, count }, i) => (
                  <li key={book.id} className="flex items-center gap-3">
                    <span className="text-gray-400 font-bold text-sm w-5">{i + 1}</span>
                    <span className="text-xl">{book.coverEmoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{book.title}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <div
                          className="h-1.5 bg-amber-400 rounded-full"
                          style={{ width: `${(count / (bookCounts[0]?.count ?? 1)) * 100}%`, minWidth: '4px' }}
                        />
                        <span className="text-xs text-gray-400">{count}回</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* 反応の分布 */}
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-700 mb-3">子どもの反応</h3>
            <div className="space-y-2">
              {reactionCounts.map(({ reaction, count }) => {
                const pct = totalSessions > 0 ? Math.round((count / totalSessions) * 100) : 0;
                return (
                  <div key={reaction} className="flex items-center gap-3">
                    <span className="text-xl w-8 text-center">{REACTION_EMOJI[reaction]}</span>
                    <div className="flex-1">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>{REACTION_LABEL[reaction]}</span>
                        <span>{count}回 ({pct}%)</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
