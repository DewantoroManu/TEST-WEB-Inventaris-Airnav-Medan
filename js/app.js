// ==========================================
// MAIN APPLICATION
// ==========================================

// Initialize aplikasi saat DOM loaded
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize database
    await db.initialize();
    
    // Setup navigation
    setupNavigation();
    
    // Load dashboard
    loadDashboard();
    
    // Setup form handlers
    setupForms();
    
    // Setup event listeners
    setupEventListeners();
});

// ==========================================
// NAVIGATION
// ==========================================

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all sections
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Show corresponding section
            const target = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(target + '-section');
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Load data for section
                loadSectionData(target);
            }
        });
    });
}

function loadSectionData(section) {
    switch(section) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'items':
            loadItems();
            break;
        case 'categories':
            loadCategories();
            break;
        case 'transactions':
            loadTransactions();
            break;
        case 'reports':
            // Load reports if needed
            break;
    }
}

// ==========================================
// DASHBOARD
// ==========================================

async function loadDashboard() {
    // Load statistics
    const stats = await db.getStatistics();
    document.getElementById('total-items').textContent = stats.total;
    document.getElementById('available-items').textContent = stats.available;
    document.getElementById('low-stock').textContent = stats.lowStock;
    document.getElementById('out-of-stock').textContent = stats.outOfStock;
    
    // Load recent items
    const items = await db.getItems();
    const categories = await db.getCategories();
    const recentItems = items.slice(-5).reverse();
    
    const tbody = document.querySelector('#recent-items-table tbody');
    tbody.innerHTML = '';
    
    recentItems.forEach(item => {
        const category = categories.find(cat => cat.id === item.categoryId);
        const status = getStockStatus(item.quantity);
        
        tbody.innerHTML += `
            <tr>
                <td>${item.code}</td>
                <td>${item.name}</td>
                <td>${category ? category.name : '-'}</td>
                <td>${item.quantity} ${item.unit}</td>
                <td><span class="badge badge-${status.class}">${status.text}</span></td>
            </tr>
        `;
    });
}

// ==========================================
// ITEMS (BARANG)
// ==========================================

async function loadItems() {
    const items = await db.getItems();
    const categories = await db.getCategories();
    
    // Load category filter
    const filterCategory = document.getElementById('filter-category');
    const itemCategory = document.getElementById('item-category');
    
    filterCategory.innerHTML = '<option value="">Semua Kategori</option>';
    itemCategory.innerHTML = '<option value="">Pilih Kategori</option>';
    
    categories.forEach(cat => {
        filterCategory.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
        itemCategory.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
    });
    
    // Display items in table
    displayItems(items);
}

function displayItems(items) {
    const tbody = document.querySelector('#items-table tbody');
    tbody.innerHTML = '';
    
    if (items.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">Tidak ada data barang</td></tr>';
        return;
    }
    
    items.forEach(async item => {
        const categories = await db.getCategories();
        const category = categories.find(cat => cat.id === item.categoryId);
        const status = getStockStatus(item.quantity);
        
        tbody.innerHTML += `
            <tr>
                <td>${item.code}</td>
                <td>${item.name}</td>
                <td>${category ? category.name : '-'}</td>
                <td>${item.quantity} ${item.unit}</td>
                <td>${item.location || '-'}</td>
                <td><span class="badge badge-${status.class}">${status.text}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-primary" onclick="editItem('${item.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteItem('${item.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });
}

function getStockStatus(quantity) {
    if (quantity === 0) {
        return { class: 'danger', text: 'Habis' };
    } else if (quantity <= 10) {
        return { class: 'warning', text: 'Menipis' };
    } else {
        return { class: 'success', text: 'Tersedia' };
    }
}

// ==========================================
// TRANSACTIONS (BARANG MASUK/KELUAR)
// ==========================================

async function loadTransactions() {
    const transactions = await db.getTransactions();
    const items = await db.getItems();
    
    displayTransactions(transactions);
}

function displayTransactions(transactions) {
    const tbody = document.querySelector('#transactions-table tbody');
    tbody.innerHTML = '';
    
    if (transactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="text-center">Tidak ada data transaksi</td></tr>';
        return;
    }
    
    transactions.reverse().forEach(async trx => {
        const item = await db.getItem(trx.itemId);
        const typeClass = trx.type === 'in' ? 'success' : 'danger';
        const typeIcon = trx.type === 'in' ? 'arrow-down' : 'arrow-up';
        const typeText = trx.type === 'in' ? 'Masuk' : 'Keluar';
        
        const statusText = getTransactionStatusText(trx.status);
        
        tbody.innerHTML += `
            <tr>
                <td>${trx.id}</td>
                <td>${formatDate(trx.date)}</td>
                <td>${item ? item.code : '-'}</td>
                <td>${item ? item.name : '-'}</td>
                <td>
                    <span class="badge badge-${typeClass}">
                        <i class="fas fa-${typeIcon}"></i> ${typeText}
                    </span>
                </td>
                <td>${trx.quantity}</td>
                <td><span class="badge badge-${getStatusBadgeClass(trx.status)}">${statusText}</span></td>
                <td>${trx.notes || '-'}</td>
                <td>
                    <button class="btn btn-sm btn-primary" onclick="viewTransaction('${trx.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                </td>
            </tr>
        `;
    });
}

function getTransactionStatusText(status) {
    const statusMap = {
        'stok_baru': 'Stok Baru',
        'peminjaman': 'Peminjaman',
        'pengembalian': 'Pengembalian',
        'barang_rusak': 'Barang Rusak'
    };
    return statusMap[status] || status;
}

function getStatusBadgeClass(status) {
    const classMap = {
        'stok_baru': 'success',
        'peminjaman': 'warning',
        'pengembalian': 'success',
        'barang_rusak': 'danger'
    };
    return classMap[status] || 'secondary';
}

async function showTransactionModal(type) {
    const modal = document.getElementById('transaction-modal');
    const title = document.getElementById('transaction-modal-title');
    const form = document.getElementById('transaction-form');
    const transactionType = document.getElementById('transaction-type');
    
    title.textContent = type === 'in' ? 'Barang Masuk' : 'Barang Keluar';
    transactionType.value = type;
    
    // Load items for select
    const items = await db.getItems();
    const selectItem = document.getElementById('transaction-item');
    selectItem.innerHTML = '<option value="">Pilih Barang</option>';
    
    items.forEach(item => {
        selectItem.innerHTML += `<option value="${item.id}">${item.code} - ${item.name}</option>`;
    });
    
    // Set today's date
    document.getElementById('transaction-date').valueAsDate = new Date();
    
    // Reset form
    form.reset();
    transactionType.value = type;
    
    // Show modal
    modal.classList.add('active');
}

function viewTransaction(id) {
    // Implement view transaction detail
    alert('View transaction: ' + id);
}

// ==========================================
// CATEGORIES
// ==========================================

async function loadCategories() {
    const categories = await db.getCategories();
    const items = await db.getItems();
    
    const grid = document.getElementById('categories-grid');
    grid.innerHTML = '';
    
    if (categories.length === 0) {
        grid.innerHTML = '<p>Tidak ada data kategori</p>';
        return;
    }
    
    categories.forEach(cat => {
        const itemCount = items.filter(item => item.categoryId === cat.id).length;
        
        grid.innerHTML += `
            <div class="category-card">
                <div class="category-header">
                    <h3>${cat.name}</h3>
                    <div class="category-actions">
                        <button class="btn btn-sm btn-primary" onclick="editCategory('${cat.id}')">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteCategory('${cat.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="category-info">
                    <p>${cat.description || 'Tidak ada deskripsi'}</p>
                    <span class="category-count">${itemCount} Barang</span>
                </div>
            </div>
        `;
    });
}

// ==========================================
// MODAL FUNCTIONS
// ==========================================

function showAddItemModal() {
    document.getElementById('item-modal-title').textContent = 'Tambah Barang';
    document.getElementById('item-form').reset();
    document.getElementById('item-id').value = '';
    document.getElementById('item-modal').classList.add('active');
}

async function editItem(id) {
    const item = await db.getItem(id);
    if (!item) return;
    
    document.getElementById('item-modal-title').textContent = 'Edit Barang';
    document.getElementById('item-id').value = item.id;
    document.getElementById('item-code').value = item.code;
    document.getElementById('item-name').value = item.name;
    document.getElementById('item-category').value = item.categoryId;
    document.getElementById('item-quantity').value = item.quantity;
    document.getElementById('item-unit').value = item.unit;
    document.getElementById('item-location').value = item.location || '';
    document.getElementById('item-description').value = item.description || '';
    
    document.getElementById('item-modal').classList.add('active');
}

async function deleteItem(id) {
    if (confirm('Apakah Anda yakin ingin menghapus barang ini?')) {
        const result = await db.deleteItem(id);
        if (result.success) {
            alert('Barang berhasil dihapus');
            loadItems();
        } else {
            alert('Gagal menghapus barang');
        }
    }
}

function showAddCategoryModal() {
    document.getElementById('category-modal-title').textContent = 'Tambah Kategori';
    document.getElementById('category-form').reset();
    document.getElementById('category-id').value = '';
    document.getElementById('category-modal').classList.add('active');
}

async function editCategory(id) {
    const category = await db.getCategories();
    const cat = category.find(c => c.id === id);
    if (!cat) return;
    
    document.getElementById('category-modal-title').textContent = 'Edit Kategori';
    document.getElementById('category-id').value = cat.id;
    document.getElementById('category-name').value = cat.name;
    document.getElementById('category-description').value = cat.description || '';
    
    document.getElementById('category-modal').classList.add('active');
}

async function deleteCategory(id) {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
        const result = await db.deleteCategory(id);
        if (result.success) {
            alert('Kategori berhasil dihapus');
            loadCategories();
        } else {
            alert('Gagal menghapus kategori');
        }
    }
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// ==========================================
// FORM HANDLERS
// ==========================================

function setupForms() {
    // Item Form
    document.getElementById('item-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const id = document.getElementById('item-id').value;
        const itemData = {
            code: document.getElementById('item-code').value,
            name: document.getElementById('item-name').value,
            categoryId: document.getElementById('item-category').value,
            quantity: parseInt(document.getElementById('item-quantity').value),
            unit: document.getElementById('item-unit').value,
            location: document.getElementById('item-location').value,
            description: document.getElementById('item-description').value
        };
        
        let result;
        if (id) {
            result = await db.updateItem(id, itemData);
        } else {
            result = await db.addItem(itemData);
        }
        
        if (result.success) {
            alert(id ? 'Barang berhasil diupdate' : 'Barang berhasil ditambahkan');
            closeModal('item-modal');
            loadItems();
            loadDashboard();
        } else {
            alert('Gagal menyimpan barang');
        }
    });
    
    // Category Form
    document.getElementById('category-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const id = document.getElementById('category-id').value;
        const categoryData = {
            name: document.getElementById('category-name').value,
            description: document.getElementById('category-description').value
        };
        
        let result;
        if (id) {
            result = await db.updateCategory(id, categoryData);
        } else {
            result = await db.addCategory(categoryData);
        }
        
        if (result.success) {
            alert(id ? 'Kategori berhasil diupdate' : 'Kategori berhasil ditambahkan');
            closeModal('category-modal');
            loadCategories();
        } else {
            alert('Gagal menyimpan kategori');
        }
    });
    
    // Transaction Form
    document.getElementById('transaction-form').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const transactionData = {
            type: document.getElementById('transaction-type').value,
            itemId: document.getElementById('transaction-item').value,
            quantity: parseInt(document.getElementById('transaction-quantity').value),
            date: document.getElementById('transaction-date').value,
            status: document.getElementById('transaction-status').value,
            notes: document.getElementById('transaction-notes').value,
            borrowerName: document.getElementById('borrower-name').value || null,
            borrowerDepartment: document.getElementById('borrower-department').value || null,
            expectedReturnDate: document.getElementById('expected-return-date').value || null,
            damageDescription: document.getElementById('damage-description').value || null
        };
        
        const result = await db.addTransaction(transactionData);
        
        if (result.success) {
            alert('Transaksi berhasil disimpan');
            closeModal('transaction-modal');
            loadTransactions();
            loadDashboard();
        } else {
            alert('Gagal menyimpan transaksi');
        }
    });
}

// ==========================================
// EVENT LISTENERS
// ==========================================

function setupEventListeners() {
    // Search items
    document.getElementById('search-items').addEventListener('input', async function(e) {
        const query = e.target.value;
        const items = await db.searchItems(query);
        displayItems(items);
    });
    
    // Filter items by category
    document.getElementById('filter-category').addEventListener('change', async function(e) {
        const categoryId = e.target.value;
        if (categoryId) {
            const items = await db.filterItemsByCategory(categoryId);
            displayItems(items);
        } else {
            loadItems();
        }
    });
    
    // Filter items by status
    document.getElementById('filter-status').addEventListener('change', async function(e) {
        const status = e.target.value;
        const items = await db.getItems();
        
        let filtered = items;
        if (status === 'available') {
            filtered = items.filter(item => item.quantity > 10);
        } else if (status === 'low') {
            filtered = items.filter(item => item.quantity > 0 && item.quantity <= 10);
        } else if (status === 'out') {
            filtered = items.filter(item => item.quantity === 0);
        }
        
        displayItems(filtered);
    });
    
    // Transaction status change - show/hide additional fields
    document.getElementById('transaction-status').addEventListener('change', function(e) {
        const status = e.target.value;
        const borrowerFields = document.getElementById('borrower-fields');
        const damageFields = document.getElementById('damage-fields');
        
        // Hide all fields first
        borrowerFields.classList.add('hidden');
        damageFields.classList.add('hidden');
        
        // Show relevant fields
        if (status === 'peminjaman') {
            borrowerFields.classList.remove('hidden');
        } else if (status === 'barang_rusak') {
            damageFields.classList.remove('hidden');
        }
    });
    
    // Search transactions
    document.getElementById('search-transactions').addEventListener('input', async function(e) {
        const query = e.target.value.toLowerCase();
        const transactions = await db.getTransactions();
        const items = await db.getItems();
        
        const filtered = transactions.filter(trx => {
            const item = items.find(i => i.id === trx.itemId);
            return trx.id.toLowerCase().includes(query) ||
                   (item && item.name.toLowerCase().includes(query)) ||
                   (item && item.code.toLowerCase().includes(query));
        });
        
        displayTransactions(filtered);
    });
    
    // Filter transactions by type
    document.getElementById('filter-transaction-type').addEventListener('change', async function(e) {
        const type = e.target.value;
        const transactions = await db.getTransactions();
        
        const filtered = type ? transactions.filter(trx => trx.type === type) : transactions;
        displayTransactions(filtered);
    });
    
    // Filter transactions by status
    document.getElementById('filter-transaction-status').addEventListener('change', async function(e) {
        const status = e.target.value;
        const transactions = await db.getTransactions();
        
        const filtered = status ? transactions.filter(trx => trx.status === status) : transactions;
        displayTransactions(filtered);
    });
    
    // Filter transactions by date
    document.getElementById('filter-transaction-date').addEventListener('change', async function(e) {
        const date = e.target.value;
        const transactions = await db.getTransactions();
        
        const filtered = date ? transactions.filter(trx => trx.date === date) : transactions;
        displayTransactions(filtered);
    });
    
    // Close modal when clicking outside
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

function generateReport() {
    alert('Fitur generate laporan akan segera tersedia');
    // TODO: Implementasi generate laporan (PDF/Excel)
}
