# Web Developer Internship Task: Climate Action Pledge Microsite

This project is a single-page microsite built to fulfill the Web Developer Internship task. It allows users to take a voluntary pledge for climate-positive habits, receive a digital certificate, and see their commitment featured on a public Pledge Wall.

The backend logic (KPIs, Pledge Wall) is simulated using client-side JavaScript as per the task requirements.

## 🔗 Project Links

**Live Demo:** `https://ujjwaloo1.github.io/climate_action_pledge/`
**Source Code:** `https://github.com/Ujjwaloo1/climate_action_pledge`

## ✨ Features

This project successfully implements all required features from the task brief:

**1. Hero Section:** A clear, responsive visual banner with a "Take the Pledge" call-to-action button that smooth-scrolls to the form.
**2. Live KPIs:** A dynamic card section showing:
    * Static Target: 1,000,000
    * Achieved Pledges (live count)
    * Student Pledges (filtered count)
    * Working Professional Pledges (filtered count)
**3. Why Take Action:** A short, motivational statement on individual impact.
**4. Pledge Form:** A complete, responsive HTML form with all required fields:
    * Name (Required)
    * Email (Required)
    * Mobile (Required)
    * State
    * Profile Type (Dropdown)
    * Commitment Checkboxes (grouped by theme)
**5. Certificate Generator:**
    * Instantly displays a personalized modal upon successful form submission.
    * Shows the user's **Name**.
    * Includes the **"Cool Enough to Care!"** statement.
    * Generates a **"❤️ for Planet" rating** based on the number of commitments selected.
**6. Public Pledge Wall:**
    * A responsive table that dynamically populates with new entries (newest first).
    * Displays only public-safe data: `Pledge ID`, `Name`, `Date`, `State`, `Profile`, and `❤️ Rating`.
    * Email and Mobile are **never** shown publicly.
**7. Privacy Note:** A clear note is displayed directly above the submit button, explaining how user data is used and protected.

## 🎁 Bonus Features Implemented

To enhance the user experience, the following bonus features were added:

**Downloadable Certificate:** A "Download PDF" button is included in the certificate modal, allowing users to save their personalized certificate as a PDF file (using `jsPDF` and `html2canvas`).
**Smooth Scrolling:** The CTA button and navigation links use smooth scrolling for a cleaner user journey.
**Simple Animations:** The KPI cards, certificate modal, and new pledge wall entries have subtle fade-in animations to make the experience feel more positive and dynamic.

## 💻 Technical Stack

**HTML5:** Semantic, accessible markup.
**CSS3:** Modern, responsive design using Flexbox, CSS Grid, and CSS Variables.
**JavaScript (ES6+):**
    * DOM manipulation for all dynamic content (KPIs, Pledge Wall).
    * Event handling for form submission and modal controls.
    * Client-side logic to simulate the backend and database.
**Libraries:**
    * `jsPDF`: For generating the PDF certificate.
    * `html2canvas`: To capture the certificate `div` as an image for the PDF.

## 🚀 How to Run Locally

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/Ujjwaloo1/climate_action_pledge.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd climate_action_pledge
    ```
3.  **Open the `index.html` file in your web browser.**
    * No server or build process is required, as the project is built with static files and uses CDN links for external libraries.
