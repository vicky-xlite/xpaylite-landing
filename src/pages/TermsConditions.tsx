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

const listSx = {
    marginTop: 0,
    marginBottom: "16px",
    paddingLeft: "20px",
    color: "#555",
    lineHeight: 1.8,
};

export default function TermsConditions() {
    const location = useLocation();
    const title = location.state?.title || "Terms & Conditions";
    const subtitle = location.state?.user || "Home -> Terms & Conditions";

    return (
        <NavLayout title={title} subtitle={subtitle}>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Box sx={{ pr: 4, width: "100%" }}>
                    <Typography component="div" sx={paragraphSx}>
                        Please read these Terms & Conditions carefully before accessing or using the Xpaylite website, merchant portal, mobile application, or any services made available by Mudramarvel Pvt. Ltd. By accessing, registering for, or using our platform or services, you acknowledge that you have read and understood these Terms and agree to be bound by them. If you do not agree, do not use the platform or services.
                    </Typography>

                    <Typography sx={headingSx}>1. About Xpaylite</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        Xpaylite is a platform operated by Mudramarvel Pvt. Ltd. ("Xpaylite", "Company", "we", "us", or "our"). References to the platform may include our website, merchant portal, mobile application, and related products or services, as applicable.
                        <ul style={listSx}>
                            <li>Website: <Link href="https://xpaylite.com" target="_blank" rel="noopener noreferrer" sx={{ color: "#3b82f6", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>https://xpaylite.com</Link></li>
                            <li>Merchant Portal: <Link href="https://merchant.xpaylite.com" target="_blank" rel="noopener noreferrer" sx={{ color: "#3b82f6", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>https://merchant.xpaylite.com</Link></li>
                            <li>Mobile Application: <Link href="https://play.google.com/store/apps/details?id=com.banking.xpaylite" target="_blank" rel="noopener noreferrer" sx={{ color: "#3b82f6", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>Xpaylite on Google Play</Link></li>
                        </ul>
                    </Typography>

                    <Typography sx={headingSx}>2. Eligibility and Account Registration</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        You must be at least 18 years old and legally capable of entering into a binding agreement to use the platform. You agree to provide accurate, complete, current, and lawful information during registration and onboarding, and to update it when it changes. We may request identity, business, banking, tax, or other documents for verification, KYC, compliance, risk assessment, or service activation.
                        <ul style={listSx}>
                            <li>You are responsible for maintaining the confidentiality of your login credentials, PINs, OTPs, and other authentication details.</li>
                            <li>You must promptly notify us if you suspect unauthorized access or activity on your account.</li>
                            <li>You must not impersonate another person, submit false information, or create an account using information you are not authorized to provide.</li>
                            <li>Account approval and access to particular services may be subject to verification and the requirements of our banking, payment, technology, or other authorized partners.</li>
                        </ul>
                    </Typography>

                    <Typography sx={headingSx}>3. Services and Third-Party Providers</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        The platform may provide access to digital payment, transaction, recharge, bill payment, merchant, verification, or other services, depending on your eligibility and the features made available to your account. Some services may be delivered through banks, payment networks, gateways, processors, or other third-party providers. Those services may also be subject to the provider's separate terms, operating rules, limits, and availability.
                        <p>We may add, change, suspend, or discontinue a feature or service where reasonably necessary for operational, security, legal, regulatory, or partner-related reasons. We will make any notice required by applicable law.</p>
                    </Typography>

                    <Typography sx={headingSx}>4. Transactions, Payments, and Settlements</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        You must check the transaction details you submit, including the recipient, amount, account or payment identifiers, and service selected, before confirming a transaction. Transactions may be subject to authentication, verification, balance availability, transaction limits, partner approval, and applicable law.
                        <ul style={listSx}>
                            <li>Transaction processing, confirmation, reversal, or settlement times may depend on banks, payment networks, service providers, and other systems outside our direct control.</li>
                            <li>A transaction status shown as pending should not be treated as completed until confirmation is available through the applicable service or provider.</li>
                            <li>Applicable charges, fees, commissions, limits, and settlement terms will be communicated through the platform, applicable service documentation, or other agreed channel.</li>
                            <li>You should report duplicate, failed, delayed, or unauthorized transactions promptly and provide the reference details reasonably needed to investigate them.</li>
                        </ul>
                        We will handle transaction complaints and eligible reversals or refunds in accordance with applicable law, relevant provider rules, and the terms communicated for the particular service. Nothing in these Terms removes any right that cannot legally be excluded.
                    </Typography>

                    <Typography sx={headingSx}>5. Fees, Charges, and Taxes</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        You agree to pay the fees and charges disclosed for the services you use. Any applicable taxes, duties, or statutory charges will be handled in accordance with applicable law. If a fee or charge applies to a particular service, review the relevant details before proceeding. Where required, changes to charges will be communicated through an appropriate channel.
                    </Typography>

                    <Typography sx={headingSx}>6. Acceptable Use and Prohibited Activities</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        You must use the platform only for lawful purposes and in accordance with these Terms, applicable laws, and any relevant service-provider rules. You must not:
                        <ul style={listSx}>
                            <li>Use the platform for fraud, money laundering, terrorist financing, unlawful betting, or any other illegal activity.</li>
                            <li>Provide forged, misleading, stolen, or unauthorized documents or information.</li>
                            <li>Attempt to bypass KYC, security, transaction limits, access controls, or other verification requirements.</li>
                            <li>Interfere with platform security, introduce malicious code, scrape or misuse data, or attempt unauthorized access to systems or accounts.</li>
                            <li>Use another person's account or payment instrument without proper authorization.</li>
                            <li>Resell, misuse, or misrepresent a service in a manner not permitted by the Company or the relevant provider.</li>
                        </ul>
                        We may investigate suspected misuse and take proportionate action, including restricting, suspending, or terminating access, subject to applicable law and any required process.
                    </Typography>

                    <Typography sx={headingSx}>7. Verification, KYC, and Compliance</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        You agree to provide information and documents reasonably required for identity verification, business verification, KYC, fraud prevention, risk management, and legal or regulatory compliance. We may be unable to activate or continue a service if required information is missing, cannot be verified, or does not meet applicable requirements. We may also be required to restrict or report certain activity under applicable law.
                    </Typography>

                    <Typography sx={headingSx}>8. Privacy and Personal Information</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        Our collection and use of personal information is described in our Privacy Policy. By using the platform, you acknowledge that you should read that policy alongside these Terms. You should only provide personal information that you are authorized to share and should not submit another person's information without a lawful basis or required permission.
                    </Typography>

                    <Typography sx={headingSx}>9. Availability and Security</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        We take reasonable steps to maintain the security and availability of the platform, but uninterrupted access cannot be guaranteed. Access may be affected by maintenance, internet or telecommunications failures, cyber incidents, third-party systems, banking or network outages, or events beyond our reasonable control. You are responsible for using a secure device and protecting your credentials. Do not share OTPs, passwords, PINs, or other confidential authentication details with anyone.
                    </Typography>

                    <Typography sx={headingSx}>10. Third-Party Links and Services</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        The platform may link to third-party websites or services for convenience. We do not control every third-party service and are not responsible for its independent content, policies, availability, or practices. Your use of a third-party service may be governed by that provider's terms and privacy policy, which you should review before using it.
                    </Typography>

                    <Typography sx={headingSx}>11. Intellectual Property</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        Unless otherwise stated, the platform and its content, branding, design, software, text, graphics, and other materials are owned by or licensed to the Company and are protected by applicable intellectual property laws. You may use the platform only for its intended purpose. You must not copy, modify, distribute, reverse engineer, or commercially exploit any part of the platform except where permitted by law or with prior written permission.
                    </Typography>

                    <Typography sx={headingSx}>12. Disclaimers and Limitation of Liability</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        To the extent permitted by applicable law, the platform is provided subject to its availability and the specific service terms. We do not guarantee that every service will be uninterrupted, error-free, or available at all times. The Company is not responsible for delays or failures caused by third-party banks, payment networks, telecommunications providers, or other systems outside its reasonable control, except to the extent liability cannot legally be excluded.
                        <p>To the extent permitted by law, the Company will not be liable for indirect or consequential loss arising from use of the platform. Nothing in these Terms excludes or limits liability where such exclusion or limitation is prohibited by applicable law, or affects any non-waivable consumer or statutory rights.</p>
                    </Typography>

                    <Typography sx={headingSx}>13. Suspension and Termination</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        You may stop using the platform at any time, subject to completion of pending transactions and any obligations that continue to apply. We may restrict, suspend, or terminate access where reasonably necessary due to suspected fraud, security risks, inaccurate or incomplete information, breach of these Terms, partner requirements, or legal or regulatory obligations. Where required by law, we will provide notice or an opportunity to address the issue. Provisions that by their nature should continue after termination will remain in effect.
                    </Typography>

                    <Typography sx={headingSx}>14. Changes to These Terms</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        We may update these Terms to reflect changes in our services, technology, business operations, or applicable law. The revised version will be published on this page with an updated date where appropriate. Where required by law, we will provide additional notice or obtain consent. Your use of the platform after revised Terms take effect constitutes acceptance only to the extent permitted by applicable law.
                    </Typography>

                    <Typography sx={headingSx}>15. Governing Law and Dispute Resolution</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        These Terms are governed by the laws of India. Subject to applicable law and any mandatory dispute-resolution process, disputes relating to these Terms shall be brought before the competent courts at Meerut, Uttar Pradesh, India.
                    </Typography>

                    <Typography sx={headingSx}>16. Contact Us</Typography>
                    <Typography component="div" sx={paragraphSx}>
                        If you have questions about these Terms or need assistance, contact us at:
                        <p><strong>Company:</strong> Mudramarvel Pvt. Ltd. (Xpaylite)</p>
                        <p><strong>Email:</strong> <Link href="mailto:support@xpaylite.com" sx={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>support@xpaylite.com</Link></p>
                        <p><strong>Website:</strong> <Link href="https://xpaylite.com" target="_blank" rel="noopener noreferrer" sx={{ color: "#3b82f6", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>https://xpaylite.com</Link></p>
                        <p><strong>Address:</strong> A-14, First Floor, Major Dhyanchand Nagar, Meerut, Uttar Pradesh - 250002</p>
                    </Typography>

                    <Typography component="div" sx={{ ...paragraphSx, mt: 4 }}>
                        <strong>© Mudramarvel Pvt. Ltd. (Xpaylite)</strong>
                    </Typography>
                </Box>
            </Box>
        </NavLayout>
    );
}
