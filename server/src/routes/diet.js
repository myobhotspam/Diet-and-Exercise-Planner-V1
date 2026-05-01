const Diet = require("../models/Diet");
const auth = require("../middleware/auth");
const { dietSchema } = require("../validation/dietValidation");

module.exports = [

  // GET DIET
  {
    method: "GET",
    path: "/api/diet",
    options: { pre: [auth] },

    handler: async (request, h) => {
      try {
        const diet = await Diet.findOne({
             userId: request.user.id
        });

        return h.response(diet).code(200);

      } catch (err) {
        console.error("GET DIET ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

  // UPSERT DIET (CREATE OR UPDATE SINGLE PLAN)
  {
    method: "POST",
    path: "/api/diet",
    options: {
      pre: [auth],
      validate: {
        payload: dietSchema,
        failAction: (request, h, err) => {
          return h.response({ error: err.message }).code(400).takeover();
        }
      }
    },

    handler: async (request, h) => {
      try {
        const userId = request.user.id;

        const diet = await Diet.findOneAndUpdate(
          { userId },
          request.payload,
          {
            new: true,
            upsert: true
          }
        );

        return h.response(diet).code(200);

      } catch (err) {
        console.error("DIET UPSERT ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

  // PUT (OPTIONAL - update by ID)
  {
    method: "PUT",
    path: "/api/diet/{id}",
    options: {
      pre: [auth],
      validate: {
        payload: dietSchema,
        failAction: (request, h, err) => {
          return h.response({ error: err.message }).code(400).takeover();
        }
      }
    },

    

    handler: async (request, h) => {
      try {
        const updated = await Diet.findByIdAndUpdate(
          request.params.id,
          request.payload,
          { new: true }
        );

        return h.response(updated).code(200);

      } catch (err) {
        console.error("PUT DIET ERROR:", err);
        return h.response({ error: err.message }).code(500);
      }
    }
  },

// DELETE DIET
{
  method: "DELETE",
  path: "/api/diet/{id}",
  options: { pre: [auth] },

  handler: async (request, h) => {
    try {
      await Diet.findOneAndDelete({
        _id: request.params.id,
        userId: request.user.id
      });

      return h.response({ message: "Diet deleted" }).code(200);

    } catch (err) {
      console.error("DELETE DIET ERROR:", err);
      return h.response({ error: err.message }).code(500);
    }
  }
}

];