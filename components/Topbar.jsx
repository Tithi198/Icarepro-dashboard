'use client';

import { useEffect, useRef } from 'react';
import Icon from './Icon';
import { dateRanges } from '@/lib/data';

function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'AD';
}

export default function Topbar({
  onMenuClick,
  selectedRange,
  setSelectedRange,
  darkMode,
  setDarkMode,
  title = 'Hospital Dashboard',
  adminName = 'Noah Arthur',
  globalSearch = '',
  setGlobalSearch,
  searchResults = [],
  searchOpen = false,
  setSearchOpen,
  onSearchSubmit,
  onSearchResultSelect,
  notificationItems = [],
  unreadNotificationCount = 0,
  notificationsOpen = false,
  setNotificationsOpen,
  onNotificationClick,
  onMarkNotificationsRead
}) {
  const searchRef = useRef(null);
  const notificationRef = useRef(null);

  useEffect(() => {
    function handlePointerDown(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchOpen?.(false);
      }

      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen?.(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSearchOpen?.(false);
        setNotificationsOpen?.(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [setNotificationsOpen, setSearchOpen]);

  function handleSearchSubmit(event) {
    event.preventDefault();
    onSearchSubmit?.();
  }

  return (
    <header className="topbar">
      <div className="d-flex align-items-center gap-3 min-w-0">
        <button className="menu-btn" type="button" aria-label="Open menu" onClick={onMenuClick}>
          <Icon name="menu" size={19} />
        </button>
        <div className="d-none d-md-block min-w-0">
          <p className="mb-0 text-secondary small fw-bold">Good morning</p>
          <h1 className="mb-0 fs-5 fw-black text-truncate" style={{ fontWeight: 850, letterSpacing: '-0.04em' }}>{title}</h1>
        </div>
      </div>

      <div className="topbar-right d-flex align-items-center gap-2 gap-md-3">
        <form className="topbar-search-wrap" role="search" onSubmit={handleSearchSubmit} ref={searchRef}>
          <div className="topbar-search">
            <Icon name="search" size={16} />
            <input
              type="search"
              value={globalSearch}
              onChange={(event) => {
                setGlobalSearch?.(event.target.value);
                setSearchOpen?.(true);
              }}
              onFocus={() => setSearchOpen?.(true)}
              placeholder="Search dashboard"
              aria-label="Search dashboard records"
              aria-expanded={searchOpen}
              autoComplete="off"
            />
          </div>

          {searchOpen && globalSearch.trim() && (
            <div className="topbar-panel search-results-panel" role="listbox" aria-label="Dashboard search results">
              <div className="panel-title-row">
                <span>Search results</span>
                <button className="panel-link" type="button" onClick={() => setGlobalSearch?.('')}>Clear</button>
              </div>

              {searchResults.length === 0 ? (
                <div className="empty-panel-state">No matches found.</div>
              ) : (
                searchResults.map((result) => (
                  <button
                    key={result.id}
                    className="panel-item"
                    type="button"
                    role="option"
                    aria-selected="false"
                    onClick={() => onSearchResultSelect?.(result)}
                  >
                    <span className="panel-item-icon"><Icon name={result.icon} size={16} /></span>
                    <span className="panel-item-copy">
                      <strong>{result.label}</strong>
                      <small>{result.section} • {result.description}</small>
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </form>

        <select
          className="date-select"
          aria-label="Select reporting date range"
          value={selectedRange}
          onChange={(event) => setSelectedRange(event.target.value)}
        >
          {dateRanges.map((range) => <option key={range}>{range}</option>)}
        </select>

        <div className="notification-wrap" ref={notificationRef}>
          <button
            className="icon-button position-relative"
            type="button"
            aria-label={`${unreadNotificationCount} unread notifications`}
            aria-expanded={notificationsOpen}
            onClick={() => setNotificationsOpen?.(!notificationsOpen)}
          >
            <Icon name="bell" size={18} />
            {unreadNotificationCount > 0 && (
              <span className="position-absolute top-0 end-0 translate-middle badge rounded-pill bg-primary p-1">
                <span className="visually-hidden">New notifications</span>
              </span>
            )}
          </button>

          {notificationsOpen && (
            <div className="topbar-panel notification-panel" role="menu" aria-label="Notifications">
              <div className="panel-title-row">
                <span>Notifications</span>
                {notificationItems.length > 0 && (
                  <button className="panel-link" type="button" onClick={onMarkNotificationsRead}>Mark all read</button>
                )}
              </div>

              {notificationItems.length === 0 ? (
                <div className="empty-panel-state">All clear. No active alerts.</div>
              ) : (
                notificationItems.map((item) => (
                  <button
                    key={item.id}
                    className={`panel-item ${item.read ? '' : 'panel-item-unread'}`}
                    type="button"
                    role="menuitem"
                    onClick={() => onNotificationClick?.(item)}
                  >
                    <span className="panel-item-icon"><Icon name={item.icon} size={16} /></span>
                    <span className="panel-item-copy">
                      <strong>{item.title}</strong>
                      <small>{item.body}</small>
                    </span>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <button className="icon-button" type="button" aria-label="Toggle theme" onClick={() => setDarkMode((value) => !value)}>
          <Icon name={darkMode ? 'sun' : 'moon'} size={18} />
        </button>
        <div className="profile">
          <div className="avatar">{initials(adminName)}</div>
          <div className="d-none d-sm-block lh-sm">
            <div className="fw-bold small">{adminName}</div>
            <div className="text-secondary" style={{ fontSize: '.72rem', fontWeight: 700 }}>Admin</div>
          </div>
        </div>
      </div>
    </header>
  );
}
