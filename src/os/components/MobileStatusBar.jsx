import React, { useEffect, useState } from 'react';
import { Battery, BatteryCharging, Signal, Wifi } from 'lucide-react';
export default function MobileStatusBar({ clock, active, onNotifications, onControl }) {
  const [online, setOnline] = useState(() => typeof navigator === 'undefined' ? true : navigator.onLine);
  const [battery, setBattery] = useState(null);
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    window.addEventListener('online', sync); window.addEventListener('offline', sync);
    let mounted = true;
    if (navigator.getBattery) navigator.getBattery().then(value => {
      if (!mounted) return;
      const update = () => setBattery({ level: value.level, charging: value.charging });
      update(); value.addEventListener('levelchange', update); value.addEventListener('chargingchange', update);
    }).catch(() => {});
    return () => { mounted = false; window.removeEventListener('online', sync); window.removeEventListener('offline', sync); };
  }, []);
  useEffect(() => {
    if (!active) return;
    setExpanded(true);
    const id = window.setTimeout(() => setExpanded(false), 2400);
    return () => window.clearTimeout(id);
  }, [active]);
  return <div className="po-mobile-status">
    <button className="po-status-time" onClick={onNotifications} aria-label="Open Notification Centre">{clock}</button>
    <button className={'po-dynamic-island ' + (expanded ? 'expanded' : '')} onClick={() => setExpanded(value => !value)} aria-label="Dynamic Island" aria-expanded={expanded}>
      <span className="po-island-camera"/>
      {expanded && <b>{active ? active.charAt(0).toUpperCase() + active.slice(1) + ' opened' : 'Parthiv OS'}</b>}
    </button>
    <span className="po-mobile-status-actions">
      <button onClick={onControl} aria-label={online ? 'Online status and Control Centre' : 'Offline status and Control Centre'}><Signal size={14}/><Wifi size={14}/></button>
      <button onClick={onControl} aria-label="Battery and Control Centre">{battery ? (battery.charging ? <BatteryCharging size={15}/> : <Battery size={15}/>) : <Battery size={15}/>}</button>
    </span>
  </div>;
}