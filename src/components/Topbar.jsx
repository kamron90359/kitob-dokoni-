import { Search } from 'lucide-react';

export default function Topbar({ search, onSearchChange, t }) {
  return (
    <div className="topbar">
      <div className="searchbar">
        <Search size={16} color="var(--text-muted)" />
        <input placeholder={t.searchPlaceholder} value={search} onChange={onSearchChange} />
      </div>
    </div>
  );
}
