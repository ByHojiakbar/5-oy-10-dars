
module.exports = {
  paths: {
    "/api/posts/create": {
      post: {
        summary: "Create new post",
        tags: ["Posts"],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Post" },
            },
          },
        },
        responses: {
          201: { description: "Post successfully created" },
          400: { description: "Validation error" },
        },
      },
    },

    "/api/posts/all": {
      get: {
        summary: "Posts list",
        tags: ["Posts"],
        responses: {
          200: { description: "Posts list" },
        },
      },
    },

    "/api/posts/{id}": {
      get: {
        summary: "Get one post",
        tags: ["Posts"],
        parameters: [
          {
            $ref: "#/components/parameters/PostId",
          },
        ],
        responses: {
          400: { description: "Invalid object id" },
          404: { description: "Post not found" },
          200: { description: "Post lists" },
        },
      },

      put: {
        summary: "Update one post",
        tags: ["Posts"],
        parameters: [
          {
            $ref: "#/components/parameters/PostId",
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/Post" },
            },
          },
        },
        responses: {
          200: { description: "Post succesfully updated" },
          400: { description: "Invalid objec Id" },
          404: { description: "Post not found" },
        },
      },

      delete: {
        summary: "Delete Post by id",
        tags: ["Posts"],
        parameters: [
          {
            $ref: "#/components/parameters/PostId",
          },
        ],
        responses: {
          200: { description: "Post successfully deleted" },
          400: { description: "Invalid object id" },
          404: { description: "Post not found" },
        },
      },
    },
  },
};
