import assert from 'node:assert/strict';

const quizTab = 'nav [data-tab="5"]';
const correct = '#lesson [data-act="yes"]';

export default {
  'Baski/Sosyal Bilgiler/Afetlere Hazırlık/Deprem_Simulasyonu.html': {
    soruSayisi: 10,
    baslat: fr => fr.locator(quizTab).click(),
    kilitliSayisi: fr => fr.locator('#answer-book [data-rows] p').count(),
    async cevapla(fr, n) {
      for (let i = 0; i < n; i++) {
        await fr.locator(correct).click();
        await fr.locator('#lesson [data-act="next"]').click();
      }
      if (!fr.parentFrame()) {
        assert.equal(await fr.locator('#answer-book').count(), 0);
        await fr.locator('#settings').click();
        await fr.locator('#reset').click();
        await fr.locator(quizTab).click();
        assert.equal(await fr.locator('#lesson .bar span').last().innerText(), '1 / 10');
        assert.equal(await fr.locator(correct).isEnabled(), true);
      }
      return n;
    }
  }
};
