const copyright = document.getElementById('copyright');
if (copyright) {
  copyright.innerHTML = new Date().getFullYear();
}

window.addEventListener('load', async () => {

  
  // i18n integration
  function updateContent() {
    const i18nElements = document.getElementsByClassName('i18nelement');
    
    for (const i18nElement of i18nElements) {
      const key = i18nElement.getAttribute('data-i18n');
      i18nElement.innerHTML = i18next.t(key) || i18nElement.innerHTML;
    }
  }
  

  
  function updateImages() {
    const imageHead = document.getElementById('header-image')
    const imageBody = document.getElementById('body-image')
    const videoHead = document.getElementById('videoAd')
    const lang = i18next.language.includes('en') ? 'en' : i18next.language;
    const finalLang = ['de', 'zh-CN', 'zh-Hant', 'fr', 'it', 'es', 'pt'].includes(lang) ? 'en' : lang
    
    if (imageHead) {
      imageHead.src = `img/VectorDB-${finalLang}-min.png`
    }
    if (imageBody) {
      imageBody.src = `https://lombst.s3.amazonaws.com/website/Features-${finalLang}.png`
    }
    if (videoHead) {
      videoHead.src = `https://lombst.s3.amazonaws.com/website/video-${finalLang}.mp4`
    }
  }
  

  
  async function i18Loader() {
    const langs = ['en', 'ja'];
    // 'de', 'zh-CN', 'zh-Hant', 'fr', 'it', 'es', 'pt'
    const langJsons = await Promise.all(
      langs.map((lang) => fetch(`i18n/${lang}.json`).then((res) => res.json()))
    );
    
    const resources = langs.reduce((acc, lang, idx) => {
      acc[lang] = {
        translation: langJsons[idx],
      };
      return acc;
    }, {});
    
    await i18next.use(i18nextBrowserLanguageDetector).init({
      fallbackLng: 'en',
      debug: false,
      resources,
      detection: detectionOptions,
    });
    
    updateContent();

    updateImages();

    
    i18next.on('languageChanged', () => {
      // setDate();
      updateChartData();
      updateContent();
      updateIframes();
      updateImages();
      updateVideo();
    });
    
    const langSelector = document.getElementById('langSelector');
    if (langSelector) {
      langSelector.removeAttribute('disabled');
      langSelector.addEventListener('change', (e) => {
        i18next.changeLanguage(e.target.value);
      });
      langSelector.value = i18next.language.includes('en')
      ? 'en'
      : i18next.language;
    }
  }
  
  await i18Loader();
  
  const getCurrentLang = () =>
    (i18next.language.includes('en') ? 'en' : i18next.language) || 'en';
  
 
  


  // setDate();
  fetchStats();
});
