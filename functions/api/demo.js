import { SPECS, handleSubmission, methodNotAllowed } from "../../server/handler.js";

export const onRequestPost = (ctx) => handleSubmission(ctx, SPECS.demo);
export const onRequest = () => methodNotAllowed();
