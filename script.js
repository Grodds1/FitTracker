// =======================================================
// Form Submission
// =======================================================
// Get The Form
const fitnessForm = document.getElementById("fitnessForm");

// Listen for form submission
fitnessForm.addEventListener("submit", function(e) {
    e.preventDefault();


    // collect user input
    const user = {
        name: document.getElementById("name").value.trim(),
        age: document.getElementById("age").value,
        height: document.getElementById("height").value,
        weight: document.getElementById("weight").value,
        bodyType: document.getElementById("bodyType").value,
        goal: document.getElementById("goal").value,
        level: document.getElementById("level").value
    };



    // Save the profile
    localStorage.setItem("fitTrackUser", JSON.stringify(user));

    localStorage.removeItem("completedWorkouts");

    updateDashboard(user);

    document.getElementById("dashboard").scrollIntoView({
        behavior: "smooth"
    });

    alert(`welcome ${user.name}! Your fitness profile has been created successfully.`);
});

function updateDashboard(user) {

    document.getElementById("userName").textContent = user.name;
    document.getElementById("userWeight").textContent = user.weight;
    document.getElementById("userHeight").textContent = user.height;
    document.getElementById("userGoal").textContent = user.goal;

    calculateBMI(user.height, user.weight);
    generateRecommendation(user.goal);
    generateWorkout(user.goal, user.level);
    generateWeeklySchedule(user.goal);
}

// ============================================================
// Load User Profile
// ============================================================
function loadUserProfile() {
    const savedUser = localStorage.getItem("fitTrackUser");
    if (!savedUser)
        return;

    const user = JSON.parse(savedUser);

    updateDashboard(user);
}

// =============================================================
// BMI Calculator
// =============================================================
function calculateBMI(height, weight) {

    console.log("Height:", height);
    console.log("Weight:", weight);

    const heightInMeters = Number(height) / 100;
    const weightInKg = Number(weight);

    console.log("Height in meters:", heightInMeters);
    console.log("Weight in kg:", weightInKg);

    if (!heightInMeters || !weightInKg) {
        document.getElementById("userBMI").textContent = "0";
        return;
    }

    const bmi = weightInKg / (heightInMeters * heightInMeters);
    // console.log("Caluclated BMI:", bmi);

    document.getElementById("userBMI").textContent = bmi.toFixed(1);
}

loadUserProfile();

// ================================================================
// Recommendation Engine
// ================================================================
function generateRecommendation(goal) {

    const recommendationTitle = document.getElementById("recommendationTitle");
    const recommendationText = document.getElementById("recommendationText");

    if (goal === "Build Muscle") {

        recommendationTitle.textContent = "Muscle Building Plan 💪";
        recommendationText.textContent =
            "Focus on progressive overload, compound exercises, and a high-protein diet to maximize muscle growth.";

    } else if (goal === "Lose Weight") {
        recommendationTitle.textContent = "Weight Loss Plan 🔥";
        recommendationText.textContent = "Combine strenght training with cardio while maintaining a calorie deficit for a steady fat loss.";

    } else if (goal === "Increase Strength") {
        recommendationTitle.textContent = "Strenght Training Plan 🤸‍♀️";
        recommendationText.textContent = "Focus on heavy compound lifts, proper recovery, and gradually increasing the weight you lift.";

    } else {
        recommendationTitle.textContent = "General Fitness Plan ⚡";
        recommendationText.textContent = "Maintain a balanced routine with strength training, cardio, mobility exercises, and adequate rest.";
    }
}
// =====================================================================
// Workouts Generator
// =====================================================================
function generateWorkout(goal, level) {

    const workoutList = document.getElementById("workoutList");

    let workouts = [];

    if (goal === "Build Muscle") {

        workouts = [
            "Bench Press - 4 x 8",
            "Incline Dumbbell Press - 3 x 10",
            "Shoulder Press - 3 x 12",
            "Tricep Pushdown - 3 x 12"
        ];
    } else if (goal === "Lose Weight") {
        workouts = [
            "20 min Treadmill",
            "Jump Rope - 10 min",
            "Burpees - 3 x 15",
            "Mountain Climbers - 3 x 20"
        ];
    } else if (goal === " Increase Strength") {

        workouts = [
            "Squats 5 x 5",
            "Deadlifts - 5 x 5",
            "Bench Press - 5 x 5",
            "Pull-ups - 4 x 8"
        ];
    } else {

        workouts = [
            "30 min Walks",
            "Push-ups - 3 x 12",
            "Bodyweight Squats - 3 x 15",
            "Stretching - 10 min"
        ];
    }

    workoutList.innerHTML = "";

    workouts.forEach(workout => {
        const li = document.createElement("li");
        li.textContent = workout;
        workoutList.appendChild(li);
    });
}

// =====================================================================
//Weekly Workouts Generator
// =====================================================================
const completedWorkouts =
    JSON.parse(localStorage.getItem("completedWorkouts")) || [];

function generateWeeklySchedule(goal) {

    const completedWorkouts =
        JSON.parse(localStorage.getItem("completedWorkouts")) || [];
    const weeklySchedule = document.getElementById("weeklySchedule");

    let schedule = [];

    if (goal === "Build Muscle") {

        schedule = [{
                day: "Monday",
                workout: "Chest & Triceps",
                icon: "💪",
                duration: "60 min",
                difficulty: "Medium"
            },

            {
                day: "Tuesday",
                workout: "Back & Biceps",
                icon: "🤸‍♀️",
                duration: "60 min",
                difficulty: "Medium"
            },
            {
                day: "Wednesday",
                workout: "Leg Day",
                icon: "🦵",
                duration: "70 min",
                difficulty: "Hard"
            },
            {
                day: "Thursday",
                workout: "Shoulders $ Core",
                icon: "🔥",
                duration: "50 min",
                difficulty: "Medium"
            },
            {
                day: "Friday",
                workout: "Upper Body Strength",
                icon: "💪",
                duration: "60 min",
                difficulty: "Hard"
            },
            {
                day: "Saturday",
                workout: "Full Body Workout",
                icon: "🤸‍♀️",
                duration: "70 min",
                difficulty: "Hard"
            },
            {
                day: "Sunday",
                workout: "Rest & Recovery",
                icon: "🧘‍♂️",
                duration: "30 min",
                difficulty: "Easy"
            }
        ];
    } else if (goal === "Lose Weight") {

        schedule = [{
                day: "Monday",
                workout: "HIIT Cardio",
                icon: "🔥",
                duration: "40 min",
                difficulty: "Hard"
            },

            {
                day: "Tuesday",
                workout: "Upper Body + Cardio",
                icon: "💪",
                duration: "55 min",
                difficulty: "Medium"
            },

            {
                day: "Wednesday",
                workout: "Core & Cardio",
                icon: "🔥",
                duration: "45 min",
                difficulty: "Medium"
            },

            {
                day: "Thursday",
                workout: "Lower Body",
                icon: "🦵",
                duration: "50 min",
                difficulty: "Medium"
            },

            {
                day: "Friday",
                workout: "Circuit Training",
                icon: "⚡",
                duration: "45 min",
                difficulty: "Hard"
            },

            {
                day: "Saturday",
                workout: "Long Walk / Jog",
                icon: "🏃‍♂️",
                duration: "60 min",
                difficulty: "Easy"
            },
            {
                day: "Sunday",
                workout: "Stretch & Recovery",
                icon: "🧘‍♂️",
                duration: "60 min",
                difficulty: "Easy"
            }
        ];
    } else if (goal === "Increase Strenght") {

        schedule = [{
                day: "Monday",
                workout: "Heavy Squats",
                icon: "🦵",
                duration: "60 min",
                difficulty: "Hard"
            },

            {
                day: "Tuesday",
                workout: "Bench Press",
                icon: "🤸‍♀️",
                duration: "60 min",
                difficulty: "Hard"
            },

            {
                day: "Wednesday",
                workout: "Deadlifts",
                icon: "🧘‍♂️",
                duration: "60 min",
                difficulty: "Hard"
            },

            {
                day: "Thursday",
                workout: "Mobility Training",
                icon: "🧘‍♂️",
                duration: "35 min",
                difficulty: "Easy"
            },
            {
                day: "Friday",
                workout: "Overhead Press",
                icon: "💪",
                duration: "50 min",
                difficulty: "Hard"
            },
            {
                day: "Saturday",
                workout: "Pull-ups & Rows",
                icon: "💪",
                duration: "50 min",
                difficulty: "Medium"
            },
            {
                day: "Sunday",
                workout: "Recovery",
                icon: "🧘‍♂️",
                duration: "30 min",
                difficulty: "Easy"
            }
        ];
    } else {

        schedule = [{
                day: "Monday",
                workout: "Full Body",
                icon: "💪",
                duration: "45 min",
                difficulty: "Medium"
            },
            {
                day: "Tuesday",
                workout: "Walk",
                icon: "🚶‍♂️",
                duration: "30 min",
                difficulty: "Easy"
            },
            {
                day: "Wednesday",
                workout: "Stretching",
                icon: "🧘‍♂️",
                duration: "30 min",
                difficulty: "Easy"
            },
            {
                day: "Thursday",
                workout: "Bodyweight Exercises",
                icon: "💪",
                duration: "40 min",
                difficulty: "Medium"
            },
            {
                day: "Friday",
                workout: "Light Cardio",
                icon: "❤",
                duration: "30 min",
                difficulty: "Easy"
            },
            {
                day: "Saturday",
                workout: "Yoga",
                icon: "🧘‍♂️",
                duration: "40 min",
                difficulty: "Easy"
            },
            {
                day: "Sunday",
                workout: "Recovery",
                icon: "❤",
                duration: "30 min",
                difficulty: "Easy"
            }
        ];
    }

    weeklySchedule.innerHTML = "";

    schedule.forEach(items => {

        weeklySchedule.innerHTML += `
        <div class="day-card">

        <div class="workout-icon">
            ${items.icon}
        </div>    
            <h3>${items.day}</h3>

            <p class="workout-name">
            ${items.workout}
            </p>

            <div class="workout-details">
            <span>⏱ ${items.duration}</span>
            <span class="difficulty ${items.difficulty.toLowerCase()}">
                🔥 ${items.difficulty}
            </span>
            </div>

            <button class="complete-workout">
                Complete Workout
            </button>
        `;
    });

    const completeButtons = document.querySelectorAll(".complete-workout");

    completeButtons.forEach(button => {

        const card = button.closest(".day-card");
        const day = card.querySelector("h3").textContent;

        // Restores completed workouts
        if (completedWorkouts.includes(day)) {
            card.classList.add("Completed-button");
            button.textContent = "✔ Workout Completed";
        }

        button.addEventListener("click", () => {
            // const card = button.closest(".day-card");
            card.classList.toggle("completed");
            button.classList.toggle("completed-button")

            if (card.classList.contains("completed")) {
                button.textContent = "✔ Workout Completed";

                completedWorkouts.push(day);
            } else {
                button.textContent = "Complete Workout";

                const index = completedWorkouts.indexOf(day);

                if (index !== -1) {
                    completedWorkouts.splice(index, 1);
                }
            }

            localStorage.setItem(
                "completedWorkouts",
                JSON.stringify(completedWorkouts)
            );
        });
    });
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});