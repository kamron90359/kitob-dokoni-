import { useState, useEffect, useRef } from 'react';
import { Loader2, MapPin } from 'lucide-react';

import './App.css';
import {
  STORE,
  CATEGORIES,
  CATEGORY_ICONS,
  CATEGORY_GLOW,
  BOOKS,
  SEED_COMMENTS,
  translations,
  LANG_LABELS,
} from './data.js';
import Sidebar from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import BookCard from './components/BookCard.jsx';
import BookModal from './components/BookModal.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function BookStoreApp() {
  const [lang, setLang] = useState('uz');
  const [theme, setTheme] = useState('dark');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [library, setLibrary] = useState([]);
  const [comments, setComments] = useState({});
  const [userName, setUserName] = useState('Mehmon');
  const [nameDraft, setNameDraft] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [showLibraryView, setShowLibraryView] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [distance, setDistance] = useState(null);
  const [locating, setLocating] = useState(false);
  const [commentDraft, setCommentDraft] = useState('');
  const mounted = useRef(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const prefs = await window.storage.get('ui-prefs', false);
        if (prefs && !cancelled) {
          const value = JSON.parse(prefs.value);
          if (value.lang) setLang(value.lang);
          if (value.theme) setTheme(value.theme);
        }
      } catch (error) {
        // ignore storage errors
      }

      try {
        const savedLibrary = await window.storage.get('user-library', false);
        if (savedLibrary && !cancelled) setLibrary(JSON.parse(savedLibrary.value));
      } catch (error) {
        // ignore storage errors
      }

      try {
        const savedName = await window.storage.get('user-name', false);
        if (savedName && !cancelled) setUserName(JSON.parse(savedName.value));
      } catch (error) {
        // ignore storage errors
      }

      try {
        const savedComments = await window.storage.get('comments', true);
        if (savedComments && !cancelled) setComments(JSON.parse(savedComments.value));
      } catch (error) {
        // ignore storage errors
      }

      if (!cancelled) setTimeout(() => setLoading(false), 800);
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }

    window.storage.set('ui-prefs', JSON.stringify({ lang, theme }), false).catch(() => {});
  }, [lang, theme]);

  const t = translations[lang];

  const toggleLike = (id) => {
    setLibrary((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      window.storage.set('user-library', JSON.stringify(next), false).catch(() => {});
      return next;
    });
  };

  const submitComment = (bookId) => {
    if (!commentDraft.trim()) return;

    const entry = { name: userName, text: commentDraft.trim(), date: new Date().toLocaleDateString(lang) };
    setComments((prev) => {
      const list = prev[bookId] ? [...prev[bookId], entry] : [entry];
      const next = { ...prev, [bookId]: list };
      window.storage.set('comments', JSON.stringify(next), true).catch(() => {});
      return next;
    });
    setCommentDraft('');
  };

  const saveName = () => {
    const name = nameDraft.trim() || 'Mehmon';
    setUserName(name);
    window.storage.set('user-name', JSON.stringify(name), false).catch(() => {});
    setShowProfile(false);
  };

  const locate = () => {
    if (!navigator.geolocation) {
      setDistance('unsupported');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const d = haversine(position.coords.latitude, position.coords.longitude, STORE.lat, STORE.lng);
        setDistance(d.toFixed(1));
        setLocating(false);
      },
      () => {
        setDistance('denied');
        setLocating(false);
      },
      { timeout: 8000 },
    );
  };

  if (loading) {
    return <LoadingScreen message={translations.uz.loading} />;
  }

  const query = search.toLowerCase();
  const gridMode = search.trim() !== '' || activeCategory !== 'all' || showLibraryView;

  const displayBooks = showLibraryView
    ? BOOKS.filter((book) => library.includes(book.id))
    : search.trim() !== ''
    ? BOOKS.filter((book) => book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query))
    : activeCategory !== 'all'
    ? BOOKS.filter((book) => book.category === activeCategory)
    : [];

  const renderCard = (book, index) => (
    <BookCard
      key={book.id}
      book={book}
      index={index}
      glow={CATEGORY_GLOW[book.category]}
      Icon={CATEGORY_ICONS[book.category]}
      isLiked={library.includes(book.id)}
      t={t}
      onSelect={setSelectedBook}
      onToggleLike={toggleLike}
    />
  );

  return (
    <div className="bookapp" data-theme={theme}>
      <Sidebar
        lang={lang}
        theme={theme}
        activeCategory={activeCategory}
        showLibraryView={showLibraryView}
        libraryCount={library.length}
        showLangMenu={showLangMenu}
        showProfile={showProfile}
        userName={userName}
        nameDraft={nameDraft}
        t={t}
        categories={CATEGORIES}
        categoryIcons={CATEGORY_ICONS}
        translations={translations}
        LANG_LABELS={LANG_LABELS}
        onCategorySelect={(category) => {
          setActiveCategory(category);
          setShowLibraryView(false);
        }}
        onLibraryViewToggle={() => setShowLibraryView(true)}
        onThemeToggle={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
        onLangMenuToggle={() => setShowLangMenu((value) => !value)}
        onLangSelect={(code) => {
          setLang(code);
          setShowLangMenu(false);
        }}
        onProfileToggle={() => {
          setNameDraft(userName);
          setShowProfile((value) => !value);
        }}
        onNameDraftChange={setNameDraft}
        onSaveName={saveName}
      />

      <main className="main">
        <Topbar search={search} onSearchChange={(event) => setSearch(event.target.value)} t={t} />

        <div className="content">
          {!showLibraryView && !search.trim() && (
            <div className="radar-card">
              <div className="radar-text">
                <h1>{t.heroTitle}</h1>
                <p>{t.heroSub}</p>
                {(!distance || distance === 'denied' || distance === 'unsupported') && (
                  <button className="locate-btn" onClick={locate} disabled={locating}>
                    {locating ? <Loader2 size={13} className="loading-icon" /> : <MapPin size={13} />}
                    {locating ? t.locating : t.locateBtn}
                  </button>
                )}
                {distance === 'denied' && <div className="locate-msg">{t.denied}</div>}
                {distance === 'unsupported' && <div className="locate-msg">{t.unsupported}</div>}
                <div className="radar-addr">
                  <MapPin size={12} /> {STORE.addr}
                </div>
              </div>
              <div className="radar-visual">
                <div className="radar-ring" style={{ width: 70, height: 70 }} />
                <div className="radar-ring r2" style={{ width: 70, height: 70 }} />
                <div className="radar-ring r3" style={{ width: 70, height: 70 }} />
                <div className="radar-core">
                  {distance && distance !== 'denied' && distance !== 'unsupported' ? (
                    <>
                      {distance}
                      <small>{t.distanceAway}</small>
                    </>
                  ) : (
                    <MapPin size={22} />
                  )}
                </div>
              </div>
            </div>
          )}

          {showLibraryView && <h2 className="section-title">{t.myLibrary}</h2>}

          {gridMode ? (
            displayBooks.length === 0 ? (
              <div className="empty-state">{showLibraryView ? t.emptyLibrary : '—'}</div>
            ) : (
              <div className="grid">{displayBooks.map(renderCard)}</div>
            )
          ) : (
            CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category];
              const shelfBooks = BOOKS.filter((book) => book.category === category);
              return (
                <div className="shelf" key={category}>
                  <div className="shelf-head">
                    <Icon size={16} color={CATEGORY_GLOW[category]} />
                    <h2>{t.categories[category]}</h2>
                  </div>
                  <div className="shelf-scroll">{shelfBooks.map(renderCard)}</div>
                </div>
              );
            })
          )}
        </div>
      </main>

      {selectedBook && (
        <BookModal
          book={selectedBook}
          glow={CATEGORY_GLOW[selectedBook.category]}
          Icon={CATEGORY_ICONS[selectedBook.category]}
          t={t}
          lang={lang}
          isLiked={library.includes(selectedBook.id)}
          onClose={() => setSelectedBook(null)}
          onToggleLike={toggleLike}
          comments={comments}
          seedComments={SEED_COMMENTS}
          commentDraft={commentDraft}
          onCommentChange={setCommentDraft}
          onCommentSubmit={submitComment}
        />
      )}
    </div>
  );
}
