export function toDateStr(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatDateJa(dateStr: string): string {
  const [y, m, d] = dateStr.split('-');
  return `${y}年${Number(m)}月${Number(d)}日`;
}

/** 連続読み聞かせ日数を計算
 *  今日 or 昨日まで連続していればストリークを維持する
 *  （今日まだ読んでいない場合も昨日までの連続日数を返す）
 */
export function calcStreak(sessionDates: string[]): number {
  if (sessionDates.length === 0) return 0;
  const unique = [...new Set(sessionDates)].sort().reverse();
  const today = toDateStr();
  const yesterday = toDateStr(new Date(Date.now() - 86400000));

  // 今日か昨日の記録がなければストリークはゼロ
  if (unique[0] !== today && unique[0] !== yesterday) return 0;

  let streak = 0;
  const cursor = new Date(unique[0]); // 最新の記録日から遡る

  for (const dateStr of unique) {
    const expected = toDateStr(cursor);
    if (dateStr === expected) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

/** 直近 N 日の読み聞かせ数（日付ごと）を返す */
export function recentDaysCount(
  sessionDates: string[],
  days = 30
): { date: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const d of sessionDates) {
    counts.set(d, (counts.get(d) ?? 0) + 1);
  }
  const result: { date: string; count: number }[] = [];
  const cursor = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(cursor);
    d.setDate(cursor.getDate() - i);
    const key = toDateStr(d);
    result.push({ date: key, count: counts.get(key) ?? 0 });
  }
  return result;
}
