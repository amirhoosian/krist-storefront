'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { Brand } from '@/components/brand';
import { CaretDown, Heart, Menu, Search, ShoppingBag, X } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { ShopDropdown } from '@/components/shop-dropdown';
import { ThemeLocaleControls } from '@/components/theme-locale-controls';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import styles from './header.module.css';

type HeaderProps = { query: string; onQueryChange: (query: string) => void; cartCount: number };

export function Header({ query, onQueryChange, cartCount }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const shopMenuRef = useRef<HTMLDivElement>(null);
  const shopToggleRef = useRef<HTMLButtonElement>(null);
  const { locale, t } = useLocale();
  const navItems = [
    { label: t('nav.home'), href: '#top' },
    { label: t('nav.story'), href: '#hero-title' },
    { label: t('nav.magazine'), href: '#stories' },
    { label: t('footer.contact'), href: '#contact' },
  ];

  useEffect(() => {
    if (!shopOpen) return undefined;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setShopOpen(false);
      shopToggleRef.current?.focus();
    };
    const closeOnOutsidePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !shopMenuRef.current?.contains(event.target)) setShopOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOnOutsidePointer);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOnOutsidePointer);
    };
  }, [shopOpen]);

  const closeNavigation = () => {
    setIsOpen(false);
    setShopOpen(false);
  };

  const toggleShop = () => setShopOpen((open) => !open);

  return (
    <header className={`site-header ${styles.header}`} id="top">
      <div className={`shell header-inner ${styles.inner}`}>
        <Button variant="unstyled" iconOnly className={`icon-button mobile-menu ${styles.menu}`} aria-label={isOpen ? t('actions.closeMenu') : t('actions.openMenu')} aria-expanded={isOpen} aria-controls="store-nav" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </Button>
        <Brand />
        <nav id="store-nav" className={`main-nav ${styles.nav} ${isOpen ? 'main-nav--open' : ''}`} aria-label={locale === 'fa' ? 'ناوبری اصلی' : 'Main navigation'}>
           {navItems.map(({ label, href }) => <Fragment key={href}>
             <a href={href} onClick={closeNavigation}>{label}</a>
             {href === '#top' && <div className={styles.shopItem} ref={shopMenuRef}>
               <div className={styles.shopTrigger}>
                 <a href="/explore" onClick={closeNavigation}>{t('nav.store')}</a>
                 <Button variant="unstyled" className={styles.shopToggle} ref={shopToggleRef} type="button" aria-label={shopOpen ? t('actions.closeShopMenu') : t('actions.toggleShopMenu')} aria-expanded={shopOpen} aria-controls="shop-dropdown" aria-haspopup="menu" onClick={toggleShop} onKeyDown={(event) => { if (event.key === 'Escape') setShopOpen(false); }}>
                   <CaretDown size={13} aria-hidden="true" />
                 </Button>
               </div>
               {shopOpen && <div id="shop-dropdown"><ShopDropdown t={t} onNavigate={closeNavigation} /></div>}
             </div>}
           </Fragment>)}
        </nav>
        <div className={`header-actions ${styles.actions}`}>
          <Button variant="unstyled" iconOnly className={`icon-button ${styles.action}`} aria-label={t('actions.search')} aria-expanded={searchOpen} aria-controls="header-search" onClick={() => setSearchOpen(!searchOpen)}><Search size={20} /></Button>
           <a className={`icon-button ${styles.action}`} href="#featured" aria-label={t('actions.favorites')}><Heart size={20} /></a>
           <Button variant="unstyled" iconOnly className={`bag-button ${styles.bag}`} aria-label={`${cartCount} ${t('actions.cart')}`} aria-expanded={cartOpen} onClick={() => setCartOpen(!cartOpen)}><ShoppingBag size={20} />{cartCount > 0 && <span>{cartCount}</span>}</Button>
           <ThemeLocaleControls />
           <a className={styles.login} href="/login">{locale === 'fa' ? 'ورود' : 'Login'}</a>
            {cartOpen && <div className={styles.cartStatus} role="status">{cartCount ? `${cartCount} ${t('actions.cart')}` : t('actions.emptyCart')}</div>}
        </div>
      </div>
      <div id="header-search" className={`shell ${styles.searchArea} ${searchOpen ? styles.searchOpen : ''}`}>
        <label className={styles.searchBox}>
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">{t('actions.search')}</span>
           <Input value={query} onChange={(event) => onQueryChange(event.target.value)} placeholder={locale === 'fa' ? 'جست‌وجو در کریست' : 'Search Krist'} />
        </label>
      </div>
    </header>
  );
}
