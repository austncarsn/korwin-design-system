import { useState } from 'react';
import type { CSSProperties, FormEvent, ReactNode } from 'react';
import { palette, foundations, themes, themeVariables, exportCss, contrast, textPairs } from './tokens.mjs';
import './styles.css';

type Mode = 'light' | 'dark';
type Variant = 'primary' | 'secondary' | 'outline';

function Button({ children, variant = 'outline', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" {...props} className={'btn btn-' + variant}>{children}</button>;
}
function Section({ number, title, intro, children }: { number: string; title: string; intro: string; children: ReactNode }) {
  return <section className="section" aria-label={title}>
    <div className="section-heading"><div><p className="eyebrow">{number} / {title}</p><h2>{title}</h2></div><p>{intro}</p></div>
    {children}
  </section>;
}

export default function Korwin() {
  const [mode, setMode] = useState<Mode>('light');
  const [notice, setNotice] = useState('');
  const [email, setEmail] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'invalid' | 'success'>('idle');
  const semantic = themes[mode];

  async function copy(value: string, name: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice('Copied ' + name + '.');
    } catch {
      setNotice('Clipboard unavailable. Select the visible hex value or use Download CSS.');
    }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([exportCss()], { type: 'text/css' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'korwin-3.tokens.css';
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('Token export requested.');
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = event.currentTarget.checkValidity() && email.trim() !== '';
    setFormStatus(valid ? 'success' : 'invalid');
  }

  return <div className="korwin" data-theme={mode} style={themeVariables(mode) as CSSProperties}>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap topbar">
      <a className="mark" href="./">KORWIN<span aria-hidden="true">.</span></a>
      <div className="top-actions">
        <a href="?version=2">Version 2 archive</a>
        <Button aria-pressed={mode === 'dark'} onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>{mode === 'light' ? 'Dark theme' : 'Light theme'}</Button>
      </div>
    </div></header>
    <main className="wrap" id="main">
      <div className="hero">
        <div><p className="eyebrow">Design system / 03 / Alpha</p><h1>Korwin.</h1><p className="intro">Expressive foundations for clear, functional interfaces. Built to be used, not merely admired.</p>
          <div className="actions"><Button variant="primary" onClick={download}>Download tokens</Button><Button variant="secondary" onClick={() => copy(exportCss(), 'CSS tokens')}>Copy CSS</Button></div>
          <p className="status mono" role="status">{notice}</p>
        </div>
        <div className="court" aria-hidden="true"><div className="court-inner"><span /></div></div>
      </div>
      <Section number="01" title="Color" intro="Seven distinctive brand colors and white, with independent semantic roles. Select any swatch to copy its hex value.">
        <div className="swatches">{Object.entries(palette).map(([name, value]) => <button className="swatch" key={name} onClick={() => copy(value, value)} aria-label={'Copy ' + name + ' ' + value}>
          <span className="swatch-color" style={{ background: value }} /><span className="swatch-info"><strong>{name.replaceAll('-', ' ')}</strong><span className="mono">{value}</span></span>
        </button>)}</div>
      </Section>
      <Section number="02" title="Typography" intro="Expressive display, readable interface text and precise technical annotations.">
        <div className="specimens">
          <div className="specimen"><p className="eyebrow">Bricolage Grotesque / Display</p><p className="display-sample">Form meets function.</p></div>
          <div className="specimen"><p className="eyebrow">Teachers / Interface</p><p className="body-sample">Make the complex feel remarkably simple.</p><p className="mono muted">JetBrains Mono / 12px / Technical</p></div>
        </div>
      </Section>
      <Section number="03" title="Components" intro="Working native controls with visible focus, feedback and reduced-motion support. This is the initial component set.">
        <div className="panel-grid">
          <div className="panel"><h3>Buttons</h3><div className="actions">
            <Button variant="primary" onClick={() => setNotice('Primary action selected.')}>Primary</Button>
            <Button variant="secondary" onClick={() => setNotice('Secondary action selected.')}>Secondary</Button>
            <Button onClick={() => setNotice('Outline action selected.')}>Outline</Button><Button disabled>Disabled</Button>
          </div><p className="status mono" aria-hidden="true">{notice}</p></div>
          <form className="panel" onSubmit={submit} noValidate>
            <h3>Form field</h3><div className="field">
              <label htmlFor="demo-email">Email address</label>
              <input id="demo-email" name="email" type="email" autoComplete="off" placeholder="name@example.com" required value={email} aria-invalid={formStatus === 'invalid'} aria-describedby="form-message" onChange={e => { setEmail(e.target.value); setFormStatus('idle'); }} />
              <p id="form-message" className={formStatus === 'invalid' ? 'error' : formStatus === 'success' ? 'success' : 'muted'} role="status">{formStatus === 'invalid' ? 'Enter a valid email address.' : formStatus === 'success' ? 'Valid email. Nothing was sent.' : 'Demonstration only. No data is collected.'}</p>
            </div><Button variant="primary" type="submit">Validate</Button>
          </form>
        </div>
      </Section>
      <Section number="04" title="Contrast" intro="Calculated WCAG contrast ratios for selected semantic text pairs in the active theme. AA for normal text requires 4.5:1; this is not a full accessibility audit.">
        <div className="table-scroll" tabIndex={0} aria-label="Contrast results"><table>
          <thead><tr><th scope="col">Token pair</th><th scope="col">Colors</th><th scope="col">Ratio</th><th scope="col">AA text</th></tr></thead>
          <tbody>{textPairs.map(([fg, bg]) => { const a = semantic[fg as keyof typeof semantic], b = semantic[bg as keyof typeof semantic], ratio = contrast(a, b); return <tr key={fg + bg}><td className="mono">{fg} / {bg}</td><td><span className="pair" aria-label={a + ' on ' + b}><span style={{ background: a }} /><span style={{ background: b }} /></span></td><td className="mono">{ratio.toFixed(2)}:1</td><td>{ratio >= 4.5 ? 'Pass' : 'Fail'}</td></tr>; })}</tbody>
        </table></div>
      </Section>
      <Section number="05" title="Rhythm" intro="A four-pixel spacing scale, restrained corner radii and short, purposeful transitions.">
        <div className="panel space-demo">{Object.entries(foundations).filter(([name]) => name.startsWith('space-')).map(([name, value]) => <div className="space-row" key={name}><code className="mono">{value}</code><span className="space-bar" style={{ width: value }} aria-hidden="true" /><span className="mono muted">{name}</span></div>)}</div>
      </Section>
      <footer><span>Korwin 3.0 alpha / Austin Carson</span><a href="https://github.com/austncarsn/korwin-design-system">Source code</a></footer>
    </main>
  </div>;
}
