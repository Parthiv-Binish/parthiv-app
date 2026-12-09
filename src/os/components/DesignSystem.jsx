import React from 'react';
import { Activity, Bell, CalendarDays, Folder, Search, Settings, Wifi } from 'lucide-react';

const colors = ['label','secondary-label','tertiary-label','quaternary-label','system-background','secondary-background','tertiary-background','grouped-background','separator','fill-1','fill-2','fill-3','fill-4','blue','green','indigo','orange','pink','purple','red','teal','yellow','accent'];
export default function DesignSystemApp() {
  return <div className="po-design-guide">
    <header><small>PARTHIV OS / DESIGN SYSTEM</small><h1>Interface foundations</h1><p>Live reference for semantic colours, typography, materials, controls and motion.</p></header>
    <section><h2>Semantic colours</h2><div className="po-token-grid">{colors.map(token=><div key={token}><i style={{background:'var(--os-'+token+')'}}/><b>{token}</b></div>)}</div></section>
    <section><h2>Typography</h2>{[['Large Title','34px'],['Title 1','28px'],['Title 2','22px'],['Title 3','20px'],['Headline','17px / 600'],['Body','17px iOS · 13px macOS'],['Callout','16px'],['Subhead','15px'],['Footnote','13px'],['Caption 1','12px'],['Caption 2','11px']].map(([name,size])=><div className="po-type-row" key={name}><span>{name}</span><b style={{fontSize:size.split(' ')[0]+'px'}}>{name}</b><small>{size}</small></div>)}</section>
    <section><h2>Materials</h2><div className="po-material-grid">{['ultra-thin','thin','regular','thick'].map(name=><div className={'po-material-sample po-material-'+name} key={name}><b>{name}</b><small>Blur · saturate · highlight</small></div>)}</div></section>
    <section><h2>Controls</h2><div className="po-demo-controls"><button>Default button</button><button className="primary">Primary action</button><button disabled>Disabled</button><label><input type="checkbox" defaultChecked/> Toggle</label><label><input type="range" defaultValue="65"/> Slider</label></div></section>
    <section><h2>System iconography</h2><div className="po-icon-grid">{[[Folder,'Finder'],[Search,'Spotlight'],[Settings,'Settings'],[Wifi,'Network'],[CalendarDays,'Calendar'],[Bell,'Notifications'],[Activity,'Activity']].map(([Icon,name])=><div key={name}><i><Icon size={20}/></i><small>{name}</small></div>)}</div></section>
    <section><h2>Motion</h2><div className="po-motion-demo"><div className="po-motion-dot"/><span>Spring transitions · reduced-motion aware</span></div></section>
  </div>;
}
