
// // const form = document.getElementById("complaint-form");
// // const textarea = document.getElementById("complaint");
// // const submitBtn = document.getElementById("submit-btn");
// // const errorBox = document.getElementById("error");

// // textarea.addEventListener("input", () => {
// //     document.getElementById("char-count").textContent =
// //         `${textarea.value.length} / 2000`;
// // });

// // form.addEventListener("submit", async (event) => {
// //     event.preventDefault();

// //     errorBox.textContent = "";

// //     const message = textarea.value.trim();

// //     if (message.length < 5) {
// //         errorBox.textContent = "Please enter more details.";
// //         return;
// //     }

// //     submitBtn.disabled = true;
// //     submitBtn.textContent = "Analysing...";

// //     try {
// //         const response = await fetch("/api/complaints", {
// //             method: "POST",
// //             headers: {
// //                 "Content-Type": "application/json"
// //             },
// //             body: JSON.stringify({ message })
// //         });

// //         const data = await response.json();

// //         if (!response.ok) {
// //             throw new Error(data.error || "Something went wrong");
// //         }

// //         showResult(data);

// //         textarea.value = "";
// //         document.getElementById("char-count").textContent = "0 / 2000";

// //         await loadDashboard();

// //     } catch (error) {
// //         errorBox.textContent = error.message;
// //     } finally {
// //         submitBtn.disabled = false;
// //         submitBtn.textContent = "Analyse & Create Ticket →";
// //     }
// // });

// // function showResult(data) {
// //     document.getElementById("result").classList.remove("hidden");

// //     document.getElementById("ticket-id").textContent = data.ticket_id;
// //     document.getElementById("department").textContent = data.department;
// //     document.getElementById("urgency").textContent = data.urgency;

// //     document.getElementById("confidence").textContent =
// //         `${Math.round(data.confidence * 100)}%`;

// //     document.getElementById("latency").textContent =
// //         `${data.latency_ms} ms`;

// //     document.getElementById("status").textContent = data.status;

// //     const parts = [];

// //     if (data.block) parts.push(`Block ${data.block}`);
// //     if (data.floor) parts.push(`Floor ${data.floor}`);
// //     if (data.room) parts.push(`Room ${data.room}`);

// //     document.getElementById("location").textContent =
// //         parts.join(" · ") || "No location mentioned";

// //     document.getElementById("review-note").textContent =
// //         data.status === "Human Review"
// //         ? "Complaint sent for human review."
// //         : "Complaint routed to the selected department.";
// // }

// // async function loadDashboard() {
// //     try {
// //         const [statsResponse, ticketsResponse] =
// //             await Promise.all([
// //                 fetch("/api/stats"),
// //                 fetch("/api/complaints")
// //             ]);

// //         const stats = await statsResponse.json();
// //         const tickets = await ticketsResponse.json();

// //         document.getElementById("total").textContent = stats.total;

// //         document.getElementById("review").textContent =
// //             stats.human_review;

// //         document.getElementById("avg-latency").textContent =
// //             `${stats.average_latency_ms} ms`;

// //         const tbody = document.getElementById("tickets");
// //         tbody.innerHTML = "";

// //         if (!tickets.length) {
// //             tbody.innerHTML =
// //                 '<tr><td colspan="4">No complaints yet.</td></tr>';
// //             return;
// //         }

// //         tickets.slice(0, 8).forEach(ticket => {
// //             const row = document.createElement("tr");

// //             [
// //                 ticket.ticket_id,
// //                 ticket.department,
// //                 ticket.urgency,
// //                 ticket.status
// //             ].forEach(value => {
// //                 const cell = document.createElement("td");
// //                 cell.textContent = value;
// //                 row.appendChild(cell);
// //             });

// //             tbody.appendChild(row);
// //         });

// //     } catch (error) {
// //         console.error("Dashboard error:", error);
// //     }
// // }

// // document.getElementById("refresh")
// //     .addEventListener("click", loadDashboard);

// // loadDashboard();



// const form = document.getElementById("complaint-form");

// const textarea = document.getElementById("complaint");

// const submitBtn = document.getElementById("submit-btn");

// const errorBox = document.getElementById("error");


// // Character Counter

// textarea.addEventListener("input", () => {

//     document.getElementById("char-count").textContent =
//         `${textarea.value.length} / 2000`;

// });


// // Submit Complaint

// form.addEventListener("submit", async (event) => {

//     event.preventDefault();

//     errorBox.textContent = "";

//     const message = textarea.value.trim();

//     if (message.length < 5) {

//         errorBox.textContent =
//             "Please enter more complaint details.";

//         return;
//     }

//     submitBtn.disabled = true;

//     submitBtn.textContent = "Analysing...";

//     try {

//         const response = await fetch(
//             "/api/complaints",
//             {

//                 method: "POST",

//                 headers: {
//                     "Content-Type": "application/json"
//                 },

//                 body: JSON.stringify({
//                     message: message
//                 })

//             }
//         );

//         const data = await response.json();

//         if (!response.ok) {

//             throw new Error(
//                 data.error || "Something went wrong."
//             );

//         }

//         showResult(data);

//         textarea.value = "";

//         document.getElementById("char-count").textContent =
//             "0 / 2000";

//         await loadDashboard();

//     }

//     catch (error) {

//         errorBox.textContent = error.message;

//     }

//     finally {

//         submitBtn.disabled = false;

//         submitBtn.textContent =
//             "Analyse & Create Ticket →";

//     }

// });


// // Display Complaint Result

// function showResult(data) {

//     document.getElementById("result")
//         .classList.remove("hidden");

//     document.getElementById("ticket-id").textContent =
//         data.ticket_id;

//     document.getElementById("department").textContent =
//         data.department;

//     document.getElementById("urgency").textContent =
//         data.urgency;

//     document.getElementById("confidence").textContent =
//         `${Math.round(data.confidence * 100)}%`;

//     document.getElementById("latency").textContent =
//         `${data.latency_ms} ms`;

//     document.getElementById("status").textContent =
//         data.status;


//     // Location

//     const parts = [];

//     if (data.block) {
//         parts.push(`Block ${data.block}`);
//     }

//     if (data.floor) {
//         parts.push(`Floor ${data.floor}`);
//     }

//     if (data.room) {
//         parts.push(`Room ${data.room}`);
//     }

//     document.getElementById("location").textContent =
//         parts.join(" · ") || "No location mentioned";


//     // Review Message

//     document.getElementById("review-note").textContent =

//         data.status === "Human Review"

//         ? "Low confidence. Complaint sent for human review."

//         : "Complaint successfully routed to the selected department.";

// }


// // Dashboard Data

// async function loadDashboard() {

//     try {

//         const [statsResponse, ticketsResponse] =
//             await Promise.all([

//                 fetch("/api/stats"),

//                 fetch("/api/complaints")

//             ]);


//         const stats = await statsResponse.json();

//         const tickets = await ticketsResponse.json();


//         // Statistics

//         document.getElementById("total").textContent =
//             stats.total;

//         document.getElementById("review").textContent =
//             stats.human_review;

//         document.getElementById("avg-latency").textContent =
//             `${stats.average_latency_ms} ms`;


//         // Recent Tickets

//         const tbody = document.getElementById("tickets");

//         tbody.innerHTML = "";


//         if (tickets.length === 0) {

//             tbody.innerHTML =
//                 '<tr><td colspan="4">No complaints yet.</td></tr>';

//             return;
//         }


//         tickets.slice(0, 8).forEach(ticket => {

//             const row = document.createElement("tr");

//             const values = [

//                 ticket.ticket_id,

//                 ticket.department,

//                 ticket.urgency,

//                 ticket.status

//             ];


//             values.forEach(value => {

//                 const cell = document.createElement("td");

//                 cell.textContent = value;

//                 row.appendChild(cell);

//             });


//             tbody.appendChild(row);

//         });

//     }

//     catch (error) {

//         console.error(
//             "Dashboard error:",
//             error
//         );

//     }

// }


// // Refresh Dashboard

// document.getElementById("refresh")
//     .addEventListener("click", loadDashboard);


// // Load Dashboard On Page Open

// loadDashboard(); 

// "use strict";

// const form = document.getElementById("complaint-form");
// const textarea = document.getElementById("complaint");
// const submitBtn = document.getElementById("submit-btn");
// const errorBox = document.getElementById("error");
// const charCount = document.getElementById("char-count");


// // Character counter
// textarea.addEventListener("input", () => {
//     charCount.textContent =
//         `${textarea.value.length} / 2000`;
// });


// // Complaint submit
// form.addEventListener("submit", async (event) => {
//     event.preventDefault();

//     errorBox.textContent = "";

//     const message = textarea.value.trim();

//     if (message.length < 5) {
//         errorBox.textContent =
//             "Please enter at least 5 characters.";

//         return;
//     }

//     if (message.length > 2000) {
//         errorBox.textContent =
//             "Complaint must be under 2000 characters.";

//         return;
//     }

//     submitBtn.disabled = true;
//     submitBtn.textContent = "Analysing...";

//     try {
//         const response = await fetch("/api/complaints", {
//             method: "POST",

//             headers: {
//                 "Content-Type": "application/json"
//             },

//             body: JSON.stringify({
//                 message: message
//             })
//         });

//         const data = await response.json();

//         if (!response.ok) {
//             throw new Error(
//                 data.error || "Failed to submit complaint."
//             );
//         }

//         showResult(data);

//         textarea.value = "";
//         charCount.textContent = "0 / 2000";

//         await loadDashboard();

//     } catch (error) {
//         errorBox.textContent =
//             error.message || "Something went wrong.";

//     } finally {
//         submitBtn.disabled = false;

//         submitBtn.textContent =
//             "Analyse & Create Ticket →";
//     }
// });


// // Display result
// function showResult(data) {
//     const result = document.getElementById("result");

//     result.classList.remove("hidden");

//     document.getElementById("ticket-id").textContent =
//         data.ticket_id || "N/A";

//     document.getElementById("department").textContent =
//         data.department || "Other";

//     document.getElementById("urgency").textContent =
//         data.urgency || "Low";

//     document.getElementById("confidence").textContent =
//         `${Math.round((data.confidence || 0) * 100)}%`;

//     document.getElementById("latency").textContent =
//         `${data.latency_ms || 0} ms`;

//     document.getElementById("status").textContent =
//         data.status || "Pending";

//     // Location display
//     const parts = [];

//     if (data.block) {
//         parts.push(`Block ${data.block}`);
//     }

//     if (data.floor) {
//         parts.push(`Floor ${data.floor}`);
//     }

//     if (data.room) {
//         parts.push(`Room ${data.room}`);
//     }

//     document.getElementById("location").textContent =
//         parts.length > 0
//             ? parts.join(" · ")
//             : "No location mentioned";

//     // Review message
//     document.getElementById("review-note").textContent =
//         data.status === "Human Review"
//             ? "Your complaint has been sent for human review."
//             : "Your complaint has been assigned to the department.";
// }


// // Dashboard
// async function loadDashboard() {
//     try {
//         const [statsResponse, ticketsResponse] =
//             await Promise.all([
//                 fetch("/api/stats"),
//                 fetch("/api/complaints")
//             ]);

//         if (!statsResponse.ok || !ticketsResponse.ok) {
//             throw new Error("Dashboard data could not be loaded.");
//         }

//         const stats = await statsResponse.json();
//         const tickets = await ticketsResponse.json();

//         document.getElementById("total").textContent =
//             stats.total ?? 0;

//         document.getElementById("review").textContent =
//             stats.human_review ?? 0;

//         document.getElementById("avg-latency").textContent =
//             `${stats.average_latency_ms ?? 0} ms`;

//         const tbody = document.getElementById("tickets");

//         tbody.innerHTML = "";

//         if (!tickets.length) {
//             const row = document.createElement("tr");
//             const cell = document.createElement("td");

//             cell.colSpan = 4;
//             cell.textContent = "No complaints yet.";

//             row.appendChild(cell);
//             tbody.appendChild(row);

//             return;
//         }

//         tickets.slice(0, 8).forEach(ticket => {
//             const row = document.createElement("tr");

//             const values = [
//                 ticket.ticket_id,
//                 ticket.department,
//                 ticket.urgency,
//                 ticket.status
//             ];

//             values.forEach(value => {
//                 const cell = document.createElement("td");

//                 cell.textContent = value ?? "-";

//                 row.appendChild(cell);
//             });

//             tbody.appendChild(row);
//         });

//     } catch (error) {
//         console.error("Dashboard error:", error);
//     }
// }


// // Refresh button
// const refreshButton = document.getElementById("refresh");

// if (refreshButton) {
//     refreshButton.addEventListener(
//         "click",
//         loadDashboard
//     );
// }


// // Initial load
// loadDashboard();





"use strict";

const form = document.getElementById("complaint-form");
const textarea = document.getElementById("complaint");
const submitBtn = document.getElementById("submit-btn");
const errorBox = document.getElementById("error");
const charCount = document.getElementById("char-count");

// ===============================
// LANGUAGE SWITCHING
// ===============================

let currentLanguage = "en";

const translations = {
    en: {
        placeholder: "Describe your campus problem here...",
        submit: "Analyse & Create Ticket →",
        analysing: "Analysing...",
        minError: "Please enter at least 5 characters.",
        maxError: "Complaint must be under 2000 characters.",
        dashboardError: "Dashboard data could not be loaded.",
        noComplaints: "No complaints yet.",
        reviewNote: "Your complaint has been sent for human review.",
        assignedNote: "Your complaint has been assigned to the department.",
        locationEmpty: "No location mentioned."
    },

    hi: {
        placeholder: "Apni campus ki problem yahan likhein...",
        submit: "Analyse karein aur Ticket Banayein →",
        analysing: "Analyse ho raha hai...",
        minError: "Kripya kam se kam 5 characters likhein.",
        maxError: "Complaint 2000 characters se kam honi chahiye.",
        dashboardError: "Dashboard data load nahi ho saka.",
        noComplaints: "Abhi koi complaint nahi hai.",
        reviewNote: "Aapki complaint human review ke liye bhej di gayi hai.",
        assignedNote: "Aapki complaint sambandhit department ko bhej di gayi hai.",
        locationEmpty: "Location mention nahi ki gayi."
    },

    hinglish: {
        placeholder: "Apni campus problem yahan describe karo...",
        submit: "Analyse karo & Ticket Create karo →",
        analysing: "Analyse ho raha hai...",
        minError: "Kam se kam 5 characters enter karo.",
        maxError: "Complaint 2000 characters se kam honi chahiye.",
        dashboardError: "Dashboard data load nahi ho paya.",
        noComplaints: "Abhi koi complaint nahi hai.",
        reviewNote: "Complaint human review ke liye bhej di gayi hai.",
        assignedNote: "Complaint department ko assign kar di gayi hai.",
        locationEmpty: "Location mention nahi ki gayi."
    }
};

const languageButtons =
    document.querySelectorAll("[data-language]");

languageButtons.forEach(button => {
    button.addEventListener("click", function () {

        const language = this.dataset.language;

        if (!translations[language]) {
            console.error("Invalid language:", language);
            return;
        }

        currentLanguage = language;

        languageButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        textarea.placeholder =
            translations[language].placeholder;

        if (!submitBtn.disabled) {
            submitBtn.textContent =
                translations[language].submit;
        }

        errorBox.textContent = "";

        console.log("Language changed to:", language);
    });
});

// Language buttons
// const languageButtons = document.querySelectorAll("[data-language]");

// languageButtons.forEach(button => {
//     button.addEventListener("click", () => {
//         const language = button.dataset.language;

//         if (!translations[language]) {
//             return;
//         }

//         currentLanguage = language;

//         // Active button styling
//         languageButtons.forEach(btn => {
//             btn.classList.remove("active");
//         });

//         button.classList.add("active");

//         // Update placeholder
//         textarea.placeholder =
//             translations[currentLanguage].placeholder;

//         // Update submit button
//         if (!submitBtn.disabled) {
//             submitBtn.textContent =
//                 translations[currentLanguage].submit;
//         }

//         // Update error if any
//         errorBox.textContent = "";
//     });
// });


// ===============================
// CHARACTER COUNTER
// ===============================

textarea.addEventListener("input", () => {
    charCount.textContent =
        `${textarea.value.length} / 2000`;
});


// ===============================
// COMPLAINT SUBMIT
// ===============================

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    errorBox.textContent = "";

    const message = textarea.value.trim();

    if (message.length < 5) {
        errorBox.textContent =
            translations[currentLanguage].minError;

        return;
    }

    if (message.length > 2000) {
        errorBox.textContent =
            translations[currentLanguage].maxError;

        return;
    }

    submitBtn.disabled = true;

    submitBtn.textContent =
        translations[currentLanguage].analysing;

    try {
        const response = await fetch("/api/complaints", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Failed to submit complaint."
            );
        }

        showResult(data);

        textarea.value = "";

        charCount.textContent = "0 / 2000";

        await loadDashboard();

    } catch (error) {
        errorBox.textContent =
            error.message || "Something went wrong.";

    } finally {
        submitBtn.disabled = false;

        submitBtn.textContent =
            translations[currentLanguage].submit;
    }
});


// ===============================
// DISPLAY RESULT
// ===============================

function showResult(data) {
    const result = document.getElementById("result");

    result.classList.remove("hidden");

    document.getElementById("ticket-id").textContent =
        data.ticket_id || "N/A";

    document.getElementById("department").textContent =
        data.department || "Other";

    document.getElementById("urgency").textContent =
        data.urgency || "Low";

    document.getElementById("confidence").textContent =
        `${Math.round((data.confidence || 0) * 100)}%`;

    document.getElementById("latency").textContent =
        `${data.latency_ms || 0} ms`;

    document.getElementById("status").textContent =
        data.status || "Pending";

    // Location display
    const parts = [];

    if (data.block) {
        parts.push(`Block ${data.block}`);
    }

    if (data.floor) {
        parts.push(`Floor ${data.floor}`);
    }

    if (data.room) {
        parts.push(`Room ${data.room}`);
    }

    document.getElementById("location").textContent =
        parts.length > 0
            ? parts.join(" · ")
            : translations[currentLanguage].locationEmpty;

    // Review message
    document.getElementById("review-note").textContent =
        data.status === "Human Review"
            ? translations[currentLanguage].reviewNote
            : translations[currentLanguage].assignedNote;
}


// ===============================
// DASHBOARD
// ===============================

async function loadDashboard() {
    try {
        const [statsResponse, ticketsResponse] =
            await Promise.all([
                fetch("/api/stats"),
                fetch("/api/complaints")
            ]);

        if (!statsResponse.ok || !ticketsResponse.ok) {
            throw new Error(
                translations[currentLanguage].dashboardError
            );
        }

        const stats = await statsResponse.json();
        const tickets = await ticketsResponse.json();

        document.getElementById("total").textContent =
            stats.total ?? 0;

        document.getElementById("review").textContent =
            stats.human_review ?? 0;

        document.getElementById("avg-latency").textContent =
            `${stats.average_latency_ms ?? 0} ms`;

        const tbody = document.getElementById("tickets");

        tbody.innerHTML = "";

        if (!tickets.length) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 4;

            cell.textContent =
                translations[currentLanguage].noComplaints;

            row.appendChild(cell);

            tbody.appendChild(row);

            return;
        }

        tickets.slice(0, 8).forEach(ticket => {
            const row = document.createElement("tr");

            const values = [
                ticket.ticket_id,
                ticket.department,
                ticket.urgency,
                ticket.status
            ];

            values.forEach(value => {
                const cell = document.createElement("td");

                cell.textContent = value ?? "-";

                row.appendChild(cell);
            });

            tbody.appendChild(row);
        });

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}


// ===============================
// REFRESH BUTTON
// ===============================

const refreshButton = document.getElementById("refresh");

if (refreshButton) {
    refreshButton.addEventListener(
        "click",
        loadDashboard
    );
}


// ===============================
// INITIAL LOAD
// ===============================

loadDashboard();


/* ==================================
   COMPLAINT TRACKING & NOTIFICATIONS
================================== */

const trackingForm = document.getElementById("tracking-form");
const trackingInput = document.getElementById("tracking-ticket");
const trackingButton = document.getElementById("tracking-btn");
const trackingMessage = document.getElementById("tracking-message");
const trackingResult = document.getElementById("tracking-result");


function formatTrackingDate(dateString) {
    if (!dateString) {
        return "Time unavailable";
    }

    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return dateString;
    }

    return date.toLocaleString();
}


function showTrackingMessage(message, isError = false) {
    trackingMessage.textContent = message;

    trackingMessage.style.color = isError
        ? "#c0392b"
        : "#23845e";
}


function renderTrackingHistory(history) {
    const container =
        document.getElementById("tracking-history");

    container.innerHTML = "";

    if (!history || history.length === 0) {
        container.textContent = "No status history available.";
        container.className = "tracking-empty";
        return;
    }

    history.forEach(item => {
        const card = document.createElement("div");

        card.className = "tracking-history-item";

        const title = document.createElement("strong");

        if (item.old_status) {
            title.textContent =
                `${item.old_status} → ${item.new_status}`;
        } else {
            title.textContent =
                `Complaint created: ${item.new_status}`;
        }

        const date = document.createElement("small");

        date.textContent =
            formatTrackingDate(item.changed_at);

        card.appendChild(title);
        card.appendChild(date);

        container.appendChild(card);
    });
}


function renderTrackingNotifications(notifications) {
    const container =
        document.getElementById("tracking-notifications");

    container.innerHTML = "";

    if (!notifications || notifications.length === 0) {
        container.textContent = "No notifications available.";
        container.className = "tracking-empty";
        return;
    }

    notifications.forEach(notification => {
        const card = document.createElement("div");

        card.className = "tracking-notification-item";

        const message = document.createElement("p");

        message.textContent = notification.message;

        const date = document.createElement("small");

        date.textContent =
            formatTrackingDate(notification.created_at);

        card.appendChild(message);
        card.appendChild(date);

        container.appendChild(card);
    });
}


trackingForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const ticketId = trackingInput.value.trim();

    trackingMessage.textContent = "";
    trackingResult.classList.add("hidden");

    if (!ticketId) {
        showTrackingMessage(
            "Please enter your Ticket ID.",
            true
        );

        return;
    }

    trackingButton.disabled = true;
    trackingButton.textContent = "Checking...";

    try {
        const response = await fetch(
            `/api/complaints/${encodeURIComponent(ticketId)}/tracking`
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Ticket could not be found."
            );
        }

        const complaint = data.complaint;

        document.getElementById("tracking-id").textContent =
            complaint.ticket_id;

        document.getElementById("tracking-department").textContent =
            complaint.department;

        document.getElementById("tracking-status").textContent =
            complaint.status;

        renderTrackingHistory(data.history);

        renderTrackingNotifications(data.notifications);

        trackingResult.classList.remove("hidden");

        showTrackingMessage(
            "Ticket details loaded successfully."
        );

    } catch (error) {
        showTrackingMessage(
            error.message || "Unable to check ticket.",
            true
        );

    } finally {
        trackingButton.disabled = false;
        trackingButton.textContent = "Check Status";
    }
});

