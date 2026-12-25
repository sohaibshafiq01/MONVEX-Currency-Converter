
// =====================================
// MONVEX - Currency Converter
// =====================================


// 1. Select HTML Elements

const amountInput = document.getElementById("amount");

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const fromFlag = document.getElementById("fromFlag");
const toFlag = document.getElementById("toFlag");

const fromName = document.getElementById("fromName");
const toName = document.getElementById("toName");

const result = document.getElementById("result");

const swapBtn = document.getElementById("swapBtn");
const convertBtn = document.getElementById("convertBtn");

const exchangeRate = document.getElementById("exchangeRate");
const rateStatus = document.getElementById("rateStatus");


// 2. Exchange Rate Cache

const ratesCache = {};


// 3. Format Numbers

function formatNumber(number) {

    return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(number);

}


// 4. Update Currency Information

function updateCurrencyInfo() {

    const from = fromCurrency.value;
    const to = toCurrency.value;

    fromFlag.src =
        `https://flagcdn.com/w40/${currencies[from].flag}.png`;

    toFlag.src =
        `https://flagcdn.com/w40/${currencies[to].flag}.png`;

    fromName.innerText = currencies[from].name;
    toName.innerText = currencies[to].name;

}


// 5. Fetch Exchange Rates

async function getExchangeRates(currency) {

    if (ratesCache[currency]) {
        return ratesCache[currency];
    }

    const response = await fetch(
        `https://open.er-api.com/v6/latest/${currency}`
    );

    if (!response.ok) {
        throw new Error("Unable to fetch rates");
    }

    const data = await response.json();

    if (data.result !== "success") {
        throw new Error("API error");
    }

    ratesCache[currency] = data.rates;

    return data.rates;

}


// 6. Convert Currency

async function convertCurrency() {

    const amount = Number(amountInput.value);

    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!Number.isFinite(amount) || amount <= 0) {

        result.innerText = "0.00";

        exchangeRate.innerText =
            "Please enter a valid amount.";

        return;
    }

    updateCurrencyInfo();

    convertBtn.disabled = true;
    convertBtn.innerText = "Converting...";

    rateStatus.innerText = "UPDATING";

    try {

        const rates = await getExchangeRates(from);

        const rate = rates[to];

        if (typeof rate !== "number") {
            throw new Error("Currency rate unavailable");
        }

        const convertedAmount = amount * rate;

        result.innerText = formatNumber(convertedAmount);

        exchangeRate.innerText =
            `1 ${from} = ${formatNumber(rate)} ${to}`;

        rateStatus.innerText = "LIVE RATES";

    }

    catch (error) {

        result.innerText = "Error";

        exchangeRate.innerText =
            "Unable to load rates. Please try again.";

        rateStatus.innerText = "OFFLINE";

        console.error(error);

    }

    finally {

        convertBtn.disabled = false;

        convertBtn.innerHTML =
            'Convert Currency <span>→</span>';

    }

}


// 7. Swap Currencies

function swapCurrencies() {

    const oldFrom = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = oldFrom;

    updateCurrencyInfo();

    convertCurrency();

}


// 8. Convert Button Event

convertBtn.addEventListener("click", function() {

    convertCurrency();

});


// 9. Swap Button Event

swapBtn.addEventListener("click", function() {

    swapCurrencies();

});


// 10. From Currency Change

fromCurrency.addEventListener("change", function() {

    updateCurrencyInfo();

    convertCurrency();

});


// 11. To Currency Change

toCurrency.addEventListener("change", function() {

    updateCurrencyInfo();

    convertCurrency();

});


// 12. Amount Change

amountInput.addEventListener("input", function() {

    convertCurrency();

});


// 13. Initial Setup

updateCurrencyInfo();

convertCurrency();
