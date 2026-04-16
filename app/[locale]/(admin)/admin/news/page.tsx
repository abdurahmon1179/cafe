
import { NewsTypeAdmin } from "@/@types";
import { GetAll } from "@/service";

const { data: news }: { data: NewsTypeAdmin[] } = await GetAll("/news");


export default async function NewsPage() {
    return (
        <>
            <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      .news-root { font-family: 'DM Sans', sans-serif; min-height: 100vh; }

      .news-topbar {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-bottom: 32px;
        gap: 16px;
      }

      .news-heading {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        font-weight: 600;
        color: #f0e4cc;
        line-height: 1;
      }

      .news-sub {
        font-size: 13px;
        color: #4a3a28;
        margin-top: 6px;
        font-weight: 300;
      }

      .news-add-btn {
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
      }

      .news-add-btn:hover { opacity: 0.88; transform: translateY(-1px); }

      .news-toolbar {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 24px;
      }

      .news-search-wrap {
        position: relative;
        flex: 1;
        max-width: 340px;
      }

      .news-search {
        width: 100%;
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 9px;
        padding: 9px 12px 9px 38px;
        font-size: 13px;
        color: #c9a06a;
        outline: none;
      }

      .news-search:focus { border-color: #c9883a; }

      .news-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 18px;
      }

      .news-card {
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 14px;
        overflow: hidden;
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
      }

      .news-card:hover {
        border-color: #4a3820;
        transform: translateY(-4px);
      }

      .news-card-img {
        width: 100%;
        height: 180px;
        object-fit: cover;
      }

      .news-card-img-placeholder {
        width: 100%;
        height: 180px;
        background: linear-gradient(135deg, #1e1810 0%, #2a2010 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 52px;
      }

      .news-card-body {
        padding: 16px;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .news-card-date {
        font-size: 11px;
        color: #6a5a42;
        letter-spacing: 0.5px;
      }

      .news-card-name {
        font-family: 'Playfair Display', serif;
        font-size: 17.5px;
        color: #f0e4cc;
        font-weight: 600;
        line-height: 1.3;
      }

      .news-card-desc {
        font-size: 12.8px;
        color: #4a3a28;
        line-height: 1.5;
        flex: 1;
      }

      .news-card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 12px;
        margin-top: 10px;
        border-top: 1px solid #1e1a12;
        font-size: 12px;
      }

      .news-actions {
        display: flex;
        gap: 6px;
      }

      .news-btn {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        border: 1px solid #2a2318;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s;
      }

      .news-btn:hover {
        background: #2a2010;
        border-color: #c9883a;
        color: #e8b870;
      }
    `}</style>

            <div className="news-root">
                <div className="news-topbar">
                    <div>
                        <h1 className="news-heading">Yangiliklar</h1>
                        <p className="news-sub">Barcha yangiliklar ro‘yxati</p>
                    </div>
                    <button className="news-add-btn">
                        + Yangi Yangilik Qo‘shish
                    </button>
                </div>

                <div className="news-toolbar">
                    <div className="news-search-wrap">
                        <input
                            type="text"
                            className="news-search"
                            placeholder="Yangilik nomi bo‘yicha qidirish..."
                        />
                    </div>
                    <div style={{ marginLeft: 'auto', color: '#4a3a28', fontSize: '13px' }}>
                        Jami: <strong style={{ color: '#e8b870' }}>{news?.length || 0}</strong> ta yangilik
                    </div>
                </div>

                <div className="news-grid">
                    {news && news.length > 0 ? (
                        news.map((item: NewsTypeAdmin) => (
                            <div key={item.id} className="news-card">
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="news-card-img"
                                    />
                                ) : (
                                    <div className="news-card-img-placeholder">📰</div>
                                )}

                                <div className="news-card-body">
                                    <div className="news-card-date">
                                        {item.createdAt ? new Date(item.createdAt).toLocaleDateString('uz-UZ', {
                                            year: 'numeric', month: 'long', day: 'numeric'
                                        }) : 'Sana mavjud emas'}
                                    </div>

                                    <h3 className="news-card-name">{item.title}</h3>

                                    <p className="news-card-desc">
                                        {item.description ? item.description.slice(0, 130) + '...' : "Tavsif qo‘shilmagan"}
                                    </p>

                                    <div className="news-card-footer">
                                        <div>ID: #{item.id}</div>
                                        <div className="news-actions">
                                            <div className="news-btn" title="Tahrirlash">✏️</div>
                                            <div className="news-btn" title="O‘chirish" style={{ color: '#c66' }}>🗑️</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px 20px' }}>
                            <div style={{ fontSize: '62px', marginBottom: '16px', opacity: 0.3 }}>📰</div>
                            <p style={{ color: '#4a3a28', fontSize: '15px' }}>Hozircha hech qanday yangilik yo‘q</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
