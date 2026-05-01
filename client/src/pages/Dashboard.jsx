import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [diet, setDiet] = useState({});
  const [progress, setProgress] = useState([]);
  const [workouts, setWorkouts] = useState([]);

  const [dietForm, setDietForm] = useState({
    breakfast: "",
    lunch: "",
    dinner: "",
    snacks: ""
  });

  const [workoutForm, setWorkoutForm] = useState({
    day: "",
    exercises: ""
  });

  const [weight, setWeight] = useState("");

  const loadData = async () => {
    try {
      const dietRes = await API.get("/diet");
      const progressRes = await API.get("/progress");
      const workoutRes = await API.get("/workout");

      setDiet(dietRes.data || {});
      setProgress(Array.isArray(progressRes.data) ? progressRes.data : []);
      

if (Array.isArray(workoutRes.data)) {
  setWorkouts(workoutRes.data);
} else if (workoutRes.data) {
  setWorkouts([workoutRes.data]); // wrap single object into array
} else {
  setWorkouts([]);
} 
    } catch (err) {
      console.error("LOAD DATA ERROR:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDietChange = (e) => {
    setDietForm({ ...dietForm, [e.target.name]: e.target.value });
  };

  const handleWorkoutChange = (e) => {
    setWorkoutForm({ ...workoutForm, [e.target.name]: e.target.value });
  };

  const saveDiet = async () => {
    await API.post("/diet", dietForm);
    setDietForm({ breakfast: "", lunch: "", dinner: "", snacks: "" });
    loadData();
  };

  const addWorkout = async () => {
    await API.post("/workout", {
      days: [
        {
          day: workoutForm.day,
          exercises: workoutForm.exercises
            .split(",")
            .map((e) => e.trim())
        }
      ]
    });

    setWorkoutForm({ day: "", exercises: "" });
    loadData();
  };

  const addProgress = async () => {
    await API.post("/progress", { weight: Number(weight) });
    setWeight("");
    loadData();
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* DIET */}
      <h3>Diet Plan</h3>
      <input name="breakfast" placeholder="Breakfast" onChange={handleDietChange} />
      <input name="lunch" placeholder="Lunch" onChange={handleDietChange} />
      <input name="dinner" placeholder="Dinner" onChange={handleDietChange} />
      <input name="snacks" placeholder="Snacks" onChange={handleDietChange} />

      <br /><br />
      <button onClick={saveDiet}>Save Diet</button>

      <ul>
        <li>Breakfast: {diet?.breakfast}</li>
        <li>Lunch: {diet?.lunch}</li>
        <li>Dinner: {diet?.dinner}</li>
        <li>Snacks: {diet?.snacks}</li>
      </ul>

      {/* WORKOUT */}
      <h3>Workout Plan</h3>

      <input
        name="day"
        placeholder="Day (e.g. Monday)"
        value={workoutForm.day}
        onChange={handleWorkoutChange}
      />

      <input
        name="exercises"
        placeholder="Exercises (comma separated)"
        value={workoutForm.exercises}
        onChange={handleWorkoutChange}
      />

      <br /><br />
      <button onClick={addWorkout}>Add Workout</button>

      {!Array.isArray(workouts) || workouts.length === 0 ? (
        <p>No workouts yet</p>
      ) : (
        workouts.map((w) => (
          <div key={w._id}>
            {Array.isArray(w.days) &&
              w.days.map((d, i) => (
                <div key={i}>
                  <strong>{d.day}</strong>:{" "}
                  {Array.isArray(d.exercises)
                    ? d.exercises.join(", ")
                    : "No exercises"}
                </div>
              ))}
          </div>
        ))
      )}

      {/* PROGRESS */}
      <h3>Progress</h3>

      <input
        placeholder="Enter weight"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <button onClick={addProgress}>Add Progress</button>

      <ul>
        {progress.map((p) => (
          <li key={p._id}>
            {p.weight} lbs - {new Date(p.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}