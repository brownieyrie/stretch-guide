import { useState } from "react";

const sampleDecks = [
  {
    id: "deck-001",
    name: "腰痛改善ストレッチ",
    description: "骨盤まわりをゆっくり動かす基本メニュー",
    minutes: 12,
    items: 5,
  },
  {
    id: "deck-002",
    name: "朝の全身ストレッチ",
    description: "一日の始まりに身体を気持ちよく伸ばす",
    minutes: 8,
    items: 4,
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("decks");

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setActiveTab("decks")}>
          <span className="brand-mark">S</span>
          <span>stretch<span className="brand-light">guide</span></span>
        </a>
        <span className="topbar-note">音声で、心地よく続ける。</span>
      </header>

      <main className="main-content">
        <section className="welcome">
          <div className="eyebrow">YOUR DAILY MOVEMENT</div>
          <h1>今日の身体に、<br className="mobile-break" />ちょうどいいストレッチ。</h1>
          <p>お気に入りのメニューを組み合わせて、自分だけの運動時間を。</p>
        </section>

        <nav className="tabs" aria-label="メインメニュー">
          <button
            className={activeTab === "decks" ? "tab active" : "tab"}
            onClick={() => setActiveTab("decks")}
          >
            <span aria-hidden="true">▦</span> デッキ
          </button>
          <button
            className={activeTab === "menus" ? "tab active" : "tab"}
            onClick={() => setActiveTab("menus")}
          >
            <span aria-hidden="true">☷</span> メニュー管理
          </button>
          <button
            className={activeTab === "settings" ? "tab active" : "tab"}
            onClick={() => setActiveTab("settings")}
          >
            <span aria-hidden="true">⚙</span> 設定
          </button>
        </nav>

        {activeTab === "decks" && (
          <section className="section">
            <div className="section-heading">
              <div>
                <div className="eyebrow">MY PROGRAMS</div>
                <h2>マイデッキ</h2>
              </div>
              <button className="primary-button" onClick={() => alert("デッキ作成機能は次の開発段階で追加します。")}>
                <span aria-hidden="true">＋</span> デッキを作成
              </button>
            </div>

            <div className="deck-grid">
              {sampleDecks.map((deck) => (
                <article className="deck-card" key={deck.id}>
                  <div className="deck-art" aria-hidden="true">
                    <span className="art-orbit orbit-one" />
                    <span className="art-orbit orbit-two" />
                    <span className="art-leaf">✳</span>
                  </div>
                  <div className="deck-card-body">
                    <div className="deck-meta">
                      <span>{deck.items} メニュー</span>
                      <span className="meta-dot">·</span>
                      <span>約 {deck.minutes} 分</span>
                    </div>
                    <h3>{deck.name}</h3>
                    <p>{deck.description}</p>
                    <button className="secondary-button" onClick={() => alert("再生機能は今後の開発段階で追加します。")}>
                      <span aria-hidden="true">▶</span> このデッキを再生
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p className="prototype-note">※ 現在は画面の土台を作成中です。表示中のデッキはサンプルです。</p>
          </section>
        )}

        {activeTab === "menus" && (
          <section className="empty-state">
            <div className="empty-icon">☷</div>
            <div className="eyebrow">MENU LIBRARY</div>
            <h2>メニュー管理</h2>
            <p>運動や休憩のメニューを登録・編集する画面を、次の段階で作成します。</p>
          </section>
        )}

        {activeTab === "settings" && (
          <section className="empty-state">
            <div className="empty-icon">⚙</div>
            <div className="eyebrow">PREFERENCES</div>
            <h2>設定</h2>
            <p>音声やカウント音の設定は、再生機能を作る段階で追加します。</p>
          </section>
        )}
      </main>

      <footer className="footer">STRETCH GUIDE <span>·</span> MOVE AT YOUR OWN PACE</footer>
    </div>
  );
}

export default App;
