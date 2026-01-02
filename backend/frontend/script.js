
const API = "http://localhost:3000";

function registerUser() {
  const username = document.getElementById("rusername").value;
  const password = document.getElementById("rpassword").value;
  const msg = document.getElementById("rmsg");

  if (!username || !password) {
    msg.innerText = "Please fill all fields";
    return;
  }

  fetch(API + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(() => {
    msg.style.color = "green";
    msg.innerText = "Registration successful! Redirecting to login...";
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  })
  .catch(() => {
    msg.innerText = "Server error. Try again.";
  });
}

function login() {
  const role = document.getElementById("role").value;
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if (!username || !password) {
    msg.innerText = "Please fill all fields";
    return;
  }

  fetch(API + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      localStorage.setItem("username", username);
      localStorage.setItem("role", role);

      if (role === "user") {
        window.location = "user.html";
      } else {
        window.location = "specialist.html";
      }
    } else {
      msg.innerText = "Invalid login";
    }
  })
  .catch(() => {
    msg.innerText = "Server not running";
  });
}

function saveHealth() {
  fetch(API + "/health", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: localStorage.getItem("user"),
      name: name.value,
      age: age.value,
      height: height.value,
      weight: weight.value,
      issue: issue.value,
      goal: goal.value
    })
  }).then(() => alert("Saved"));
}

/* Load users into dropdown */
if (window.location.pathname.includes("specialist.html")) {
  fetch(API + "/users")
    .then(res => res.json())
    .then(users => {
      userList.innerHTML = users
        .map(u => `<option value="${u.username}">${u.username}</option>`)
        .join("");
    });
}

/* AI-like suggestion generator */
function generateSuggestions() {
  const selectedUser = userList.value;

  // fetch all users to find selected user's issue/goal
  fetch(API + "/users")
    .then(res => res.json())
    .then(users => {
      const user = users.find(u => u.username === selectedUser);

      if (!user || !user.goal) {
        alert("User health goal not found");
        return;
      }

      const goal = user.goal.toLowerCase();

      // DEFAULT
      let nutritionAdvice = "";
      let healthAdvice = "";
      let gymAdvice = "";
      let trainingAdvice = "";

      // 🔹 WEIGHT LOSS
      if (goal.includes("weight loss")) {
        nutritionAdvice =
          "Consume low-calorie foods, increase fiber intake, avoid sugar and fried foods.";

        healthAdvice =
          "Maintain a calorie deficit, sleep 7–8 hours, track weight weekly.";

        gymAdvice =
          "Gym routine: Cardio 30 mins + Strength training 20 mins, 5 days/week.";

        trainingAdvice =
          "Brisk walking, jogging, skipping, and yoga for at least 40 minutes daily.";
      }

      // 🔹 WEIGHT GAIN
      else if (goal.includes("weight gain")) {
        nutritionAdvice =
          "Increase calorie intake with healthy carbs, proteins, nuts, and dairy.";

        healthAdvice =
          "Eat every 3 hours, avoid skipping meals, monitor body weight weekly.";

        gymAdvice =
          "Gym routine: Weight training focusing on compound exercises, 4–5 days/week.";

        trainingAdvice =
          "Resistance training, moderate cardio, and proper rest between workouts.";
      }

      // 🔹 BP CONTROL
      else if (goal.includes("bp")) {
        nutritionAdvice =
          "Reduce salt intake, avoid processed foods, increase fruits and vegetables.";

        healthAdvice =
          "Monitor blood pressure daily, manage stress, and avoid smoking.";

        gymAdvice =
          "Gym routine: Light cardio, treadmill walking, cycling for 30 minutes.";

        trainingAdvice =
          "Yoga, breathing exercises, and light aerobic activity.";
      }

      // 🔹 DIABETES CONTROL
      else if (goal.includes("diabetes")) {
        nutritionAdvice =
          "Follow a low-glycemic diet, avoid sugar, refined carbs, and sugary drinks.";

        healthAdvice =
          "Monitor blood glucose regularly, take meals on time.";

        gymAdvice =
          "Gym routine: Moderate cardio and light resistance training 5 days/week.";

        trainingAdvice =
          "Walking after meals, stretching, and yoga recommended.";
      }

      // 🔹 GENERAL FITNESS
      else {
        nutritionAdvice =
          "Maintain a balanced diet with proteins, carbs, healthy fats, and hydration.";

        healthAdvice =
          "Stay active, manage stress, and follow a consistent routine.";

        gymAdvice =
          "Gym routine: Mix of cardio and strength training 4 days/week.";

        trainingAdvice =
          "Daily physical activity such as walking, jogging, or sports.";
      }

      // Set values in Specialist Panel textareas
      nutrition.value = nutritionAdvice;
      suggestions.value = healthAdvice;
      gym.value = gymAdvice;
      training.value = trainingAdvice;
    });
}

/* Submit care plan */
function submitCarePlan() {
  fetch(API + "/careplan", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      username: userList.value,
      nutrition: nutrition.value,
      suggestions: suggestions.value,
      gym: gym.value,
      training: training.value,
      date: new Date().toLocaleString()
    })
  })
  .then(() => {
    alert("Care plan submitted successfully");
  });
}
function goSpecialist() {
  // redirect to specialist panel
  window.location.href = "specialist.html";
}
// LOAD CARE PLAN FOR USER
if (window.location.pathname.includes("careplan.html")) {
  const username = localStorage.getItem("username");

  fetch(API + "/careplan/" + username)
    .then(res => res.json())
    .then(data => {
      if (!data || data.length === 0) {
        nutritionText.innerText = "No care plan assigned yet.";
        suggestionText.innerText = "-";
        gymText.innerText = "-";
        trainingText.innerText = "-";
        return;
      }

      const latest = data[data.length - 1];

      nutritionText.innerText = latest.nutrition || "-";
      suggestionText.innerText = latest.suggestions || "-";
      gymText.innerText = latest.gym || "-";
      trainingText.innerText = latest.training || "-";
    });
}
function goCarePlan() {
  // redirect user to care plan page
  window.location.href = "careplan.html";
}
function backDashboard() {
  // redirect back to user dashboard
  window.location.href = "user.html";
}
function logoutSpecialist() {
  // clear stored login data
  localStorage.removeItem("role");
  
  // redirect to user dashboard
  window.location.href = "user.html";
}