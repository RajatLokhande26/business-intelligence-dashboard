// ========== AUTH ==========
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "rajat1234@gmail.com" && password === "260906") {
        showToast("Login Successful! Welcome back, Admin.", "success");
        setTimeout(() => {
            window.location = "dashboard.html";
        }, 500);
    } else {
        showToast("Invalid Email or Password. Please try again.", "error");
    }
}

function logout() {
    showToast("Logging out...", "info");
    setTimeout(() => {
        window.location = "login.html";
    }, 500);
}

// ========== DARK MODE ==========
let isDark = false;

function toggleDarkMode() {
    const body = document.getElementById("dashboardBody");
    const btn = document.getElementById("darkBtn");

    isDark = !isDark;

    if (isDark) {
        body.classList.add("dark-mode");
        btn.textContent = "☀️";
        btn.style.background = "#2b2b2b";
        btn.style.color = "#ffd700";
        localStorage.setItem("darkMode", "enabled");
        showToast("Dark mode enabled", "info");
    } else {
        body.classList.remove("dark-mode");
        btn.textContent = "🌙";
        btn.style.background = "#f0f2f5";
        btn.style.color = "#1a2332";
        localStorage.setItem("darkMode", "disabled");
        showToast("Light mode enabled", "info");
    }
}

// Check for saved dark mode preference
document.addEventListener("DOMContentLoaded", function() {
    const darkMode = localStorage.getItem("darkMode");
    if (darkMode === "enabled") {
        toggleDarkMode();
    }
});

// ========== DATE DISPLAY ==========
function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const dateElement = document.getElementById("currentDate");
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

// ========== TOAST NOTIFICATIONS ==========
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");
    const toastIcon = document.getElementById("toastIcon");

    if (!toast) return;

    toastMessage.textContent = message;
    
    // Set icon and color based on type
    toast.className = "toast";
    if (type === "success") {
        toastIcon.className = "fa-solid fa-circle-check";
        toastIcon.style.color = "#28a745";
        toast.classList.add("toast-success");
    } else if (type === "error") {
        toastIcon.className = "fa-solid fa-circle-xmark";
        toastIcon.style.color = "#dc3545";
        toast.classList.add("toast-error");
    } else if (type === "info") {
        toastIcon.className = "fa-solid fa-circle-info";
        toastIcon.style.color = "#007bff";
        toast.classList.add("toast-info");
    }

    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// ========== NOTIFICATIONS DROPDOWN ==========
function toggleNotifications() {
    const dropdown = document.getElementById("notifDropdown");
    if (dropdown) {
        dropdown.classList.toggle("show");
        // Close dropdown when clicking outside
        if (dropdown.classList.contains("show")) {
            document.addEventListener("click", function closeDropdown(e) {
                if (!dropdown.parentElement.contains(e.target)) {
                    dropdown.classList.remove("show");
                    document.removeEventListener("click", closeDropdown);
                }
            });
        }
    }
}

// ========== LAST UPDATE TIME ==========
function updateLastUpdate() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
    const updateElement = document.getElementById("lastUpdate");
    if (updateElement) {
        updateElement.textContent = timeString;
    }
}

// ========== CHARTS ==========
let salesChart, lineChart, doughnutChart;

// Sales Chart (Bar)
function initSalesChart(data = null) {
    const ctx = document.getElementById("salesChart");
    if (!ctx) return;

    const labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const defaultData = [12000, 18000, 15000, 22000, 26000, 30000, 28000, 34000, 31000, 37000, 40000, 45000];

    if (salesChart) {
        salesChart.destroy();
    }

    salesChart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Sales (₹)",
                data: data || defaultData,
                backgroundColor: [
                    'rgba(0, 123, 255, 0.8)',
                    'rgba(0, 123, 255, 0.7)',
                    'rgba(0, 123, 255, 0.6)',
                    'rgba(0, 123, 255, 0.8)',
                    'rgba(0, 123, 255, 0.7)',
                    'rgba(0, 123, 255, 0.6)',
                    'rgba(0, 123, 255, 0.8)',
                    'rgba(0, 123, 255, 0.7)',
                    'rgba(0, 123, 255, 0.6)',
                    'rgba(0, 123, 255, 0.8)',
                    'rgba(0, 123, 255, 0.7)',
                    'rgba(0, 123, 255, 0.6)'
                ],
                borderColor: '#007bff',
                borderWidth: 1,
                borderRadius: 6,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false,
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return "₹" + (value / 1000) + "k";
                        }
                    }
                }
            }
        }
    });
}

// Pie Chart
function initPieChart() {
    const ctx = document.getElementById("pieChart");
    if (!ctx) return;

    new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Electronics", "Clothing", "Furniture", "Books", "Others"],
            datasets: [{
                data: [35, 25, 20, 12, 8],
                backgroundColor: [
                    "#007bff",
                    "#28a745",
                    "#ffc107",
                    "#dc3545",
                    "#6f42c1"
                ],
                borderWidth: 2,
                borderColor: "#fff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        padding: 15,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            }
        }
    });
}

// Line Chart (Revenue Trend)
function initLineChart() {
    const ctx = document.getElementById("lineChart");
    if (!ctx) return;

    lineChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8"],
            datasets: [{
                label: "Revenue",
                data: [8500, 9200, 7800, 11000, 9800, 12500, 14200, 16800],
                borderColor: "#007bff",
                backgroundColor: "rgba(0, 123, 255, 0.1)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#007bff",
                pointRadius: 4,
            }, {
                label: "Expenses",
                data: [4200, 4800, 3900, 5200, 4700, 5800, 6200, 7100],
                borderColor: "#dc3545",
                backgroundColor: "rgba(220, 53, 69, 0.1)",
                fill: true,
                tension: 0.4,
                pointBackgroundColor: "#dc3545",
                pointRadius: 4,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "top",
                    labels: {
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return "₹" + (value / 1000) + "k";
                        }
                    }
                }
            }
        }
    });
}

// Doughnut Chart (Top Products)
function initDoughnutChart() {
    const ctx = document.getElementById("doughnutChart");
    if (!ctx) return;

    doughnutChart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: ["Laptops", "Smartphones", "Headphones", "Monitors", "Accessories"],
            datasets: [{
                data: [30, 25, 18, 15, 12],
                backgroundColor: [
                    "#007bff",
                    "#28a745",
                    "#ffc107",
                    "#dc3545",
                    "#6f42c1"
                ],
                borderWidth: 2,
                borderColor: "#fff"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: "bottom",
                    labels: {
                        padding: 12,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                }
            },
            cutout: '65%'
        }
    });
}

// ========== CHART FILTER ==========
function updateChartFilter() {
    const filter = document.getElementById("chartFilter").value;
    let data = [];
    
    const allData = [12000, 18000, 15000, 22000, 26000, 30000, 28000, 34000, 31000, 37000, 40000, 45000];
    
    if (filter === "6") {
        data = allData.slice(6);
    } else if (filter === "12") {
        data = allData.slice(0, 12);
    } else {
        data = allData;
    }
    
    if (salesChart) {
        salesChart.data.datasets[0].data = data;
        salesChart.update();
        showToast("Chart updated with new data range", "info");
    }
}

// ========== CSV IMPORT ==========
function loadCSV() {
    const file = document.getElementById("csvFile").files[0];
    if (!file) {
        showToast("Please select a CSV file first.", "error");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const text = e.target.result;
            const rows = text.trim().split("\n");
            const labels = [];
            const values = [];

            for (let i = 1; i < rows.length; i++) {
                const cols = rows[i].split(",");
                if (cols.length >= 2) {
                    const label = cols[0].trim();
                    const value = Number(cols[1].trim());
                    if (label && !isNaN(value)) {
                        labels.push(label);
                        values.push(value);
                    }
                }
            }

            if (labels.length === 0) {
                showToast("No valid data found in CSV. Please check format.", "error");
                return;
            }

            if (salesChart) {
                salesChart.data.labels = labels;
                salesChart.data.datasets[0].data = values;
                salesChart.update();
                showToast(`CSV Imported Successfully! ${labels.length} months loaded.`, "success");
                updateLastUpdate();
            }
        } catch (error) {
            showToast("Error reading CSV file. Please check format.", "error");
            console.error(error);
        }
    };
    reader.readAsText(file);
}

// ========== EXPORT CSV ==========
function downloadCSV() {
    try {
        let csv = "Order,Customer,Product,Amount,Status,Date\n";
        csv += "1001,Rahul Sharma,Laptop,65000,Completed,2026-07-09\n";
        csv += "1002,Priya Patel,Headphones,3200,Pending,2026-07-08\n";
        csv += "1003,Aman Verma,Keyboard,2500,Completed,2026-07-08\n";
        csv += "1004,Sneha Gupta,Mouse,1200,Cancelled,2026-07-07\n";
        csv += "1005,Vikas Singh,Monitor,15000,Completed,2026-07-07\n";
        csv += "1006,Ananya Reddy,Smartphone,45000,Pending,2026-07-06\n";
        csv += "1007,Arjun Mehta,Tablet,25000,Completed,2026-07-06\n";
        csv += "1008,Kavya Nair,Smartwatch,8500,Cancelled,2026-07-05\n";

        const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "SalesReport_" + new Date().toISOString().slice(0,10) + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        showToast("CSV report downloaded successfully!", "success");
    } catch (error) {
        showToast("Error downloading CSV.", "error");
        console.error(error);
    }
}

// ========== EXPORT PDF ==========
function exportPDF() {
    showToast("PDF export feature coming soon!", "info");
}

// ========== REFRESH DATA ==========
function refreshData() {
    showToast("Refreshing data...", "info");
    setTimeout(() => {
        updateLastUpdate();
        // Reset chart to default data
        if (salesChart) {
            const defaultData = [12000, 18000, 15000, 22000, 26000, 30000, 28000, 34000, 31000, 37000, 40000, 45000];
            salesChart.data.datasets[0].data = defaultData;
            salesChart.update();
        }
        showToast("Data refreshed successfully!", "success");
    }, 1000);
}

// ========== ANIMATE KPI CARDS ==========
function animateValue(id, start, end, duration) {
    const obj = document.getElementById(id);
    if (!obj) return;

    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(function() {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        // Format with commas for thousands
        obj.textContent = Math.round(current).toLocaleString();
    }, 16);
}

// ========== TABLE FILTER ==========
function filterTable() {
    const input = document.getElementById("tableSearch");
    const statusFilter = document.getElementById("statusFilter");
    const filter = input ? input.value.toLowerCase() : "";
    const status = statusFilter ? statusFilter.value : "all";
    const table = document.getElementById("salesTable");
    const rows = table.getElementsByTagName("tr");

    let visibleCount = 0;
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i];
        const cells = row.getElementsByTagName("td");
        if (cells.length === 0) continue;

        const customer = cells[1] ? cells[1].textContent.toLowerCase() : "";
        const product = cells[2] ? cells[2].textContent.toLowerCase() : "";
        const statusText = cells[4] ? cells[4].textContent.toLowerCase().trim() : "";
        
        const matchesSearch = customer.includes(filter) || product.includes(filter);
        const matchesStatus = status === "all" || statusText === status;
        
        if (matchesSearch && matchesStatus) {
            row.style.display = "";
            visibleCount++;
        } else {
            row.style.display = "none";
        }
    }

    // Update entry count
    document.getElementById("totalEntries").textContent = visibleCount;
    document.getElementById("endEntry").textContent = Math.min(visibleCount, 8);
    showToast(`Showing ${visibleCount} entries`, "info");
}

// ========== TABLE SORT ==========
let sortDirection = {};

function sortTable(columnIndex) {
    const table = document.getElementById("salesTable");
    const tbody = table.getElementsByTagName("tbody")[0];
    const rows = Array.from(tbody.getElementsByTagName("tr"));
    
    // Toggle sort direction
    if (!sortDirection[columnIndex]) {
        sortDirection[columnIndex] = "asc";
    } else if (sortDirection[columnIndex] === "asc") {
        sortDirection[columnIndex] = "desc";
    } else {
        sortDirection[columnIndex] = "asc";
    }
    
    const direction = sortDirection[columnIndex];
    
    rows.sort((a, b) => {
        const aCells = a.getElementsByTagName("td");
        const bCells = b.getElementsByTagName("td");
        
        if (aCells.length <= columnIndex || bCells.length <= columnIndex) return 0;
        
        let aValue = aCells[columnIndex].textContent.trim();
        let bValue = bCells[columnIndex].textContent.trim();
        
        // Check if values are numbers (remove currency symbols and commas)
        const aNum = parseFloat(aValue.replace(/[₹,]/g, ""));
        const bNum = parseFloat(bValue.replace(/[₹,]/g, ""));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return direction === "asc" ? aNum - bNum : bNum - aNum;
        }
        
        return direction === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
    });
    
    // Re-append sorted rows
    rows.forEach(row => tbody.appendChild(row));
    showToast(`Sorted column ${direction === "asc" ? "↑" : "↓"}`, "info");
}

// ========== PAGINATION ==========
let currentPage = 1;
const rowsPerPage = 5;

function updatePagination() {
    const table = document.getElementById("salesTable");
    const rows = table.getElementsByTagName("tr");
    let visibleRows = [];
    
    for (let i = 1; i < rows.length; i++) {
        if (rows[i].style.display !== "none") {
            visibleRows.push(rows[i]);
        }
    }
    
    const totalPages = Math.ceil(visibleRows.length / rowsPerPage);
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;
    
    const start = (currentPage - 1) * rowsPerPage;
    const end = Math.min(start + rowsPerPage, visibleRows.length);
    
    // Hide all rows first
    for (let i = 0; i < visibleRows.length; i++) {
        visibleRows[i].style.display = "none";
    }
    
    // Show current page rows
    for (let i = start; i < end; i++) {
        visibleRows[i].style.display = "";
    }
    
    // Update pagination info
    document.getElementById("startEntry").textContent = visibleRows.length > 0 ? start + 1 : 0;
    document.getElementById("endEntry").textContent = end;
    document.getElementById("totalEntries").textContent = visibleRows.length;
    document.getElementById("pageInfo").textContent = `Page ${currentPage} of ${totalPages || 1}`;
    
    document.getElementById("prevBtn").disabled = currentPage === 1;
    document.getElementById("nextBtn").disabled = currentPage === totalPages || totalPages === 0;
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        updatePagination();
    }
}

function nextPage() {
    const table = document.getElementById("salesTable");
    const rows = table.getElementsByTagName("tr");
    let visibleRows = [];
    for (let i = 1; i < rows.length; i++) {
        if (rows[i].style.display !== "none") {
            visibleRows.push(rows[i]);
        }
    }
    const totalPages = Math.ceil(visibleRows.length / rowsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        updatePagination();
    }
}

// ========== VIEW ORDER (Modal) ==========
function viewOrder(orderId) {
    const modal = document.getElementById("orderModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    
    // Sample order data
    const orders = {
        "#1001": { customer: "Rahul Sharma", product: "Laptop", amount: "₹65,000", status: "Completed", date: "2026-07-09", items: 1 },
        "#1002": { customer: "Priya Patel", product: "Headphones", amount: "₹3,200", status: "Pending", date: "2026-07-08", items: 2 },
        "#1003": { customer: "Aman Verma", product: "Keyboard", amount: "₹2,500", status: "Completed", date: "2026-07-08", items: 1 },
        "#1004": { customer: "Sneha Gupta", product: "Mouse", amount: "₹1,200", status: "Cancelled", date: "2026-07-07", items: 3 },
        "#1005": { customer: "Vikas Singh", product: "Monitor", amount: "₹15,000", status: "Completed", date: "2026-07-07", items: 1 },
        "#1006": { customer: "Ananya Reddy", product: "Smartphone", amount: "₹45,000", status: "Pending", date: "2026-07-06", items: 1 },
        "#1007": { customer: "Arjun Mehta", product: "Tablet", amount: "₹25,000", status: "Completed", date: "2026-07-06", items: 2 },
        "#1008": { customer: "Kavya Nair", product: "Smartwatch", amount: "₹8,500", status: "Cancelled", date: "2026-07-05", items: 1 }
    };
    
    const order = orders[orderId];
    if (!order) {
        showToast("Order not found", "error");
        return;
    }
    
    modalTitle.textContent = `Order ${orderId}`;
    modalBody.innerHTML = `
        <div class="order-details">
            <div class="detail-row">
                <span class="detail-label">Customer:</span>
                <span class="detail-value">${order.customer}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Product:</span>
                <span class="detail-value">${order.product}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Amount:</span>
                <span class="detail-value">${order.amount}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Status:</span>
                <span class="detail-value"><span class="${order.status.toLowerCase()}">${order.status}</span></span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${order.date}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Items:</span>
                <span class="detail-value">${order.items}</span>
            </div>
        </div>
    `;
    
    modal.style.display = "flex";
}

function closeModal() {
    document.getElementById("orderModal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById("orderModal");
    if (event.target === modal) {
        modal.style.display = "none";
    }
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener("keydown", function(e) {
    // Escape key to close modal
    if (e.key === "Escape") {
        closeModal();
        const dropdown = document.getElementById("notifDropdown");
        if (dropdown) dropdown.classList.remove("show");
    }
    
    // Ctrl + R to refresh
    if (e.ctrlKey && e.key === "r") {
        e.preventDefault();
        refreshData();
    }
    
    // Ctrl + D for dark mode
    if (e.ctrlKey && e.key === "d") {
        e.preventDefault();
        toggleDarkMode();
    }
});

// ========== AUTO-REFRESH EVERY 5 MINUTES ==========
setInterval(function() {
    updateLastUpdate();
}, 300000);

// ========== INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", function() {
    // Update date and time
    updateDate();
    updateLastUpdate();
    
    // Initialize charts
    initSalesChart();
    initPieChart();
    initLineChart();
    initDoughnutChart();
    
    // Animate KPI cards
    animateValue("revenue", 0, 52000, 2000);
    animateValue("orders", 0, 1250, 2000);
    animateValue("customers", 0, 850, 2000);
    animateValue("profit", 0, 12400, 2000);
    
    // Initialize pagination
    updatePagination();
    
    // Auto-close notifications on click outside
    document.addEventListener("click", function(e) {
        const wrapper = document.querySelector(".notification-wrapper");
        if (wrapper && !wrapper.contains(e.target)) {
            const dropdown = document.getElementById("notifDropdown");
            if (dropdown) dropdown.classList.remove("show");
        }
    });

    // Enter key support for login
    const passwordInput = document.getElementById("password");
    if (passwordInput) {
        passwordInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                login();
            }
        });
    }
    const emailInput = document.getElementById("email");
    if (emailInput) {
        emailInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                login();
            }
        });
    }
    
    // Search input with Enter key
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                const query = this.value;
                if (query.trim()) {
                    showToast(`Searching for: "${query}"`, "info");
                    // Filter the table
                    const tableSearch = document.getElementById("tableSearch");
                    if (tableSearch) {
                        tableSearch.value = query;
                        filterTable();
                    }
                }
            }
        });
    }
});
// ========== PROFILE IMAGE UPLOAD ==========
function updateProfileImage(event) {
    const file = event.target.files[0];
    if (!file) return;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        showToast("Image size should be less than 5MB", "error");
        return;
    }

    // Check file type
    if (!file.type.startsWith('image/')) {
        showToast("Please select an image file", "error");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const img = document.getElementById('profileImage');
        img.src = e.target.result;
        
        // Save to localStorage for persistence
        try {
            localStorage.setItem('profileImage', e.target.result);
            showToast("Profile picture updated successfully! 🎉", "success");
        } catch (error) {
            // If image is too large for localStorage
            showToast("Image saved for this session only (too large for storage)", "info");
        }
    };
    reader.readAsDataURL(file);
}

// Load saved profile image on page load
document.addEventListener("DOMContentLoaded", function() {
    // ... your existing code ...
    
    // Load saved profile image
    const savedImage = localStorage.getItem('profileImage');
    if (savedImage) {
        const img = document.getElementById('profileImage');
        if (img) {
            img.src = savedImage;
        }
    }
});