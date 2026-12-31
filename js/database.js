// ==========================================
// DATABASE CONNECTION MODULE
// ==========================================
// File ini berisi fungsi-fungsi untuk koneksi ke database
// Untuk sementara menggunakan localStorage sebagai pengganti database

class Database {
    constructor() {
        this.db_host = 'localhost';
        this.db_name = 'inventaris_airnav';
        this.db_user = 'root';
        this.db_pass = '';
        this.isConnected = false;
    }

    // ==========================================
    // FUNGSI KONEKSI DATABASE
    // ==========================================
    // TODO: Implementasi koneksi ke MySQL/PostgreSQL
    // Gunakan API endpoint untuk komunikasi dengan backend
    async connect() {
        try {
            // UNTUK IMPLEMENTASI DATABASE NANTI:
            // const response = await fetch('/api/connect', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({
            //         host: this.db_host,
            //         database: this.db_name,
            //         user: this.db_user,
            //         password: this.db_pass
            //     })
            // });
            // const result = await response.json();
            // this.isConnected = result.success;
            // return result;

            // SEMENTARA: Simulasi koneksi berhasil
            this.isConnected = true;
            console.log('Database simulation mode active (using localStorage)');
            return { success: true, message: 'Connected to local storage' };
        } catch (error) {
            console.error('Connection error:', error);
            return { success: false, message: error.message };
        }
    }

    // ==========================================
    // CRUD OPERATIONS - ITEMS (BARANG)
    // ==========================================

    // GET: Ambil semua barang
    async getItems() {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch('/api/items');
            // return await response.json();

            // SEMENTARA: Gunakan localStorage
            const items = localStorage.getItem('items');
            return items ? JSON.parse(items) : [];
        } catch (error) {
            console.error('Error getting items:', error);
            return [];
        }
    }

    // GET: Ambil satu barang berdasarkan ID
    async getItem(id) {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch(`/api/items/${id}`);
            // return await response.json();

            const items = await this.getItems();
            return items.find(item => item.id === id);
        } catch (error) {
            console.error('Error getting item:', error);
            return null;
        }
    }

    // POST: Tambah barang baru
    async addItem(itemData) {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch('/api/items', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(itemData)
            // });
            // return await response.json();

            const items = await this.getItems();
            const newItem = {
                id: Date.now().toString(),
                ...itemData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            items.push(newItem);
            localStorage.setItem('items', JSON.stringify(items));
            return { success: true, data: newItem };
        } catch (error) {
            console.error('Error adding item:', error);
            return { success: false, message: error.message };
        }
    }

    // PUT: Update barang
    async updateItem(id, itemData) {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch(`/api/items/${id}`, {
            //     method: 'PUT',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(itemData)
            // });
            // return await response.json();

            const items = await this.getItems();
            const index = items.findIndex(item => item.id === id);
            if (index !== -1) {
                items[index] = {
                    ...items[index],
                    ...itemData,
                    updatedAt: new Date().toISOString()
                };
                localStorage.setItem('items', JSON.stringify(items));
                return { success: true, data: items[index] };
            }
            return { success: false, message: 'Item not found' };
        } catch (error) {
            console.error('Error updating item:', error);
            return { success: false, message: error.message };
        }
    }

    // DELETE: Hapus barang
    async deleteItem(id) {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch(`/api/items/${id}`, {
            //     method: 'DELETE'
            // });
            // return await response.json();

            const items = await this.getItems();
            const filteredItems = items.filter(item => item.id !== id);
            localStorage.setItem('items', JSON.stringify(filteredItems));
            return { success: true };
        } catch (error) {
            console.error('Error deleting item:', error);
            return { success: false, message: error.message };
        }
    }

    // ==========================================
    // CRUD OPERATIONS - CATEGORIES (KATEGORI)
    // ==========================================

    async getCategories() {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch('/api/categories');
            // return await response.json();

            const categories = localStorage.getItem('categories');
            return categories ? JSON.parse(categories) : [];
        } catch (error) {
            console.error('Error getting categories:', error);
            return [];
        }
    }

    async addCategory(categoryData) {
        try {
            const categories = await this.getCategories();
            const newCategory = {
                id: Date.now().toString(),
                ...categoryData,
                createdAt: new Date().toISOString()
            };
            categories.push(newCategory);
            localStorage.setItem('categories', JSON.stringify(categories));
            return { success: true, data: newCategory };
        } catch (error) {
            console.error('Error adding category:', error);
            return { success: false, message: error.message };
        }
    }

    async updateCategory(id, categoryData) {
        try {
            const categories = await this.getCategories();
            const index = categories.findIndex(cat => cat.id === id);
            if (index !== -1) {
                categories[index] = { ...categories[index], ...categoryData };
                localStorage.setItem('categories', JSON.stringify(categories));
                return { success: true, data: categories[index] };
            }
            return { success: false, message: 'Category not found' };
        } catch (error) {
            console.error('Error updating category:', error);
            return { success: false, message: error.message };
        }
    }

    async deleteCategory(id) {
        try {
            const categories = await this.getCategories();
            const filteredCategories = categories.filter(cat => cat.id !== id);
            localStorage.setItem('categories', JSON.stringify(filteredCategories));
            return { success: true };
        } catch (error) {
            console.error('Error deleting category:', error);
            return { success: false, message: error.message };
        }
    }

    // ==========================================
    // CRUD OPERATIONS - TRANSACTIONS (TRANSAKSI BARANG MASUK/KELUAR)
    // ==========================================

    async getTransactions() {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch('/api/transactions');
            // return await response.json();

            const transactions = localStorage.getItem('transactions');
            return transactions ? JSON.parse(transactions) : [];
        } catch (error) {
            console.error('Error getting transactions:', error);
            return [];
        }
    }

    async addTransaction(transactionData) {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch('/api/transactions', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(transactionData)
            // });
            // return await response.json();

            const transactions = await this.getTransactions();
            const newTransaction = {
                id: 'TRX' + Date.now(),
                ...transactionData,
                createdAt: new Date().toISOString()
            };
            transactions.push(newTransaction);
            localStorage.setItem('transactions', JSON.stringify(transactions));

            // Update stok barang
            await this.updateItemStock(transactionData.itemId, transactionData.type, transactionData.quantity);

            return { success: true, data: newTransaction };
        } catch (error) {
            console.error('Error adding transaction:', error);
            return { success: false, message: error.message };
        }
    }

    // Add transaction without updating stock (untuk barang baru)
    async addTransactionWithoutStockUpdate(transactionData) {
        try {
            const transactions = await this.getTransactions();
            const newTransaction = {
                id: 'TRX' + Date.now(),
                ...transactionData,
                createdAt: new Date().toISOString()
            };
            transactions.push(newTransaction);
            localStorage.setItem('transactions', JSON.stringify(transactions));

            return { success: true, data: newTransaction };
        } catch (error) {
            console.error('Error adding transaction:', error);
            return { success: false, message: error.message };
        }
    }

    async getTransaction(id) {
        try {
            const transactions = await this.getTransactions();
            return transactions.find(trx => trx.id === id);
        } catch (error) {
            console.error('Error getting transaction:', error);
            return null;
        }
    }

    async deleteTransaction(id) {
        try {
            const transactions = await this.getTransactions();
            const filteredTransactions = transactions.filter(trx => trx.id !== id);
            localStorage.setItem('transactions', JSON.stringify(filteredTransactions));
            return { success: true };
        } catch (error) {
            console.error('Error deleting transaction:', error);
            return { success: false, message: error.message };
        }
    }

    // ==========================================
    // HELPER FUNCTIONS
    // ==========================================

    // Update stok barang berdasarkan transaksi
    async updateItemStock(itemId, transactionType, quantity) {
        try {
            const item = await this.getItem(itemId);
            if (item) {
                let newQuantity = item.quantity;
                
                if (transactionType === 'in') {
                    newQuantity += parseInt(quantity);
                } else if (transactionType === 'out') {
                    newQuantity -= parseInt(quantity);
                }

                await this.updateItem(itemId, { quantity: newQuantity });
            }
        } catch (error) {
            console.error('Error updating item stock:', error);
        }
    }

    // Get statistics for dashboard
    async getStatistics() {
        try {
            // UNTUK DATABASE NANTI:
            // const response = await fetch('/api/statistics');
            // return await response.json();

            const items = await this.getItems();
            const total = items.length;
            const available = items.filter(item => item.quantity > 10).length;
            const lowStock = items.filter(item => item.quantity > 0 && item.quantity <= 10).length;
            const outOfStock = items.filter(item => item.quantity === 0).length;

            return {
                total,
                available,
                lowStock,
                outOfStock
            };
        } catch (error) {
            console.error('Error getting statistics:', error);
            return { total: 0, available: 0, lowStock: 0, outOfStock: 0 };
        }
    }

    // ==========================================
    // QUERY FUNCTIONS
    // ==========================================

    async searchItems(query) {
        try {
            const items = await this.getItems();
            return items.filter(item => 
                item.name.toLowerCase().includes(query.toLowerCase()) ||
                item.code.toLowerCase().includes(query.toLowerCase())
            );
        } catch (error) {
            console.error('Error searching items:', error);
            return [];
        }
    }

    async filterItemsByCategory(categoryId) {
        try {
            const items = await this.getItems();
            return items.filter(item => item.categoryId === categoryId);
        } catch (error) {
            console.error('Error filtering items:', error);
            return [];
        }
    }

    // ==========================================
    // INITIALIZATION
    // ==========================================

    async initialize() {
        await this.connect();
        
        // Load sample data jika belum ada data
        const items = await this.getItems();
        const categories = await this.getCategories();
        
        if (categories.length === 0) {
            await this.loadSampleCategories();
        }
        
        if (items.length === 0) {
            await this.loadSampleItems();
        }
    }

    async loadSampleCategories() {
        const sampleCategories = [
            { name: 'Elektronik', description: 'Peralatan elektronik dan gadget' },
            { name: 'Furniture', description: 'Meja, kursi, dan perabotan kantor' },
            { name: 'ATK', description: 'Alat Tulis Kantor' },
            { name: 'Komputer', description: 'Laptop, PC, dan aksesoris komputer' }
        ];

        for (const cat of sampleCategories) {
            await this.addCategory(cat);
        }
    }

    async loadSampleItems() {
        const categories = await this.getCategories();
        if (categories.length === 0) return;

        const sampleItems = [
            {
                code: 'ELK-001',
                name: 'Monitor LED 24 inch',
                categoryId: categories[0].id,
                quantity: 15,
                unit: 'unit',
                location: 'Gudang A',
                description: 'Monitor LED 24 inch Full HD'
            },
            {
                code: 'FUR-001',
                name: 'Kursi Kantor Ergonomis',
                categoryId: categories[1].id,
                quantity: 25,
                unit: 'unit',
                location: 'Gudang B',
                description: 'Kursi kantor dengan sandaran punggung'
            },
            {
                code: 'ATK-001',
                name: 'Kertas A4 80gr',
                categoryId: categories[2].id,
                quantity: 50,
                unit: 'rim',
                location: 'Gudang C',
                description: 'Kertas HVS A4 80 gram'
            }
        ];

        for (const item of sampleItems) {
            await this.addItem(item);
        }
    }
}

// Export database instance
const db = new Database();
