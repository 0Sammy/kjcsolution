import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type SendEmailArgs = {
    subject: string;
    html: string;
};

export async function sendInternalEmail({ subject, html }: SendEmailArgs) {

    const to = process.env.TO_EMAIL;
    const from = process.env.FROM_EMAIL;

    if (!to || !from) {
        throw new Error("Missing TO_EMAIL or FROM_EMAIL in env vars");
    }

    const { data, error } = await resend.emails.send({
        from,
        to,
        subject,
        html,
    });

    if (error) {
        return { ok: false as const, error };
    }

    return { ok: true as const, id: data?.id };
}
