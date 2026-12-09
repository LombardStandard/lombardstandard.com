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
  


  await i18Loader();
  
  const getCurrentLang = () =>
    (i18next.language.includes('en') ? 'en' : i18next.language) || 'en';
  


 
  

  

  // const setDate = () => {
    //    const currentLang = getCurrentLang();
    //    const t = translations[currentLang];
    //    const date = new Date();
    //    const day = date.getDate();
    //    const year = date.getFullYear();
    //    const localeDates = {
      //       en: `${t['Last updated']} ${t.months[date.getMonth()]} ${day}, ${year}`,
      //       ja: `${t['Last updated']} ${year}年 ${t.months[date.getMonth()]}月 ${day}日`,
      //    };
    
    //    document.getElementById('today').innerHTML = localeDates[currentLang];
    // };
  




  // setDate();
  fetchStats();
});
