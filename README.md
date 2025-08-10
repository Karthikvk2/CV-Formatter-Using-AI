# AI-Powered CV Formatter

This is a full-stack web application that transforms raw, unstructured CVs into polished, professional documents using AI. The project was built to the specifications of the Full Stack Developer Assignment from EHS.

---

### **Tech Stack**

* **Frontend:** React (Vite), Tailwind CSS, jsPDF, Axios
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (with Mongoose)
* **AI Integration:** Google Gemini API
* **File Parsing:** pdfjs-dist, mammoth, xlsx

---

### **Features**

* **Intelligent File Processing:** Supports PDF, DOCX, and XLSX file uploads.
* **AI-Powered Content Transformation:** Corrects grammar, improves tone, and restructures content into a professional format.
* **Side-by-Side View:** Compares the raw extracted text with the AI-formatted, editable preview.
* **Editable Registration Form:** A dynamic form that's pre-filled from the CV and can be saved to the database.
* **Real-Time Validation:** The registration form provides instant feedback on required and invalid fields.
* **PDF Export:** Generates two distinct, professionally formatted PDF documents (CV and Registration Form).

---

### **Local Setup Instructions**

**Prerequisites:**
* Node.js (v18 or later)
* npm / yarn
* MongoDB Atlas account (or local MongoDB instance)

**Backend Setup:**
1.  Navigate to the `backend` directory: `cd backend`
2.  Install dependencies: `npm install`
3.  Create a `.env` file in the `backend` root and add the following variables:
    ```
    MONGO_URI=your_mongodb_connection_string
    GEMINI_API_KEY=your_google_ai_studio_api_key
    PORT=5000
    ```
4.  Run the server: `npm start`

**Frontend Setup:**
1.  Navigate to the `frontend` directory: `cd frontend`
2.  Install dependencies: `npm install`
3.  Create a `.env` file in the `frontend` root and add the backend API URL:
    ```
    VITE_API_BASE_URL=http://localhost:5000/api
    ```
4.  Run the client: `npm run dev`

---

### **API Endpoints**

* `POST /api/cv/format`: Uploads a CV file, formats it, and returns the formatted data and raw text.
* `POST /api/registration`: Saves or updates a candidate's registration form data.
* `GET /api/registration/:cvId`: Fetches the registration data for a given CV ID.

---

