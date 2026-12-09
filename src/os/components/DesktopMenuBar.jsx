import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Battery, BatteryCharging, ChevronRight, Search, Settings, Wifi, X } from 'lucide-react';

const appNames = {
  finder:'Finder',about:'About Me',experience:'Experience',projects:'Projects',skills:'Capabilities',
  resume:'Résumé',contact:'Contact',terminal:'Terminal',services:'Services',legal:'Policies',
  settings:'System Settings',notes:'Notes',reminders:'Reminders',calendar:'Calendar',calculator:'Calculator',
  clock:'Clock',weather:'Weather',maps:'Maps',currency:'Currency',books:'Books',knowledge:'Knowledge',
  github:'GitHub',photos:'Photos',gallery:'Gallery',camera:'Camera',contacts:'Contacts',mail:'Mail'
};

export default function DesktopMenuBar({
  active, windows = [], onOpenApp, onCloseActive, onMinimizeActive,
  onMissionControl, onLaunchpad, onPanel, onSearch, onAbout, onLock
}) {
  const [openMenu, setOpenMenu] = useState('');
  const [online, setOnline] = useState(() => typeof navigator === 'undefined' ? true : navigator.onLine);
  const [battery, setBattery] = useState(null);
  const [now, setNow] = useState(new Date());
  const menuRef = useRef(null);
  const currentName = appNames[active] || 'Finder';

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    const tick = window.setInterval(() => setNow(new Date()), 15000);
    let batteryManager;
    let mounted = true;
    if (navigator.getBattery) navigator.getBattery().then(value => {
      if (!mounted) return;
      batteryManager = value;
      const sync = () => setBattery({ level: value.level, charging: value.charging });
      sync();
      value.addEventListener('levelchange', sync);
      value.addEventListener('chargingchange', sync);
    }).catch(() => {});
    return () => {
      mounted = false;
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
      window.clearInterval(tick);
    };
  }, []);

  const menus = useMemo(() => ({
    'p.': [
      { label:'About Parthiv OS…', action:onAbout }, { separator:true },
      { label:'System Settings…', action:() => onOpenApp('settings') },
      { label:'Recent Items', submenu:windows.slice(-5).reverse().map(id => ({ label:appNames[id] || id, action:() => onOpenApp(id) })) },
      { label:'Force Quit…', shortcut:'⌥⌘⎋', action:onCloseActive, disabled:!active }, { separator:true },
      { label:'Sleep', action:onLock, note:'Web simulation' },
      { label:'Restart…', action:onLock, note:'Web simulation' },
      { label:'Shut Down…', action:onLock, note:'Web simulation' },
      { label:'Lock Screen', shortcut:'⌃⌘Q', action:onLock }
    ],
    File: [
      { label:'New Window', shortcut:'⌘N', action:() => onOpenApp('finder') },
      { label:'New Note', shortcut:'⇧⌘N', action:() => onOpenApp('notes') }, { separator:true },
      { label:'Close Window', shortcut:'⌘W', action:onCloseActive, disabled:!active },
      { label:'Minimize', shortcut:'⌘M', action:onMinimizeActive, disabled:!active }
    ],
    Edit: [
      { label:'Undo', shortcut:'⌘Z', disabled:true }, { label:'Redo', shortcut:'⇧⌘Z', disabled:true },
      { separator:true }, { label:'Find…', shortcut:'⌘F', action:onSearch },
      { label:'Select All', shortcut:'⌘A', disabled:true }
    ],
    View: [
      { label:'Mission Control', shortcut:'⌃↑', action:onMissionControl },
      { label:'Launchpad', action:onLaunchpad }, { separator:true },
      { label:'Control Centre', action:() => onPanel('control') },
      { label:'Notification Centre', action:() => onPanel('notifications') }
    ],
    Window: [
      ...windows.map(id => ({ label:appNames[id] || id, checked:id === active, action:() => onOpenApp(id) })),
      ...(windows.length ? [{ separator:true }] : []),
      { label:'Minimize', shortcut:'⌘M', action:onMinimizeActive, disabled:!active },
      { label:'Close Window', shortcut:'⌘W', action:onCloseActive, disabled:!active }
    ],
    Help: [{ label:'Parthiv OS Help', action:onAbout }, { label:'About Parthiv OS…', action:onAbout }]
  }), [active, windows, onAbout, onCloseActive, onLaunchpad, onLock, onMinimizeActive, onMissionControl, onOpenApp, onPanel, onSearch]);

  const activate = item => {
    if (item.disabled || item.separator) return;
    setOpenMenu('');
    item.action?.();
  };
  const handleMenuKey = event => {
    if (event.key === 'Escape') { setOpenMenu(''); return; }
    if (!['ArrowDown','ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    const items = [...(menuRef.current?.querySelectorAll('[role="menuitem"]:not([disabled])') || [])];
    if (!items.length) return;
    const current = items.indexOf(document.activeElement);
    const next = event.key === 'ArrowDown' ? (current + 1) % items.length : (current - 1 + items.length) % items.length;
    items[next].focus();
  };
  const dateTime = new Intl.DateTimeFormat('en-IN', { weekday:'short', day:'numeric', month:'short', hour:'2-digit', minute:'2-digit' }).format(now);

  return <header className="po-menubar" onKeyDown={handleMenuKey}>
    <button className="po-menu-brand" aria-label="Parthiv OS menu" aria-expanded={openMenu === 'p.'} onClick={() => setOpenMenu(v => v === 'p.' ? '' : 'p.')} onMouseEnter={() => openMenu && setOpenMenu('p.')}>p.</button>
    <b className="po-menubar-app">{currentName}</b>
    {['File','Edit','View','Window','Help'].map(name => <button key={name} className={'po-menu-trigger ' + (openMenu === name ? 'selected' : '')} aria-expanded={openMenu === name} onClick={() => setOpenMenu(v => v === name ? '' : name)} onMouseEnter={() => openMenu && setOpenMenu(name)}>{name}</button>)}
    <nav className="po-status-items">
      <span className="po-status-network" title={online ? 'Browser reports online' : 'Browser reports offline'}><Wifi size={14}/><small>{online ? 'Wi-Fi' : 'Offline'}</small></span>
      {battery && <span title={'Battery ' + Math.round(battery.level * 100) + '%'}>{battery.charging ? <BatteryCharging size={15}/> : <Battery size={15}/>}<small>{Math.round(battery.level * 100)}%</small></span>}
      <button aria-label="Control Centre" onClick={() => { setOpenMenu(''); onPanel('control'); }}><Settings size={15}/></button>
      <button aria-label="Spotlight" onClick={() => { setOpenMenu(''); onSearch(); }}><Search size={15}/></button>
      <button className="po-menubar-clock" onClick={() => { setOpenMenu(''); onPanel('notifications'); }}>{dateTime}</button>
    </nav>
    {openMenu && <div className={'po-menu-dropdown ' + (openMenu === 'p.' ? 'brand-menu' : '')} ref={menuRef} role="menu" aria-label={openMenu + ' menu'}>
      {(menus[openMenu] || []).map((item, index) => item.separator
        ? <div className="po-menu-separator" key={'sep-' + index}/>
        : <button key={item.label + index} role="menuitem" disabled={item.disabled} onClick={() => activate(item)} className={item.checked ? 'checked' : ''}>
            <span>{item.checked ? '✓' : ''}</span><b>{item.label}</b>{item.note && <small>{item.note}</small>}{item.shortcut && <kbd>{item.shortcut}</kbd>}{item.submenu && <ChevronRight size={13}/>}
          </button>)}
    </div>}
  </header>;
}

export function AboutDialog({ onClose }) {
  const [hardware, setHardware] = useState({ platform:'Checking…', browser:'Checking…', cores:'Not exposed', memory:'Not exposed', screen:'Not available', ratio:'Not available' });
  useEffect(() => {
    const ua = navigator.userAgent || '';
    const browser = /Edg\//.test(ua) ? 'Microsoft Edge' : /Firefox\//.test(ua) ? 'Mozilla Firefox' : /Chrome\//.test(ua) ? 'Google Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
    setHardware({
      platform:navigator.userAgentData?.platform || navigator.platform || 'Not exposed',
      browser,
      cores:navigator.hardwareConcurrency ? String(navigator.hardwareConcurrency) : 'Not exposed',
      memory:navigator.deviceMemory ? navigator.deviceMemory + ' GB (approx.)' : 'Not exposed',
      screen:window.screen.width + ' × ' + window.screen.height,
      ratio:String(window.devicePixelRatio || 1) + '×'
    });
  }, []);
  return <div className="po-dialog-scrim" role="presentation" onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
    <section className="po-about-dialog" role="dialog" aria-modal="true" aria-labelledby="po-about-title">
      <button className="po-dialog-close" onClick={onClose} aria-label="Close dialog"><X size={16}/></button>
      <div className="po-about-mark">p<span>.</span></div>
      <h2 id="po-about-title">Parthiv OS</h2>
      <p className="po-about-version">Web Edition · Version 1.0 · Build 2026.12</p>
      <div className="po-about-profile"><b>PB</b><span><strong>Parthiv Binish</strong><small>Programmer · Network Operations · Software Development</small></span></div>
      <h3>Hardware & browser</h3>
      <dl>{Object.entries({ Platform:hardware.platform, Browser:hardware.browser, 'Logical CPU cores':hardware.cores, 'Device memory':hardware.memory, 'Screen resolution':hardware.screen, 'Pixel ratio':hardware.ratio }).map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      <p className="po-about-note">Device details are read from browser APIs and may be limited by your browser's privacy settings. Parthiv OS is an independent portfolio experience.</p>
      <button className="po-about-done" onClick={onClose}>Done</button>
    </section>
  </div>;
}
