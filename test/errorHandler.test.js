import { test } from "node:test";
import assert from "node:assert/strict";
import errorHandler from "../src/middlewares/errorHandler.js";

test("Beklenmeyen hata 500 donmeli", () => {

    const res = {
        headersSent: false,

        status(code) {
            this.statusCode = code;
            return this;
        },

        json(body) {
            this.body = body;
            return this;
        }
    };

    errorHandler(new Error("Test hatasi"), {}, res, () => {});

    assert.equal(res.statusCode, 500);

    assert.equal(
        res.body.error.code,
        "INTERNAL_SERVER_ERROR"
    );
});