'use client';
import { useState, useEffect } from 'react';
type Product = {
    id: string | number;
    title: string;
    price: number;
    stock: number;
    created_at?: string;
};
export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [submitting, setSubmitting] = useState<boolean>(false);
    // Form State
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    // ----------------------------------------------------
    // 1. READ: Fungsi Fetch Semua Produk (GET)
    // ----------------------------------------------------
    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await fetch(`https://backend-api-two-phi.vercel.app/api/products`, { cache: 'no-store' });
            const json = await res.json();
            if (json.success) {
                setProducts(json.data);
            } else {
                alert('Gagal mengambil data: ' + json.message);
            }
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchProducts();
    }, []);
    // ----------------------------------------------------
    // 2. CREATE: Fungsi Tambah Produk (POST)
    // ----------------------------------------------------
    const handleAddProduct = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !price) {
            alert('Title dan Price wajib diisi!');
            return;
        }
        try {
            setSubmitting(true);
            const res = await fetch(`https://backend-api-two-phi.vercel.app/api/products`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title,
                    price: Number(price),
                    stock: Number(stock) || 0,
                }),
            });
            const json = await res.json();
            if (json.success) {
                alert('Produk berhasil ditambahkan!');
                // Reset form
                setTitle('');
                setPrice('');
                setStock('');
                // Refresh list
                fetchProducts();
            } else {
                alert('Gagal menambah produk: ' + json.message);
            }
        } catch (error) {
            console.error('Error adding product:', error);
        } finally {
            setSubmitting(false);
        }
    };
    // ----------------------------------------------------
    // 3. DELETE: Fungsi Hapus Produk (DELETE)
    // ----------------------------------------------------
    const handleDeleteProduct = async (id: string | number) => {
        if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;
        try {
            const res = await fetch(`https://backend-api-two-phi.vercel.app/api/products/${id}`, {
                method: 'DELETE',
            });
            const json = await res.json();
            if (json.success) {
                alert(json.message);
                // Refresh list setelah hapus
                fetchProducts();
            } else {
                alert('Gagal menghapus: ' + json.message);
            }
        } catch (error) {
            console.error('Error deleting product:', error);
        }
    };
    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
            <h1>📦 Manajemen Produk (CRUD Consume API)</h1>
            {/* --- FORM TAMBAH PRODUK --- */}
            <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
                <h2>Tambah Produk Baru</h2>
                <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '4px' }}>Nama Produk:</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Contoh: Mouse Wireless"
                            style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '4px' }}>Harga (Rp):</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="150000"
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', marginBottom: '4px' }}>Stok:</label>
                            <input
                                type="number"
                                value={stock}
                                onChange={(e) => setStock(e.target.value)}
                                placeholder="10"
                                style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={submitting}
                        style={{
                            padding: '10px 16px',
                            backgroundColor: '#0070f3',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: submitting ? 'not-allowed' : 'pointer',
                            fontWeight: 'bold',
                        }}
                    >
                        {submitting ? 'Menyimpan...' : 'Simpan Produk'}
                    </button>
                </form>
            </div>
            {/* --- DAFTAR PRODUK --- */}
            <h2>Daftar Produk</h2>harga

            {loading ? (
                <p>Memuat data produk...</p>
            ) : products.length === 0 ? (
                <p>Belum ada produk tersimpan.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
                    <thead>
                        <tr style={{ backgroundColor: '#201e1e', textAlign: 'left' }}>
                            
                            <th style={{ padding: '10px', border: '1px solid #242020' }}>Nama Produk</th>
                            <th style={{ padding: '10px', border: '1px solid #131212' }}>Harga</th>
                            <th style={{ padding: '10px', border: '1px solid #141414' }}>Stok</th>
                            <th style={{ padding: '10px', border: '1px solid #1b1818' }}>Aksi</th>
                            
                            

                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item) => (
                            <tr key={item.id}>
                                <td style={{ padding: '10px', border: '1px solid #000000' }}>{item.title}</td>
                                <td style={{ padding: '10px', border: '1px solid #131111' }}>
                                    Rp {item.price.toLocaleString('id-ID')}
                                </td>
                                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{item.stock}</td>
                                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                                    <button
                                        onClick={() => handleDeleteProduct(item.id)}
                                        style={{
                                            padding: '6px 12px',
                                            backgroundColor: '#e53e3e',
                                            color: '#fff',
                                            border: 'none',
                                            borderRadius: '4px',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        Hapus
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}