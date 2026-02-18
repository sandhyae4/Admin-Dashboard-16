const users = [
    { name: "Sandhya", email: "sandhya@gmail.com", status: "Active" },
    { name: "Junnu", email: "junnu@gmail.com", status: "Active" },
    { name: "Yashna", email: "yashna@gmail.com", status: "Pending" },
    { name: "Yash", email: "yash@gmail.com", status: "Active" },
    { name: "Mahesh", email: "mahesh@gmail.com", status: "Active" },
    { name: "Sandesh", email: "sandesh@gmail.com", status: "Pending" },
    { name: "Bhagya", email: "bhagya@gmail.com", status: "Active" },
    { name: "Sankar Reddy", email: "sankarreddy@gmail.com", status: "Active" },
    { name: "Meghaa", email: "meghaa@gmail.com", status: "Pending" },
    { name: "Yashwin", email: "yashwin@gmail.com", status: "Active" },
    { name: "Yashwik", email: "yashwik@gmail.com", status: "Active" },
    { name: "Yashnesh", email: "yashnesh@gmail.com", status: "Pending" }
]

function showPage(pageId) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"))
    document.getElementById(pageId).classList.add("active")
    document.getElementById("pageTitle").innerText =
        pageId.charAt(0).toUpperCase() + pageId.slice(1)
}

function loadUsers() {
    const table = document.getElementById("usersTable")
    table.innerHTML = ""

    users.forEach(u => {
        table.innerHTML += `
            <tr>
                <td>${u.name}</td>
                <td>${u.email}</td>
                <td class="${u.status.toLowerCase()}">${u.status}</td>
            </tr>
        `
    })

    document.getElementById("totalUsers").innerText = users.length
    document.getElementById("pendingUsers").innerText =
        users.filter(u => u.status === "Pending").length
}

loadUsers()

function openReport(type) {
    const box = document.getElementById("reportResult")
    if (type === "revenue") {
        box.innerHTML = "<h3>Monthly Revenue</h3><p>Revenue increased by <b>18%</b> this month.</p>"
    }
    if (type === "activity") {
        box.innerHTML = "<h3>User Activity</h3><p>Pending users have incomplete profiles or verification.</p>"
    }
    if (type === "orders") {
        box.innerHTML = "<h3>Order Summary</h3><p>Completed: 302 | Pending: 18</p>"
    }
}

function openSetting(type) {
    const box = document.getElementById("settingsResult")
    if (type === "notify") {
        box.innerHTML = "<h3>Notifications</h3><label><input type='checkbox' checked> Email Alerts</label>"
    }
    if (type === "password") {
        box.innerHTML = "<h3>Change Password</h3><input type='password' placeholder='New Password'>"
    }
    if (type === "theme") {
        box.innerHTML = "<h3>Theme</h3><select><option>Sky Blue</option><option>Dark</option></select>"
    }
}

new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: ["Jan","Feb","Mar","Apr","May","Jun"],
        datasets: [{
            data: [12000,19000,15000,22000,26000,30000],
            borderColor: "#0284c7",
            tension: 0.4
        }]
    }
})

new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: ["Total Users","Pending Users"],
        datasets: [{
            data: [users.length, users.filter(u => u.status==="Pending").length],
            backgroundColor: ["#38bdf8","#fbbf24"]
        }]
    }
})
