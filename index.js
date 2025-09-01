import puppeteer from "puppeteer";

( async () => {
    const browser = await puppeteer.launch({headless: true});
    const page = await browser.newPage();

    await page.goto("https://ge.globo.com/futebol/brasileirao-serie-a/", {
    waitUntil: "domcontentloaded",
})

await page.waitForSelector("#classificacao__wrapper > article", { timeout: 60000 });

const times = await page.$$eval ("#classificacao__wrapper > article > section.tabela.tabela__pontos-corridos > div > table.tabela__equipes.tabela__equipes--com-borda > tbody > tr > td.classificacao__equipes.classificacao__equipes--time", elsTimes => elsTimes.map(el=> el.textContent.trim())); 
const pontos = await page.$$eval ("#classificacao__wrapper > article > section.tabela.tabela__pontos-corridos > div > table.tabela__pontos > tbody > tr > td.classificacao__pontos.classificacao__pontos--ponto", elsPontos => elsPontos.map(el=> el.textContent.trim())); 
const vitorias = await page.$$eval ( "#classificacao__wrapper > article > section.tabela.tabela__pontos-corridos > div > table.tabela__pontos > tbody > tr > td:nth-child(3)", elsVitorias => elsVitorias.map(el=> el.textContent.trim())
); 

console.log("=== Tabela Brasileirão Série A ===");
times.forEach((times, i) => {
    console.log(`${i + 1}º ${times} - ${pontos[i]} pontos (${vitorias[i]} vitórias)`);
})

await browser.close();

})();
