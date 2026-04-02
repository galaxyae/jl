import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const payload: ContactFormPayload = await req.json();

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

    if (!supabaseUrl || !supabaseServiceKey) {
      throw new Error("Missing Supabase configuration");
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: contactMessage, error: dbError } = await supabase
      .from("contact_messages")
      .insert({
        name: payload.name,
        email: payload.email,
        phone: payload.phone || null,
        subject: payload.subject,
        message: payload.message,
        status: "new",
      })
      .select()
      .single();

    if (dbError) {
      console.error("Database error:", dbError);
      throw new Error(`Failed to save contact message: ${dbError.message}`);
    }

    const adminEmailBody = `
New Contact Form Submission

----------------------------
CUSTOMER INFORMATION
----------------------------
Name: ${payload.name}
Email: ${payload.email}
Phone: ${payload.phone || 'Not provided'}

----------------------------
INQUIRY DETAILS
----------------------------
Subject: ${payload.subject}

Message:
${payload.message}

----------------------------
Submitted: ${new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' })} EAT

----------------------------
This is an automated notification from Jetline Cargo contact form.
    `.trim();

    const customerEmailBody = `
Dear ${payload.name},

Thank you for contacting Jetline Cargo!

We have received your inquiry regarding "${payload.subject}" and our team will review your message shortly.

You can expect a response from us within 24 hours during business days. If your matter is urgent, please feel free to call us directly at our customer service line.

For your reference, here's a copy of your message:

----------------------------
${payload.message}
----------------------------

Best regards,
The Jetline Cargo Team

----------------------------
This is an automated confirmation email. Please do not reply to this message.
If you have additional questions, please submit a new inquiry through our website or contact us directly.
    `.trim();

    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!resendApiKey) {
      console.error("RESEND_API_KEY not found in environment variables");

      return new Response(
        JSON.stringify({
          success: true,
          message: "Contact message saved but emails not sent (email service not configured)",
          messageId: contactMessage.id
        }),
        {
          status: 200,
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        }
      );
    }

    const adminEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Jetline Cargo <onboarding@resend.dev>",
        to: ["info@jetlinecargo.com"],
        subject: `New Contact Inquiry: ${payload.subject}`,
        text: adminEmailBody,
      }),
    });

    const adminEmailData = await adminEmailResponse.json();

    if (!adminEmailResponse.ok) {
      console.error("Failed to send admin email:", adminEmailData);
    }

    const customerEmailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Jetline Cargo <onboarding@resend.dev>",
        to: [payload.email],
        subject: "Thank you for contacting Jetline Cargo",
        text: customerEmailBody,
      }),
    });

    const customerEmailData = await customerEmailResponse.json();

    if (!customerEmailResponse.ok) {
      console.error("Failed to send customer confirmation email:", customerEmailData);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Contact message submitted successfully",
        messageId: contactMessage.id,
        emailsSent: {
          admin: adminEmailResponse.ok,
          customer: customerEmailResponse.ok
        }
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error in send-contact-email function:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred"
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
