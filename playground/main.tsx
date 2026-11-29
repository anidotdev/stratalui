import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Accordion,
  AsciiRain,
  AsciiSpinner,
  Button,
  ButtonGroup,
  CommandList,
  CommandPalette,
  Composer,
  DropdownChip,
  GlitchText,
  MenuItem,
  Modal,
  Popover,
  StatCard,
  Tabs,
  TerminalWindow,
  openCommandPalette,
  openDialog,
  toast,
} from '@anidotdev/stratalui';
import '@anidotdev/stratalui/tokens/index.css';
import '@anidotdev/stratalui/tokens/animations.css';

function App() {
  const [count, setCount] = useState(3);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openCommandPalette('pg-palette');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="container" style={{ display: 'grid', gap: 36, paddingBlock: 32 }}>
      <header className="stack">
        <span className="eyebrow">stratalui playground</span>
        <h1 className="h1">the library, on its own</h1>
        <p className="lead">Every control below comes from stratalui. No site code, no site styles.</p>
      </header>

      <section className="stack">
        <h2 className="h2">Button states</h2>
        <div className="row">
          <Button variant="primary" onClick={() => toast('primary clicked', 'from the playground')}>primary</Button>
          <Button variant="secondary" onClick={() => toast('secondary clicked')}>secondary</Button>
          <Button variant="ghost" onClick={() => toast('ghost clicked')}>ghost</Button>
          <Button variant="inverted" onClick={() => toast('inverted clicked')}>inverted</Button>
          <Button size="sm">small</Button>
          <Button size="lg">large</Button>
          <Button loading>loading</Button>
          <Button disabled>disabled</Button>
          <Button icon="plus" iconOnly ariaLabel="add item" />
          <Button count={count} onClick={() => setCount((value) => value + 1)}>with count</Button>
          <Button href="#" iconAfter="arrow-right">link</Button>
        </div>
        <div className="row">
          <ButtonGroup variant="attached" label="attached buttons">
            <Button>one</Button><Button>two</Button><Button>three</Button>
          </ButtonGroup>
          <ButtonGroup variant="segmented" label="segmented buttons">
            <Button>left</Button><Button>right</Button>
          </ButtonGroup>
          <ButtonGroup variant="pair" label="paired buttons">
            <Button variant="ghost">cancel</Button><Button variant="primary">save</Button>
          </ButtonGroup>
        </div>
      </section>

      <section className="stack">
        <h2 className="h2">Dialogs</h2>
        <div className="row">
          <Button variant="primary" onClick={() => openDialog('pg-modal')}>open modal</Button>
          <Button onClick={() => openCommandPalette('pg-palette')}>open command palette</Button>
          <span className="mono-label">or press ⌘K / Ctrl+K</span>
        </div>
        <Modal id="pg-modal" title="A library-owned dialog" note="Opened through openDialog, no site script.">
          <p>Native dialog behaviour and registration live in the library hook.</p>
        </Modal>
        <CommandPalette id="pg-palette" placeholder="pick a command...">
          <div className="palette-group">
            <div className="menu-label">playground</div>
            <MenuItem icon="layers" label="show a toast" keywords={['alert', 'notification']} href="#cmd-toast" />
            <MenuItem icon="code" label="open the modal" keywords="dialog" href="#cmd-modal" />
            <MenuItem icon="book" label="focus the composer" keywords="input" href="#cmd-composer" />
          </div>
          <div className="palette-group">
            <div className="menu-label">navigation</div>
            <MenuItem icon="arrow-right" label="go to buttons" keywords="jump controls" href="#cmd-buttons" />
            <MenuItem icon="arrow-right" label="go to cards" keywords="jump metrics" href="#cmd-cards" />
          </div>
          <div className="palette-group">
            <div className="menu-label">help</div>
            <MenuItem icon="paper" label="read the readme" keywords="docs" href="#cmd-readme" />
          </div>
        </CommandPalette>
      </section>

      <section className="stack">
        <h2 className="h2">Tabs &amp; accordion</h2>
        <Tabs tabs={[{ id: 'overview', label: 'overview' }, { id: 'detail', label: 'detail' }]}>
          <div role="tabpanel" data-tab-panel="overview"><p>First panel, owned by Tabs.</p></div>
          <div role="tabpanel" data-tab-panel="detail"><p>Second panel, arrow keys work too.</p></div>
        </Tabs>
        <Accordion items={[
          { question: 'Where does this markup live?', answer: 'In the library, with its own CSS.' },
          { question: 'Does it work without the site?', answer: 'Yes — this page is the proof.' },
        ]} open={0} />
      </section>

      <section className="stack">
        <h2 className="h2">Popover / menu</h2>
        <div className="row">
          <Popover label="actions" trigger={<DropdownChip label="actions" icon="settings" />}>
            <div className="menu" role="group">
              <div className="menu-label">actions</div>
              <MenuItem icon="copy" label="copy" kbd="⌘C" href="#" />
              <MenuItem icon="link" label="copy link" href="#" />
              <MenuItem icon="settings" label="settings" href="#" />
            </div>
          </Popover>
          <Popover align="end" label="more" trigger={<DropdownChip label="more" icon="more" />}>
            <div className="menu" role="group"><MenuItem icon="logout" label="sign out" href="#" /></div>
          </Popover>
        </div>
      </section>

      <section className="stack">
        <h2 className="h2">Toast &amp; composer</h2>
        <Button onClick={() => toast('toast fired', 'the #toast-region is created automatically')}>fire toast</Button>
        <Composer id="pg-composer" />
      </section>

      <section className="stack">
        <h2 className="h2">Cards &amp; terminal</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          <StatCard label="requests" value="1" decimal="24" delta="+18%" series={[3, 5, 4, 8, 6, 9, 7, 11]} note="sample series" />
          <StatCard label="latency" value="42" delta="ms" series={[9, 8, 7, 7, 6, 5, 5, 4]} note="ms per request" />
        </div>
        <TerminalWindow prompt="~/playground" title="session" withArt={false}>
          <CommandList items={[
            { command: 'npm run dev', description: 'start this page' },
            { command: 'npm run typecheck', description: 'check the library' },
            { command: 'npm run build', description: 'build the playground' },
          ]} />
        </TerminalWindow>
      </section>

      <section className="stack">
        <h2 className="h2">ASCII</h2>
        <div className="row">
          <GlitchText text="stratalui" />
          <AsciiSpinner label="loading example" />
          <AsciiSpinner label="signal spinner" signal size="lg" />
        </div>
        <AsciiRain count={20} height={120} />
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
