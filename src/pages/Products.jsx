import NavLayout from "../layouts/NavLayout";
import {
    Box,
    Typography,
    Link
} from "@mui/material";

export default function Products({ comingFrom, title, subtitle }) {
    const pp = comingFrom === "PrivacyPolicy"
    return (

        <>

            <NavLayout title={pp ? title : "Shop"} subtitle={pp ? subtitle : "Home -> Shop"}>
                <Box sx={{ display: 'flex', justifyContent: pp ? 'space-between': 'flex-end' }}>
                    {pp ? (
                        <Box sx={{ pr: 4 }}>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mb: 1, color: "#1e3a8a" }}>
                                1. Introduction
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                Mudramarvel Pvt Ltd. (“Xpaylite”, “we”, “us”, “our”) is committed to protecting your personal data and privacy. This Privacy Policy describes how we collect, use, store, share, and safeguard your information when you use our platform, which includes:
                                <p>
                                    1. Website:{" "}
                                    <Link
                                        href="https://xpaylite.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
                                    >
                                        https://xpaylite.com
                                    </Link>
                                </p>
                                <p>
                                    2. Merchant Portal:{" "}
                                    <Link
                                        href="https://merchant.xpaylite.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
                                    >
                                        https://merchant.xpaylite.com
                                    </Link>
                                </p>
                                <p>
                                    3. Mobile Application:{" "}
                                    <Link
                                        href="https://play.google.com/store/apps/details?id=com.banking.xpaylite"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        sx={{ color: "#3b82f6", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
                                    >
                                        https://play.google.com/store/apps/details?id=com.banking.xpaylite
                                    </Link>
                                </p>
                                <p>By accessing or using the  Xpaylite  platform or availing any of our services, you hereby expressly and unequivocally agree to the terms outlined in this Privacy Policy. The platform and the services offered are intended solely for use and delivery within the territory of India, and are not designed or authorized for access or use outside India.</p>
                                {/* <p>The collection, use, storage, processing, retrieval, transfer, or disclosure of your personal information shall be governed strictly in accordance with this Policy and shall comply with all relevant laws in force, including but not limited to the Digital Personal Data Protection Act, 2023 (“DPDP Act”), the Information Technology Act, 2000 (“IT Act”), and the rules framed thereunder, as amended from time to time. Further, our data handling practices conform to the applicable directions, circulars, regulations, guidelines, and frameworks issued by regulatory authorities such as the Reserve Bank of India (“RBI”), and any other competent regulators or bodies in India, along with any other applicable laws, rules or enactments of the Parliament or Government of India (collectively referred to as “Applicable Laws”).</p>
                                <p>All terms and conditions, and policies governing the use of the  Xpaylite  platform (as defined in the Terms & Conditions and other applicable company policies) are incorporated herein by reference and form an integral part of this Privacy Policy. You are strongly advised to carefully read and understand this Policy to comprehend how your personal information will be handled.</p>
                                <p>Your continued use of the platform or any of our services shall be deemed to signify that you have read, understood, and accepted this Policy. By accessing or using the  Xpaylite   platform or entering into any partnership or engagement with us, you explicitly provide your informed consent for the collection, processing, use, storage, transfer, disclosure, and management of your personal information in accordance with this Policy.</p>
                                <p>If you do not agree with any part of this Policy or the data handling practices mentioned herein, you are requested to refrain from accessing or using the platform or our services, and from providing any personal data to us.</p> */}
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                1. Complete Transparency:
                            </Typography>

                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p><strong></strong>All services, pricing, deliverables, and terms are clearly explained to the customer before the business proposal and before closing the sale.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                2. Consent After Clarity:
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>The sale is closed only after the customer has understood everything and given full consent.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                3. Refund Request:
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>If the client still requests a refund after purchase, he/she must send a formal written request via email to our official support email.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                4. Review Process: 
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>Every refund request will be reviewed and verified by our management team. The company has the right to approve or reject the request.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                5. Acceptance Date:
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>The refund timeline will start from the date the company officially accepts the refund request in writing.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                6. Refund Timeline:
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>Once accepted, the refund will be processed within 10-15 working days.</p>
                            </Typography>

                             <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                7. Data Retention Period
                            </Typography>

                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p><strong></strong></p>
                                <ul style={{ marginTop: 0, marginBottom: '16px', paddingLeft: '20px' }}>
                                    <li>We retain your Personal Data for a period of 6 months.</li>
                                    <li>We collect and generate various data points about you during your use of our services.</li>
                                    <li>Any data through which you can be identified is referred to as "Personal Data".</li>
                                    <li>Personal Data does not include information that is freely available or accessible in the public domain.</li>
                                </ul>

                                <p><strong>Data Privacy & Protection</strong></p>
                                <ul style={{ marginTop: 0, marginBottom: '16px', paddingLeft: '20px' }}>
                                    <li>Your privacy is of utmost importance to us, and protecting your Personal Data is one of our key commitments.</li>
                                    <li>We take appropriate measures to maintain the privacy and security of your Personal Data.</li>
                                </ul>

                                <p><strong>Applicable Laws & Regulations</strong></p>
                                <ul style={{ marginTop: 0, marginBottom: '16px', paddingLeft: '20px' }}>
                                    <li>We are governed by the applicable laws and regulations in India.</li>
                                    <li>These include the Information Technology Act, 2000.</li>
                                    <li>We also comply with the Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011, to maintain the privacy and protection of your Personal Data.</li>
                                </ul>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                8. Third-Party Websites
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>The refund will be credited only to the same business bank account from which the original payment was made.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                9. Changes to This Privacy Policy
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>Only 50% of the paid amount will be refunded. The remaining 50% will be deducted towards consultation, processing fees, service charges, and operational costs.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                10. Your Acceptance of These Terms
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>No refund will be provided if the client has already used our services, tools, leads, or breached company terms.</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                11. Your Rights
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p>The final decision regarding the refund will remain with <strong>Mudramarvel Pvt Ltd</strong>.</p>
                                <p>For any refund related queries, please contact: <Link href="mailto:support@xpaylite.com">
                                    support@xpaylite.com
                                </Link></p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                12. Contact Us
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                <p><strong>Phone:</strong>  +91 9762357400</p>
                                <p><strong>Email:</strong> <Link href="mailto:support@xpaylite.com">
                                    support@xpaylite.com
                                </Link></p>

                                <p><strong>Address:</strong> A-14, First Floor, Major Dhyanchand Nagar, Meerut, Uttar Pradesh - 250002</p>
                                <p>You may contact us to:</p>
                                <ul style={{ marginTop: 0, marginBottom: '16px', paddingLeft: '20px' }}>
                                    <li>Inquire about how your personal data is being processed</li>
                                    <li>Request access to or updates of your personal data</li>
                                    <li>Revoke or withdraw consent previously provided</li>
                                    <li>Obtain a summary of your Personal Information and related processing activities</li>
                                    <li>Raise any other concern related to the handling of your data</li>
                                </ul>
                                We will strive to resolve your request or grievance within 30 (thirty) days from the date of receipt.
                                <p><strong>Grievance Officer</strong></p>
                                <p>Name: Mr. Amit Sharma<br />
                                    Designation: Head – Operations<br />
                                    Email: amit.sharma@xpaylite.com<br />
                                    Address : A-14, First Floor, Major Dhyanchand Nagar, Meerut, Uttar Pradesh - 250002</p>
                            </Typography>

                            <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, mb: 1, color: "#1e3a8a" }}>
                                13. Governing Law and Dispute Resolution
                            </Typography>
                            <Typography sx={{ mb: 2, color: "#555", lineHeight: 1.8 }}>
                                This Privacy Policy shall be governed by and construed in accordance with the laws of India.
                                <p>All disputes or claims arising out of or in connection with this Policy shall be subject to the exclusive jurisdiction of the competent courts at Meerut, Uttar Pradesh, India.</p>
                                <p>© Mudramarvel Pvt. Ltd.(xpaylite)</p>
                            </Typography>
                        </Box>
                    ) : null}
                    {/* <Box sx={{ display: 'flex', justifyContent: 'flex-end', mx: pp? '30px' : 0 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                            <Typography
                                sx={{
                                    mb: 2,
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    // opacity: 0.9,
                                    color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Archives
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                January 2023
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 4,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                December 2022
                            </Typography>

                            <Typography
                                sx={{
                                    mb: 2,
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    // opacity: 0.9,
                                    color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Categories
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Business Insurance
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Car Insurance
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Fire Insurance
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Home Insurance
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Life Insurance
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Medical Insurance
                            </Typography>
                            <Typography
                                sx={{
                                    mb: 1,
                                    fontSize: "16px",
                                    fontWeight: 500,
                                    letterSpacing: "1px",
                                    // textTransform: "uppercase",
                                    opacity: 0.7,
                                    // color: '#1e3a8a'
                                    // width:'50%'
                                }}
                            >
                                Payments
                            </Typography>
                        </Box>
                    </Box> */}
                </Box>

            </NavLayout>
        </>
    )
}