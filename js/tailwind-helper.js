// Tailwind CSS Helper Functions untuk styling dinamis

// Badge styling berdasarkan status
function getBadgeClasses(status, type = 'stock') {
    if (type === 'stock') {
        const statusClasses = {
            'success': 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold',
            'warning': 'bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold',
            'danger': 'bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold'
        };
        return statusClasses[status] || 'bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold';
    } else if (type === 'transaction-type') {
        const typeClasses = {
            'success': 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1',
            'danger': 'bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1'
        };
        return typeClasses[status] || 'bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1';
    } else if (type === 'transaction-status') {
        const statusClasses = {
            'success': 'bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold',
            'warning': 'bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-semibold',
            'danger': 'bg-red-100 text-red-800 px-3 py-1 rounded-full text-xs font-semibold',
            'secondary': 'bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold'
        };
        return statusClasses[status] || 'bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-xs font-semibold';
    }
}

// Button action styling
function getActionButtonClasses(type) {
    const buttonClasses = {
        'primary': 'bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm',
        'danger': 'bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm',
        'secondary': 'bg-gray-600 hover:bg-gray-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm'
    };
    return buttonClasses[type] || buttonClasses['primary'];
}

// Update page title
function updatePageTitle(title) {
    const pageTitleElement = document.getElementById('page-title');
    if (pageTitleElement) {
        pageTitleElement.textContent = title;
    }
}

// Set active navigation
function setActiveNav(navLinks) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        link.classList.remove('bg-blue-800', 'text-white');
        link.classList.add('text-blue-200');
    });
}

// Add active class to navigation
function addActiveNav(link) {
    link.classList.add('active', 'bg-blue-800', 'text-white');
    link.classList.remove('text-blue-200');
}
