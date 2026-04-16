"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"

const navItems = [
    {
        href: "/admin/category",
        label: "Category",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
            </svg>
        ),
    },
    {
        href: "/admin/menu",
        label: "Menu",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
        ),
    },
    {
        href: "/admin/news",
        label: "News",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                <path d="M18 14h-8M15 18h-5M10 6h8v4h-8V6Z" />
            </svg>
        ),
    },
    {
        href: "/admin/orders",
        label: "Orders",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
        ),
    },
    {
        href: "/admin/contact",
        label: "Contact",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.77 2.75h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17v-.08Z" />
            </svg>
        ),
    },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname()

    return (
        <div className="admin-wrapper">
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .admin-wrapper {
          display: flex;
          min-height: 100vh;
          background: #0f0d0a;
          font-family: 'DM Sans', sans-serif;
        }

        /* ── SIDEBAR ── */
        .sidebar {
          width: 240px;
          min-height: 100vh;
          background: #181410;
          border-right: 1px solid #2a2318;
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
        }

        .sidebar-brand {
          padding: 28px 24px 20px;
          border-bottom: 1px solid #2a2318;
        }

        .brand-icon {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #c9883a 0%, #e8a84e 100%);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          font-size: 18px;
        }

        .brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 600;
          color: #f0e4cc;
          letter-spacing: 0.3px;
        }

        .brand-sub {
          font-size: 11px;
          color: #6b5a3e;
          font-weight: 300;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-top: 2px;
        }

        .nav-section {
          padding: 20px 12px;
          flex: 1;
        }

        .nav-label {
          font-size: 10px;
          color: #4a3a28;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          font-weight: 500;
          padding: 0 12px;
          margin-bottom: 8px;
        }

        .nav-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 8px;
          text-decoration: none;
          color: #7a6a52;
          font-size: 14px;
          font-weight: 400;
          transition: all 0.2s;
          margin-bottom: 2px;
        }

        .nav-link:hover {
          background: #211c14;
          color: #c9a06a;
        }

        .nav-link.active {
          background: #2a2010;
          color: #e8b870;
          font-weight: 500;
        }

        .nav-link.active .nav-dot {
          background: #e8b870;
        }

        .nav-icon {
          display: flex;
          align-items: center;
          opacity: 0.8;
        }

        .nav-link.active .nav-icon {
          opacity: 1;
        }

        .sidebar-footer {
          padding: 16px 12px;
          border-top: 1px solid #2a2318;
        }

        .admin-badge {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: #211c14;
          border-radius: 8px;
        }

        .avatar {
          width: 30px;
          height: 30px;
          background: linear-gradient(135deg, #c9883a, #e8a84e);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 600;
          color: #fff;
          flex-shrink: 0;
        }

        .admin-info-name {
          font-size: 13px;
          color: #c9a06a;
          font-weight: 500;
        }

        .admin-info-role {
          font-size: 11px;
          color: #4a3a28;
        }

        /* ── MAIN ── */
        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #0f0d0a;
          min-height: 100vh;
        }

        .topbar {
          height: 60px;
          background: #181410;
          border-bottom: 1px solid #2a2318;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 28px;
          position: sticky;
          top: 0;
          z-index: 10;
        }

        .topbar-title {
          font-family: 'Playfair Display', serif;
          font-size: 20px;
          font-weight: 500;
          color: #f0e4cc;
        }

        .topbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .notif-btn {
          width: 34px;
          height: 34px;
          background: #211c14;
          border: 1px solid #2a2318;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #7a6a52;
          transition: all 0.2s;
        }

        .notif-btn:hover {
          background: #2a2318;
          color: #c9a06a;
        }

        .page-body {
          flex: 1;
          padding: 28px;
        }
      `}</style>

            {/* SIDEBAR */}
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <div className="brand-icon">🍽</div>
                    <div className="brand-name">Bella Cucina</div>
                    <div className="brand-sub">Admin Panel</div>
                </div>

                <nav className="nav-section">
                    <div className="nav-label">Management</div>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`nav-link ${pathname === item.href ? "active" : ""}`}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="admin-badge">
                        <div className="avatar">AD</div>
                        <div>
                            <div className="admin-info-name">Admin</div>
                            <div className="admin-info-role">Super Admin</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* MAIN */}
            <div className="main-content">
                <header className="topbar">
                    <span className="topbar-title">
                        {navItems.find((n) => n.href === pathname)?.label ?? "Dashboard"}
                    </span>
                    <div className="topbar-actions">
                        <button className="notif-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                            </svg>
                        </button>
                    </div>
                </header>

                <main className="page-body">{children}</main>
            </div>
        </div>
    )
}