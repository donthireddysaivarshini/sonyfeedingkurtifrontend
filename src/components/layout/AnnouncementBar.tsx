import React, { useState, useEffect } from 'react';
import { storeApi } from '../../services/api';

interface AnnouncementItem {
  icon: string;
  text: string;
  link_url?: string;
}

interface AnnouncementBarProps {
  items?: Array<{ icon?: string; text: string; link_url?: string }>;
  loaded?: boolean;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ items: propItems, loaded: propLoaded }) => {
  const [items, setItems] = useState<AnnouncementItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(Boolean(propLoaded));

  useEffect(() => {
    if (propLoaded !== undefined) {
      setIsLoaded(propLoaded);
      setItems((propItems || []).map((a) => ({
        icon: a.icon || '✨',
        text: a.text,
        link_url: a.link_url || '',
      })));
      return;
    }
    let mounted = true;
    storeApi.getHomeData().then((data) => {
      if (!mounted) return;
      setIsLoaded(true);
      if (data && data.announcements && data.announcements.length > 0) {
        setItems(data.announcements.map((a: any) => ({
          icon: a.icon || '✨',
          text: a.text,
          link_url: a.link_url || '',
        })));
      } else {
        setItems([]);
      }
    }).catch(() => {
      if (mounted) setIsLoaded(true);
    });
    return () => { mounted = false; };
  }, [propItems, propLoaded]);

  if (!isLoaded || items.length === 0) {
    return null;
  }

  // Duplicate items for seamless marquee
  const tickerItems = [...items, ...items];

  return (
    <aside aria-label="Announcement" className="border-b border-maroon-900/20 bg-maroon-800 py-1.5 text-cream-50 overflow-hidden select-none">
      <div className="group overflow-hidden">
        <div className="flex w-max items-center group-hover:[animation-play-state:paused] animate-marquee [animation-duration:20s]">
          {/* Track 1 (Visible) */}
          <div aria-hidden="false" className="flex shrink-0 items-center">
            {tickerItems.map((item, idx) => (
              <span
                key={`track1-${idx}`}
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-cream-100 flex items-center gap-2 whitespace-nowrap"
              >
                <span>{item.icon}</span>
                {item.link_url ? (
                  <a href={item.link_url} className="hover:underline hover:text-white transition-colors">
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
                <span aria-hidden="true" className="mx-6 text-saffron-300 md:mx-10">
                  ✦
                </span>
              </span>
            ))}
          </div>

          {/* Track 2 (Duplicate for Seamless Infinite Marquee Loop) */}
          <div aria-hidden="true" className="flex shrink-0 items-center">
            {tickerItems.map((item, idx) => (
              <span
                key={`track2-${idx}`}
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-cream-100 flex items-center gap-2 whitespace-nowrap"
              >
                <span>{item.icon}</span>
                {item.link_url ? (
                  <a href={item.link_url} className="hover:underline hover:text-white transition-colors">
                    {item.text}
                  </a>
                ) : (
                  <span>{item.text}</span>
                )}
                <span aria-hidden="true" className="mx-6 text-saffron-300 md:mx-10">
                  ✦
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
