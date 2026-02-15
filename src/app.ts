import "dotenv/config";
import express from "express";
import cors from "cors";
import { ZodError, type ZodType } from "zod";

// Schemas & Templates
import { contactSchema, vacationSchema } from "./schema.js";
import { renderContactEmail } from "./emails/templates/contact.js";
import { renderVacationEmail } from "./emails/templates/vacation.js";
import { sendInternalEmail } from "./emails/config.js";

const app = express();

const PORT = Number(process.env.PORT ?? 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? "https://kjcsolution.net";

app.use(
    cors({
        origin: ALLOWED_ORIGIN === "*" ? true : ALLOWED_ORIGIN,
    })
);

app.use(express.json({ limit: "32kb" }));

/** Helpers */
function zodErrorResponse(err: ZodError) {
    return {
        error: "Validation failed",
        details: err.issues.map((i) => ({
            path: i.path.join("."),
            message: i.message,
        })),
    };
}

function makeFormRoute<T>(schema: ZodType<T>, buildEmail: (data: T) => { subject: string; html: string }) {
    return async (req: express.Request, res: express.Response) => {
        try {
            const parsed = schema.parse(req.body);
            const { subject, html } = buildEmail(parsed);

            const result = await sendInternalEmail({ subject, html });

            if (!result.ok) {
                return res.status(400).json({ error: result.error });
            }

            return res.status(200).json({ ok: true, id: result.id });
        } catch (err) {
            if (err instanceof ZodError) {
                return res.status(400).json(zodErrorResponse(err));
            }
            return res.status(500).json({ error: "Internal server error" });
        }
    };
}

/** Routes */
app.post("/api/contact",
    makeFormRoute(contactSchema, (data) => {
        const { subject, html } = renderContactEmail(data);
        return {
            subject,
            html,
        };
    })
);

app.post("/api/vacation",
    makeFormRoute(vacationSchema, (data) => {
        const { subject, html } = renderVacationEmail(data);
        return {
            subject,
            html,
        };
    })
);

app.get("/health", (req: express.Request, res: express.Response) => {
    return res.status(200).json({ ok: true, message: "Health Check is complete"})
})

app.listen(PORT, () => {
    console.log(`API listening on http://localhost:${PORT}`);
});
