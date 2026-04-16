import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export default async function AdminPage() {
  const cookieStore: any = await cookies()
  const user = cookieStore.get("userRole")
  if (user?.value !== "ADMIN") redirect("/")

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600&family=DM+Sans:wght@300;400;500&display=swap');

        .dash-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 28px;
        }

        .stat-card {
          background: #181410;
          border: 1px solid #2a2318;
          border-radius: 12px;
          padding: 20px;
        }

        .stat-label {
          font-size: 11px;
          color: #4a3a28;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          font-weight: 500;
          margin-bottom: 10px;
        }

        .stat-value {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          color: #e8b870;
          font-weight: 600;
          line-height: 1;
          margin-bottom: 8px;
        }

        .stat-sub {
          font-size: 12px;
          color: #5a8a5a;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .stat-sub.down { color: #8a5a5a; }

        .bottom-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr;
          gap: 16px;
        }

        .panel {
          background: #181410;
          border: 1px solid #2a2318;
          border-radius: 12px;
          padding: 20px;
        }

        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 18px;
        }

        .panel-title {
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          color: #f0e4cc;
          font-weight: 500;
        }

        .see-all {
          font-size: 12px;
          color: #c9883a;
          text-decoration: none;
          transition: color 0.2s;
        }
        .see-all:hover { color: #e8b870; }

        .order-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 0;
          border-bottom: 1px solid #1e1a12;
        }
        .order-row:last-child { border-bottom: none; }

        .order-num {
          font-size: 12px;
          color: #4a3a28;
          width: 40px;
          flex-shrink: 0;
        }

        .order-info { flex: 1; }

        .order-name {
          font-size: 13px;
          color: #c9a06a;
          font-weight: 500;
        }

        .order-items {
          font-size: 11px;
          color: #4a3a28;
          margin-top: 2px;
        }

        .order-amount {
          font-size: 13px;
          color: #e8b870;
          font-weight: 500;
          flex-shrink: 0;
        }

        .badge {
          font-size: 10px;
          padding: 2px 8px;
          border-radius: 20px;
          font-weight: 500;
          flex-shrink: 0;
        }

        .badge-done { background: #1a2e1a; color: #6aad6a; }
        .badge-pending { background: #2e2a10; color: #c9a030; }
        .badge-new { background: #1a1e2e; color: #6a90c9; }

        .pop-list { list-style: none; }

        .pop-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 0;
          border-bottom: 1px solid #1e1a12;
        }
        .pop-item:last-child { border-bottom: none; }

        .pop-rank {
          font-size: 11px;
          color: #4a3a28;
          width: 18px;
          flex-shrink: 0;
          font-family: 'Playfair Display', serif;
        }

        .pop-emoji {
          font-size: 20px;
          width: 32px;
          text-align: center;
          flex-shrink: 0;
        }

        .pop-name {
          flex: 1;
          font-size: 13px;
          color: #c9a06a;
          font-weight: 500;
        }

        .pop-orders {
          font-size: 12px;
          color: #4a3a28;
        }

        .bar {
          height: 3px;
          background: #2a2318;
          border-radius: 2px;
          margin-top: 4px;
        }

        .bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #c9883a, #e8b870);
          border-radius: 2px;
        }
      `}</style>

      {/* Stats */}
      <div className="dash-grid">
        {[
          { label: "Today's Orders", value: "84", sub: "+12% dan kecha", up: true },
          { label: "Revenue", value: "3.2M", sub: "+8% dan kecha", up: true },
          { label: "Active Menu", value: "36", sub: "6 kategoriya", up: true },
          { label: "Pending", value: "7", sub: "Javobi kutilmoqda", up: false },
        ].map((s) => (
          <div className="stat-card" key={s.label}>
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className={`stat-sub ${s.up ? "" : "down"}`}>
              {s.up ? "↑" : "↓"} {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom panels */}
      <div className="bottom-grid">
        {/* Recent orders */}
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">Oxirgi buyurtmalar</span>
            <a href="/admin/orders" className="see-all">Barchasi →</a>
          </div>
          {[
            { num: "#084", name: "Jamshid T.", items: "Qovurma lag'mon, Choy", amount: "48 000", status: "done" },
            { num: "#083", name: "Nodira K.", items: "Osh, Samsa × 2", amount: "55 000", status: "pending" },
            { num: "#082", name: "Bobur M.", items: "Shashlik set, Ayron", amount: "72 000", status: "done" },
            { num: "#081", name: "Dilnoza R.", items: "Manti, Ko'k choy", amount: "32 000", status: "new" },
            { num: "#080", name: "Sardor A.", items: "Tandir kabob, Non", amount: "68 000", status: "pending" },
          ].map((o) => (
            <div className="order-row" key={o.num}>
              <span className="order-num">{o.num}</span>
              <div className="order-info">
                <div className="order-name">{o.name}</div>
                <div className="order-items">{o.items}</div>
              </div>
              <span className="order-amount">{o.amount} so'm</span>
              <span className={`badge badge-${o.status}`}>
                {o.status === "done" ? "Tayyor" : o.status === "pending" ? "Kutilmoqda" : "Yangi"}
              </span>
            </div>
          ))}
        </div>

        {/* Popular dishes */}
        <div className="panel">
          <div className="panel-header">
            <span className="panel-title">Mashhur taomlar</span>
            <a href="/admin/menu" className="see-all">Menu →</a>
          </div>
          <ul className="pop-list">
            {[
              { r: "01", e: "🍖", name: "Qovurma lag'mon", orders: 124, pct: 92 },
              { r: "02", e: "🥩", name: "Tandir kabob", orders: 98, pct: 73 },
              { r: "03", e: "🍚", name: "Osh (plov)", orders: 87, pct: 65 },
              { r: "04", e: "🥟", name: "Manti", orders: 64, pct: 48 },
              { r: "05", e: "🥐", name: "Samsa", orders: 51, pct: 38 },
            ].map((d) => (
              <li className="pop-item" key={d.r}>
                <span className="pop-rank">{d.r}</span>
                <span className="pop-emoji">{d.e}</span>
                <div style={{ flex: 1 }}>
                  <div className="pop-name">{d.name}</div>
                  <div className="bar"><div className="bar-fill" style={{ width: `${d.pct}%` }} /></div>
                </div>
                <span className="pop-orders">{d.orders} ta</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}