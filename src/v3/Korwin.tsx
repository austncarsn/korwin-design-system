import { useState } from 'react';
import type { ButtonHTMLAttributes, CSSProperties, FormEvent, ReactNode } from 'react';
import { palette, foundations, themes, themeVariables, exportCss, contrast, textPairs, paletteGroups, swatchContrast } from './tokens.mjs';
import './styles.css';

type Mode = 'light' | 'dark';
type Variant = 'primary' | 'secondary' | 'outline';

function Button({ children, variant = 'outline', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type="button" {...props} className={'btn btn-' + variant}>{children}</button>;
}
function Section({ id, number, title, intro, children }: { id?: string; number: string; title: string; intro: string; children: ReactNode }) {
  return <section className="section" id={id} aria-label={title}>
    <div className="section-heading"><div><p className="eyebrow">{number} / {title}</p><h2>{title}</h2></div><p>{intro}</p></div>
    {children}
  </section>;
}

export default function Korwyn() {
  const [mode, setMode] = useState<Mode>('light');
  const [notice, setNotice] = useState('');
  const [buttonNotice, setButtonNotice] = useState('');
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
    a.href = url; a.download = 'korwyn-3.tokens.css';
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('Token export requested.');
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = event.currentTarget.checkValidity() && email.trim() !== '';
    setFormStatus(valid ? 'success' : 'invalid');
  }

  return <div className="korwyn" data-theme={mode} style={themeVariables(mode) as CSSProperties}>
    <a className="skip" href="#main">Skip to content</a>
    <header><div className="wrap topbar">
      <a className="mark" href="./">KORWYN<span aria-hidden="true">.</span></a>
      <div className="top-actions">
        <a href="?version=2">Version 2 archive</a>
        <Button aria-pressed={mode === 'dark'} onClick={() => setMode(mode === 'light' ? 'dark' : 'light')}>{mode === 'light' ? 'Dark theme' : 'Light theme'}</Button>
      </div>
    </div></header>
    <main className="wrap" id="main" tabIndex={-1}>
      <section className="hero" data-theme="light" style={themeVariables('light') as CSSProperties} aria-labelledby="hero-title">
        <div className="specimen-header">
          <p className="eyebrow"><span className="status-dot" aria-hidden="true" />Korwyn / Design system / 03</p>
          <span className="eyebrow">Fig. 01 / MT / 26</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Foundation study / 3.0 alpha</p>
            <h1 id="hero-title">Form meets function.</h1>
            <p className="intro">Expressive foundations for clear, functional interfaces. A design system governed by rules, not decoration.</p>
          </div>
          <div className="court-stack">
            <div className="court" aria-hidden="true">
              <svg viewBox="0 0 320 176" className="court-drawing">
                <g fill="none" stroke="currentColor" style={{ strokeWidth: 'var(--stroke)' }}>
                  <rect x="12" y="12" width="296" height="152" vectorEffect="non-scaling-stroke" />
                  <path d="M12 32H308 M12 144H308 M160 12V164 M84 32V144 M236 32V144 M84 88H236" vectorEffect="non-scaling-stroke" />
                </g>
                <circle className="court-ball" cx="118" cy="60" r="7" fill="var(--color-pastel-yellow)" />
              </svg>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary explore-link" href="#color">Explore system</a>
              <a className="btn btn-secondary components-link" href="#components">View components</a>
            </div>
          </div>
        </div>
      </section>
      <Section id="color" number="01" title="Color" intro="Three semantic groups. Each swatch reports the higher contrast against Ink or Powder white. Select a swatch to copy its hex value.">
        <div className="palette-groups">{paletteGroups.map(group => <section className="palette-group" key={group.title} aria-label={group.title}>
          <h3 className="metadata group-title">{group.title}</h3>
          <div className="swatches">{group.keys.map(name => {
            const value = palette[name as keyof typeof palette];
            const pair = swatchContrast(value);
            // Round down for display so a near-threshold ratio never looks higher.
            const ratioLabel = (Math.floor(pair.ratio * 100) / 100).toFixed(2) + ':1';
            const isMicro = name === 'signal-red';
            const badge = <span className="contrast-label metadata" style={isMicro ? undefined : { color: pair.foreground }}>{pair.passes ? 'AA' : 'Below AA'} {ratioLabel}<span>vs {pair.name}</span></span>;
            return <button type="button" className={'swatch' + (isMicro ? ' swatch-micro' : '')} key={name}
              onClick={() => copy(value, value)}
              aria-label={'Copy ' + name + ' ' + value + '. ' + (pair.passes ? 'AA' : 'Below AA') + ' ' + ratioLabel + ' against ' + pair.name}>
              <span className="swatch-color" style={isMicro ? undefined : { background: value }}>
                {isMicro && <span className="micro-chip" style={{ background: value }} aria-hidden="true" />}
                {badge}
              </span>
              <span className="swatch-info metadata"><span>{name.replaceAll('-', ' ')}</span><span className="muted">{value}</span></span>
            </button>;
          })}</div>
        </section>)}</div>
        <div className="actions color-actions"><Button variant="primary" onClick={download}>Download tokens</Button><Button variant="secondary" onClick={() => copy(exportCss(), 'CSS tokens')}>Copy CSS</Button></div>
        <p className="status mono" role="status">{notice}</p>
      </Section>
      <Section number="02" title="Typography" intro="An original architectural display face, expressive section headings, readable interface text and precise technical annotations.">
        <div className="specimens">
          <div className="specimen"><p className="eyebrow">Korwyn Court Display / Regular</p><p className="display-sample">Form meets function.</p></div>
          <div className="specimen"><p className="eyebrow">Teachers / Interface</p><p className="body-sample">Make the complex feel remarkably simple.</p><p className="mono muted">Bricolage Grotesque / Section headings<br />JetBrains Mono / 12px / Technical</p></div>
        </div>
        <div className="panel glyph-panel"><p className="eyebrow">Court Display / 01 / Glyph inventory</p><p className="glyph-line">ABCDEFGHIJKLM</p><p className="glyph-line">NOPQRSTUVWXYZ</p><p className="glyph-line">0123456789 .,:-/&amp;!?</p><p className="mono muted">Regular / 1000 UPM / 700 cap height / uppercase display</p></div>
      </Section>
      <Section id="components" number="03" title="Components" intro="Working native controls with visible focus, feedback and reduced-motion support. This is the initial component set.">
        <div className="panel-grid">
          <div className="panel"><h3>Buttons</h3><div className="actions">
            <Button variant="primary" onClick={() => setButtonNotice('Primary action selected.')}>Primary</Button>
            <Button variant="secondary" onClick={() => setButtonNotice('Secondary action selected.')}>Secondary</Button>
            <Button onClick={() => setButtonNotice('Outline action selected.')}>Outline</Button><Button disabled>Disabled</Button>
          </div><p className="status mono" role="status">{buttonNotice}</p></div>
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
      <Section number="05" title="Rhythm" intro="A four-pixel spacing scale, 2px architectural corners, a 1px structural stroke and short, purposeful transitions.">
        <div className="panel space-demo">{Object.entries(foundations).filter(([name]) => name.startsWith('space-')).map(([name, value]) => <div className="space-row" key={name}><code className="mono">{value}</code><span className="space-bar" style={{ width: value }} aria-hidden="true" /><span className="mono muted">{name}</span></div>)}</div>
      </Section>
      <footer className="metadata"><span>Korwyn 3.0 alpha / Austin Carson</span><a href="https://github.com/austncarsn/korwin-design-system">Source code</a></footer>
    </main>
  </div>;
}
