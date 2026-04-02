import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface TrackingLogPayload {
  consignment_number: string;
  search_timestamp: string;
  result_found: boolean;
  ip_address?: string;
  user_agent?: string;
  metadata?: Record<string, any>;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const payload: TrackingLogPayload = await req.json();

    const emailBody = `
New Tracking Search Performed

----------------------------
SEARCH DETAILS
----------------------------
Consignment Number: ${payload.consignment_number}
Search Timestamp: ${new Date(payload.search_timestamp).toLocaleString('en-US', { timeZone: 'Africa/Nairobi' })} EAT
Result Found: ${payload.result_found ? 'Yes' : 'No'}
IP Address: ${payload.ip_address || 'N/A'}
User Agent: ${payload.user_agent || 'N/A'}

${payload.metadata ? `
----------------------------
ADDITIONAL INFORMATION
----------------------------
${JSON.stringify(payload.metadata, null, 2)}
` : ''}

----------------------------
This is an automated notification from Jetline Cargo tracking system.
    `.trim();

    const resendApiKey = Deno.env.get("RESEND_API_KEY");

    if (!resendApiKey) {
      console.error("RESEND_API_KEY not found in environment variables");

      return new Response(
        JSON.stringify({
          success: false,
          message: "Email service not configured. Log recorded but email not sent.",
          logged: true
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

    const emailResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Jetline Cargo <onboarding@resend.dev>",
        to: ["info@jetlinecargo.com"],
        subject: `Tracking Search: ${payload.consignment_number} - ${payload.result_found ? 'Found' : 'Not Found'}`,
        text: emailBody,
      }),
    });

    const emailData = await emailResponse.json();

    if (!emailResponse.ok) {
      console.error("Failed to send email:", emailData);
      throw new Error(`Email sending failed: ${JSON.stringify(emailData)}`);
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: "Tracking log email sent successfully",
        emailId: emailData.id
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
    console.error("Error in send-tracking-log-email function:", error);

    return new Response(
      JSON.stringify({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
        logged: true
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
});
