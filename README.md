
# 💱 MONVEX — Currency Converter

A modern and responsive currency converter built with HTML, CSS, and Vanilla JavaScript. Convert between 25 international currencies using the latest available exchange rates.

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white" alt="GitHub Pages">
</p>

---

## 🌐 Live Demo

**[Visit MONVEX](https://sohaibshafiq01.github.io/MONVEX-Currency-Converter/)**

## 📌 About The Project

MONVEX is a web-based currency converter that allows users to convert amounts between 25 international currencies.

It retrieves the latest available exchange rates through the ExchangeRate-API and provides a simple interface with dynamic currency flags, currency selection, and instant swapping.

## ✨ Features

- 🌍 Supports 25 international currencies.
- 💱 Converts currencies using the latest available exchange rates.
- 🚩 Dynamic currency flags.
- 🔄 Swap currencies with one click.
- ⚡ Automatic conversion when the amount changes.
- 📱 Responsive user interface.
- 🎨 Modern Emerald & Charcoal theme.
- 📦 In-memory exchange rate caching.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive layout |
| JavaScript | Conversion logic and DOM manipulation |
| ExchangeRate-API | Exchange rate data |
| FlagCDN | Currency flag images |
| GitHub Pages | Website hosting |

## 🔌 API Integration

MONVEX uses the free Open Access endpoint provided by ExchangeRate-API.

**Example API endpoint:**

[https://open.er-api.com/v6/latest/USD](https://open.er-api.com/v6/latest/USD)

This endpoint returns the latest available exchange rates with USD as the base currency.

The project dynamically changes the base currency according to the user's selection.

**JavaScript endpoint format:**

```javascript
const url = `https://open.er-api.com/v6/latest/${currency}`;
```

**Note:** The free Open Access API updates its exchange rate data daily. No API key is required.

API Provider: [ExchangeRate-API](https://www.exchangerate-api.com/)

## ⚙️ How It Works

1. Select the currency you want to convert from.
2. Select the target currency.
3. Enter the amount.
4. Click the Convert button or change the amount.
5. View the converted amount and exchange rate.

## 📂 Project Structure

```text
MONVEX/
│
├── index.html       # Main HTML structure
├── style.css        # Styling and responsive design
├── currencies.js    # Currency names and flag codes
├── script.js        # Conversion logic and API integration
└── README.md        # Project documentation
```

## 🚀 Run Locally

**1. Clone the repository**

```bash
git clone https://github.com/sohaibshafiq01/MONVEX-Currency-Converter.git
```

**2. Open the project folder**

```bash
cd MONVEX-Currency-Converter
```

**3. Run the project**

Open `index.html` in your browser or use the Live Server extension in VS Code.

## 🔮 Future Improvements

- Add currency search functionality.
- Improve error handling.
- Add accessibility improvements.
- Further improve the user experience.

## 👨‍💻 Author

**Sohaib Shafiq**

- GitHub: [@sohaibshafiq01](https://github.com/sohaibshafiq01)
- LinkedIn: [Sohaib Shafiq](https://linkedin.com/in/sohaib-shafiq-484a793b0)

---

<p align="center">
  Made with ❤️ by Sohaib Shafiq
</p>

<p align="center">
  Exchange rate data provided by <a href="https://www.exchangerate-api.com/">ExchangeRate-API</a>.
</p>
