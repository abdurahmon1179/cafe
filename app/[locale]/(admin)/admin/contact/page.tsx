import { ContactType } from "@/@types";
import { GetAll } from "@/service";

const { data: contacts }: { data: ContactType[] } = await GetAll("/contact");

function page() {
    return (
        <>
            <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      .contact-root { font-family: 'DM Sans', sans-serif; min-height: 100vh; }

      .contact-topbar {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-bottom: 32px;
        gap: 16px;
      }

      .contact-heading {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        font-weight: 600;
        color: #f0e4cc;
        line-height: 1;
      }

      .contact-sub {
        font-size: 13px;
        color: #4a3a28;
        margin-top: 6px;
        font-weight: 300;
      }

      .contact-toolbar {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 24px;
      }

      .contact-search-wrap {
        position: relative;
        flex: 1;
        max-width: 340px;
      }

      .contact-search {
        width: 100%;
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 9px;
        padding: 9px 12px 9px 38px;
        font-size: 13px;
        color: #c9a06a;
        outline: none;
      }

      .contact-search:focus { border-color: #c9883a; }

      .contact-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 18px;
      }

      .contact-card {
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 14px;
        overflow: hidden;
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
      }

      .contact-card:hover {
        border-color: #4a3820;
        transform: translateY(-4px);
      }

      .contact-card-body {
        padding: 18px;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .contact-name {
        font-family: 'Playfair Display', serif;
        font-size: 18px;
        color: #f0e4cc;
        font-weight: 600;
      }

      .contact-email {
        font-size: 13px;
        color: #c9a06a;
        margin-bottom: 4px;
      }

      .contact-phone {
        font-size: 13px;
        color: #7a6a52;
      }

      .contact-date {
        font-size: 11.5px;
        color: #6a5a42;
        margin-top: 4px;
      }

      .contact-message {
        font-size: 13px;
        color: #4a3a28;
        line-height: 1.5;
        flex: 1;
        margin-top: 8px;
        display: -webkit-box;
        -webkit-line-clamp: 4;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .contact-status {
        padding: 4px 10px;
        border-radius: 20px;
        font-size: 11px;
        font-weight: 500;
        width: fit-content;
      }

      .status-new { background: #3a2e1e; color: #ffcc70; }
      .status-read { background: #1e2a1e; color: #70c080; }

      .contact-card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 14px;
        margin-top: auto;
        border-top: 1px solid #1e1a12;
        font-size: 12px;
      }

      .contact-actions {
        display: flex;
        gap: 6px;
      }

      .contact-btn {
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

      .contact-btn:hover {
        background: #2a2010;
        border-color: #c9883a;
        color: #e8b870;
      }
    `}</style>

            <div className="contact-root">
                <div className="contact-topbar">
                    <div>
                        <h1 className="contact-heading">Kontakt Xabarlari</h1>
                        <p className="contact-sub">Saytdan kelgan aloqa xabarlari</p>
                    </div>
                </div>

                <div className="contact-toolbar">
                    <div className="contact-search-wrap">
                        <input
                            type="text"
                            className="contact-search"
                            placeholder="Ism, email yoki xabar bo‘yicha qidirish..."
                        />
                    </div>
                    <div style={{ marginLeft: 'auto', color: '#4a3a28', fontSize: '13px' }}>
                        Jami: <strong style={{ color: '#e8b870' }}>{contacts?.length || 0}</strong> ta xabar
                    </div>
                </div>

                <div className="contact-grid">
                    {contacts && contacts.length > 0 ? (
                        contacts.map((contact: ContactType) => (
                            <div key={contact.id} className="contact-card">
                                <div className="contact-card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <div>
                                            <div className="contact-name">{contact.name}</div>
                                            <div className="contact-email">{contact.email}</div>
                                            {contact.phone && <div className="contact-phone">☎️ {contact.phone}</div>}
                                        </div>
                                        <div className={`contact-status ${contact.status === 'new' ? 'status-new' : 'status-read'}`}>
                                            {contact.status === 'new' ? 'Yangi' : 'O‘qilgan'}
                                        </div>
                                    </div>

                                    <div className="contact-date">
                                        {contact.createdAt ? new Date(contact.createdAt).toLocaleDateString('uz-UZ', {
                                            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                        }) : ''}
                                    </div>

                                    <p className="contact-message">
                                        {contact.message || "Xabar mavjud emas"}
                                    </p>

                                    <div className="contact-card-footer">
                                        <div>ID: #{contact.id}</div>
                                        <div className="contact-actions">
                                            <div className="contact-btn" title="O‘qish">👁️</div>
                                            <div className="contact-btn" title="Javob yozish">↩️</div>
                                            <div className="contact-btn" title="O‘chirish" style={{ color: '#c66' }}>🗑️</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '100px 20px' }}>
                            <div style={{ fontSize: '68px', marginBottom: '16px', opacity: 0.3 }}>✉️</div>
                            <p style={{ color: '#4a3a28', fontSize: '15px' }}>Hozircha hech qanday kontakt xabari yo‘q</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default page
