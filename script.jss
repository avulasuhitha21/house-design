/* ===================== RESET FORM ===================== */
function resetForm() {
    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });
    document.getElementById("results").innerHTML = "";
}

/* ===================== GENERATE PLANS ===================== */
function generatePlans() {
    const area = parseInt(document.getElementById("area").value);

    // Input validation
    if (!area || area <= 0) {
        alert("Please enter a valid total area");
        return;
    }

    const rooms = {
        Bedroom: parseInt(document.getElementById("bedrooms").value),
        Washroom: parseInt(document.getElementById("washrooms").value),
        Kitchen: parseInt(document.getElementById("kitchen").value),
        Hall: parseInt(document.getElementById("hall").value),
        Storage: parseInt(document.getElementById("storage").value)
    };

    const results = document.getElementById("results");
    results.innerHTML = "";

    // Generate 3 different layouts
    for (let i = 1; i <= 3; i++) {
        results.appendChild(createPlan(area, rooms, i));
    }
}

/* ===================== CREATE PLAN ===================== */
function createPlan(area, rooms, index) {
    const card = document.createElement("div");
    card.className = "plan-card";

    card.innerHTML = <h3>Layout Option ${index}</h3>;

    const floorPlan = document.createElement("div");
    floorPlan.className = "floor-plan";

    // Different grid orientation for each layout
    const layouts = [
        "repeat(2, 1fr)",
        "repeat(3, 1fr)",
        "2fr 1fr"
    ];
    floorPlan.style.gridTemplateColumns = layouts[index - 1];

    // Calculate approximate room size
    const totalRooms = Object.values(rooms).reduce((a, b) => a + b, 0);
    const avgSize = Math.floor(area / Math.max(totalRooms, 1));

    // Create room boxes
    for (let room in rooms) {
        for (let i = 0; i < rooms[room]; i++) {
            const roomDiv = document.createElement("div");
            roomDiv.className = room ${room.toLowerCase()};
            roomDiv.innerHTML = `
                <strong>${room}</strong><br>
                ~${avgSize} sq ft
            `;
            floorPlan.appendChild(roomDiv);
        }
    }

    card.appendChild(floorPlan);
    return card;
}