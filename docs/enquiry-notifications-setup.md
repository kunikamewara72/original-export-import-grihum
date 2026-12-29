# Enquiry notifications

The enquiry API sends each valid form submission to the business email through Resend and to a WhatsApp recipient through Meta's WhatsApp Cloud API. Both channels must return success before the form confirms delivery. Inquiry storage remains optional.

## Configure email delivery

1. Create or use a Resend account and verify the sending subdomain `send.grihumearthystudio.com`.
2. Add only the DNS records Resend gives you for that subdomain in Hostinger. Keep the existing root-domain Hostinger MX records and email settings in place.
3. Create a Resend API key and set `RESEND_API_KEY`.
4. Set `RESEND_FROM` to `Grihum Website <website@send.grihumearthystudio.com>` and `CONTACT_EMAIL` to `info@grihumearthystudio.com`.

## Configure WhatsApp delivery

1. Set up a Meta WhatsApp Cloud API business sender and create a long-lived server access token with WhatsApp messaging permission.
2. Create and get approval for a Utility template named `website_enquiry_notification`, in `en_US`, with this body:

   ```text
   New website enquiry received:
   {{1}}
   ```

3. Set `WHATSAPP_CLOUD_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_NOTIFY_TO`, `WHATSAPP_TEMPLATE_NAME=website_enquiry_notification`, `WHATSAPP_TEMPLATE_LANGUAGE=en_US`, and `WHATSAPP_GRAPH_API_VERSION=v27.0`.
4. `WHATSAPP_NOTIFY_TO` is the alert recipient's WhatsApp number as digits with country code, without a plus sign. Use a recipient number that can receive messages from the Cloud API sender.

## Set production values

Add these variables in the Vercel project's **Settings → Environment Variables** for Production, then redeploy:

```text
RESEND_API_KEY
RESEND_FROM
CONTACT_EMAIL
WHATSAPP_CLOUD_ACCESS_TOKEN
WHATSAPP_PHONE_NUMBER_ID
WHATSAPP_NOTIFY_TO
WHATSAPP_TEMPLATE_NAME
WHATSAPP_TEMPLATE_LANGUAGE
WHATSAPP_GRAPH_API_VERSION
```

Keep all access tokens and API keys server-side. Do not add them to `NEXT_PUBLIC_*` variables or commit them to the repository.
