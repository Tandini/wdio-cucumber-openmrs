const { Before, After } = require('@cucumber/cucumber');

Before(async () => {
    // Tidak membuka URL di sini, biarkan step definition yang handle
});

After(async () => {
    await browser.deleteSession(); // Tutup browser setelah scenario
});
