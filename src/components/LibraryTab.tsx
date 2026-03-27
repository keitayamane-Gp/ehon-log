import { useState } from 'react';
import { Trash2, Plus } from 'lucide-react';
import type { Book, ReadSession } from '../types';

interface Props {
  books: Book[];
  sessions: ReadSession[];
  onAddBook: (data: Omit<Book, 'id' | 'addedAt'>) => void;
  onDeleteBook: (id: string) => void;
}

const COVER_EMOJIS = ['📚', '🐻', '🐰', '🦊', '🐸', '🌈', '🌟', '🚂', '🌸', '🐳', '🦁', '🐝', '🍎', '🌙', '🎠'];

export function LibraryTab({ books, sessions, onAddBook, onDeleteBook }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [emoji, setEmoji] = useState('📚');
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAddBook({ title: title.trim(), author: author.trim(), coverEmoji: emoji });
    setTitle('');
    setAuthor('');
    setEmoji('📚');
    setShowForm(false);
  }

  function getReadCount(bookId: string) {
    return sessions.filter((s) => s.bookId === bookId).length;
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-gray-800">本のライブラリ</h2>
        <button
          onClick={() => setShowForm((v) => !v)}
          className="flex items-center gap-1 bg-amber-400 hover:bg-amber-500 text-white font-bold px-4 py-2 rounded-full text-sm shadow transition-colors"
        >
          <Plus className="w-4 h-4" />
          本を追加
        </button>
      </div>

      {/* 追加フォーム */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-4"
        >
          <h3 className="font-semibold text-gray-700">新しい本を登録</h3>

          {/* 絵文字選択 */}
          <div>
            <p className="text-xs font-semibold text-gray-600 mb-2">表紙の絵文字</p>
            <div className="flex flex-wrap gap-2">
              {COVER_EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setEmoji(e)}
                  className={`text-2xl p-1 rounded-lg transition-all ${
                    emoji === e ? 'bg-amber-300 scale-110' : 'hover:bg-amber-100'
                  }`}
                  aria-label={`絵文字 ${e} を選ぶ`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="book-title" className="block text-xs font-semibold text-gray-600 mb-1">
              タイトル <span className="text-red-400">*</span>
            </label>
            <input
              id="book-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="ぐりとぐら"
              required
              maxLength={100}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div>
            <label htmlFor="book-author" className="block text-xs font-semibold text-gray-600 mb-1">
              作者（任意）
            </label>
            <input
              id="book-author"
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="なかがわりえこ"
              maxLength={100}
              className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={!title.trim()}
              className="flex-1 bg-amber-400 hover:bg-amber-500 disabled:bg-gray-200 disabled:text-gray-400 text-white font-bold py-2 rounded-xl text-sm transition-colors"
            >
              登録する
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="flex-1 border border-gray-300 text-gray-600 font-medium py-2 rounded-xl text-sm hover:bg-gray-50 transition-colors"
            >
              キャンセル
            </button>
          </div>
        </form>
      )}

      {/* 本の一覧 */}
      {books.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p className="text-5xl mb-3">📚</p>
          <p className="text-sm">本がまだ登録されていません</p>
          <p className="text-sm">「本を追加」ボタンで登録してみよう！</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {books.map((book) => {
            const count = getReadCount(book.id);
            return (
              <li
                key={book.id}
                className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-sm border border-gray-100"
              >
                <span className="text-3xl flex-shrink-0">{book.coverEmoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 truncate">{book.title}</p>
                  {book.author && (
                    <p className="text-xs text-gray-400 truncate">{book.author}</p>
                  )}
                  <p className="text-xs text-amber-600 font-medium mt-0.5">
                    {count === 0 ? 'まだ読んでない' : `${count}回 読んだ`}
                  </p>
                </div>

                {deleteConfirm === book.id ? (
                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      onClick={() => {
                        onDeleteBook(book.id);
                        setDeleteConfirm(null);
                      }}
                      className="text-xs bg-red-500 text-white px-2 py-1 rounded-lg"
                    >
                      削除
                    </button>
                    <button
                      onClick={() => setDeleteConfirm(null)}
                      className="text-xs border border-gray-300 text-gray-600 px-2 py-1 rounded-lg"
                    >
                      戻る
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setDeleteConfirm(book.id)}
                    className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                    aria-label={`${book.title} を削除`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
