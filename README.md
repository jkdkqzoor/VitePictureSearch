# VitePictureSearch

> A beginner‑friendly image search application built with **Vite**.
> This project is designed to help newcomers learn how to use Vite, environment variables, and API‑based image searching.

---

## 🌟 What This Project Does

* Lets you **search for pictures** using an external image API
* Displays image results in a simple, clean interface
* Uses **environment variables (`.env`)** to safely store API keys

This project is great if you are:

* New to **Vite**
* Learning how to use **APIs**
* Learning how to use **.env files** in frontend projects

---

## 🛠️ Technologies Used

* **Vite** – Fast frontend build tool ⚡
* **JavaScript**
* **HTML5**
* **CSS3**

---

## 📁 Project Structure

```
VitePictureSearch/
├── src/                 # Source files
│   ├── main.js          # Main JavaScript entry file
│   └── style.css        # Styles
├── index.html           # Main HTML file
├── .env.example         # Example environment variables (you create this)
├── package.json         # Project scripts & dependencies
├── package-lock.json    # Dependency lock file
└── README.md            # Project documentation
```

---

## 📦 Installation (Step by Step)

### 1️⃣ Clone the repository

```bash
git clone https://github.com/jkdkqzoor/VitePictureSearch.git
cd VitePictureSearch
```

### 2️⃣ Install dependencies

```bash
npm install
```

---

## 🔐 Environment Variables (.env file)

This project uses an **API key** to fetch images. For security reasons, API keys should **never be hard‑coded** in your JavaScript files.

### ✅ Step 1: Create a `.env` file

In the **root of the project**, create a file named:

```
.env
```

### ✅ Step 2: Add your API key

Inside the `.env` file, add your key like this:

```
VITE_API_KEY=your_api_key_here
```

⚠️ **Important rules for Vite:**

* Environment variables **must start with `VITE_`**
* Never commit your real `.env` file to GitHub

---

### ✅ Step 3: (Optional but Recommended) Create `.env.example`

This file shows others what variables are needed **without exposing secrets**.

```
VITE_API_KEY=your_api_key_here
```

---

### ✅ Step 4: Use the env variable in JavaScript

In your JavaScript file:

```js
const API_KEY = import.meta.env.VITE_API_KEY;
```

You can now safely use `API_KEY` when making API requests.

---

## 🚀 Running the Project

Start the development server:

```bash
npm run dev
```

Open the URL shown in the terminal (usually):

```
http://localhost:5173
```

---

## 🧱 Build for Production

```bash
npm run build
```

The optimized files will be generated in the `dist/` folder.

---

## 🌐 Deployment

You can deploy the `dist/` folder to:

* GitHub Pages
* Netlify
* Vercel
* Cloudflare Pages

⚠️ Remember to add your environment variables in the hosting platform settings.

---

## ❓ Common Beginner Questions

### ❔ Why isn’t my API key working?

* Make sure it starts with `VITE_`
* Restart the dev server after editing `.env`
* Check for typos

### ❔ Why is `.env` not pushed to GitHub?

* This is intentional for security
* Use `.env.example` instead

---

## 🤝 Contributing

Beginner‑friendly contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Make your changes
4. Open a pull request

---

## 📄 License

No license specified yet.

---

Made with ❤️ for beginners using Vite
