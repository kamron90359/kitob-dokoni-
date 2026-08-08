import { Heart, Star } from 'lucide-react';

export default function BookCard({ book, index, glow, Icon, isLiked, t, onSelect, onToggleLike }) {
  return (
    <div
      className="card"
      style={{ animationDelay: `${index * 50}ms`, '--cat-glow': glow }}
      onClick={() => onSelect(book)}
    >
      <div className="cover" style={{ background: `linear-gradient(150deg, ${glow}, #0B0A12 115%)` }}>
        <div className="cover-pattern" />
        <div className="cover-frame" />
        <Icon size={92} className="cover-motif" color="#fff" strokeWidth={1.3} />
        <div className="cover-top">
          <span className="cover-author-tag">{book.author.split(' ').slice(-1)[0]}</span>
          <button
            className={`like-fab ${isLiked ? 'liked' : ''}`}
            onClick={(event) => {
              event.stopPropagation();
              onToggleLike(book.id);
            }}
          >
            <Heart size={14} fill={isLiked ? '#FF6B81' : 'none'} color={isLiked ? '#FF6B81' : '#fff'} />
          </button>
        </div>
        <div>
          <div className="cover-rule" />
          <div className="cover-title">{book.title}</div>
        </div>
      </div>

      <div className="card-body">
        <p className="card-author">{book.author}</p>
        <div className="rating-row">
          <Star size={11} fill="var(--accent-2)" color="var(--accent-2)" /> {book.rating}
        </div>
        <div className="card-meta">
          <span className="price-tag">{book.price.toLocaleString()} so'm</span>
          <span className={`stock-badge ${book.stock < 5 ? 'low' : ''}`}>{book.stock} {t.piece}</span>
        </div>
      </div>
    </div>
  );
}
