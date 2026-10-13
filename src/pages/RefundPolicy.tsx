import { useLocation } from "react-router-dom";
import NavLayout from "../layouts/NavLayout";
import { Box, Typography, Link } from "@mui/material";

const headingSx = {
  fontSize: "18px",
  fontWeight: 600,
  mt: 3,
  mb: 1,
  color: "#1e3a8a",
};

const paragraphSx = {
  mb: 2,
  color: "#555",
  lineHeight: 1.8,
};

export default function RefundPolicy() {
  const location = useLocation();
  const title = location.state?.title || "Refund Policy";
  const subtitle = location.state?.subtitle || "Home -> Refund Policy";

  return (
    <NavLayout title={title} subtitle={subtitle}>
      <Box sx={{ px: { xs: 2, md: 4 }, pb: 4 }}>
        <Typography sx={paragraphSx}>
          This Refund Policy explains the conditions and process for requesting a refund for eligible purchases or services from Mudramarvel Pvt Ltd (Xpaylite). Please review this policy before making a purchase.
        </Typography>

        <Typography sx={headingSx}>1. Complete Transparency</Typography>
        <Typography sx={paragraphSx}>
          All services, pricing, deliverables, and terms are clearly explained to the customer before the business proposal is accepted and the sale is closed.
        </Typography>

        <Typography sx={headingSx}>2. Consent After Clarity</Typography>
        <Typography sx={paragraphSx}>
          A sale is closed only after the customer has had an opportunity to understand the relevant details and provide consent.
        </Typography>

        <Typography sx={headingSx}>3. Refund Request</Typography>
        <Typography sx={paragraphSx}>
          If a customer wishes to request a refund after purchase, they must submit a formal written request by email to our support team at{" "}
          <Link href="mailto:support@xpaylite.com" sx={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            support@xpaylite.com
          </Link>.
        </Typography>

        <Typography sx={headingSx}>4. Review Process</Typography>
        <Typography sx={paragraphSx}>
          Each refund request will be reviewed and verified by the management team. The company will assess the request and communicate its decision to the customer.
        </Typography>

        <Typography sx={headingSx}>5. Acceptance Date</Typography>
        <Typography sx={paragraphSx}>
          If a refund request is approved, the refund processing timeline begins on the date the company confirms acceptance of the request in writing.
        </Typography>

        <Typography sx={headingSx}>6. Refund Timeline</Typography>
        <Typography sx={paragraphSx}>
          Once a refund request has been approved in writing, the refund will generally be processed within 10–15 working days. Actual credit timing may depend on the banking or payment provider.
        </Typography>

        <Typography sx={headingSx}>7. Refund Mode</Typography>
        <Typography sx={paragraphSx}>
          Refunds will be made to the same business bank account or original payment method used for the initial payment, subject to verification and applicable requirements.
        </Typography>

        <Typography sx={headingSx}>8. Refund Amount</Typography>
        <Typography sx={paragraphSx}>
          Where a refund is approved and the applicable terms permit a partial refund, 50% of the amount paid may be refunded. The remaining 50% may be retained toward consultation, processing, service, and operational costs, subject to the agreed terms and applicable law.
        </Typography>

        <Typography sx={headingSx}>9. Non-Refundable Conditions</Typography>
        <Typography sx={paragraphSx}>
          A refund may not be available where the customer has already used the relevant services, tools, or leads, or has breached the company’s terms. Each request will be assessed in light of the service provided, the terms agreed to, and applicable law.
        </Typography>

        <Typography sx={headingSx}>10. Decision and Communication</Typography>
        <Typography sx={paragraphSx}>
          Mudramarvel Pvt Ltd will review refund requests and communicate the outcome in writing. Nothing in this policy limits any rights or remedies that cannot lawfully be excluded under applicable law.
        </Typography>

        <Typography sx={headingSx}>11. Contact Us</Typography>
        <Typography sx={paragraphSx}>
          For refund-related questions or to submit a request, contact us at{" "}
          <Link href="mailto:support@xpaylite.com" sx={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
            support@xpaylite.com
          </Link>.
        </Typography>
        <Typography sx={paragraphSx}>
          <strong>Company:</strong> Mudramarvel Pvt Ltd (Xpaylite)
          <br />
          <strong>Phone:</strong> +91 9762357400
          <br />
          <strong>Address:</strong> A-14, First Floor, Major Dhyanchand Nagar, Meerut, Uttar Pradesh - 250002
        </Typography>

        <Typography sx={{ ...paragraphSx, mt: 3 }}>
          © Mudramarvel Pvt Ltd (Xpaylite)
        </Typography>
      </Box>
    </NavLayout>
  );
}
