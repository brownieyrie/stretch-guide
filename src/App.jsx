import { useEffect, useMemo, useState } from "react";

const starterMenus = [];
const starterDecks = [];

function readStore(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

const formatDuration = (seconds) => {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return min ? (sec ? `${min}分${sec}秒` : `${min}分`) : `${sec}秒`;
};

function App() {
  const [menus, setMenus] = useState(() => readStore("menus", starterMenus));
  const [decks, setDecks] = useState(() => readStore("decks", starterDecks));
  const [settings, setSettings] = useState(() => readStore("settings", { speechRate: 1, volume: 0.7 }));
  const [activeTab, setActiveTab] = useState("decks");
  const [menuDraft, setMenuDraft] = useState(null);
  const [deckDraft, setDeckDraft] = useState(null);
  const [notice, setNotice] = useState("");

  useEffect(() => localStorage.setItem("menus", JSON.stringify(menus)), [menus]);
  useEffect(() => localStorage.setItem("decks", JSON.stringify(decks)), [decks]);
  useEffect(() => localStorage.setItem("settings", JSON.stringify(settings)), [settings]);

  const menuMap = useMemo(() => new Map(menus.map((m) => [m.id, m])), [menus]);
  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const saveMenu = (event) => {
    event.preventDefault();
    const data = {
      ...menuDraft,
      name: menuDraft.name.trim(),
      description: menuDraft.description.trim(),
      interval: Math.max(1, Number(menuDraft.interval) || 1),
      count: Math.max(1, Number(menuDraft.count) || 1),
    };
    if (!data.name) return;
    if (data.id) setMenus((current) => current.map((m) => m.id === data.id ? data : m));
    else setMenus((current) => [...current, { ...data, id: makeId() }]);
    setMenuDraft(null);
    showNotice("メニューを保存しました");
  };

  const deleteMenu = (id) => {
    if (!window.confirm("このメニューを削除しますか？デッキ内からも取り除かれます。")) return;
    setMenus((current) => current.filter((m) => m.id !== id));
    setDecks((current) => current.map((d) => ({ ...d, menuIds: d.menuIds.filter((menuId) => menuId !== id) })));
    showNotice("メニューを削除しました");
  };

  const saveDeck = (event) => {
    event.preventDefault();
    const data = { ...deckDraft, name: deckDraft.name.trim(), menuIds: deckDraft.menuIds };
    if (!data.name) return;
    if (data.id) setDecks((current) => current.map((d) => d.id === data.id ? data : d));
    else setDecks((current) => [...current, { ...data, id: makeId() }]);
    setDeckDraft(null);
    showNotice("デッキを保存しました");
  };

  const deleteDeck = (id) => {
    if (!window.confirm("このデッキを削除しますか？")) return;
    setDecks((current) => current.filter((d) => d.id !== id));
    showNotice("デッキを削除しました");
  };

  const duplicateDeck = (deck) => {
    setDecks((current) => [...current, { ...deck, id: makeId(), name: `${deck.name}（コピー）` }]);
    showNotice("デッキを複製しました");
  };

  const deckSeconds = (deck) => deck.menuIds.reduce((sum, id) => {
    const menu = menuMap.get(id);
    return sum + (menu ? menu.interval * menu.count : 0);
  }, 0);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setActiveTab("decks"); setMenuDraft(null); setDeckDraft(null); }}>
          <span className="brand-mark">S</span>
          <span>stretch<span className="brand-light">guide</span></span>
        </a>
        <span className="topbar-note">音声で、心地よく続ける。</span>
      </header>

      <main className="main-content">
        <section className="welcome">
          <div className="eyebrow">YOUR DAILY MOVEMENT</div>
          <h1>今日の身体に、<br className="mobile-break" />ちょうどいいストレッチ。</h1>
          <p>メニューを組み合わせて、自分だけのストレッチ時間をつくりましょう。</p>
        </section>

        <nav className="tabs" aria-label="メインメニュー">
          <button className={activeTab === "decks" ? "tab active" : "tab"} onClick={() => { setActiveTab("decks"); setDeckDraft(null); setMenuDraft(null); }}>▦ デッキ</button>
          <button className={activeTab === "menus" ? "tab active" : "tab"} onClick={() => { setActiveTab("menus"); setDeckDraft(null); setMenuDraft(null); }}>☷ メニュー管理</button>
          <button className={activeTab === "settings" ? "tab active" : "tab"} onClick={() => { setActiveTab("settings"); setDeckDraft(null); setMenuDraft(null); }}>⚙ 設定</button>
        </nav>

        {notice && <div className="notice" role="status">{notice}</div>}

        {activeTab === "decks" && (
          <section className="section">
            {deckDraft ? (
              <form className="editor-panel" onSubmit={saveDeck}>
                <div className="section-heading"><div><div className="eyebrow">DECK EDITOR</div><h2>{deckDraft.id ? "デッキを編集" : "新しいデッキ"}</h2></div></div>
                <label className="field-label">デッキ名<input autoFocus required maxLength="60" value={deckDraft.name} onChange={(e) => setDeckDraft({ ...deckDraft, name: e.target.value })} placeholder="例：朝の全身ストレッチ" /></label>
                <label className="field-label">メニューを追加</label>
                {menus.length === 0 ? <p className="muted">先にメニューを登録してください。</p> : <div className="menu-picker">{menus.map((menu) => <button type="button" key={menu.id} className="picker-option" onClick={() => setDeckDraft({ ...deckDraft, menuIds: [...deckDraft.menuIds, menu.id] })}>＋ {menu.name}</button>)}</div>}
                <div className="field-label">デッキの順番</div>
                {deckDraft.menuIds.length === 0 ? <p className="muted">まだメニューがありません。</p> : <ol className="ordered-list">{deckDraft.menuIds.map((id, index) => {
                  const menu = menuMap.get(id);
                  return <li key={`${id}-${index}`}><span>{menu?.name ?? "削除されたメニュー"}</span><span className="order-actions"><button type="button" disabled={index === 0} onClick={() => { const next = [...deckDraft.menuIds]; [next[index - 1], next[index]] = [next[index], next[index - 1]]; setDeckDraft({ ...deckDraft, menuIds: next }); }}>↑</button><button type="button" disabled={index === deckDraft.menuIds.length - 1} onClick={() => { const next = [...deckDraft.menuIds]; [next[index + 1], next[index]] = [next[index], next[index + 1]]; setDeckDraft({ ...deckDraft, menuIds: next }); }}>↓</button><button type="button" className="remove-button" onClick={() => setDeckDraft({ ...deckDraft, menuIds: deckDraft.menuIds.filter((_, i) => i !== index) })}>削除</button></span></li>;
                })}</ol>}
                <div className="editor-actions"><button type="button" className="secondary-button" onClick={() => setDeckDraft(null)}>キャンセル</button><button className="primary-button" type="submit">保存する</button></div>
              </form>
            ) : <>
              <div className="section-heading"><div><div className="eyebrow">MY PROGRAMS</div><h2>マイデッキ</h2></div><button className="primary-button" onClick={() => setDeckDraft({ name: "", menuIds: [] })}>＋ デッキを作成</button></div>
              {decks.length === 0 ? <div className="empty-state"><div className="empty-icon">✳</div><h2>最初のデッキを作りましょう</h2><p>登録したストレッチメニューを好きな順番に並べて、オリジナルのデッキを作れます。</p><button className="primary-button" onClick={() => setActiveTab("menus")}>先にメニューを登録する</button></div> :
                <div className="deck-grid">{decks.map((deck) => <article className="deck-card" key={deck.id}><div className="deck-art"><span className="art-orbit orbit-one" /><span className="art-orbit orbit-two" /><span className="art-leaf">✳</span></div><div className="deck-card-body"><div className="deck-meta"><span>{deck.menuIds.length} メニュー</span><span className="meta-dot">·</span><span>約 {formatDuration(deckSeconds(deck))}</span></div><h3>{deck.name}</h3><div className="deck-preview">{deck.menuIds.map((id, i) => <span key={i}>{menuMap.get(id)?.name ?? "（未登録）"}</span>)}</div><div className="card-actions"><button className="secondary-button" onClick={() => setDeckDraft({ ...deck, menuIds: [...deck.menuIds] })}>編集</button><button className="secondary-button" onClick={() => duplicateDeck(deck)}>複製</button><button className="text-button danger" onClick={() => deleteDeck(deck.id)}>削除</button></div></div></article>)}</div>}
            </>}
          </section>
        )}

        {activeTab === "menus" && (
          <section className="section">
            {menuDraft ? <form className="editor-panel" onSubmit={saveMenu}><div className="section-heading"><div><div className="eyebrow">MENU EDITOR</div><h2>{menuDraft.id ? "メニューを編集" : "新しいメニュー"}</h2></div></div>
              <label className="field-label">メニュー名<input autoFocus required maxLength="60" value={menuDraft.name} onChange={(e) => setMenuDraft({ ...menuDraft, name: e.target.value })} placeholder="例：もも裏のストレッチ" /></label>
              <label className="field-label">説明<textarea rows="3" maxLength="240" value={menuDraft.description} onChange={(e) => setMenuDraft({ ...menuDraft, description: e.target.value })} placeholder="動き方や姿勢のポイントなど" /></label>
              <div className="number-fields"><label className="field-label">間隔（秒）<input type="number" min="1" max="3600" required value={menuDraft.interval} onChange={(e) => setMenuDraft({ ...menuDraft, interval: e.target.value })} /></label><label className="field-label">回数<input type="number" min="1" max="999" required value={menuDraft.count} onChange={(e) => setMenuDraft({ ...menuDraft, count: e.target.value })} /></label></div>
              <p className="duration-hint">目安時間：{formatDuration((Number(menuDraft.interval) || 0) * (Number(menuDraft.count) || 0))}</p>
              <div className="editor-actions"><button type="button" className="secondary-button" onClick={() => setMenuDraft(null)}>キャンセル</button><button className="primary-button" type="submit">保存する</button></div>
            </form> : <>
              <div className="section-heading"><div><div className="eyebrow">MENU LIBRARY</div><h2>メニュー管理</h2></div><button className="primary-button" onClick={() => setMenuDraft({ name: "", description: "", interval: 30, count: 2 })}>＋ メニューを追加</button></div>
              {menus.length === 0 ? <div className="empty-state"><div className="empty-icon">☷</div><h2>メニューを登録しましょう</h2><p>ストレッチだけでなく、休憩や水分補給もメニューとして登録できます。</p><button className="primary-button" onClick={() => setMenuDraft({ name: "", description: "", interval: 30, count: 2 })}>最初のメニューを作る</button></div> :
                <div className="menu-list">{menus.map((menu) => <article className="menu-row" key={menu.id}><div className="menu-row-main"><h3>{menu.name}</h3><p>{menu.description || "説明はありません"}</p><div className="deck-meta"><span>{menu.interval} 秒間隔</span><span className="meta-dot">·</span><span>{menu.count} 回</span><span className="meta-dot">·</span><strong>{formatDuration(menu.interval * menu.count)}</strong></div></div><div className="card-actions"><button className="secondary-button" onClick={() => setMenuDraft({ ...menu })}>編集</button><button className="text-button danger" onClick={() => deleteMenu(menu.id)}>削除</button></div></article>)}</div>}
            </>}
          </section>
        )}

        {activeTab === "settings" && <section className="section"><div className="section-heading"><div><div className="eyebrow">PREFERENCES</div><h2>設定</h2></div></div><div className="editor-panel settings-panel"><label className="field-label">読み上げ速度 <strong>{Number(settings.speechRate).toFixed(1)} 倍</strong><input type="range" min="0.7" max="1.4" step="0.1" value={settings.speechRate} onChange={(e) => setSettings({ ...settings, speechRate: Number(e.target.value) })} /></label><label className="field-label">カウント音の音量 <strong>{Math.round(settings.volume * 100)}%</strong><input type="range" min="0" max="1" step="0.05" value={settings.volume} onChange={(e) => setSettings({ ...settings, volume: Number(e.target.value) })} /></label><p className="muted">設定はこの端末のブラウザに自動保存されます。</p></div></section>}
      </main>
      <footer className="footer">STRETCH GUIDE <span>·</span> MOVE AT YOUR OWN PACE</footer>
    </div>
  );
}

export default App;
