import { BookOpen, LayoutGrid, Globe, Instagram, Facebook, Send, Moon, Sun } from 'lucide-react';

export default function Sidebar({
  lang,
  theme,
  activeCategory,
  showLibraryView,
  libraryCount,
  showLangMenu,
  showProfile,
  userName,
  nameDraft,
  t,
  categories,
  categoryIcons,
  translations,
  LANG_LABELS,
  onCategorySelect,
  onLibraryViewToggle,
  onThemeToggle,
  onLangMenuToggle,
  onLangSelect,
  onProfileToggle,
  onNameDraftChange,
  onSaveName,
}) {
  return (
    <aside className="sidebar">
      <div className="side-logo">
        <div className="side-mark">
          <BookOpen size={17} />
        </div>
        Kitob Olami
      </div>
      <div className="side-tagline">{t.tagline}</div>

      <div className="side-label">{t.menu}</div>
      <div
        className={`side-item ${activeCategory === 'all' && !showLibraryView ? 'active' : ''}`}
        onClick={() => onCategorySelect('all')}
      >
        <LayoutGrid size={16} /> {t.all}
      </div>

      {categories.map((category) => {
        const Icon = categoryIcons[category];
        return (
          <div
            key={category}
            className={`side-item ${activeCategory === category && !showLibraryView ? 'active' : ''}`}
            onClick={() => onCategorySelect(category)}
          >
            <Icon size={16} /> {t.categories[category]}
          </div>
        );
      })}

      <div className={`side-item ${showLibraryView ? 'active' : ''}`} onClick={onLibraryViewToggle}>
        <BookOpen size={16} /> {t.library}
        {libraryCount > 0 && (
          <span className="badge-count" style={{ position: 'static', marginLeft: 'auto' }}>
            {libraryCount}
          </span>
        )}
      </div>

      <div className="side-spacer" />

      <div className="side-bottom" style={{ position: 'relative' }}>
        <div className="side-row">
          <button className="mini-btn" onClick={onLangMenuToggle}>
            <Globe size={13} /> {LANG_LABELS[lang]}
          </button>
          <button className={`mini-btn ${theme === 'dark' ? 'on' : ''}`} onClick={onThemeToggle}>
            {theme === 'light' ? <Moon size={14} /> : <Sun size={14} />}
          </button>
        </div>

        {showLangMenu && (
          <div className="lang-menu">
            {Object.keys(LANG_LABELS).map((code) => (
              <div
                key={code}
                className={`lang-item ${code === lang ? 'active' : ''}`}
                onClick={() => onLangSelect(code)}
              >
                {LANG_LABELS[code]} — {translations[code].tagline.split(' ')[0]}
              </div>
            ))}
          </div>
        )}

        <div className="profile-mini" onClick={onProfileToggle}>
          <div className="avatar-sm">{userName.trim().charAt(0).toUpperCase() || 'M'}</div>
          <div>
            <div className="profile-name">{userName}</div>
            <div className="profile-badge">{t.memberBadge}</div>
          </div>
        </div>

        {showProfile && (
          <div className="profile-pop">
            <div style={{ fontSize: 12, fontWeight: 700 }}>{t.profile}</div>
            <input value={nameDraft} onChange={(event) => onNameDraftChange(event.target.value)} placeholder={t.yourName} />
            <button onClick={onSaveName}>{t.saveName}</button>
          </div>
        )}

        <div className="social-row">
          <div className="icon-btn">
            <Instagram size={14} />
          </div>
          <div className="icon-btn">
            <Facebook size={14} />
          </div>
          <div className="icon-btn">
            <Send size={14} />
          </div>
        </div>
      </div>
    </aside>
  );
}
