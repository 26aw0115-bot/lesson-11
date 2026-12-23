import items from "../data/items.json";

function HomePage() {
  return (
    <main className="app">
      <header className="app-header">
        {/* → 自分のアプリの名前と説明に変える */}
        <h1>アプリの名前</h1>
        <p className="lead">ここに、誰が何のために使うかを書く</p>
      </header>

      <ul className="item-list">
        {items.map((item) => (
          <li key={item.id} className="card">
            {/* → 自分のデータの項目名に変える */}
            <h2>{item.name}</h2>
            <p className="card-text">{item.memo}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default HomePage;
