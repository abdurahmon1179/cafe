"use client"
import { Create } from '@/service'
import { CategoryType } from './page'

const CategoryContent = ({ categories }: { categories: CategoryType[] }) => {
    async function handleCreateCategory() {
        let value = prompt("Yangi category kiriting")
        await Create("/categories", { name: value })
    }
    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .cp-root { font-family: 'DM Sans', sans-serif; min-height: 100vh; }

        .cp-topbar {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 32px;
          gap: 16px;
        }

        .cp-heading {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 600;
          color: #f0e4cc;
          line-height: 1;
        }

        .cp-sub {
          font-size: 13px;
          color: #4a3a28;
          margin-top: 6px;
          font-weight: 300;
        }

        .cp-add-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #c9883a 0%, #e8a84e 100%);
          color: #1a1208;
          border: none;
          border-radius: 10px;
          padding: 10px 20px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          white-space: nowrap;
          transition: opacity 0.2s, transform 0.15s;
          flex-shrink: 0;
        }

        .cp-add-btn:hover { opacity: 0.88; transform: translateY(-1px); }
        .cp-add-btn:active { transform: translateY(0); }

        .cp-toolbar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 24px;
        }

        .cp-search-wrap {
          position: relative;
          flex: 1;
          max-width: 340px;
        }

        .cp-search-ico {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #4a3a28;
          pointer-events: none;
          display: flex;
        }

        .cp-search {
          width: 100%;
          background: #181410;
          border: 1px solid #2a2318;
          border-radius: 9px;
          padding: 9px 12px 9px 38px;
          font-family: 'DM Sans', sans-serif;
          font-size: 13px;
          color: #c9a06a;
          outline: none;
          transition: border-color 0.2s;
        }

        .cp-search::placeholder { color: #3a2e1e; }
        .cp-search:focus { border-color: #c9883a; }

        .cp-count-badge {
          margin-left: auto;
          background: #211c14;
          border: 1px solid #2a2318;
          border-radius: 8px;
          padding: 7px 14px;
          font-size: 12px;
          color: #4a3a28;
          font-weight: 500;
        }

        .cp-count-badge span {
          color: #e8b870;
          font-family: 'Playfair Display', serif;
          font-size: 14px;
        }

        .cp-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 16px;
        }

        .cp-card {
          background: #181410;
          border: 1px solid #2a2318;
          border-radius: 14px;
          overflow: hidden;
          transition: border-color 0.2s, transform 0.2s;
          display: flex;
          flex-direction: column;
        }

        .cp-card:hover {
          border-color: #4a3820;
          transform: translateY(-2px);
        }

        .cp-card-img {
          width: 100%;
          height: 140px;
          object-fit: cover;
          display: block;
        }

        .cp-card-img-placeholder {
          width: 100%;
          height: 140px;
          background: linear-gradient(135deg, #1e1810 0%, #2a2010 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 42px;
        }

        .cp-card-body {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .cp-card-row {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 8px;
        }

        .cp-card-name {
          font-family: 'Playfair Display', serif;
          font-size: 16px;
          color: #f0e4cc;
          font-weight: 600;
          line-height: 1.2;
        }

        .cp-card-id {
          font-size: 10px;
          color: #3a2e1e;
          background: #211c14;
          border-radius: 5px;
          padding: 2px 7px;
          flex-shrink: 0;
          margin-top: 2px;
          letter-spacing: 0.5px;
        }

        .cp-card-desc {
          font-size: 12px;
          color: #4a3a28;
          line-height: 1.5;
          font-weight: 300;
          flex: 1;
        }

        .cp-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 10px;
          padding-top: 12px;
          border-top: 1px solid #1e1a12;
        }

        .cp-menu-count {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          color: #7a6a52;
        }

        .cp-actions { display: flex; gap: 6px; }

        .cp-btn-edit,
        .cp-btn-del {
          width: 30px;
          height: 30px;
          border-radius: 8px;
          border: 1px solid #2a2318;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
          background: transparent;
        }

        .cp-btn-edit { color: #7a6a52; }
        .cp-btn-edit:hover { background: #2a2010; border-color: #c9883a; color: #e8b870; }

        .cp-btn-del { color: #6a3a3a; }
        .cp-btn-del:hover { background: #2a1010; border-color: #8a3a3a; color: #e87070; }

        .cp-empty {
          grid-column: 1 / -1;
          text-align: center;
          padding: 60px 20px;
        }

        .cp-empty-ico { font-size: 48px; margin-bottom: 14px; opacity: 0.4; }

        .cp-empty-text { font-size: 14px; color: #4a3a28; font-weight: 300; }
      `}</style>

            <div className="cp-root">

                <div className="cp-topbar">
                    <div>
                        <div className="cp-heading">Kategoriyalar</div>
                        <div className="cp-sub">Barcha taom kategoriyalarini boshqaring</div>
                    </div>
                    <button onClick={handleCreateCategory} className="cp-add-btn">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        Yangi kategoriya
                    </button>
                </div>

                <div className="cp-toolbar">
                    <div className="cp-search-wrap">
                        <span className="cp-search-ico">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                            </svg>
                        </span>
                        <input className="cp-search" type="text" placeholder="Kategoriya qidirish..." />
                    </div>
                    <div className="cp-count-badge">
                        Jami: <span>{categories?.length ?? 0}</span> ta
                    </div>
                </div>

                <div className="cp-grid">
                    {!categories || categories.length === 0 ? (
                        <div className="cp-empty">
                            <div className="cp-empty-ico">🗂</div>
                            <div className="cp-empty-text">Hali kategoriya yo'q</div>
                        </div>
                    ) : (
                        categories.map((cat) => (
                            <div className="cp-card" key={cat.id}>

                                {cat.image ? (
                                    <img className="cp-card-img" src={cat.image} alt={cat.name} />
                                ) : (
                                    <div className="cp-card-img-placeholder">🍽</div>
                                )}

                                <div className="cp-card-body">
                                    <div className="cp-card-row">
                                        <div className="cp-card-name">{cat.name}</div>
                                        <span className="cp-card-id">#{cat.id}</span>
                                    </div>

                                    {cat.description && (
                                        <div className="cp-card-desc">{cat.description}</div>
                                    )}

                                    <div className="cp-card-footer">
                                        <div className="cp-menu-count">
                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                <path d="M3 6h18M3 12h18M3 18h18" />
                                            </svg>
                                            {cat.menuCount ?? 0} ta taom
                                        </div>
                                        <div className="cp-actions">
                                            <button className="cp-btn-edit" title="Tahrirlash">
                                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5Z" />
                                                </svg>
                                            </button>
                                            <button className="cp-btn-del" title="O'chirish">
                                                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                                    <polyline points="3 6 5 6 21 6" />
                                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                                    <path d="M10 11v6M14 11v6" />
                                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))
                    )}
                </div>

            </div>
        </>
    )
}

export default CategoryContent
