import { SPECS, handleSubmission, methodNotAllowed } from "../../server/handler.js";

export const onRequestPost = (ctx) => handleSubmission(ctx, SPECS.newsletter);
export const onRequest = () => methodNotAllowed();
