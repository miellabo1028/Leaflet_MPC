// GESAT API configuration

const API_CONFIG = {
    local: "http://localhost:8001",
    remote: "https://api.gesat-dev.com"
};

const API_BASE_URL =
    ["localhost", "127.0.0.1"].includes(window.location.hostname)
        ? API_CONFIG.local
        : API_CONFIG.remote;