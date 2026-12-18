import { SPECS, handleSubmission, methodNotAllowed } from "../../server/handler.js";

export const onRequestPost = (ctx) => handleSubmission(ctx, SPECS.contact);
export const onRequest = () => methodNotAllowed();
