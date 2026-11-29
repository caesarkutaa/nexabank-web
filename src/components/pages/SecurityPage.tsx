'use client';
import Link from 'next/link';
import { ShieldCheck, Lock, KeyRound, Eye, Smartphone, AlertTriangle } from 'lucide-react';
import { useSiteConfig } from '../../app/hooks/Usesiteconfig';

export default function SecurityPage() {
  const { config } = useSiteConfig();
  const bankName = config?.bankName || 'Securesphere';

  // Same logo logic as the other pages: Cloudinary URLs are absolute, so only
  // prefix the API base when the stored URL is a relative path.
  const API_BASE = process.env.NEXT_PUBLIC_API_URL?.replace('/api/v1', '') ?? 'http://localhost:3001';
  const logoUrl = config?.logoUrl
    ? (/^https?:\/\//i.test(config.logoUrl) ? config.logoUrl : `${API_BASE}${config.logoUrl}`)
    : null;

  // The six protection cards shown in the grid. Edit the text freely.
  const pillars = [
    { icon: Lock,        color: '#34d399', title: 'Encryption everywhere',  desc: 'Data is encrypted in transit with TLS and at rest with AES-256, so your information is unreadable if intercepted.' },
    { icon: KeyRound,    color: '#f59e0b', title: 'Transaction PIN',        desc: 'Every transfer, withdrawal and card action needs your personal PIN on top of your password.' },
    { icon: Smartphone,  color: '#60a5fa', title: 'Two-factor verification',desc: 'One-time codes protect sign-in and password resets, so a stolen password alone is not enough.' },
    { icon: Eye,         color: '#a78bfa', title: '24/7 monitoring',        desc: 'Every session and transaction is monitored for unusual activity, and suspicious attempts are flagged or blocked.' },
    { icon: ShieldCheck, color: '#34d399', title: 'Admin-reviewed activity',desc: 'Sensitive operations such as investment orders and large transfers go through an approval workflow with a full audit log.' },
    { icon: AlertTriangle, color: '#f87171', title: 'Fraud protection',     desc: 'Rate limiting and device checks block brute-force attacks and repeated failed sign-ins.' },
  ];

  // Practical tips for customers.
  const tips = [
    `${bankName} will never ask for your PIN, password or one-time code by phone, email or chat.`,
    'Use a long, unique password that you do not reuse on other sites.',
    'Check that the address bar shows our real domain before you sign in.',
    'Sign out on shared or public devices, and keep your phone and browser up to date.',
    'Review your transactions often and report anything you do not recognise straight away.',
  ];

  return (
    <div style={{ minHeight:'100vh', background:'#060810', color:'#e2e8f0', fontFamily:"'Inter',system-ui,sans-serif" }}>
      {/* ── Navbar (logo falls back to the first letter if none is uploaded) ── */}
      <nav style={{ position:'sticky', top:0, zIndex:50, background:'rgba(6,8,16,.94)', backdropFilter:'blur(24px)', borderBottom:'1px solid rgba(245,158,11,.1)', padding:'14px 24px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
        <Link href="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', minWidth:0 }}>
          {logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt={bankName} style={{ height:34, width:'auto', maxWidth:110, flexShrink:0, objectFit:'contain' }}
              onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
          ) : (
            <div style={{ width:34, height:34, borderRadius:9, background:'linear-gradient(135deg,#f59e0b,#d97706)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16, fontWeight:900, color:'#060810', flexShrink:0 }}>{bankName[0]}</div>
          )}
          <span style={{ fontSize:18, fontWeight:800, color:'#fff', letterSpacing:'-.3px', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{bankName}</span>
        </Link>
        <Link href="/register" style={{ background:'linear-gradient(135deg,#f59e0b,#d97706)', color:'#060810', borderRadius:10, padding:'9px 20px', fontSize:13, fontWeight:700, textDecoration:'none', whiteSpace:'nowrap', flexShrink:0 }}>Open Account</Link>
      </nav>

      <div style={{ maxWidth:900, margin:'0 auto', padding:'64px 24px' }}>
        {/* ── Hero ── */}
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div style={{ width:72, height:72, borderRadius:18, background:'rgba(245,158,11,.1)', border:'1px solid rgba(245,158,11,.25)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
            <ShieldCheck size={34} color="#f59e0b" />
          </div>
          <div style={{ fontSize:12, color:'#f59e0b', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', marginBottom:12 }}>Security</div>
          <h1 style={{ fontSize:'clamp(28px,4vw,44px)', fontWeight:900, color:'#fff', letterSpacing:'-1.5px', marginBottom:14 }}>Your money and data, protected</h1>
          <p style={{ fontSize:15, color:'rgba(255,255,255,.45)', fontWeight:300, maxWidth:560, margin:'0 auto', lineHeight:1.7 }}>
            {bankName} is built security-first. Here is how we protect your account, and what you can do to keep it safe.
          </p>
        </div>

        {/* ── Protection pillars (responsive grid) ── */}
        <h2 style={{ fontSize:20, fontWeight:700, color:'#fff', marginBottom:16 }}>How we protect you</h2>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:14, marginBottom:48 }}>
          {pillars.map(({ icon: Icon, color, title, desc }) => (
            <div key={title} style={{ background:'rgba(255,255,255,.03)', border:'1px solid rgba(255,255,255,.07)', borderRadius:14, padding:'20px' }}>
              <div style={{ width:40, height:40, borderRadius:10, background:`${color}18`, border:`1px solid ${color}33`, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:14 }}>
                <Icon size={18} color={color} />
              </div>
              <div style={{ fontSize:14, fontWeight:700, color:'#fff', marginBottom:6 }}>{title}</div>
              <div style={{ fontSize:13, color:'rgba(255,255,255,.45)', lineHeight:1.65, fontWeight:300 }}>{desc}</div>
            </div>
          ))}
        </div>

        {/* ── Customer tips ── */}
        <h2 style={{ fontSize:20, fontWeight:700, color:'#fff', marginBottom:16 }}>Keep your account safe</h2>
        <div style={{ background:'rgba(52,211,153,.05)', border:'1px solid rgba(52,211,153,.15)', borderRadius:14, padding:'20px 22px', marginBottom:40 }}>
          {tips.map(t => (
            <div key={t} style={{ display:'flex', alignItems:'flex-start', gap:10, marginBottom:12 }}>
              <div style={{ width:6, height:6, borderRadius:'50%', background:'#34d399', flexShrink:0, marginTop:8 }} />
              <span style={{ fontSize:14, color:'rgba(255,255,255,.55)', lineHeight:1.7, fontWeight:300 }}>{t}</span>
            </div>
          ))}
        </div>

        {/* ── Report a problem ── */}
        <div style={{ background:'rgba(245,158,11,.07)', border:'1px solid rgba(245,158,11,.2)', borderRadius:14, padding:'18px 22px', fontSize:14, color:'rgba(245,158,11,.85)', lineHeight:1.7 }}>
          <strong style={{ color:'#f59e0b' }}>See something suspicious?</strong> Contact us immediately at{' '}
          <a href={`mailto:security@${bankName.toLowerCase()}.com`} style={{ color:'#f59e0b' }}>security@{bankName.toLowerCase()}.com</a>
          {' '}or through our <Link href="/contact" style={{ color:'#f59e0b' }}>contact page</Link>.
        </div>
      </div>

      {/* ── Footer ── */}
      <footer style={{ borderTop:'1px solid rgba(255,255,255,.05)', padding:'24px 32px', textAlign:'center', fontSize:12, color:'rgba(255,255,255,.2)', fontWeight:300 }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:20, flexWrap:'wrap', marginBottom:8 }}>
          {[['Privacy Policy','/privacy'],['Terms of Service','/terms'],['Cookie Policy','/cookies'],['FDIC Notice','/fdic'],['Security','/security'],['Contact','/contact']].map(([l,h]) => (
            <Link key={l} href={h} style={{ color:'rgba(255,255,255,.3)', textDecoration:'none', fontSize:12 }}>{l}</Link>
          ))}
        </div>
        {bankName}, N.A. · Member FDIC · © {new Date().getFullYear()}
      </footer>
    </div>
  );
}