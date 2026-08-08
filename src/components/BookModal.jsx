import { MessageCircle, Star, Heart, X } from 'lucide-react';

export default function BookModal({
  book,
  glow,
  Icon,
  t,
  lang,
  isLiked,
  onClose,
  onToggleLike,
  comments,
  seedComments,
  commentDraft,
  onCommentChange,
  onCommentSubmit,
}) {
  const commentList = [...(seedComments[book.id] || []), ...(comments[book.id] || [])];

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(event) => event.stopPropagation()}>
        <div className="modal-cover" style={{ background: `linear-gradient(150deg, ${glow}, #0B0A12 115%)` }}>
          <div className="cover-pattern" />
          <div className="cover-frame" />
          <Icon size={110} className="cover-motif" color="#fff" strokeWidth={1.2} />
          <button className="modal-close" onClick={onClose}>
            <X size={16} />
          </button>
          <div className="modal-title" style={{ position: 'relative', zIndex: 1 }}>{book.title}</div>
        </div>
        <div className="modal-body">
          <p style={{ color: 'var(--text-muted)', fontSize: 12.5, margin: '2px 0 0' }}>
            {book.author} · {t.categories[book.category]}
          </p>
          <p className="modal-desc">{book.desc[lang]}</p>
          <div className="comments-title">{t.details}</div>
          <div className="modal-stats">
            <div className="stat">{t.price}<b>{book.price.toLocaleString()} so'm</b></div>
            <div className="stat">{t.stockLabel}<b>{book.stock} {t.piece}</b></div>
            <div className="stat">{t.inStock}<b><Star size={12} fill="var(--accent-2)" color="var(--accent-2)" /> {book.rating}</b></div>
            <div className="stat">{t.year}<b>{book.year}</b></div>
            <div className="stat">{t.pages}<b>{book.pages}</b></div>
            <div className="stat">{t.publisher}<b>{book.publisher}</b></div>
            <div className="stat">{t.language}<b>{book.language}</b></div>
            <div className="stat">{t.coverType}<b>{book.coverType}</b></div>
          </div>
          <button className={`like-full ${isLiked ? 'liked' : ''}`} onClick={() => onToggleLike(book.id)}>
            <Heart size={13} fill={isLiked ? '#0B0A12' : 'none'} />
            {isLiked ? t.liked : t.like}
          </button>

          <div className="comments-sec">
            <div className="comments-title"><MessageCircle size={14} /> {t.comments}</div>
            {commentList.length === 0 && <div className="comment-empty">{t.noComments}</div>}
            {commentList.map((comment, idx) => (
              <div className="comment-item" key={idx}>
                <div className="comment-head">
                  {comment.name} <span className="comment-date">{comment.date}</span>
                </div>
                <div className="comment-text">{comment.text}</div>
              </div>
            ))}
            <div className="comment-form">
              <input
                value={commentDraft}
                onChange={(event) => onCommentChange(event.target.value)}
                placeholder={t.addComment}
                onKeyDown={(event) => event.key === 'Enter' && onCommentSubmit(book.id)}
              />
              <button onClick={() => onCommentSubmit(book.id)}>{t.send}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
