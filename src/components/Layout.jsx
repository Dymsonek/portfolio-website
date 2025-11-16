export default function Layout({ sidebar, children }) {
  return (
    <div className="layout-container min-h-screen">
      <div className="layout-grid">
        <aside className="layout-aside">{sidebar}</aside>
        <main role="main" className="layout-main">
          {children}
        </main>
      </div>
    </div>
  )
}
