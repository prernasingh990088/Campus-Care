
// "use strict";

// const tableBody = document.getElementById("complaints-table");
// const messageBox = document.getElementById("admin-message");

// function escapeHTML(value) {
//     return String(value ?? "").replace(/[&<>"']/g, function (char) {
//         const entities = {
//             "&": "&amp;",
//             "<": "&lt;",
//             ">": "&gt;",
//             '"': "&quot;",
//             "'": "&#39;"
//         };

//         return entities[char];
//     });
// }

// function showMessage(message, isError = false) {
//     messageBox.textContent = message;
//     messageBox.style.color = isError ? "#c0392b" : "#23845e";
// }

// async function loadAdminData() {
//     try {
//         showMessage("Loading dashboard...");

//         const [complaintResponse, statsResponse] = await Promise.all([
//             fetch("/api/complaints"),
//             fetch("/api/stats")
//         ]);

//         if (!complaintResponse.ok || !statsResponse.ok) {
//             throw new Error("Could not load dashboard data.");
//         }

//         const complaintData = await complaintResponse.json();
//         const stats = await statsResponse.json();

//         const complaints = Array.isArray(complaintData)
//             ? complaintData
//             : (complaintData.complaints || []);

//         updateStats(stats);
//         updateDepartments(stats.by_department || []);
//         renderComplaints(complaints);

//         showMessage("Dashboard updated successfully.");

//     } catch (error) {
//         console.error(error);

//         showMessage(
//             "Dashboard load nahi hua. Flask terminal ka error check karo.",
//             true
//         );

//         tableBody.innerHTML =
//             '<tr><td colspan="7">Unable to load complaints.</td></tr>';
//     }
// }

// function updateStats(stats) {
//     document.getElementById("total-count").textContent = stats.total ?? 0;
//     document.getElementById("pending-count").textContent = stats.pending ?? 0;
//     document.getElementById("progress-count").textContent = stats.in_progress ?? 0;
//     document.getElementById("resolved-count").textContent = stats.resolved ?? 0;
//     document.getElementById("review-count").textContent = stats.human_review ?? 0;
// }

// function updateDepartments(departments) {
//     const container = document.getElementById("department-list");

//     if (!departments.length) {
//         container.textContent = "No department records available.";
//         return;
//     }

//     container.innerHTML = departments.map(item => `
//         <div class="department-item">
//             <span>${escapeHTML(item.department)}</span>
//             <strong>${Number(item.count) || 0}</strong>
//         </div>
//     `).join("");
// }

// function renderComplaints(complaints) {
//     document.getElementById("complaint-total").textContent =
//         `${complaints.length} records`;

//     if (!complaints.length) {
//         tableBody.innerHTML =
//             '<tr><td colspan="7">No complaints submitted yet.</td></tr>';
//         return;
//     }

//     tableBody.innerHTML = complaints.map(item => {
//         let currentStatus = item.status || "Pending";

//         if (currentStatus === "Routed") {
//             currentStatus = "Pending";
//         }

//         const location = [
//             item.block,
//             item.floor ? `Floor ${item.floor}` : "",
//             item.room ? `Room ${item.room}` : ""
//         ].filter(Boolean).join(", ") || "Not provided";

//         const statuses = [
//             "Pending",
//             "In Progress",
//             "Resolved",
//             "Human Review"
//         ];

//         const options = statuses.map(status => `
//             <option value="${status}"
//                 ${currentStatus === status ? "selected" : ""}>
//                 ${status}
//             </option>
//         `).join("");

//         return `
//             <tr>
//                 <td class="ticket-id">${escapeHTML(item.ticket_id)}</td>
//                 <td>${escapeHTML(item.message)}</td>
//                 <td>${escapeHTML(item.department)}</td>
//                 <td>${escapeHTML(item.urgency)}</td>
//                 <td>${escapeHTML(location)}</td>
//                 <td>${escapeHTML(currentStatus)}</td>
//                 <td>
//                     <select class="status-select"
//                         data-ticket="${escapeHTML(item.ticket_id)}">
//                         ${options}
//                     </select>
//                 </td>
//             </tr>
//         `;
//     }).join("");
// }

// tableBody.addEventListener("change", async function (event) {
//     const select = event.target;

//     if (!select.classList.contains("status-select")) {
//         return;
//     }

//     const ticketId = select.dataset.ticket;
//     const newStatus = select.value;

//     try {
//         select.disabled = true;

//         const response = await fetch(
//             `/api/complaints/${encodeURIComponent(ticketId)}/status`,
//             {
//                 method: "PUT",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({
//                     status: newStatus
//                 })
//             }
//         );

//         const result = await response.json();

//         if (!response.ok) {
//             throw new Error(result.error || "Status update failed.");
//         }

//         showMessage("Complaint status updated successfully.");
//         await loadAdminData();

//     } catch (error) {
//         console.error(error);
//         showMessage(error.message, true);
//         await loadAdminData();

//     } finally {
//         select.disabled = false;
//     }
// });

// document.getElementById("refresh-btn")
//     .addEventListener("click", loadAdminData);

// loadAdminData();

"use strict";

const tableBody = document.getElementById("complaints-table");
const messageBox = document.getElementById("admin-message");
let allComplaints = [];

// Escape HTML to prevent unsafe rendering
function escapeHTML(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        function (char) {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[char];
        }
    );
}


// Display messages
function showMessage(message, isError = false) {
    messageBox.textContent = message;

    messageBox.style.color = isError
        ? "#c0392b"
        : "#23845e";
}


// Load dashboard
async function loadAdminData() {
    try {
        showMessage("Loading dashboard...");

        const [complaintResponse, statsResponse] =
            await Promise.all([
                fetch("/api/complaints"),
                fetch("/api/stats")
            ]);

        if (!complaintResponse.ok ||
            !statsResponse.ok) {
            throw new Error(
                "Could not load dashboard data."
            );
        }

        const complaintData =
            await complaintResponse.json();

        const stats =
            await statsResponse.json();

        const complaints = Array.isArray(complaintData)
            ? complaintData
            : complaintData.complaints || [];

        updateStats(stats);

        updateDepartments(
            stats.by_department || []
        );

        allComplaints = complaints;
        renderComplaints(complaints);

        showMessage("Dashboard updated successfully.");

    } catch (error) {
        console.error(error);

        showMessage(
            "Dashboard could not load. Check the Flask terminal.",
            true
        );

        tableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    Unable to load complaints.
                </td>
            </tr>
        `;
    }
}


// Statistics
function updateStats(stats) {
    document.getElementById("total-count").textContent =
        stats.total ?? 0;

    document.getElementById("pending-count").textContent =
        stats.pending ?? 0;

    document.getElementById("progress-count").textContent =
        stats.in_progress ?? 0;

    document.getElementById("resolved-count").textContent =
        stats.resolved ?? 0;

    document.getElementById("review-count").textContent =
        stats.human_review ?? 0;
}


// Department counts
function updateDepartments(departments) {
    const container =
        document.getElementById("department-list");

    if (!departments.length) {
        container.textContent =
            "No department records available.";

        return;
    }

    container.innerHTML = departments.map(item => `
        <div class="department-item">
            <span>${escapeHTML(item.department)}</span>
            <strong>${Number(item.count) || 0}</strong>
        </div>
    `).join("");
}


// // Complaint table
// function renderComplaints(complaints) {
//     document.getElementById("complaint-total").textContent =
//         `${complaints.length} records`;

//     if (!complaints.length) {
//         tableBody.innerHTML = `
//             <tr>
//                 <td colspan="7">
//                     No complaints submitted yet.
//                 </td>
//             </tr>
//         `;

//         return;
//     }

//     const statuses = [
//         "Pending",
//         "In Progress",
//         "Resolved",
//         "Human Review"
//     ];

//     tableBody.innerHTML = complaints.map(item => {
//         let currentStatus = item.status || "Pending";

//         // Old status migration support
//         if (currentStatus === "Routed") {
//             currentStatus = "Pending";
//         }

//         const location = [
//             item.block ? `Block ${item.block}` : "",
//             item.floor ? `Floor ${item.floor}` : "",
//             item.room ? `Room ${item.room}` : ""
//         ].filter(Boolean).join(", ") || "Not provided";

//         const options = statuses.map(status => `
//             <option
//                 value="${escapeHTML(status)}"
//                 ${currentStatus === status ? "selected" : ""}
//             >
//                 ${escapeHTML(status)}
//             </option>
//         `).join("");

//         return `
//             <tr>
//                 <td class="ticket-id">
//                     ${escapeHTML(item.ticket_id)}
//                 </td>

//                 <td>
//                     ${escapeHTML(item.message)}
//                 </td>

//                 <td>
//                     ${escapeHTML(item.department)}
//                 </td>

//                 <td>
//                     ${escapeHTML(item.urgency)}
//                 </td>

//                 <td>
//                     ${escapeHTML(location)}
//                 </td>

//                 <td>
//                     ${escapeHTML(currentStatus)}
//                 </td>

//                 <td>
//                     <select
//                         class="status-select"
//                         data-ticket="${escapeHTML(item.ticket_id)}"
//                     >
//                         ${options}
//                     </select>
//                 </td>
//             </tr>
//         `;
//     }).join("");
// 


// Complaint table with filters
function renderComplaints(complaints) {

    const searchInput =
        document.getElementById("search-input").value.toLowerCase();

    const departmentFilter =
        document.getElementById("department-filter").value;

    const urgencyFilter =
        document.getElementById("urgency-filter").value;

    const statusFilter =
        document.getElementById("status-filter").value;

    const filteredComplaints = complaints.filter(item => {

        const searchMatch =
            String(item.ticket_id || "").toLowerCase().includes(searchInput) ||
            String(item.message || "").toLowerCase().includes(searchInput);

        const departmentMatch =
            !departmentFilter || item.department === departmentFilter;

        const urgencyMatch =
            !urgencyFilter || item.urgency === urgencyFilter;

        let currentStatus = item.status || "Pending";

        if (currentStatus === "Routed") {
            currentStatus = "Pending";
        }

        const statusMatch =
            !statusFilter || currentStatus === statusFilter;

        return searchMatch &&
               departmentMatch &&
               urgencyMatch &&
               statusMatch;
    });

    document.getElementById("complaint-total").textContent =
        `${filteredComplaints.length} records`;

    if (!filteredComplaints.length) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    No matching complaints found.
                </td>
            </tr>
        `;
        return;
    }

    const statuses = [
        "Pending",
        "In Progress",
        "Resolved",
        "Human Review"
    ];

    tableBody.innerHTML = filteredComplaints.map(item => {

        let currentStatus = item.status || "Pending";

        if (currentStatus === "Routed") {
            currentStatus = "Pending";
        }

        const location = [
            item.block ? `Block ${item.block}` : "",
            item.floor ? `Floor ${item.floor}` : "",
            item.room ? `Room ${item.room}` : ""
        ].filter(Boolean).join(", ") || "Not provided";

        const options = statuses.map(status => `
            <option
                value="${escapeHTML(status)}"
                ${currentStatus === status ? "selected" : ""}
            >
                ${escapeHTML(status)}
            </option>
        `).join("");

        return `
            <tr>
                <td class="ticket-id">
                    ${escapeHTML(item.ticket_id)}
                </td>

                <td>
                    ${escapeHTML(item.message)}
                </td>

                <td>
                    ${escapeHTML(item.department)}
                </td>

                <td>
                    ${escapeHTML(item.urgency)}
                </td>

                <td>
                    ${escapeHTML(location)}
                </td>

                <td>
                    ${escapeHTML(currentStatus)}
                </td>

                <td>
                    <select
                        class="status-select"
                        data-ticket="${escapeHTML(item.ticket_id)}"
                    >
                        ${options}
                    </select>
                </td>
            </tr>
        `;
    }).join("");
}

// Update complaint status
tableBody.addEventListener("change", async (event) => {
    const select = event.target;

    if (!select.classList.contains("status-select")) {
        return;
    }

    const ticketId = select.dataset.ticket;
    const newStatus = select.value;

    try {
        select.disabled = true;

        const response = await fetch(
            `/api/complaints/${encodeURIComponent(ticketId)}/status`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.error || "Status update failed."
            );
        }

        showMessage(
            "Complaint status updated successfully."
        );

        await loadAdminData();

    } catch (error) {
        console.error(error);

        showMessage(
            error.message || "Status update failed.",
            true
        );

        await loadAdminData();

    } finally {
        select.disabled = false;
    }
});


// Refresh dashboard
document.getElementById("refresh-btn")
    .addEventListener("click", loadAdminData);


// Load on page open
loadAdminData();
// Search filter
document.getElementById("search-input")
    .addEventListener("input", () => {
        renderComplaints(allComplaints);
    });


// Department filter
document.getElementById("department-filter")
    .addEventListener("change", () => {
        renderComplaints(allComplaints);
    });


// Urgency filter
document.getElementById("urgency-filter")
    .addEventListener("change", () => {
        renderComplaints(allComplaints);
    });


// Status filter
document.getElementById("status-filter")
    .addEventListener("change", () => {
        renderComplaints(allComplaints);
    });


// Clear all filters
document.getElementById("clear-filters")
    .addEventListener("click", () => {

        document.getElementById("search-input").value = "";

        document.getElementById("department-filter").value = "";

        document.getElementById("urgency-filter").value = "";

        document.getElementById("status-filter").value = "";

        renderComplaints(allComplaints);
    });