import { useState } from "react";
import {
    Container,
    Typography,
    TextField,
    Button,
    Box,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    CircularProgress,
} from "@mui/material";

import NavLayout from "../layouts/NavLayout";
import emailjs from "@emailjs/browser";
import { submitComplaint } from "../api/complaintApi";

function Complaint() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        complaint_type: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            alert("Please enter your full name.");
            return;
        }

        if (!formData.email.trim()) {
            alert("Please enter your email.");
            return;
        }

        if (!formData.mobile.trim()) {
            alert("Please enter your mobile number.");
            return;
        }

        if (!formData.complaint_type) {
            alert("Please select a complaint type.");
            return;
        }

        if (!formData.message.trim()) {
            alert("Please describe your complaint.");
            return;
        }

        try {
            setLoading(true);

            // Save complaint to Laravel
            await submitComplaint(formData);

            // Send complaint email
            await emailjs.send(
                "service_34303jv",
                "template_wosq679",
                {
                    name: formData.name,
                    email: formData.email,
                    mobile: formData.mobile,
                    complaint_type: formData.complaint_type,
                    message: formData.message,
                },
                {
                    publicKey: "sHwlOZbX25xWGFc6U",
                }
            );

            alert(
                "Complaint submitted successfully. Our team will contact you soon."
            );

            setFormData({
                name: "",
                email: "",
                mobile: "",
                complaint_type: "",
                message: "",
            });

        } catch (error) {
            console.error("Complaint submission error:", error);

            alert(
                error?.message ||
                "Something went wrong. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <NavLayout>

            <Container
                maxWidth={false}
                sx={{
                    maxWidth: "650px",
                    mx: "auto",
                    px: {
                        xs: 2,
                        sm: 3,
                    },
                    py: {
                        xs: 3,
                        sm: 4,
                    },
                }}
            >

                {/* Heading */}
                <Typography
                    sx={{
                        fontSize: {
                            xs: "28px",
                            sm: "32px",
                        },
                        fontWeight: 700,
                        color: "#000",
                        lineHeight: 1.2,
                        mb: 1,
                    }}
                >
                    Register Complaint!
                </Typography>

                {/* Subtitle */}
                <Typography
                    sx={{
                        fontSize: {
                            xs: "19px",
                            sm: "20px",
                        },
                        color: "#5f6368",
                        mb: 3.5,
                        lineHeight: 1.5,
                    }}
                >
                    Please fill the form below and our team will contact you.
                </Typography>


                {/* Form */}
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                >

                    {/* Full Name */}
                    <TextField
                        fullWidth
                        name="name"
                        label="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        sx={{
                            mb: 2,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "5px",
                                height: "50px",
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "16px",
                            },
                        }}
                    />


                    {/* Email */}
                    <TextField
                        fullWidth
                        name="email"
                        label="Email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        variant="outlined"
                        sx={{
                            mb: 2,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "5px",
                                height: "50px",
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "16px",
                            },
                        }}
                    />


                    {/* Mobile */}
                    <TextField
                        fullWidth
                        name="mobile"
                        label="Mobile Number"
                        type="tel"
                        value={formData.mobile}
                        onChange={handleChange}
                        required
                        inputProps={{
                            maxLength: 10,
                        }}
                        variant="outlined"
                        sx={{
                            mb: 2,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "5px",
                                height: "50px",
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "16px",
                            },
                        }}
                    />


                    {/* Complaint Type */}
                    <FormControl
                        fullWidth
                        required
                        sx={{
                            mb: 2,
                        }}
                    >
                        <InputLabel>
                            Complaint Type
                        </InputLabel>

                        <Select
                            name="complaint_type"
                            value={formData.complaint_type}
                            onChange={handleChange}
                            label="Complaint Type"
                            sx={{
                                height: "50px",
                                borderRadius: "5px",
                            }}
                        >
                            <MenuItem value="Transaction / Payment">
                                Transaction / Payment
                            </MenuItem>

                            <MenuItem value="Account / KYC">
                                Account / KYC
                            </MenuItem>

                            <MenuItem value="API / Technical">
                                API / Technical
                            </MenuItem>

                            <MenuItem value="Refund / Dispute">
                                Refund / Dispute
                            </MenuItem>

                            <MenuItem value="Service Quality">
                                Service Quality
                            </MenuItem>

                            <MenuItem value="Other">
                                Other
                            </MenuItem>
                        </Select>
                    </FormControl>


                    {/* Complaint Description */}
                    <TextField
                        fullWidth
                        name="message"
                        label="Describe your complaint in detail (transaction ID, date, and issue)..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                        multiline
                        rows={5}
                        variant="outlined"
                        sx={{
                            mb: 3,
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "5px",
                            },
                            "& .MuiInputLabel-root": {
                                fontSize: "16px",
                            },
                        }}
                    />


                    {/* Submit Button */}
                    <Button
                        type="submit"
                        fullWidth
                        variant="contained"
                        disabled={loading}
                        sx={{
                            height: "46px",
                            backgroundColor: "#12479b",
                            color: "#fff",
                            fontSize: "18px",
                            fontWeight: 500,
                            borderRadius: "5px",
                            boxShadow:
                                "0px 2px 5px rgba(0,0,0,0.25)",

                            "&:hover": {
                                backgroundColor: "#0d3d86",
                            },

                            "&:disabled": {
                                backgroundColor: "#12479b",
                                color: "#fff",
                                opacity: 0.8,
                            },
                        }}
                    >
                        {loading ? (
                            <CircularProgress
                                size={24}
                                sx={{ color: "#fff" }}
                            />
                        ) : (
                            "SUBMIT COMPLAINT"
                        )}
                    </Button>

                </Box>

            </Container>

        </NavLayout>
    );
}

export default Complaint;