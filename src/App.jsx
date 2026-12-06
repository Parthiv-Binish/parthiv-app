import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity, AlertCircle, AlignLeft, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight,
  Bell, BookOpen, BriefcaseBusiness, Building2, CalendarDays, Check, CheckCircle2,
  ChevronDown, ChevronRight, CircleHelp, ClipboardList, Clock3, Command, Contact,
  Database, Download, ExternalLink, FilePlus2, Filter, Gauge, Grid2X2, Headphones,
  Home, Inbox, Info, Layers3, ListChecks, Mail, MapPin, Menu, MessageSquare,
  Monitor, MoreHorizontal, Network, Plus, Search, Send, Server, Settings2,
  ShieldCheck, SlidersHorizontal, Sparkles, Tag, Ticket, User, UserCheck,
  Users, Wrench, X, Zap
} from 'lucide-react';
import { builds, changes, certifications, contactLinks, education, experience, skillItems, skills, catalog } from './content.js';

const STORAGE_KEY = 'parthiv-service-portal-v1';
const EMAIL = 'parthivbinish2004@gmail.com';
const GROUPS = ['Network Operations', 'IT Service Desk', 'Application Support', 'Infrastructure', 'Web & Development'];
const ASSIGNEES = ['Parthiv Binish', 'Network Operations Queue', 'Service Desk Queue', 'Application Support Queue'];
const LOCATIONS = ['Hyderabad, Telangana', 'Idukki, Kerala', 'Chennai, Tamil Nadu', 'Remote'];
const CIS = ['Network Operations / TMNA', 'Corporate Network', 'Cisco DNA Center', 'Cisco vManage', 'ThousandEyes', 'Datadog Monitoring', 'Service Portal', 'VALO Community', 'Kerala Solar — GreenGrid', 'Chirackal Ayurveda'];
const CATEGORIES = {
  'Network': ['Connectivity', 'Performance', 'Monitoring alert', 'VPN', 'DNS / DHCP', 'Routing / Switching'],
  'Software': ['Application error', 'Access', 'Deployment', 'Integration', 'Performance'],
  'Hardware': ['Workstation', 'Server', 'Peripheral', 'Data center'],
  'Database': ['Availability', 'Performance', 'Backup', 'Access'],
  'Security': ['Access request', 'Vulnerability', 'Suspicious activity', 'Policy']
};
const initialForm = {
  caller: 'Parthiv Binish', behalfOf: '', contactEmail: EMAIL, contactPhone: '',
  location: LOCATIONS[0], ci: CIS[0], category: 'Network', subcategory: 'Connectivity',
  impact: '2 - Medium', urgency: '2 - Medium', priority: '3 - Moderate',
  assignmentGroup: 'Network Operations', assignedTo: 'Parthiv Binish',
  shortDescription: '', description: '', workNotes: '', comments: ''
};
const demoIncidents = [
  { number: 'INC1001042', shortDescription: 'Network monitoring review and alert triage', caller: 'Parthiv Binish', behalfOf: '', contactEmail: EMAIL, contactPhone: '', location: LOCATIONS[0], ci: CIS[0], category: 'Network', subcategory: 'Monitoring alert', impact: '2 - Medium', urgency: '2 - Medium', priority: '3 - Moderate', assignmentGroup: 'Network Operations', assignedTo: 'Parthiv Binish', state: 'In Progress', opened: '2026-12-04 09:42', updated: '2026-12-06 16:10', description: 'Review network health, investigate monitoring alerts and coordinate troubleshooting with site teams and ISP/vendor contacts as required.', workNotes: 'Monitoring context: ThousandEyes, Cisco DNA Center, Datadog and Nagios.', comments: 'Tracking operational observations and next steps.', source: 'Portfolio record' },
  { number: 'INC1001038', shortDescription: 'Service portal experience and interaction improvements', caller: 'Parthiv Binish', behalfOf: '', contactEmail: EMAIL, contactPhone: '', location: LOCATIONS[0], ci: 'Service Portal', category: 'Software', subcategory: 'Application error', impact: '3 - Low', urgency: '2 - Medium', priority: '4 - Low', assignmentGroup: 'Web & Development', assignedTo: 'Parthiv Binish', state: 'Resolved', opened: '2026-12-02 11:20', updated: '2026-12-05 18:25', description: 'A portfolio service portal improvement record demonstrating incident lifecycle and service management workflows.', workNotes: 'Updated portal interface and record patterns.', comments: 'Resolved in the latest portal update.', source: 'Portfolio record' },
  { number: 'INC1001029', shortDescription: 'VALO Community application enhancement', caller: 'Parthiv Binish', behalfOf: 'VALO Community users', contactEmail: EMAIL, contactPhone: '', location: 'Remote', ci: 'VALO Community', category: 'Software', subcategory: 'Enhancement', impact: '3 - Low', urgency: '3 - Low', priority: '4 - Low', assignmentGroup: 'Application Support', assignedTo: 'Parthiv Binish', state: 'On Hold', opened: '2026-11-28 14:05', updated: '2026-12-01 10:00', description: 'Community platform for discovering Kick and YouTube streamers. This record represents ongoing product and application work.', workNotes: 'Project record linked to the portfolio build catalogue.', comments: '', source: 'Portfolio record' }
];
const demoTasks = [
  { number: 'TASK100201', title: 'Review network operations monitoring', type: 'Operational task', state: 'In Progress', priority: '2 - High', assignedTo: 'Parthiv Binish', group: 'Network Operations', due: '2026-12-08', related: 'INC1001042' },
  { number: 'TASK100198', title: 'Document service portal configuration items', type: 'Documentation', state: 'Open', priority: '3 - Moderate', assignedTo: 'Parthiv Binish', group: 'Web & Development', due: '2026-12-10', related: 'Service Portal' },
  { number: 'TASK100184', title: 'Review VALO Community project record', type: 'Project task', state: 'Completed', priority: '3 - Moderate', assignedTo: 'Parthiv Binish', group: 'Application Support', due: '2026-12-04', related: 'VALO Community' }
];
function readStore() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
}
function usePortalData() {
  const [saved, setSaved] = useState(readStore);
  useEffect(() => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch {} }, [saved]);
  const incidents = saved.incidents || demoIncidents;
  const tasks = saved.tasks || demoTasks;
  return { saved, setSaved, incidents, tasks };
}
function IconLabel({ icon: Icon, children }) { return <span className="icon-label"><Icon size={15} />{children}</span>; }
function Status({ value }) {
  const key = String(value || 'Open').toLowerCase().replaceAll(' ', '-');
  return <span className={'status status-' + key}><i />{value || 'Open'}</span>;
}
function Field({ label, children, required = false, hint, className = '' }) {
  return <label className={'field ' + className}><span className="field-label">{label}{required && <b> *</b>}</span>{children}{hint && <small>{hint}</small>}</label>;
}
function Select({ value, onChange, options, ...props }) {
  return <select value={value} onChange={e => onChange(e.target.value)} {...props}>{options.map(item => <option key={item} value={item}>{item}</option>)}</select>;
}
function RecordTable({ columns, rows, onOpen, empty = 'No records found.' }) {
  return <div className="table-wrap"><table><thead><tr>{columns.map(c => <th key={c.key}>{c.label}</th>)}</tr></thead><tbody>
    {rows.length ? rows.map((row, i) => <tr key={row.number || row.id || i} onClick={() => onOpen && onOpen(row)} tabIndex={onOpen ? 0 : undefined} onKeyDown={e => { if (onOpen && e.key === 'Enter') onOpen(row); }}>
      {columns.map(c => <td key={c.key}>{c.render ? c.render(row) : row[c.key] || '—'}</td>)}
    </tr>) : <tr><td colSpan={columns.length} className="empty-cell">{empty}</td></tr>}
  </tbody></table></div>;
}
function SectionTitle({ eyebrow, title, description, action }) {
  return <div className="section-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}
function TopBar({ onMenu, onSearch, onCreate, onNotifications, onProfile }) {
  return <header className="topbar">
    <button className="mobile-menu" onClick={onMenu} aria-label="Open navigation"><Menu size={20}/></button>
    <div className="brand-mark"><span className="brand-symbol">p.</span><span className="brand-name">PARTHIV<span> / SERVICE PORTAL</span></span></div>
    <div className="topbar-center"><button className="global-search" onClick={onSearch}><Search size={16}/><span>Search records, people, services...</span><kbd>⌘ K</kbd></button></div>
    <div className="topbar-actions"><button className="create-top" onClick={onCreate}><Plus size={16}/> <span>New</span></button><button className="top-icon" onClick={onNotifications} aria-label="Notifications"><Bell size={18}/><i/></button><button className="profile-pill" aria-label="Profile" onClick={onProfile}><span>PB</span><span className="profile-name">Parthiv Binish</span><ChevronDown size={13}/></button></div>
  </header>;
}
const NAV_GROUPS = [
  { label: 'WORKSPACE', items: [{ id: 'home', label: 'Overview', icon: Home }, { id: 'incidents', label: 'Incidents', icon: AlertCircle, count: true }, { id: 'tasks', label: 'My Tasks', icon: ListChecks }, { id: 'requests', label: 'Service Requests', icon: Inbox }] },
  { label: 'SERVICE MANAGEMENT', items: [{ id: 'catalog', label: 'Service Catalog', icon: Grid2X2 }, { id: 'changes', label: 'Changes', icon: Activity }, { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen }] },
  { label: 'CONFIGURATION', items: [{ id: 'cmdb', label: 'Configuration Items', icon: Database }, { id: 'groups', label: 'Assignment Groups', icon: Users }, { id: 'people', label: 'People & Contacts', icon: Contact }] }
];
function Sidebar({ page, setPage, incidents, collapsed, mobileOpen, closeMobile }) {
  const [filter,setFilter]=useState('');
  const visibleGroups=NAV_GROUPS.map(group=>({...group,items:group.items.filter(item=>item.label.toLowerCase().includes(filter.toLowerCase()))})).filter(group=>group.items.length);
  return <><div className={'sidebar-backdrop ' + (mobileOpen ? 'show' : '')} onClick={closeMobile}/><aside className={'sidebar ' + (collapsed ? 'collapsed ' : '') + (mobileOpen ? 'mobile-open' : '')}>
    <div className="sidebar-head"><span>APPLICATION NAVIGATOR</span><button onClick={closeMobile} className="mobile-close"><X size={16}/></button></div>
    <div className="nav-filter"><Search size={14}/><input value={filter} onChange={e=>setFilter(e.target.value)} placeholder="Filter navigator" aria-label="Filter navigator"/><SlidersHorizontal size={13}/></div>
    {visibleGroups.map(group => <div className="nav-group" key={group.label}><div className="nav-group-label">{group.label}</div>{group.items.map(item => {
      const Icon = item.icon; return <button key={item.id} className={'nav-item ' + (page === item.id ? 'active' : '')} onClick={() => { setPage(item.id); closeMobile(); }}><Icon size={17}/><span>{item.label}</span>{item.count && incidents.filter(x => x.state !== 'Resolved' && x.state !== 'Closed').length > 0 && <b>{incidents.filter(x => x.state !== 'Resolved' && x.state !== 'Closed').length}</b>}</button>;
    })}</div>)}
    <div className="sidebar-bottom"><div className="sidebar-presence"><span className="online-dot"/><span>Personal workspace</span></div><div className="sidebar-version">PARTHIV.APP <span>v2.0</span></div></div>
  </aside></>;
}
function Overview({ incidents, tasks, setPage, openIncident, createIncident }) {
  const active = incidents.filter(x => !['Resolved', 'Closed'].includes(x.state));
  const resolved = incidents.filter(x => ['Resolved', 'Closed'].includes(x.state));
  const inProgress = incidents.filter(x => x.state === 'In Progress');
  return <div className="page">
    <div className="welcome-strip"><div><div className="eyebrow">PERSONAL INSTANCE / HYDERABAD, INDIA</div><h1>Good evening, Parthiv <span>✦</span></h1><p>Your service operations workspace. Here's what's happening today.</p></div><div className="welcome-date"><CalendarDays size={15}/> Sunday, 06 December 2026</div></div>
    <div className="metric-grid">
      <button className="metric-card" onClick={() => setPage('incidents')}><span className="metric-top"><span>OPEN INCIDENTS</span><AlertCircle size={17}/></span><strong>{active.length.toString().padStart(2, '0')}</strong><small><span className="metric-dot blue"/> Requiring attention</small></button>
      <button className="metric-card" onClick={() => setPage('tasks')}><span className="metric-top"><span>MY ACTIVE TASKS</span><ListChecks size={17}/></span><strong>{tasks.filter(x => x.state !== 'Completed').length.toString().padStart(2, '0')}</strong><small><span className="metric-dot amber"/> Assigned to you</small></button>
      <button className="metric-card" onClick={() => setPage('incidents')}><span className="metric-top"><span>IN PROGRESS</span><Activity size={17}/></span><strong>{inProgress.length.toString().padStart(2, '0')}</strong><small><span className="metric-dot green"/> Currently being worked</small></button>
      <button className="metric-card" onClick={() => setPage('incidents')}><span className="metric-top"><span>RESOLVED</span><CheckCircle2 size={17}/></span><strong>{resolved.length.toString().padStart(2, '0')}</strong><small><span className="metric-dot green"/> Completed records</small></button>
    </div>
    <div className="dashboard-grid">
      <section className="panel recent-panel"><div className="panel-heading"><div><div className="eyebrow">SERVICE OPERATIONS</div><h2>Recent incidents</h2></div><button className="text-link" onClick={() => setPage('incidents')}>View all <ArrowRight size={14}/></button></div>
        <RecordTable columns={[{key:'number',label:'NUMBER',render:r=><span className="record-number">{r.number}</span>},{key:'shortDescription',label:'SHORT DESCRIPTION',render:r=><span className="cell-main">{r.shortDescription}</span>},{key:'state',label:'STATE',render:r=><Status value={r.state}/>},{key:'priority',label:'PRIORITY'}]} rows={incidents.slice(0,5)} onOpen={openIncident}/>
      </section>
      <section className="panel task-panel"><div className="panel-heading"><div><div className="eyebrow">YOUR WORK</div><h2>My tasks</h2></div><button className="text-link" onClick={() => setPage('tasks')}>View all <ArrowRight size={14}/></button></div>
        {tasks.slice(0,4).map(t=><button className="task-row" key={t.number} onClick={() => setPage('tasks')}><span className="task-check">{t.state==='Completed'?<Check size={13}/>:<CircleHelp size={13}/>}</span><span className="task-copy"><strong>{t.title}</strong><small>{t.number} · Due {t.due}</small></span><Status value={t.state}/></button>)}
      </section>
    </div>
    <div className="dashboard-grid lower-grid">
      <section className="panel"><div className="panel-heading"><div><div className="eyebrow">QUICK ACTIONS</div><h2>What would you like to do?</h2></div></div><div className="quick-actions">
        <button onClick={createIncident}><span className="quick-icon blue"><AlertCircle size={19}/></span><span><b>Report an incident</b><small>Log an issue or interruption</small></span><ChevronRight size={16}/></button>
        <button onClick={() => setPage('catalog')}><span className="quick-icon violet"><Grid2X2 size={19}/></span><span><b>Browse services</b><small>Explore available services</small></span><ChevronRight size={16}/></button>
        <button onClick={() => setPage('cmdb')}><span className="quick-icon green"><Database size={19}/></span><span><b>View configuration items</b><small>Explore systems and assets</small></span><ChevronRight size={16}/></button>
      </div></section>
      <section className="panel profile-card"><div className="panel-heading"><div><div className="eyebrow">YOUR PROFILE</div><h2>Caller information</h2></div><User size={17}/></div><div className="caller-profile"><div className="avatar-large">PB</div><div><b>Parthiv Binish</b><small>Programmer · Infrastructure Support</small><small><MapPin size={12}/> Hyderabad, Telangana, India</small></div></div><div className="profile-details"><span><Mail size={13}/> {EMAIL}</span><span><BriefcaseBusiness size={13}/> Tata Consultancy Services · Network Operations</span></div><button className="outline-button full" onClick={() => setPage('people')}>View contact details <ArrowUpRight size={14}/></button></section>
    </div>
    <div className="portal-footer"><span>PARTHIV SERVICE PORTAL</span><span>Built around service management · Personal portfolio instance</span><span>© 2026 Parthiv Binish</span></div>
  </div>;
}
function IncidentList({ incidents, openIncident, createIncident }) {
  const [query,setQuery]=useState(''); const [state,setState]=useState('All'); const [priority,setPriority]=useState('All');
  const filtered=incidents.filter(r=>(state==='All'||r.state===state)&&(priority==='All'||r.priority===priority)&&[r.number,r.shortDescription,r.caller,r.assignmentGroup,r.assignedTo,r.ci].join(' ').toLowerCase().includes(query.toLowerCase()));
  return <div className="page"><SectionTitle eyebrow="SERVICE MANAGEMENT / INCIDENTS" title="Incidents" description="Track, investigate and manage service interruptions." action={<button className="primary-button" onClick={createIncident}><Plus size={16}/> New incident</button>}/>
    <div className="list-toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search incidents..."/></div><div className="toolbar-filters"><Filter size={15}/><Select value={state} onChange={setState} options={['All','New','In Progress','On Hold','Resolved','Closed']}/><Select value={priority} onChange={setPriority} options={['All','1 - Critical','2 - High','3 - Moderate','4 - Low']}/></div><span className="result-count">{filtered.length} records</span></div>
    <div className="panel table-panel"><RecordTable columns={[{key:'number',label:'NUMBER',render:r=><span className="record-number">{r.number}</span>},{key:'shortDescription',label:'SHORT DESCRIPTION',render:r=><div className="table-primary"><b>{r.shortDescription}</b><small>{r.ci} · {r.category} / {r.subcategory}</small></div>},{key:'caller',label:'CALLER'},{key:'assignmentGroup',label:'ASSIGNMENT GROUP'},{key:'assignedTo',label:'ASSIGNED TO'},{key:'priority',label:'PRIORITY'},{key:'state',label:'STATE',render:r=><Status value={r.state}/>}]} rows={filtered} onOpen={openIncident} empty="No incidents match your filters."/></div>
    <div className="table-note"><Info size={14}/> Select an incident row to open its full record. New records are saved in this browser.</div>
  </div>;
}
function IncidentForm({ onClose, onSave, nextNumber }) {
  const [form,setForm]=useState({...initialForm}); const [error,setError]=useState('');
  const update=(key,value)=>setForm(p=>({...p,[key]:value}));
  const subcats=CATEGORIES[form.category] || ['General'];
  const submit=e=>{e.preventDefault(); if(!form.shortDescription.trim()){setError('A short description is required.');return;} onSave({...form,number:nextNumber,state:'New',opened:new Date().toLocaleString('en-GB',{hour12:false}),updated:'Just now',source:'Created in portal'});};
  return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}><section className="record-modal"><div className="modal-head"><div><div className="eyebrow">INCIDENT MANAGEMENT / NEW RECORD</div><h2>New incident</h2><p>Capture the details needed to investigate and resolve an issue.</p></div><button className="icon-button" onClick={onClose}><X size={19}/></button></div>
    <form onSubmit={submit}><div className="form-section"><div className="form-section-title"><span>01</span><div><b>Caller & contact details</b><small>Who is reporting this incident?</small></div></div><div className="form-grid">
      <Field label="Caller" required><Select value={form.caller} onChange={v=>update('caller',v)} options={['Parthiv Binish','Other / External caller']}/></Field>
      <Field label="On behalf of"><input value={form.behalfOf} onChange={e=>update('behalfOf',e.target.value)} placeholder="Person or team (optional)"/></Field>
      <Field label="Contact email"><input type="email" value={form.contactEmail} onChange={e=>update('contactEmail',e.target.value)} placeholder="name@example.com"/></Field>
      <Field label="Contact phone"><input value={form.contactPhone} onChange={e=>update('contactPhone',e.target.value)} placeholder="+91 ..."/></Field>
      <Field label="Location"><Select value={form.location} onChange={v=>update('location',v)} options={LOCATIONS}/></Field>
      <Field label="Configuration item (CI)"><Select value={form.ci} onChange={v=>update('ci',v)} options={CIS}/></Field>
    </div></div>
    <div className="form-section"><div className="form-section-title"><span>02</span><div><b>Incident classification</b><small>Classify and assess the impact.</small></div></div><div className="form-grid">
      <Field label="Category" required><Select value={form.category} onChange={v=>{update('category',v);update('subcategory',(CATEGORIES[v]||['General'])[0]);}} options={Object.keys(CATEGORIES)}/></Field>
      <Field label="Subcategory"><Select value={form.subcategory} onChange={v=>update('subcategory',v)} options={subcats}/></Field>
      <Field label="Impact"><Select value={form.impact} onChange={v=>update('impact',v)} options={['1 - High','2 - Medium','3 - Low']}/></Field>
      <Field label="Urgency"><Select value={form.urgency} onChange={v=>update('urgency',v)} options={['1 - High','2 - Medium','3 - Low']}/></Field>
      <Field label="Priority"><Select value={form.priority} onChange={v=>update('priority',v)} options={['1 - Critical','2 - High','3 - Moderate','4 - Low']}/></Field>
    </div></div>
    <div className="form-section"><div className="form-section-title"><span>03</span><div><b>Assignment</b><small>Route the incident to the right team.</small></div></div><div className="form-grid">
      <Field label="Assignment group"><Select value={form.assignmentGroup} onChange={v=>update('assignmentGroup',v)} options={GROUPS}/></Field>
      <Field label="Assigned to"><Select value={form.assignedTo} onChange={v=>update('assignedTo',v)} options={ASSIGNEES}/></Field>
    </div></div>
    <div className="form-section"><div className="form-section-title"><span>04</span><div><b>Description & notes</b><small>Describe the issue and capture context.</small></div></div><div className="form-grid one-col">
      <Field label="Short description" required><input value={form.shortDescription} onChange={e=>update('shortDescription',e.target.value)} placeholder="Briefly describe the incident"/></Field>
      <Field label="Description"><textarea rows="4" value={form.description} onChange={e=>update('description',e.target.value)} placeholder="What happened? Include symptoms, impact and steps already taken."/></Field>
      <Field label="Additional comments"><textarea rows="2" value={form.comments} onChange={e=>update('comments',e.target.value)} placeholder="Comments visible to the requester"/></Field>
      <Field label="Work notes"><textarea rows="2" value={form.workNotes} onChange={e=>update('workNotes',e.target.value)} placeholder="Internal troubleshooting notes"/></Field>
    </div></div>
    {error&&<div className="form-error"><AlertCircle size={15}/>{error}</div>}
    <div className="modal-actions"><button type="button" className="outline-button" onClick={onClose}>Cancel</button><button type="submit" className="primary-button"><Check size={16}/> Submit incident</button></div></form>
  </section></div>;
}
function IncidentDetail({ record, onBack, onUpdate }) {
  const [tab,setTab]=useState('Details'); const [note,setNote]=useState('');
  const change=(key,value)=>onUpdate({...record,[key]:value,updated:'Just now'});
  return <div className="page"><button className="back-link" onClick={onBack}><ArrowLeft size={15}/> Back to incidents</button>
    <div className="record-titlebar"><div><div className="eyebrow">INCIDENT / {record.number}</div><h1>{record.shortDescription}</h1><div className="record-title-meta"><span className="record-number">{record.number}</span><Status value={record.state}/><span>Opened {record.opened}</span></div></div><div className="record-actions"><button className="outline-button" onClick={()=>change('state','In Progress')}>Start work</button><button className="primary-button" onClick={()=>change('state',record.state==='Resolved'?'In Progress':'Resolved')}>{record.state==='Resolved'?'Reopen':'Resolve'} <Check size={15}/></button></div></div>
    <div className="record-tabbar">{['Details','Activity','Related records'].map(t=><button className={tab===t?'selected':''} onClick={()=>setTab(t)} key={t}>{t}</button>)}</div>
    {tab==='Details'&&<div className="detail-layout"><div className="panel detail-panel"><div className="detail-panel-title"><h2>Incident details</h2><span className="readonly-label">RECORD VIEW</span></div><div className="detail-fields">
      {Object.entries({Caller:record.caller,'On behalf of':record.behalfOf,'Contact email':record.contactEmail,'Contact phone':record.contactPhone,Location:record.location,'Configuration item':record.ci,Category:record.category,Subcategory:record.subcategory,Impact:record.impact,Urgency:record.urgency,Priority:record.priority,'Assignment group':record.assignmentGroup,'Assigned to':record.assignedTo,'Short description':record.shortDescription}).map(([k,v])=><div className="detail-field" key={k}><span>{k}</span><b>{v||'—'}</b></div>)}
      <div className="detail-field wide"><span>Description</span><p>{record.description||'No description provided.'}</p></div><div className="detail-field wide"><span>Additional comments</span><p>{record.comments||'No additional comments.'}</p></div><div className="detail-field wide"><span>Work notes</span><p>{record.workNotes||'No work notes recorded.'}</p></div>
    </div></div><aside className="detail-aside"><div className="panel"><h3>Record status</h3><Status value={record.state}/><div className="aside-meta"><span>Opened</span><b>{record.opened}</b><span>Last updated</span><b>{record.updated}</b><span>Source</span><b>{record.source||'Portal'}</b></div></div><div className="panel"><h3>Assignment</h3><div className="assignment-chip"><Users size={15}/>{record.assignmentGroup}</div><p className="aside-assignee"><User size={14}/>{record.assignedTo}</p></div></aside></div>}
    {tab==='Activity'&&<div className="panel activity-panel"><h2>Activity stream</h2><div className="activity-entry"><span className="activity-avatar">PB</span><div><b>Parthiv Binish</b><small>{record.updated}</small><p>Record viewed and updated. Current state: {record.state}.</p></div></div>{record.comments&&<div className="activity-entry"><span className="activity-avatar muted">PB</span><div><b>Additional comments</b><small>Requester visible</small><p>{record.comments}</p></div></div>}{record.workNotes&&<div className="activity-entry"><span className="activity-avatar muted">PB</span><div><b>Work notes</b><small>Internal note</small><p>{record.workNotes}</p></div></div>}<div className="activity-compose"><textarea rows="3" value={note} onChange={e=>setNote(e.target.value)} placeholder="Add an activity note..."/><button className="primary-button" disabled={!note.trim()} onClick={()=>{change('workNotes',[record.workNotes,note].filter(Boolean).join('\\n\\n'));setNote('');}}>Add work note <Send size={14}/></button></div></div>}
    {tab==='Related records'&&<div className="panel related-panel"><h2>Related configuration</h2><p><Database size={16}/> {record.ci}</p><p><Users size={16}/> {record.assignmentGroup}</p><p><User size={16}/> {record.caller}</p></div>}
  </div>;
}
function TasksPage({ tasks, setSaved }) {
  const [filter,setFilter]=useState('All'); const rows=tasks.filter(t=>filter==='All'||t.state===filter);
  const updateTask=(task,state)=>setSaved(p=>({...p,tasks:(p.tasks||demoTasks).map(t=>t.number===task.number?{...t,state}:t)}));
  return <div className="page"><SectionTitle eyebrow="WORKSPACE / TASKS" title="My Tasks" description="Work assigned to you across service operations."/><div className="list-toolbar"><div className="toolbar-filters"><Filter size={15}/><Select value={filter} onChange={setFilter} options={['All','Open','In Progress','Completed']}/></div><span className="result-count">{rows.length} tasks</span></div><div className="task-cards">{rows.map(t=><div className="task-card" key={t.number}><div className="task-card-top"><span className="record-number">{t.number}</span><Status value={t.state}/></div><h3>{t.title}</h3><p>{t.type} · {t.group}</p><div className="task-card-meta"><span><User size={13}/>{t.assignedTo}</span><span><CalendarDays size={13}/>Due {t.due}</span><span><Ticket size={13}/>{t.related}</span></div><div className="task-card-bottom"><span>Priority: <b>{t.priority}</b></span><Select value={t.state} onChange={v=>updateTask(t,v)} options={['Open','In Progress','On Hold','Completed']}/></div></div>)}</div></div>;
}
function CatalogPage({ onRequest }) {
  return <div className="page"><SectionTitle eyebrow="SERVICE MANAGEMENT / CATALOG" title="Service Catalog" description="Explore services and submit a request."/><div className="catalog-intro"><span><Sparkles size={20}/></span><div><b>What can we help you with?</b><p>Choose a service to start a conversation or request work.</p></div></div><div className="catalog-grid">{catalog.map((item,i)=>{const icons=[Monitor,Layers3,Network];const Icon=icons[i]||Wrench;return <article className="catalog-card" key={item.id}><div className="catalog-card-top"><span className="catalog-icon"><Icon size={21}/></span><span className="record-number">{item.id}</span></div><h2>{item.title}</h2><p>{item.description}</p><div className="catalog-card-bottom"><span>CONSULTATION / PROJECT</span><button onClick={()=>onRequest(item.title)}>Request service <ArrowUpRight size={14}/></button></div></article>;})}</div></div>;
}
function RequestsPage({ tasks }) {
  return <div className="page"><SectionTitle eyebrow="WORKSPACE / REQUESTS" title="Service Requests" description="Requests and project enquiries submitted through this personal service portal."/><div className="panel table-panel"><RecordTable columns={[{key:'number',label:'REQUEST'},{key:'title',label:'SHORT DESCRIPTION'},{key:'type',label:'TYPE'},{key:'group',label:'ASSIGNMENT GROUP'},{key:'state',label:'STATE',render:r=><Status value={r.state}/>}]} rows={tasks.filter(t=>t.type.toLowerCase().includes('project')||t.type.toLowerCase().includes('documentation'))} empty="No service requests yet."/></div><div className="table-note"><Info size={14}/> Use the Service Catalog to submit a new request.</div></div>;
}
function CMDBPage() {
  const items=CIS.map((name,i)=>({id:'CI'+String(1001+i),name,type:i<6?'Infrastructure / Monitoring':i===6?'Web application':'Project / Case study',owner:i<6?'Network Operations':'Parthiv Binish',status:i===8||i===9?'Study':'Operational'}));
  const [query,setQuery]=useState('');const rows=items.filter(x=>(x.name+' '+x.type+' '+x.owner).toLowerCase().includes(query.toLowerCase()));
  return <div className="page"><SectionTitle eyebrow="CONFIGURATION / CMDB" title="Configuration Items" description="A catalogue of systems, platforms, tools and project assets."/><div className="list-toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search configuration items..."/></div><span className="result-count">{rows.length} items</span></div><div className="panel table-panel"><RecordTable columns={[{key:'id',label:'CI ID',render:r=><span className="record-number">{r.id}</span>},{key:'name',label:'CONFIGURATION ITEM',render:r=><span className="cell-main">{r.name}</span>},{key:'type',label:'CLASSIFICATION'},{key:'owner',label:'OWNER'},{key:'status',label:'STATUS',render:r=><Status value={r.status}/>}]} rows={rows}/></div><div className="table-note"><Info size={14}/> Configuration items connect operational tools, infrastructure experience and selected portfolio projects.</div></div>;
}
function GroupsPage() {
  const data=[['Network Operations','NOC / TMNA','Monitoring, network health, alerts and service restoration','Parthiv Binish'],['IT Service Desk','Service Management','Incident intake, triage and user support','Service Desk Queue'],['Application Support','Applications','Application issues, enhancements and integrations','Application Support Queue'],['Infrastructure','Infrastructure Operations','Servers, data center and platform availability','Network Operations Queue'],['Web & Development','Engineering','Web applications, APIs and software delivery','Parthiv Binish']];
  return <div className="page"><SectionTitle eyebrow="CONFIGURATION / TEAMS" title="Assignment Groups" description="Support teams and routing queues used across incident and task records."/><div className="group-grid">{data.map((g,i)=><article className="group-card" key={g[0]}><div className="group-card-top"><span className="group-icon"><Users size={19}/></span><span className="record-number">GRP-{String(i+1).padStart(3,'0')}</span></div><h2>{g[0]}</h2><span className="group-dept">{g[1]}</span><p>{g[2]}</p><div className="group-owner"><span className="avatar-small">PB</span><span><small>Group lead / primary contact</small><b>{g[3]}</b></span></div></article>)}</div></div>;
}
function PeoplePage() {
  return <div className="page"><SectionTitle eyebrow="CONFIGURATION / DIRECTORY" title="People & Contacts" description="Contact information and professional details for this service portal."/><div className="people-layout"><div className="panel people-profile"><div className="people-cover"/><div className="people-body"><div className="avatar-xl">PB</div><h2>Parthiv Binish</h2><p>Programmer · Infrastructure Support Engineer</p><div className="people-tags"><span>Network Operations</span><span>Full-stack Development</span></div><div className="people-contact"><a href={'mailto:'+EMAIL}><Mail size={15}/>{EMAIL}<ExternalLink size={13}/></a><a href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><Contact size={15}/>LinkedIn profile<ExternalLink size={13}/></a><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Database size={15}/>GitHub profile<ExternalLink size={13}/></a><span><MapPin size={15}/>Hyderabad, Telangana, India</span></div></div></div><div className="people-side"><section className="panel"><h3>Employment</h3>{experience.map(e=><div className="employment-row" key={e.role}><b>{e.role}</b><span>{e.organisation}</span><small>{e.period}</small></div>)}</section><section className="panel"><h3>Education</h3><b>{education.degree}</b><p>{education.institution}</p><small>{education.period} · {education.university}</small><div className="cert-line"><ShieldCheck size={15}/>{certifications[0]}</div></section></div></div></div>;
}
function ChangesPage() {
  return <div className="page"><SectionTitle eyebrow="SERVICE MANAGEMENT / CHANGE RECORDS" title="Changes" description="Professional milestones, education and selected delivery records."/><div className="panel table-panel"><RecordTable columns={[{key:'id',label:'NUMBER',render:r=><span className="record-number">{r.id}</span>},{key:'title',label:'CHANGE / MILESTONE',render:r=><div className="table-primary"><b>{r.title}</b><small>{r.summary}</small></div>},{key:'organisation',label:'ORGANISATION'},{key:'period',label:'PERIOD'},{key:'type',label:'TYPE'}]} rows={changes}/></div><div className="table-note"><Info size={14}/> Dates and descriptions reflect the supplied portfolio records.</div></div>;
}
function KnowledgePage() {
  const articles=[['Network Operations','Monitoring, alert review, escalation and service restoration in network operations.','OPERATIONS'],['Incident Management','A practical view of incident classification, prioritisation, assignment and resolution.','SERVICE MANAGEMENT'],['Full-stack Development','Selected software projects, application architecture and implementation notes.','ENGINEERING']];
  return <div className="page"><SectionTitle eyebrow="SERVICE MANAGEMENT / KNOWLEDGE" title="Knowledge Base" description="A small library of operational and engineering topics."/><div className="knowledge-grid">{articles.map((a,i)=><article className="knowledge-card" key={a[0]}><div className="knowledge-card-top"><BookOpen size={20}/><span>KB{String(1001+i)}</span></div><h2>{a[0]}</h2><p>{a[1]}</p><span className="knowledge-category">{a[2]}</span></article>)}</div><div className="table-note"><Info size={14}/> Knowledge entries are introductory summaries, not formal operational procedures.</div></div>;
}
function SearchOverlay({ onClose, onNavigate, incidents }) {
  const [query,setQuery]=useState('');
  const results=useMemo(()=>{const all=[...incidents.map(r=>({title:r.shortDescription,sub:r.number+' · Incident',page:'incidents'})),...catalog.map(r=>({title:r.title,sub:r.id+' · Service',page:'catalog'})),...builds.map(r=>({title:r.title,sub:r.id+' · Project',page:'cmdb'})),...experience.map(r=>({title:r.role+' · '+r.organisation,sub:r.period+' · Experience',page:'people'}))];return all.filter(r=>(r.title+' '+r.sub).toLowerCase().includes(query.toLowerCase())).slice(0,9);},[query,incidents]);
  return <div className="search-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}><section className="search-box"><div className="search-box-input"><Search size={19}/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search incidents, services, projects, people..."/><kbd>ESC</kbd><button onClick={onClose}><X size={17}/></button></div><div className="search-box-results">{results.map((r,i)=><button key={i} onClick={()=>{onNavigate(r.page);onClose();}}><span><b>{r.title}</b><small>{r.sub}</small></span><ArrowUpRight size={15}/></button>)}{query&&!results.length&&<p>No matching records.</p>}{!query&&<p>Search across incidents, services, projects and people.</p>}</div><div className="search-box-foot"><span><kbd>↵</kbd> Open result</span><span><kbd>ESC</kbd> Close</span></div></section></div>;
}
const ROUTE_PAGES = {'/':'home','/incidents':'incidents','/tasks':'tasks','/requests':'requests','/cmdb':'cmdb','/groups':'groups','/people':'people','/catalog':'catalog','/builds':'cmdb','/changes':'changes','/knowledge':'knowledge','/skills':'cmdb','/now':'home','/contact':'people','/search':'home'};
export function getMeta(pathname='/') {
  const rawPath=String(pathname).split('?')[0]; const path=(rawPath.length>1&&rawPath.endsWith('/')?rawPath.slice(0,-1):rawPath)||'/';
  const titles={'/':'Parthiv Binish | Service Portal','/incidents':'Incidents | Parthiv Service Portal','/tasks':'My Tasks | Parthiv Service Portal','/requests':'Service Requests | Parthiv Service Portal','/cmdb':'Configuration Items | Parthiv Service Portal','/groups':'Assignment Groups | Parthiv Service Portal','/people':'People & Contacts | Parthiv Service Portal','/catalog':'Service Catalog | Parthiv Service Portal','/builds':'Configuration Items & Projects | Parthiv Service Portal','/changes':'Experience & Changes | Parthiv Service Portal','/knowledge':'Knowledge Base | Parthiv Service Portal','/skills':'Configuration Items | Parthiv Service Portal','/now':'Overview | Parthiv Service Portal','/contact':'People & Contacts | Parthiv Service Portal','/search':'Search | Parthiv Service Portal'};
  return [titles[path]||'Parthiv Binish | Service Portal','A personal IT service portal showcasing incident management, service operations, infrastructure support and software engineering.'];
}
function App({initialPath='/'}) {
  const {saved,setSaved,incidents,tasks}=usePortalData();
  const rawInitialPath=String(initialPath).split('?')[0]; const initialRoute=(rawInitialPath.length>1&&rawInitialPath.endsWith('/')?rawInitialPath.slice(0,-1):rawInitialPath)||'/'; const [page,setPage]=useState(()=>ROUTE_PAGES[initialRoute]||'home'); const [activeIncident,setActiveIncident]=useState(null);
  const [showForm,setShowForm]=useState(false);const [showSearch,setShowSearch]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);const [toast,setToast]=useState('');
  const [notificationOpen,setNotificationOpen]=useState(false);
  const [serviceRequest,setServiceRequest]=useState(null);
  const [requestMessage,setRequestMessage]=useState('');
  useEffect(()=>{const key=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setShowSearch(true);}if(e.key==='Escape'){setShowSearch(false);setShowForm(false);setNotificationOpen(false);}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);},[]);
  const navigate=id=>{setPage(id);setActiveIncident(null);const path=Object.keys(ROUTE_PAGES).find(key=>ROUTE_PAGES[key]===id)||'/';if(typeof window!=='undefined'&&window.location.pathname!==path)window.history.pushState({},'',path);if(typeof window!=='undefined')window.scrollTo({top:0,behavior:'smooth'});};
  useEffect(()=>{const pop=()=>{const raw=window.location.pathname;const path=(raw.length>1&&raw.endsWith('/')?raw.slice(0,-1):raw)||'/';setPage(ROUTE_PAGES[path]||'home');setActiveIncident(null);};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop);},[]);
  const notify=message=>{setToast(message);window.setTimeout(()=>setToast(''),2800);};
  const nextNumber='INC'+String(1001043+incidents.length-demoIncidents.length).padStart(7,'0');
  const createIncident=record=>{setSaved(p=>({...p,incidents:[record,...(p.incidents||demoIncidents)]}));setShowForm(false);setActiveIncident(record);setPage('incidents');notify('Incident '+record.number+' created successfully.');};
  const updateIncident=record=>{setSaved(p=>({...p,incidents:(p.incidents||demoIncidents).map(x=>x.number===record.number?record:x)}));setActiveIncident(record);notify('Incident record updated.');};
  const requestService=title=>{setServiceRequest(title);setRequestMessage('');};
  const submitRequest=()=>{const newTask={number:'REQ'+String(Date.now()).slice(-6),title:serviceRequest+' — service enquiry',type:'Service request',state:'Open',priority:'3 - Moderate',assignedTo:'Parthiv Binish',group:'Web & Development',due:'To be agreed',related:requestMessage||'New service enquiry'};setSaved(p=>({...p,tasks:[newTask,...(p.tasks||demoTasks)]}));setServiceRequest(null);navigate('requests');notify('Service request submitted.');};
  const pageTitles={home:'Overview',incidents:'Incidents',tasks:'My Tasks',requests:'Service Requests',catalog:'Service Catalog',changes:'Changes',knowledge:'Knowledge Base',cmdb:'Configuration Items',groups:'Assignment Groups',people:'People & Contacts'};
  const openIncident=r=>{setActiveIncident(r);setPage('incidents');window.scrollTo({top:0,behavior:'smooth'});};
  let content;
  if(page==='home')content=<Overview incidents={incidents} tasks={tasks} setPage={navigate} openIncident={openIncident} createIncident={()=>setShowForm(true)}/>;
  else if(page==='incidents')content=activeIncident?<IncidentDetail record={activeIncident} onBack={()=>setActiveIncident(null)} onUpdate={updateIncident}/>:<IncidentList incidents={incidents} openIncident={openIncident} createIncident={()=>setShowForm(true)}/>;
  else if(page==='tasks')content=<TasksPage tasks={tasks} setSaved={setSaved}/>;
  else if(page==='requests')content=<RequestsPage tasks={tasks}/>;
  else if(page==='catalog')content=<CatalogPage onRequest={requestService}/>;
  else if(page==='changes')content=<ChangesPage/>;
  else if(page==='knowledge')content=<KnowledgePage/>;
  else if(page==='cmdb')content=<CMDBPage/>;
  else if(page==='groups')content=<GroupsPage/>;
  else if(page==='people')content=<PeoplePage/>;
  else content=<Overview incidents={incidents} tasks={tasks} setPage={navigate} openIncident={openIncident} createIncident={()=>setShowForm(true)}/>;
  return <div className="portal-shell"><TopBar onMenu={()=>setMobileOpen(true)} onSearch={()=>setShowSearch(true)} onCreate={()=>setShowForm(true)} onNotifications={()=>setNotificationOpen(p=>!p)} onProfile={()=>navigate("people")}/><div className="app-body"><Sidebar page={page} setPage={navigate} incidents={incidents} mobileOpen={mobileOpen} closeMobile={()=>setMobileOpen(false)}/><main className="main-area"><div className="breadcrumb"><span>Parthiv</span><ChevronRight size={13}/><b>{activeIncident&&page==="incidents"?activeIncident.number:pageTitles[page]}</b><span className="breadcrumb-right"><span className="online-dot"/> All systems operational</span></div>{content}</main></div>
    {showForm&&<IncidentForm onClose={()=>setShowForm(false)} onSave={createIncident} nextNumber={nextNumber}/>}
    {showSearch&&<SearchOverlay onClose={()=>setShowSearch(false)} onNavigate={navigate} incidents={incidents}/>}
    {serviceRequest&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setServiceRequest(null);}}><section className="request-modal"><div className="modal-head"><div><div className="eyebrow">SERVICE CATALOG / REQUEST</div><h2>{serviceRequest}</h2><p>Tell Parthiv a little about what you need.</p></div><button className="icon-button" onClick={()=>setServiceRequest(null)}><X size={18}/></button></div><Field label="Request details"><textarea rows="5" value={requestMessage} onChange={e=>setRequestMessage(e.target.value)} placeholder="Describe your goals, requirements or questions..."/></Field><div className="modal-actions"><button className="outline-button" onClick={()=>setServiceRequest(null)}>Cancel</button><button className="primary-button" onClick={submitRequest}>Submit request <Send size={15}/></button></div></section></div>}
    {notificationOpen&&<div className="notification-pop"><div><b>Notifications</b><button onClick={()=>setNotificationOpen(false)}><X size={15}/></button></div><p><CheckCircle2 size={15}/> Your personal service portal is operational.</p><p><Info size={15}/> New incidents and requests are stored locally in this browser.</p></div>}
    {toast&&<div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
    <footer className="global-footer"><span>PARTHIV SERVICE PORTAL</span><span>Inspired by enterprise IT service management</span><a href="mailto:parthivbinish2004@gmail.com">Contact support <ArrowUpRight size={12}/></a></footer>
  </div>;
}
export default App;
