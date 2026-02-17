
module.exports = {
  schemas: {
    Post: {
      type: "object",
      required: ["post_title", "post_description"],

      properties: {
        post_title: {
          type: "string",
          minLength: 2,
          default: "Test post title",
        },
        post_description: {
          type: "string",
          minLength: 10,
          default: "Test post description",
        },
      },
    },
  },
  parameters: {
    PostId: {
      name: "id",
      in: "path",
      required: true,
      schema: { type: "string" },
      description: "MongoDb object ID",
      example: "6992ec9035569c1d213fb610",
    },
  },
};
