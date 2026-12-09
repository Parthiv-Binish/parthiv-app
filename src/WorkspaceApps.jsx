import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, BookOpen, CalendarDays, Check, ChevronLeft, ChevronRight, Clock3,
  CloudSun, Code2, Contact, FileImage, Folder, Globe2, MapPin, Map, Plus, Search,
  Trash2, Upload, X, RefreshCw, Copy, ExternalLink, Calculator as CalculatorIcon,
  StickyNote, ListTodo, Coins, GitBranch, Newspaper, Mail
} from 'lucide-react';

export const OS_APPS = [
  { id:'finder', name:'Finder', icon:Folder, tint:'blue', subtitle:'Browse portfolio files and projects' },
  { id:'notes', name:'Notes', icon:StickyNote, tint:'amber', subtitle:'Create and search private notes' },
  { id:'reminders', name:'Reminders', icon:ListTodo, tint:'red', subtitle:'Manage your tasks and deadlines' },
  { id:'calendar', name:'Calendar', icon:CalendarDays, tint:'red', subtitle:'Calendar and personal events' },
  { id:'calculator', name:'Calculator', icon:CalculatorIcon, tint:'slate', subtitle:'A working desktop calculator' },
  { id:'clock', name:'Clock', icon:Clock3, tint:'slate', subtitle:'World clock, stopwatch and timer' },
  { id:'weather', name:'Weather', icon:CloudSun, tint:'blue', subtitle:'Live forecasts from Open-Meteo' },
  { id:'maps', name:'Maps', icon:Map, tint:'green', subtitle:'Explore places on OpenStreetMap' },
  { id:'currency', name:'Currency', icon:Coins, tint:'green', subtitle:'Live exchange-rate converter' },
  { id:'books', name:'Books', icon:BookOpen, tint:'amber', subtitle:'Search the Open Library catalogue' },
  { id:'knowledge', name:'Knowledge', icon:Newspaper, tint:'slate', subtitle:'Search Wikipedia articles' },
  { id:'github', name:'GitHub', icon:GitBranch, tint:'dark', subtitle:'Public repositories and activity' },
  { id:'photos', name:'Photos', icon:FileImage, tint:'pink', subtitle:'Browse images on this device' },
  { id:'contacts', name:'Contacts', icon:Contact, tint:'blue', subtitle:'Contact details and public profiles' },
  { id:'mail', name:'Mail', icon:Mail, tint:'pink', subtitle:'Compose a project enquiry using your mail app' }
];

function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    if (typeof window === 'undefined') return initial;
    try { const saved = window.localStorage.getItem(key); return saved ? JSON.parse(saved) : initial; }
    catch { return initial; }
  });
  useEffect(() => {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value, setValue];
}

function AppFrame({ title, eyebrow, children }) {
  return <div className="app-page utility-app"><div className="app-eyebrow">{eyebrow || 'PARTHIV OS / APPLICATION'}</div><h1 className="app-heading">{title}</h1>{children}</div>;
}
function Empty({ children }) { return <div className="os-empty">{children}</div>; }
function ApiState({ loading, error, onRetry }) {
  if (loading) return <p className="os-api-state">Loading live data…</p>;
  if (error) return <div className="os-api-error"><span>{error}</span>{onRetry && <button onClick={onRetry}><RefreshCw size={13}/> Retry</button>}</div>;
  return null;
}

export function WorkspaceApp({ id, projects = [] }) {
  if (id === 'finder') return <FinderApp projects={projects}/>;
  if (id === 'notes') return <NotesApp/>;
  if (id === 'reminders') return <RemindersApp/>;
  if (id === 'calendar') return <CalendarApp/>;
  if (id === 'calculator') return <CalculatorApp/>;
  if (id === 'clock') return <ClockApp/>;
  if (id === 'weather') return <WeatherApp/>;
  if (id === 'maps') return <MapsApp/>;
  if (id === 'currency') return <CurrencyApp/>;
  if (id === 'books') return <BooksApp/>;
  if (id === 'knowledge') return <KnowledgeApp/>;
  if (id === 'github') return <GitHubApp/>;
  if (id === 'photos') return <PhotosApp/>;
  if (id === 'contacts') return <ContactsApp/>;
  if (id === 'mail') return <MailApp/>;
  return <Empty>Application not found.</Empty>;
}

function FinderApp({ projects }) {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);
  const files = useMemo(() => projects.filter(p => (p.title+' '+p.summary+' '+p.kind).toLowerCase().includes(query.toLowerCase())), [projects, query]);
  if (selected) return <AppFrame title={selected.title} eyebrow="FINDER / PROJECT DOCUMENT"><button className="os-quiet-button" onClick={() => setSelected(null)}><ChevronLeft size={15}/> All projects</button><p>{selected.description || selected.summary}</p><div className="os-detail-row"><span>Type</span><b>{selected.kind}</b></div><div className="os-detail-row"><span>Status</span><b>{selected.status}</b></div><div className="os-detail-row"><span>Technology</span><b>{(selected.stack || []).join(' · ')}</b></div><h3>Project notes</h3><ul>{(selected.notes || []).map((n,i)=><li key={i}>{n}</li>)}</ul>{(selected.links || []).map(link=><a className="os-result-link" href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.label}<ExternalLink size={13}/></a>)}</AppFrame>;
  return <AppFrame title="Finder" eyebrow="FILES / PORTFOLIO">
    <p className="app-subheading">Browse published project records. These are portfolio records, not access to the visitor's private disk.</p>
    <div className="os-search-field"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search projects and files"/></div>
    <div className="os-file-list">{files.map(p=><button className="os-file-row" key={p.id} onClick={()=>setSelected(p)}><Folder size={19}/><span><b>{p.title}</b><small>{p.kind} · {p.status}</small></span><ChevronRight size={15}/></button>)}</div>
    {!files.length && <Empty>No matching files.</Empty>}
  </AppFrame>;
}

function NotesApp() {
  const [notes, setNotes] = useStoredState('parthiv-os-notes-v1', []);
  const [active, setActive] = useState(null);
  const [query, setQuery] = useState('');
  const current = notes.find(n=>n.id===active);
  const visible = notes.filter(n=>(n.title+' '+n.body).toLowerCase().includes(query.toLowerCase()));
  const create = () => { const note={id:Date.now(),title:'New note',body:'',updated:new Date().toISOString()}; setNotes([note,...notes]); setActive(note.id); };
  const update = (field,value) => setNotes(items=>items.map(n=>n.id===active?{...n,[field]:value,updated:new Date().toISOString()}:n));
  return <AppFrame title="Notes" eyebrow="ON THIS DEVICE / PRIVATE">
    <div className="os-toolbar"><div className="os-search-field"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search notes"/></div><button className="os-action-button" onClick={create}><Plus size={15}/> New note</button></div>
    {current ? <div className="os-editor"><button className="os-quiet-button" onClick={()=>setActive(null)}><ChevronLeft size={15}/> All notes</button><input className="os-title-input" value={current.title} onChange={e=>update('title',e.target.value)} aria-label="Note title"/><textarea value={current.body} onChange={e=>update('body',e.target.value)} placeholder="Start writing…" rows={12}/><div className="os-editor-footer"><span>Saved automatically on this device</span><button className="os-icon-button danger" onClick={()=>{setNotes(notes.filter(n=>n.id!==active));setActive(null)}} aria-label="Delete note"><Trash2 size={15}/></button></div></div>
    : <div className="os-note-list">{visible.map(n=><button className="os-note-row" key={n.id} onClick={()=>setActive(n.id)}><b>{n.title || 'Untitled'}</b><span>{n.body.slice(0,100) || 'No additional text'}</span><small>{new Date(n.updated).toLocaleString()}</small></button>)}{!visible.length&&<Empty>No notes yet. Create one to get started.</Empty>}</div>}
  </AppFrame>;
}

function RemindersApp() {
  const [items,setItems] = useStoredState('parthiv-os-reminders-v1', []);
  const [title,setTitle] = useState('');
  const [due,setDue] = useState('');
  const add = e => { e.preventDefault(); if(!title.trim())return; setItems([{id:Date.now(),title:title.trim(),due,done:false},...items]);setTitle('');setDue(''); };
  const remaining=items.filter(x=>!x.done);
  return <AppFrame title="Reminders" eyebrow="TASKS / ON THIS DEVICE">
    <form className="os-inline-form" onSubmit={add}><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="What needs to be done?" aria-label="Reminder title"/><input type="date" value={due} onChange={e=>setDue(e.target.value)} aria-label="Due date"/><button className="os-action-button" type="submit"><Plus size={15}/> Add</button></form>
    <div className="os-list-heading"><b>Upcoming</b><span>{remaining.length} remaining</span></div>
    <div className="os-task-list">{items.filter(x=>!x.done).sort((a,b)=>(a.due||'9999').localeCompare(b.due||'9999')).map(item=><div className="os-task-row" key={item.id}><input type="checkbox" checked={item.done} onChange={()=>setItems(items.map(x=>x.id===item.id?{...x,done:!x.done}:x))}/><span><b>{item.title}</b><small>{item.due ? new Date(item.due+'T00:00:00').toLocaleDateString() : 'No due date'}</small></span><button className="os-icon-button danger" onClick={()=>setItems(items.filter(x=>x.id!==item.id))} aria-label="Delete reminder"><Trash2 size={14}/></button></div>)}</div>
    <div className="os-list-heading"><b>Completed</b><span>{items.filter(x=>x.done).length}</span></div>
    {items.filter(x=>x.done).map(item=><div className="os-task-row completed" key={item.id}><input type="checkbox" checked onChange={()=>setItems(items.map(x=>x.id===item.id?{...x,done:false}:x))}/><span><s>{item.title}</s></span><button className="os-icon-button danger" onClick={()=>setItems(items.filter(x=>x.id!==item.id))}><Trash2 size={14}/></button></div>)}
    {!items.length&&<Empty>Your reminders will appear here.</Empty>}
    <p className="os-footnote">Reminders are stored in this browser. Notifications are not sent unless you enable browser notification permission separately.</p>
  </AppFrame>;
}

function CalendarApp() {
  const [month,setMonth] = useState(()=>new Date(new Date().getFullYear(),new Date().getMonth(),1));
  const [events,setEvents] = useStoredState('parthiv-os-calendar-v1', []);
  const [selected,setSelected] = useState(()=>new Date().toISOString().slice(0,10));
  const [eventTitle,setEventTitle] = useState('');
  const year=month.getFullYear(), m=month.getMonth();
  const start=new Date(year,m,1).getDay(), days=new Date(year,m+1,0).getDate();
  const dateKey=d=>year+'-'+String(m+1).padStart(2,'0')+'-'+String(d).padStart(2,'0');
  const add=e=>{e.preventDefault();if(!eventTitle.trim())return;setEvents([{id:Date.now(),date:selected,title:eventTitle.trim()},...events]);setEventTitle('');};
  return <AppFrame title="Calendar" eyebrow="PERSONAL SCHEDULE">
    <div className="os-calendar-head"><button className="os-icon-button" onClick={()=>setMonth(new Date(year,m-1,1))}><ChevronLeft size={17}/></button><b>{month.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</b><button className="os-icon-button" onClick={()=>setMonth(new Date(year,m+1,1))}><ChevronRight size={17}/></button><button className="os-quiet-button" onClick={()=>{setMonth(new Date());setSelected(new Date().toISOString().slice(0,10))}}>Today</button></div>
    <div className="os-calendar-grid">{['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><b className="weekday" key={d}>{d}</b>)}{Array.from({length:start},(_,i)=><span key={'blank'+i}/>)}{Array.from({length:days},(_,i)=>i+1).map(d=><button key={d} className={(selected===dateKey(d)?'selected ':'')+(events.some(e=>e.date===dateKey(d))?'has-event':'')} onClick={()=>setSelected(dateKey(d))}>{d}</button>)}</div>
    <div className="os-list-heading"><b>{new Date(selected+'T00:00:00').toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}</b><span>{events.filter(e=>e.date===selected).length} events</span></div>
    {events.filter(e=>e.date===selected).map(e=><div className="os-event-row" key={e.id}><span/>{e.title}<button className="os-icon-button danger" onClick={()=>setEvents(events.filter(x=>x.id!==e.id))}><Trash2 size={13}/></button></div>)}
    <form className="os-inline-form" onSubmit={add}><input value={eventTitle} onChange={e=>setEventTitle(e.target.value)} placeholder="Add an event"/><button className="os-action-button"><Plus size={15}/> Add</button></form>
  </AppFrame>;
}

function calculate(expression) {
  const tokens=expression.match(/(?:\d+\.?\d*|\.\d+|[()+\-*/%])/g);
  if(!tokens || tokens.join('')!==expression.replace(/\s/g,'')) throw new Error('Invalid expression');
  let i=0;
  const factor=()=>{const t=tokens[i++];if(t==='('){const v=expr();if(tokens[i++]!==')')throw new Error('Missing )');return v;}if(t==='-')return -factor();if(t==='+')return factor();const n=Number(t);if(!Number.isFinite(n))throw new Error('Invalid number');return n;};
  const term=()=>{let v=factor();while(['*','/','%'].includes(tokens[i])){const op=tokens[i++],r=factor();v=op==='*'?v*r:op==='/'?v/r:v%r;}return v;};
  const expr=()=>{let v=term();while(['+','-'].includes(tokens[i])){const op=tokens[i++],r=term();v=op==='+'?v+r:v-r;}return v;};
  const result=expr();if(i!==tokens.length||!Number.isFinite(result))throw new Error('Invalid calculation');return Number(result.toPrecision(12)).toString();
}
function CalculatorApp() {
  const [expression,setExpression]=useState('');
  const [answer,setAnswer]=useState('');
  const press=value=>{if(value==='AC'){setExpression('');setAnswer('');return;}if(value==='⌫'){setExpression(x=>x.slice(0,-1));return;}if(value==='='){try{setAnswer(calculate(expression||'0'));}catch{setAnswer('Error');}return;}setExpression(x=>x+value);setAnswer('');};
  const keys=['AC','(',')','⌫','7','8','9','/','4','5','6','*','1','2','3','-','0','.','%','+','='];
  return <AppFrame title="Calculator" eyebrow="UTILITY / LOCAL">
    <div className="os-calculator"><div className="os-calculator-display"><small>{expression || '0'}</small><strong>{answer || ' '}</strong></div><div className="os-calculator-keys">{keys.map(k=><button key={k} className={(k==='='?'equals ':'')+(['+','-','*','/','%'].includes(k)?'operator':'')} onClick={()=>press(k)}>{k}</button>)}</div></div>
  </AppFrame>;
}

function ClockApp() {
  const [now,setNow]=useState(new Date());
  const [tab,setTab]=useState('clock');
  const [elapsed,setElapsed]=useState(0);
  const [running,setRunning]=useState(false);
  const [seconds,setSeconds]=useState(300);
  const [timerOn,setTimerOn]=useState(false);
  useEffect(()=>{const id=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(id);},[]);
  useEffect(()=>{if(!running&&!timerOn)return;const id=setInterval(()=>{if(running)setElapsed(x=>x+1);if(timerOn)setSeconds(x=>Math.max(0,x-1));},1000);return()=>clearInterval(id);},[running,timerOn]);
  const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
  return <AppFrame title="Clock" eyebrow="TIME / DEVICE LOCAL">
    <div className="os-tabs">{['clock','stopwatch','timer'].map(t=><button className={tab===t?'active':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>
    {tab==='clock'&&<div className="os-clock-face"><strong>{now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',second:'2-digit'})}</strong><span>{now.toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</span><small>Device local time · {Intl.DateTimeFormat().resolvedOptions().timeZone}</small></div>}
    {tab==='stopwatch'&&<div className="os-clock-face"><strong>{fmt(elapsed)}</strong><div className="os-button-row"><button className="os-action-button" onClick={()=>setRunning(!running)}>{running?'Pause':'Start'}</button><button className="os-quiet-button" onClick={()=>{setRunning(false);setElapsed(0)}}>Reset</button></div></div>}
    {tab==='timer'&&<div className="os-clock-face"><strong>{fmt(seconds)}</strong><div className="os-button-row"><button className="os-action-button" onClick={()=>setTimerOn(!timerOn)} disabled={seconds===0}>{timerOn?'Pause':'Start'}</button><button className="os-quiet-button" onClick={()=>{setTimerOn(false);setSeconds(300)}}>Reset 5 min</button></div><p className="os-footnote">Timer runs while this app is open.</p></div>}
  </AppFrame>;
}

function WeatherApp() {
  const [place,setPlace]=useState('');
  const [data,setData]=useState(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');
  const load=async (lat,lon,label)=>{setLoading(true);setError('');try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude='+lat+'&longitude='+lon+'&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&forecast_days=5&timezone=auto');if(!r.ok)throw new Error('Weather service is unavailable.');const j=await r.json();setData({...j,place:label});}catch(e){setError(e.message||'Unable to load weather.');}finally{setLoading(false);}};
  const searchPlace=async e=>{e.preventDefault();if(!place.trim())return;setLoading(true);setError('');try{const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(place)+'&count=1&language=en&format=json');const j=await r.json();if(!j.results?.length)throw new Error('Place not found. Try another city.');const p=j.results[0];await load(p.latitude,p.longitude,[p.name,p.admin1,p.country].filter(Boolean).join(', '));}catch(e){setError(e.message||'Could not find that place.');setLoading(false);}};
  const locate=()=>{if(!navigator.geolocation){setError('Location is not supported by this browser.');return;}setLoading(true);navigator.geolocation.getCurrentPosition(p=>load(p.coords.latitude,p.coords.longitude,'Your current location'),()=>{setLoading(false);setError('Location permission was not granted. Search for a city instead.');});};
  const current=data?.current;
  return <AppFrame title="Weather" eyebrow="LIVE DATA / OPEN-METEO">
    <form className="os-inline-form" onSubmit={searchPlace}><input value={place} onChange={e=>setPlace(e.target.value)} placeholder="Search city or town"/><button className="os-action-button"><Search size={14}/> Search</button><button type="button" className="os-quiet-button" onClick={locate}><MapPin size={14}/> Locate</button></form>
    <ApiState loading={loading} error={error}/>
    {current&&<><div className="os-weather-hero"><span><CloudSun size={31}/></span><div><small>{data.place}</small><strong>{Math.round(current.temperature_2m)}°</strong><span>Feels like {Math.round(current.apparent_temperature)}°</span></div></div><div className="os-weather-facts"><div><small>Humidity</small><b>{current.relative_humidity_2m}%</b></div><div><small>Wind</small><b>{current.wind_speed_10m} km/h</b></div><div><small>Precipitation</small><b>{current.precipitation} mm</b></div></div><h3 className="os-section-heading">5-day outlook</h3><div className="os-forecast">{data.daily.time.map((day,i)=><div key={day}><span>{new Date(day+'T00:00:00').toLocaleDateString(undefined,{weekday:'short'})}</span><b>{Math.round(data.daily.temperature_2m_max[i])}° / {Math.round(data.daily.temperature_2m_min[i])}°</b><small>{data.daily.precipitation_probability_max[i]}% rain</small></div>)}</div><p className="os-footnote">Source: Open-Meteo. Forecast timestamps use the location's time zone.</p></>}
    {!current&&!loading&&<Empty>Search for a city or share your location to load a live forecast.</Empty>}
  </AppFrame>;
}


function MapsApp() {
  const [query,setQuery]=useState('');
  const [place,setPlace]=useState(null);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState('');
  const searchPlace=async e=>{e.preventDefault();if(!query.trim())return;setLoading(true);setError('');try{const r=await fetch('https://geocoding-api.open-meteo.com/v1/search?name='+encodeURIComponent(query)+'&count=1&language=en&format=json');if(!r.ok)throw new Error('Place search is unavailable.');const j=await r.json();if(!j.results?.length)throw new Error('No matching place found.');setPlace(j.results[0]);}catch(e){setError(e.message);}finally{setLoading(false);}};
  const lat=place?.latitude,lon=place?.longitude;
  const bbox=place?[lon-0.035,lat-0.02,lon+0.035,lat+0.02].join('%2C'):null;
  const mapUrl=place?'https://www.openstreetmap.org/export/embed.html?bbox='+bbox+'&layer=mapnik&marker='+lat+'%2C'+lon:null;
  return <AppFrame title="Maps" eyebrow="OPENSTREETMAP / WORLD MAP">
    <form className="os-inline-form" onSubmit={searchPlace}><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a city, town or landmark"/><button className="os-action-button"><Search size={14}/> Find place</button></form>
    <ApiState loading={loading} error={error}/>
    {place&&<><div className="os-map-heading"><b>{place.name}</b><span>{[place.admin1,place.country].filter(Boolean).join(', ')}</span></div><iframe className="os-map-frame" title={'Map of '+place.name} src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/><a className="os-result-link" href={'https://www.openstreetmap.org/?mlat='+lat+'&mlon='+lon+'#map=13/'+lat+'/'+lon} target="_blank" rel="noreferrer">Open larger map <ExternalLink size={12}/></a></>}
    {!place&&!loading&&<Empty>Search for a place to open its interactive OpenStreetMap map.</Empty>}
    <p className="os-footnote">Map data © OpenStreetMap contributors. Place search uses Open-Meteo geocoding.</p>
  </AppFrame>;
}

function CurrencyApp() {
  const [base,setBase]=useState('USD'),[target,setTarget]=useState('INR'),[amount,setAmount]=useState('1'),[rate,setRate]=useState(null),[date,setDate]=useState(''),[loading,setLoading]=useState(false),[error,setError]=useState('');
  const currencies=['USD','INR','EUR','GBP','JPY','CAD','AUD','SGD','AED','CHF'];
  const fetchRate=async()=>{setLoading(true);setError('');try{const r=await fetch('https://api.frankfurter.dev/v1/latest?base='+base+'&symbols='+target);if(!r.ok)throw new Error('Rate service unavailable.');const j=await r.json();setRate(j.rates[target]);setDate(j.date);}catch(e){setError(e.message);}finally{setLoading(false);}};
  useEffect(()=>{fetchRate();},[base,target]);
  return <AppFrame title="Currency" eyebrow="LIVE EXCHANGE RATES / FRANKFURTER">
    <div className="os-converter"><label>Amount<input type="number" min="0" value={amount} onChange={e=>setAmount(e.target.value)}/></label><div className="os-currency-pair"><label>From<select value={base} onChange={e=>setBase(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></label><button className="os-icon-button" onClick={()=>{setBase(target);setTarget(base)}} aria-label="Swap currencies">⇄</button><label>To<select value={target} onChange={e=>setTarget(e.target.value)}>{currencies.map(c=><option key={c}>{c}</option>)}</select></label></div>
    <ApiState loading={loading} error={error} onRetry={fetchRate}/>{rate!=null&&<div className="os-conversion-result"><small>{amount||0} {base} equals</small><strong>{(Number(amount||0)*rate).toLocaleString(undefined,{maximumFractionDigits:4})} {target}</strong><span>1 {base} = {rate} {target}</span><small>Reference rate dated {date}</small></div>}</div>
  </AppFrame>;
}

function BooksApp() {
  const [query,setQuery]=useState(''),[items,setItems]=useState([]),[loading,setLoading]=useState(false),[error,setError]=useState('');
  const searchBooks=async e=>{e?.preventDefault();if(!query.trim())return;setLoading(true);setError('');try{const r=await fetch('https://openlibrary.org/search.json?q='+encodeURIComponent(query)+'&limit=12');if(!r.ok)throw new Error('Open Library is unavailable.');const j=await r.json();setItems(j.docs||[]);}catch(e){setError(e.message);}finally{setLoading(false);}};
  return <AppFrame title="Books" eyebrow="OPEN LIBRARY / CATALOGUE">
    <form className="os-search-field os-search-form" onSubmit={searchBooks}><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search books or authors"/><button aria-label="Search books"><Search size={15}/></button></form><ApiState loading={loading} error={error}/>
    <div className="os-book-results">{items.map((b,i)=><article className="os-book-row" key={b.key||i}>{b.cover_i?<img src={'https://covers.openlibrary.org/b/id/'+b.cover_i+'-M.jpg'} alt="" loading="lazy"/>:<div className="os-book-cover"><BookOpen size={23}/></div>}<div><b>{b.title}</b><span>{(b.author_name||['Author not listed']).slice(0,2).join(', ')}</span><small>{b.first_publish_year||'Publication year unavailable'} · {b.edition_count||0} editions</small><a href={'https://openlibrary.org'+b.key} target="_blank" rel="noreferrer">Open book record <ExternalLink size={12}/></a></div></article>)}</div>
    {!items.length&&!loading&&<Empty>Search the public Open Library catalogue to discover books.</Empty>}
  </AppFrame>;
}

function KnowledgeApp() {
  const [query,setQuery]=useState(''),[items,setItems]=useState([]),[loading,setLoading]=useState(false),[error,setError]=useState('');
  const searchWiki=async e=>{e.preventDefault();if(!query.trim())return;setLoading(true);setError('');try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch='+encodeURIComponent(query)+'&format=json&origin=*&srlimit=10');if(!r.ok)throw new Error('Wikipedia search is unavailable.');const j=await r.json();setItems(j.query?.search||[]);}catch(e){setError(e.message);}finally{setLoading(false);}};
  return <AppFrame title="Knowledge" eyebrow="WIKIPEDIA / SEARCH">
    <form className="os-search-field os-search-form" onSubmit={searchWiki}><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search the encyclopedia"/><button aria-label="Search"><Search size={15}/></button></form><ApiState loading={loading} error={error}/>
    <div className="os-wiki-results">{items.map(item=><article key={item.pageid}><a href={'https://en.wikipedia.org/?curid='+item.pageid} target="_blank" rel="noreferrer">{item.title}<ExternalLink size={12}/></a><p>{item.snippet.replace(/<[^>]*>/g,'')}…</p></article>)}</div>
    {!items.length&&!loading&&<Empty>Search Wikipedia for an article or topic.</Empty>}
  </AppFrame>;
}

function GitHubApp() {
  const [repos,setRepos]=useState([]),[profile,setProfile]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState('');
  const load=async()=>{setLoading(true);setError('');try{const [p,r]=await Promise.all([fetch('https://api.github.com/users/Parthiv-Binish'),fetch('https://api.github.com/users/Parthiv-Binish/repos?sort=updated&per_page=15')]);if(!p.ok||!r.ok)throw new Error('GitHub public API is unavailable or rate-limited.');setProfile(await p.json());setRepos(await r.json());}catch(e){setError(e.message);}finally{setLoading(false);}};
  useEffect(()=>{load();},[]);
  return <AppFrame title="GitHub" eyebrow="PUBLIC DEVELOPER PROFILE">
    <ApiState loading={loading} error={error} onRetry={load}/>
    {profile&&<div className="os-github-profile"><img src={profile.avatar_url} alt="GitHub profile avatar"/><div><b>{profile.name||profile.login}</b><span>@{profile.login}</span><small>{profile.public_repos} public repositories · {profile.followers} followers</small><a href={profile.html_url} target="_blank" rel="noreferrer">View GitHub profile <ExternalLink size={12}/></a></div></div>}
    <div className="os-list-heading"><b>Recently updated repositories</b><span>{repos.length}</span></div>
    {repos.map(repo=><article className="os-repo-row" key={repo.id}><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}<ExternalLink size={12}/></a><p>{repo.description||'No public description provided.'}</p><small>{repo.language||'Language not specified'} · ★ {repo.stargazers_count} · Updated {new Date(repo.updated_at).toLocaleDateString()}</small></article>)}
  </AppFrame>;
}

function PhotosApp() {
  const [photos,setPhotos]=useState([]);
  const add=e=>{const next=Array.from(e.target.files||[]).filter(f=>f.type.startsWith('image/')).map(file=>({id:URL.createObjectURL(file),name:file.name,size:file.size}));setPhotos(p=>[...p,...next]);e.target.value='';};
  return <AppFrame title="Photos" eyebrow="LOCAL PHOTO VIEWER">
    <label className="os-upload-button"><Upload size={15}/> Import images from this device<input type="file" accept="image/*" multiple onChange={add}/></label>
    <p className="os-footnote">Images are previewed locally and are not uploaded. They remain available only while this app session is open.</p>
    <div className="os-photo-grid">{photos.map(p=><figure key={p.id}><img src={p.id} alt={p.name}/><figcaption>{p.name}</figcaption></figure>)}</div>
    {!photos.length&&<Empty><FileImage size={25}/>Choose images to preview them here.</Empty>}
  </AppFrame>;
}


function MailApp() {
  const [subject,setSubject]=useStoredState('parthiv-os-mail-subject-v1','Project discussion');
  const [body,setBody]=useStoredState('parthiv-os-mail-body-v1','Hi Parthiv,\n\nI would like to discuss a project with you.\n');
  const href='mailto:parthivbinish2004@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  return <AppFrame title="Mail" eyebrow="COMPOSE / EMAIL HANDOFF">
    <div className="os-mail-compose"><div className="os-mail-recipient"><span>To</span><b>parthivbinish2004@gmail.com</b></div><label>Subject<input value={subject} onChange={e=>setSubject(e.target.value)} placeholder="Email subject"/></label><label>Message<textarea rows={11} value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your message…"/></label><div className="os-editor-footer"><span>Draft saved in this browser</span><a className="os-action-button" href={href}>Open in Mail <ExternalLink size={13}/></a></div></div>
    <p className="os-footnote">This opens the visitor's configured email application. Parthiv OS does not send or store email on a server.</p>
  </AppFrame>;
}

function ContactsApp() {
  return <AppFrame title="Contacts" eyebrow="CONTACT CARD / PARTHIV BINISH">
    <div className="os-contact-card"><div className="profile-avatar">PB</div><div><h2>Parthiv Binish</h2><p>Developer · Engineer</p></div></div>
    <a className="os-contact-link" href="mailto:parthivbinish2004@gmail.com"><span>Email</span><b>parthivbinish2004@gmail.com</b><ExternalLink size={13}/></a>
    <a className="os-contact-link" href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><span>GitHub</span><b>Parthiv-Binish</b><ExternalLink size={13}/></a>
    <a className="os-contact-link" href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><span>LinkedIn</span><b>Parthiv Binish</b><ExternalLink size={13}/></a>
    <a className="os-action-button os-vcard" href={'data:text/vcard;charset=utf-8,'+encodeURIComponent('BEGIN:VCARD\nVERSION:3.0\nFN:Parthiv Binish\nEMAIL:parthivbinish2004@gmail.com\nURL:https://parthiv.app\nEND:VCARD')} download="Parthiv-Binish.vcf">Download contact card</a>
  </AppFrame>;
}
