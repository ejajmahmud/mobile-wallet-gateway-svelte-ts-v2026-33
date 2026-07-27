const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'mobile-wallet-gateway-svelte-ts-v2026-33',
        category: 'Mobile Wallet Payment Gateway',
        tech: 'TypeScript / SvelteKit App',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[mobile-wallet-gateway-svelte-ts-v2026-33] Service listening on port ${PORT}`);
});
