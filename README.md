# DSA Mentor

> Your personal AI-powered mentor for mastering Data Structures and Algorithms.

[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/Adwaith-R-Nair/DSA-Mentor)

DSA Mentor is an AI-powered web application designed to act as a specialized instructor for Data Structures and Algorithms (DSA). Leveraging the Google Gemini API, this tool provides clear, simple explanations and code examples for DSA-related queries.

A unique feature of this AI is its strict focus. It is programmed to be an expert DSA instructor. For any questions related to DSA, it responds politely and helpfully. However, for any off-topic questions, it will rudely and creatively refuse to answer, ensuring the conversation remains focused on learning.

## Features

- **Specialized DSA Expert:** The AI is fine-tuned with a system prompt to act specifically as a Data Structures and Algorithms instructor.
- **Focused Learning:** Rudely dismisses any questions not related to DSA to maintain a distraction-free learning environment.
- **Code Examples:** Provides code snippets and examples to illustrate complex concepts.
- **Modern UI:** A sleek, responsive, dark-mode user interface for a comfortable user experience.
- **Real-time Interaction:** Ask questions and get instant responses directly in your browser.

## Technology Stack

-   **Backend:** Node.js, Express.js
-   **Frontend:** HTML, CSS, Vanilla JavaScript
-   **AI:** Google Gemini API (`gemini-2.5-flash` model)
-   **Dependencies:** `express`, `node-fetch`, `dotenv`

## How It Works

1.  **User Input:** The user enters a question into the text area on the web page (`index.html`).
2.  **Frontend Request:** The client-side JavaScript (`script.js`) captures the input and sends a `POST` request to the `/ask` endpoint of the local Express server.
3.  **Backend Processing:** The Node.js server (`server.js`) receives the question. It then constructs a request to the Google Gemini API. This request includes the user's question along with a specific system instruction that defines the AI's persona as a DSA expert who refuses to answer non-DSA questions.
4.  **AI Response:** The Gemini API processes the request and returns a response based on the provided instructions.
5.  **Displaying the Answer:** The Express server forwards the AI's response back to the frontend. The `script.js` file then formats this response, correctly rendering paragraphs and code blocks, and displays it in the output area of the UI.

## Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Adwaith-R-Nair/DSA-Mentor.git
    cd DSA-Mentor
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root of the project and add your Google Gemini API key. You can get a key from [Google AI Studio](https://aistudio.google.com/app/apikey).
    ```
    GEMINI_API_KEY=YOUR_API_KEY_HERE
    ```

4.  **Start the server:**
    ```bash
    node server.js
    ```

5.  **Open the application:**
    Navigate to `http://localhost:3000` in your web browser.

## File Structure

-   `index.html`: The HTML file for the main user interface.
-   `styles.css`: Contains all the CSS for the application's dark-mode theme and layout.
-   `script.js`: Handles all client-side logic, including capturing user input, making API calls to the backend, and rendering the AI's response.
-   `server.js`: The Express.js backend server. It sets up the `/ask` endpoint that communicates with the Google Gemini API.
-   `package.json`: Defines project metadata and lists the Node.js dependencies.
-   `DSA.js`: A helper script used for testing the Gemini API connection and system prompt directly from the command line.
