const Progress = require("../models/Progress");
const auth = require("../middleware/auth");

module.exports = [

  //CREATE progress entry (add weight)
  {
    method: "POST",
    path: "/api/progress",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        const entry = await Progress.create({
          userId: request.user.id,
          weight: request.payload.weight,
          date: new Date()
        });

        return h.response(entry).code(201);

      } catch (err) {
        console.error("CREATE PROGRESS ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

  //GET all progress entries for logged-in user
  {
    method: "GET",
    path: "/api/progress",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        const progress = await Progress.find({
          userId: request.user.id
        }).sort({ date: -1 });

        return h.response(progress).code(200);

      } catch (err) {
        console.error("GET PROGRESS ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

  //UPDATE progress entry
  {
    method: "PUT",
    path: "/api/progress/{id}",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        const updated = await Progress.findOneAndUpdate(
          {
            _id: request.params.id,
            userId: request.user.id
          },
          request.payload,
          { new: true }
        );

        return h.response(updated).code(200);

      } catch (err) {
        console.error("UPDATE PROGRESS ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

  //DELETE progress entry
  {
    method: "DELETE",
    path: "/api/progress/{id}",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        await Progress.findOneAndDelete({
          _id: request.params.id,
          userId: request.user.id
        });

        return h.response({ message: "Progress deleted" }).code(200);

      } catch (err) {
        console.error("DELETE PROGRESS ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  }

];