import {
  Box,
  Typography,
  Container,
  Grid,
  TextField,
  Button,
  MenuItem,
  Alert,
} from "@mui/material";

import { useState } from "react";
import emailjs from "@emailjs/browser";

function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "Retailer",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccess("");
    setError("");

    // Basic validation
    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (!formData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (formData.phone.length < 10) {
      setError("Please enter a valid phone number.");
      return;
    }

    setLoading(true);

    try {
      const response = await emailjs.send(
        "service_34303jv",
        "template_7cb8wbr",
        {
          name: formData.name,
          phone: formData.phone,
          service: formData.service,
          message: formData.message,
        },
        {
          publicKey: "sHwlOZbX25xWGFc6U",
        }
      );

      console.log("EmailJS Response:", response);

      setSuccess(
        "Thank you! Your enquiry has been sent successfully."
      );

      // Clear form
      setFormData({
        name: "",
        phone: "",
        service: "Retailer",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setError(
        "Unable to send your enquiry. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        py: 12,
        background:
          "linear-gradient(90deg, #1e3a8a 0%, #2563eb 40%, #3b82f6 100%)",
        color: "#fff",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            gap: 4,
          }}
        >
          {/* LEFT CONTENT */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              width: {
                xs: "100%",
                md: "40%",
              },
            }}
          >
            <Typography
              sx={{
                opacity: 0.8,
                mb: 2,
              }}
            >
              Get In Touch
            </Typography>

            <Typography
              sx={{
                fontSize: {
                  xs: "28px",
                  md: "24px",
                },
                fontWeight: 700,
                mb: 3,
                lineHeight: 1.2,
              }}
            >
              Join xpaylite Today, Become Digital Banker of Your Area!
            </Typography>

            <Typography
              sx={{
                opacity: 0.9,
                lineHeight: 1.6,
              }}
            >
              Become a part of the fastest growing network of Independent
              Business Owners and become financially independent.
            </Typography>
          </Grid>

          {/* RIGHT FORM */}
          <Grid
            item
            xs={12}
            md={6}
            sx={{
              width: {
                xs: "100%",
                md: "50%",
              },
            }}
          >
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{
                background: "#ffffff",
                borderRadius: "16px",
                p: {
                  xs: 2.5,
                  sm: 4,
                },
              }}
            >
              <Typography
                sx={{
                  fontWeight: 700,
                  fontSize: "24px",
                  mb: 3,
                  color: "#1e3a8a",
                }}
              >
                Fill the Form to Get Started
              </Typography>

              {/* SUCCESS MESSAGE */}
              {success && (
                <Alert
                  severity="success"
                  sx={{
                    mb: 2,
                  }}
                >
                  {success}
                </Alert>
              )}

              {/* ERROR MESSAGE */}
              {error && (
                <Alert
                  severity="error"
                  sx={{
                    mb: 2,
                  }}
                >
                  {error}
                </Alert>
              )}

              <Box
                display="flex"
                flexDirection="column"
                gap={2}
              >
                {/* NAME */}
                <TextField
                  fullWidth
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  variant="outlined"
                  required
                />

                {/* PHONE */}
                <TextField
                  fullWidth
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  variant="outlined"
                  type="tel"
                  required
                />

                {/* SERVICE DROPDOWN */}
                <TextField
                  fullWidth
                  name="service"
                  select
                  value={formData.service}
                  onChange={handleChange}
                  variant="outlined"
                >
                  <MenuItem value="Retailer">
                    XPay Retailer
                  </MenuItem>

                  <MenuItem value="Distributor">
                    XPay Distributor
                  </MenuItem>

                  <MenuItem value="Whitelabel Partner">
                    Whitelabel Partner
                  </MenuItem>

                  <MenuItem value="B2B Partner">
                    B2B Partner
                  </MenuItem>
                </TextField>

                {/* MESSAGE */}
                <TextField
                  fullWidth
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  multiline
                  rows={5}
                  placeholder="Message (Optional)"
                />

                {/* BUTTON */}
                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  sx={{
                    mt: 2,
                    background: "#3b82f6",
                    borderRadius: "10px",
                    py: 1.5,
                    textTransform: "none",
                    fontWeight: 600,
                    "&:hover": {
                      background: "#1e3a8a",
                    },
                  }}
                >
                  {loading ? "Sending..." : "Enquire Now"}
                </Button>
              </Box>
            </Box>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

export default ContactSection;