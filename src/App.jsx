import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import RateReviewRoundedIcon from "@mui/icons-material/RateReviewRounded";

const initialValues = {
  fullName: "",
  email: "",
  category: "",
  rating: "",
  subject: "",
  message: "",
};

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.category) errors.category = "Please choose a feedback category.";
  if (!values.rating) errors.rating = "Please select a rating.";
  if (!values.subject.trim()) errors.subject = "Please enter a subject.";
  if (!values.message.trim()) errors.message = "Please write your feedback.";
  else if (values.message.trim().length < 10) {
    errors.message = "Please enter at least 10 characters.";
  }
  return errors;
}

export default function App() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const updateField = (field) => (event) => {
    const value = event.target.value;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setSnackbarOpen(true);
      setValues(initialValues);
    }
  };

  return (
    <Box className="page-shell">
      <Container maxWidth="md">
        <Box className="page-heading">
          <Box className="heading-icon">
            <RateReviewRoundedIcon />
          </Box>
          <Typography variant="overline" className="eyebrow">
            WE VALUE YOUR OPINION
          </Typography>
          <Typography variant="h4" component="h1">
            Share your feedback
          </Typography>
          <Typography color="text.secondary" className="intro">
            Tell us about your experience. Your feedback helps us improve.
          </Typography>
        </Box>

        <Paper elevation={0} className="form-card">
          <Box component="form" onSubmit={handleSubmit} noValidate>
            <Typography variant="h6" className="section-title">
              Feedback details
            </Typography>
            <Typography color="text.secondary" className="section-description">
              Fields marked with * are required.
            </Typography>

            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Full name"
                  value={values.fullName}
                  onChange={updateField("fullName")}
                  error={Boolean(errors.fullName)}
                  helperText={errors.fullName || " "}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  label="Email address"
                  type="email"
                  value={values.email}
                  onChange={updateField("email")}
                  error={Boolean(errors.email)}
                  helperText={errors.email || " "}
                  required
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={Boolean(errors.category)} required>
                  <InputLabel id="category-label">Feedback category</InputLabel>
                  <Select
                    labelId="category-label"
                    label="Feedback category"
                    value={values.category}
                    onChange={updateField("category")}
                  >
                    <MenuItem value="Website experience">Website experience</MenuItem>
                    <MenuItem value="Feature request">Feature request</MenuItem>
                    <MenuItem value="Customer support">Customer support</MenuItem>
                    <MenuItem value="Bug report">Bug report</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                  </Select>
                  <FormHelperText>{errors.category || " "}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth error={Boolean(errors.rating)} required>
                  <InputLabel id="rating-label">Overall rating</InputLabel>
                  <Select
                    labelId="rating-label"
                    label="Overall rating"
                    value={values.rating}
                    onChange={updateField("rating")}
                  >
                    <MenuItem value="Excellent">Excellent</MenuItem>
                    <MenuItem value="Good">Good</MenuItem>
                    <MenuItem value="Average">Average</MenuItem>
                    <MenuItem value="Needs improvement">Needs improvement</MenuItem>
                  </Select>
                  <FormHelperText>{errors.rating || " "}</FormHelperText>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Subject"
                  value={values.subject}
                  onChange={updateField("subject")}
                  error={Boolean(errors.subject)}
                  helperText={errors.subject || " "}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  label="Your feedback"
                  placeholder="Share details about your experience..."
                  value={values.message}
                  onChange={updateField("message")}
                  error={Boolean(errors.message)}
                  helperText={errors.message || " "}
                  multiline
                  minRows={4}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <Box className="form-footer">
                  <Typography variant="caption" color="text.secondary">
                    Thank you for taking the time to help us improve.
                  </Typography>
                  <Button type="submit" variant="contained" endIcon={<SendRoundedIcon />}>
                    Submit feedback
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Paper>
        <Typography className="footer-note" color="text.secondary" variant="caption">
          Your feedback matters · A simple, secure form experience
        </Typography>
      </Container>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Feedback submitted successfully. Thank you!
        </Alert>
      </Snackbar>
    </Box>
  );
}