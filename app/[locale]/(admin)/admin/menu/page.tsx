import { ProductsType } from "@/@types";
import { GetAll } from "@/service";

const { data: products }: { data: ProductsType[] } = await GetAll("/products");



export default async function MenuPage() {
    return (
        <>
            <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

      .products-root { font-family: 'DM Sans', sans-serif; min-height: 100vh; }

      .products-topbar {
        display: flex;
        align-items: flex-end;
        justify-content: space-between;
        margin-bottom: 32px;
        gap: 16px;
      }

      .products-heading {
        font-family: 'Playfair Display', serif;
        font-size: 28px;
        font-weight: 600;
        color: #f0e4cc;
        line-height: 1;
      }

      .products-sub {
        font-size: 13px;
        color: #4a3a28;
        margin-top: 6px;
        font-weight: 300;
      }

      .products-add-btn {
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

      .products-add-btn:hover { opacity: 0.88; transform: translateY(-1px); }

      .products-toolbar {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 24px;
      }

      .products-search-wrap {
        position: relative;
        flex: 1;
        max-width: 340px;
      }

      .products-search {
        width: 100%;
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 9px;
        padding: 9px 12px 9px 38px;
        font-size: 13px;
        color: #c9a06a;
        outline: none;
      }

      .products-search:focus { border-color: #c9883a; }

      .products-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 16px;
      }

      .products-card {
        background: #181410;
        border: 1px solid #2a2318;
        border-radius: 14px;
        overflow: hidden;
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
      }

      .products-card:hover {
        border-color: #4a3820;
        transform: translateY(-3px);
      }

      .products-card-img {
        width: 100%;
        height: 160px;
        object-fit: cover;
      }

      .products-card-img-placeholder {
        width: 100%;
        height: 160px;
        background: linear-gradient(135deg, #1e1810 0%, #2a2010 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 48px;
      }

      .products-card-body {
        padding: 16px;
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .products-card-name {
        font-family: 'Playfair Display', serif;
        font-size: 17px;
        color: #f0e4cc;
        font-weight: 600;
      }

      .products-card-price {
        font-size: 18px;
        font-weight: 600;
        color: #e8b870;
        font-family: 'Playfair Display', serif;
      }

      .products-card-desc {
        font-size: 12.5px;
        color: #4a3a28;
        line-height: 1.5;
        flex: 1;
      }

      .products-card-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding-top: 12px;
        margin-top: 10px;
        border-top: 1px solid #1e1a12;
        font-size: 12px;
      }

      .products-category {
        color: #7a6a52;
        background: #211c14;
        padding: 2px 8px;
        border-radius: 5px;
      }

      .products-actions {
        display: flex;
        gap: 6px;
      }

      .products-btn {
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

      .products-btn:hover {
        background: #2a2010;
        border-color: #c9883a;
        color: #e8b870;
      }
    `}</style>

            <div className="products-root">
                <div className="products-topbar">
                    <div>
                        <h1 className="products-heading">Mahsulotlar</h1>
                        <p className="products-sub">Barcha mahsulotlar ro‘yxati</p>
                    </div>
                    <button className="products-add-btn">
                        + Yangi Mahsulot Qo‘shish
                    </button>
                </div>

                <div className="products-toolbar">
                    <div className="products-search-wrap">
                        <input
                            type="text"
                            className="products-search"
                            placeholder="Mahsulot nomi bo‘yicha qidirish..."
                        />
                    </div>
                    <div style={{ marginLeft: 'auto', color: '#4a3a28', fontSize: '13px' }}>
                        Jami: <strong style={{ color: '#e8b870' }}>{products?.length || 0}</strong> ta mahsulot
                    </div>
                </div>

                <div className="products-grid">
                    {products && products.length > 0 ? (
                        products.map((product: ProductsType) => (
                            <div key={product.id} className="products-card">
                                {product.image ? (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="products-card-img"
                                    />
                                ) : (
                                    <div className="products-card-img-placeholder">🍽️</div>
                                )}

                                <div className="products-card-body">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                        <h3 className="products-card-name">{product.name}</h3>
                                        <div className="products-card-price">
                                            {product.price?.toLocaleString()} so‘m
                                        </div>
                                    </div>

                                    {product.category && (
                                        <div className="products-category">{product.category.name}</div>
                                    )}

                                    <p className="products-card-desc">
                                        {product.description || "Tavsif qo‘shilmagan"}
                                    </p>

                                    <div className="products-card-footer">
                                        <div>ID: #{product.id}</div>
                                        <div className="products-actions">
                                            <div className="products-btn" title="Tahrirlash">✏️</div>
                                            <div className="products-btn" title="O‘chirish" style={{ color: '#c66' }}>🗑️</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px 20px' }}>
                            <div style={{ fontSize: '60px', marginBottom: '16px', opacity: 0.3 }}>🥩</div>
                            <p style={{ color: '#4a3a28', fontSize: '15px' }}>Hozircha hech qanday mahsulot yo‘q</p>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
