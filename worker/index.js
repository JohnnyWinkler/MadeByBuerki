import {
  onRequestPost,
  onRequestGet
} from "./bestellung.js";

export default {
  async fetch(request, env, ctx) {
    const path = new URL(request.url).pathname;

    if (
      path === "/api/bestellung" ||
      path === "/api/bestellung/"
    ) {
      if (request.method === "POST") {
        return onRequestPost({ request, env, ctx });
      }

      if (request.method === "GET") {
        return onRequestGet();
      }

      return Response.json(
        { error: "Methode nicht erlaubt." },
        { status: 405 }
      );
    }

    return env.ASSETS.fetch(request);
  }
};