const Workout = require("../models/Workout");
const auth = require("../middleware/auth");
const { workoutSchema } = require("../validation/workoutValidation");

module.exports = [

  // GET WORKOUT (for logged-in user)
  {
    method: "GET",
    path: "/api/workout",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        const workout = await Workout.findOne({
          userId: request.user.id
        });

        return h.response(workout).code(200);

      } catch (err) {
        console.error("GET WORKOUT ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

  {
  method: "POST",
  path: "/api/workout",
  options: { pre: [auth] },

  handler: async (request, h) => {
    try {
      const { days } = request.payload;

      let workout = await Workout.findOne({
        userId: request.user.id
      });

      if (!workout) {
        // create new if none exists
        workout = new Workout({
          userId: request.user.id,
          days
        });
      } else {
        // 🔥 ADD new day instead of overwrite
        workout.days.push(...days);
      }

      await workout.save();

      return h.response(workout).code(200);

    } catch (err) {
      console.error("WORKOUT ERROR:", err);
      return h.response({ error: err.message }).code(500);
    }
  }
},
  

  // DELETE WORKOUT (SAFE: only own data)
  {
    method: "DELETE",
    path: "/api/workout/{id}",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        await Workout.findOneAndDelete({
          _id: request.params.id,
          userId: request.user.id
        });

        return h.response({ message: "Workout deleted" }).code(200);

      } catch (err) {
        console.error("DELETE WORKOUT ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  }

];