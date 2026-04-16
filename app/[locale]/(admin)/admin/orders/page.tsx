import { OrderType } from "@/@types";
import { GetAll } from "@/service";

const { data: orders }: { data: OrderType[] } = await GetAll("/orders");

function orderPage() {
    return (
        <>
            <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      .orders-root { font-family: 'DM Sans', sans-serif; min-height: 100vh; }

      .orders-topbar {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-bottom: 32px;
        gap: 16px;
      }

      .orders-heading {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        font-weight: 600;
        color: #f0e4cc;
        line-height: 1;
      }

      .orders-sub {
        font-size: 13px;
        color: #4a3a28;
        margin-top: 6px;
        font-weight: 300;
      }

      .orders-add-btn {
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

      .orders-add-btn:hover { opacity: 0.88; transform: translateY(-1px); }

      .orders-toolbar {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 24px;
      }

      .orders-search-wrap {
        position: relative;
        flex: 1;
        max-width: 340px;
      }

      .orders-search {
        width: 100%;
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 9px;
        padding: 9px 12px 9px 38px;
        font-size: 13px;
        color: #c9a06a;
        outline: none;
      }

      .orders-search:focus { border-color: #c9883a; }

      .orders-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 18px;
      }

      .orders-card {
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 14px;
        overflow: hidden;
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
      }

      .orders-card:hover {
        border-color: #4a3820;
        transform: translateY(-4px);
      }

      .orders-card-body {
        padding: 18px;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .orders-id {
        font-family: 'Playfair Display', serif;
        font-size: 18px;
        color: #e8b870;
        font-weight: 600;
      }

      .orders-date {
        font-size: 12px;
        color: #6a5a42;
      }

      .orders-customer {
        font-size: 15px;
        color: #f0e4cc;
        font-weight: 500;
      }

      .orders-status {
        padding: 5px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 500;
        text-align: center;
        width: fit-content;
      }

      .status-pending { background: #3a2e1e; color: #e8b870; }
      .status-confirmed { background: #1e3a2e; color: #6ae8b0; }
      .status-cooking { background: #3a2e1e; color: #e8c070; }
      .status-delivered { background: #1e3a2e; color: #70e8a0; }
      .status-cancelled { background: #3a1e1e; color: #e87070; }

      .orders-total {
        font-size: 18px;
        font-weight: 600;
        color: #e8b870;
        font-family: 'Playfair Display', serif;
      }

      .orders-card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 14px;
        margin-top: auto;
        border-top: 1px solid #1e1a12;
        font-size: 12px;
      }

      .orders-actions {
        display: flex;
        gap: 6px;
      }

      .orders-btn {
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

      .orders-btn:hover {
        background: #2a2010;
        border-color: #c9883a;
        color: #e8b870;
      }
    `}</style>

            <div className="orders-root">
                <div className="orders-topbar">
                    <div>
                        <h1 className="orders-heading">Buyurtmalar</h1>
                        <p className="orders-sub">Barcha buyurtmalar ro‘yxati</p>
                    </div>
                    <button className="orders-add-btn">
                        + Yangi Buyurtma Qo‘shish
                    </button>
                </div>

                <div className="orders-toolbar">
                    <div className="orders-search-wrap">
                        <input
                            type="text"
                            className="orders-search"
                            placeholder="Buyurtma ID yoki mijoz ismi bo‘yicha qidirish..."
                        />
                    </div>
                    <div style={{ marginLeft: 'auto', color: '#4a3a28', fontSize: '13px' }}>
                        Jami: <strong style={{ color: '#e8b870' }}>{orders?.length || 0}</strong> ta buyurtma
                    </div>
                </div>

                <div className="orders-grid">
                    {orders && orders.length > 0 ? (
                        orders.map((order: OrderType) => (
                            <div key={order.id} className="orders-card">
                                <div className="orders-card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <div className="orders-id">#{order.id}</div>
                                        <div className={`orders-status status-${order.status || 'pending'}`}>
                                            {order.status === 'delivered' && 'Yetkazildi'}
                                            {order.status === 'cooking' && 'Pishirilmoqda'}
                                            {order.status === 'confirmed' && 'Tasdiqlangan'}
                                            {order.status === 'cancelled' && 'Bekor qilingan'}
                                            {order.status === 'pending' && 'Kutilmoqda'}
                                        </div>
                                    </div>

                                    <div className="orders-date">
                                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString('uz-UZ', {
                                            year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                        }) : ''}
                                    </div>

                                    <div className="orders-customer">
                                        {order.customer?.name || order.customerName || 'Noma’lum mijoz'}
                                    </div>

                                    <div className="orders-total">
                                        {order.totalAmount?.toLocaleString()} so‘m
                                    </div>

                                    <div style={{ fontSize: '12.5px', color: '#7a6a52', marginTop: '4px' }}>
                                        {order.items?.length || 0} ta mahsulot
                                    </div>

                                    <div className="orders-card-footer">
                                        <div>ID: #{order.id}</div>
                                        <div className="orders-actions">
                                            <div className="orders-btn" title="Tafsilotlar">👁️</div>
                                            <div className="orders-btn" title="Tahrirlash">✏️</div>
                                            <div className="orders-btn" title="O‘chirish" style={{ color: '#c66' }}>🗑️</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px 20px' }}>
                            <div style={{ fontSize: '62px', marginBottom: '16px', opacity: 0.3 }}>📋</div>
                            <p style={{ color: '#4a3a28', fontSize: '15px' }}>Hozircha hech qanday buyurtma yo‘q</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default orderPage
