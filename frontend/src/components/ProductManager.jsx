import { useState, useEffect } from 'react';
import productApi from '../api/productApi';

// ─── Component demo toàn bộ CRUD với productApi ───────────────────────────────
export default function ProductManager() {
  const [products, setProducts]   = useState([]);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState('');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '', description: '', price: '', stock: '',
  });

  // ── GET ALL ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await productApi.getAll();
      setProducts(data);
    } catch (err) {
      setError('Không thể tải danh sách sản phẩm.');
    } finally {
      setLoading(false);
    }
  };

  // ── GET BY ID ────────────────────────────────────────────────────────────────
  const handleGetById = async (id) => {
    try {
      const product = await productApi.getById(id);
      alert(JSON.stringify(product, null, 2));
    } catch {
      alert('Không tìm thấy sản phẩm.');
    }
  };

  // ── POST / PUT ───────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name:        form.name,
      description: form.description,
      price:       parseFloat(form.price),
      stock:       parseInt(form.stock),
    };

    try {
      if (editingId) {
        // PUT — cập nhật
        const updated = await productApi.update(editingId, payload);
        setProducts((prev) =>
          prev.map((p) => (p.id === editingId ? updated : p))
        );
        setEditingId(null);
      } else {
        // POST — tạo mới
        const created = await productApi.create(payload);
        setProducts((prev) => [...prev, created]);
      }
      setForm({ name: '', description: '', price: '', stock: '' });
    } catch {
      setError('Lỗi khi lưu sản phẩm.');
    }
  };

  // ── DELETE ───────────────────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Xác nhận xóa sản phẩm?')) return;
    try {
      await productApi.delete(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError('Lỗi khi xóa sản phẩm.');
    }
  };

  // ── EDIT (điền form để PUT) ──────────────────────────────────────────────────
  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      name:        product.name,
      description: product.description,
      price:       product.price.toString(),
      stock:       product.stock.toString(),
    });
  };

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
      <h1>Quản lý sản phẩm</h1>

      {error && (
        <p style={{ color: 'red' }}>{error}</p>
      )}

      {/* Form CREATE / UPDATE */}
      <form onSubmit={handleSubmit} style={{ marginBottom: 32 }}>
        <h2>{editingId ? `Cập nhật sản phẩm #${editingId}` : 'Thêm sản phẩm mới'}</h2>
        <input
          placeholder="Tên sản phẩm"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Mô tả"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="number"
          placeholder="Giá (VNĐ)"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Số lượng tồn kho"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
          required
        />
        <button type="submit">{editingId ? 'Cập nhật (PUT)' : 'Thêm mới (POST)'}</button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm({ name:'',description:'',price:'',stock:'' }); }}>
            Hủy
          </button>
        )}
      </form>

      {/* Danh sách sản phẩm */}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <table border="1" cellPadding="8" style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>ID</th><th>Tên</th><th>Giá</th><th>Tồn kho</th><th>Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.price.toLocaleString('vi-VN')} đ</td>
                <td>{p.stock}</td>
                <td>
                  <button onClick={() => handleGetById(p.id)}>GET</button>
                  <button onClick={() => handleEdit(p)}>PUT</button>
                  <button onClick={() => handleDelete(p.id)} style={{ color: 'red' }}>DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
