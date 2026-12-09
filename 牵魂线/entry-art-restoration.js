/* Original approved artwork is displayed directly, rather than redrawn. */
(() => {
  const root=document.getElementById('entryScreen');
  if(!root)return;
  const stage=document.createElement('div');stage.className='entry-art-stage';
  root.append(stage);
  for(const selector of ['.entry-eye-wrap','#entryMenu','#entryLanguage'])stage.append(root.querySelector(selector));
  root.classList.add('entry-art-restored');
  new MutationObserver(()=>{if(!root.classList.contains('entry-art-restored'))root.classList.add('entry-art-restored')}).observe(root,{attributes:true,attributeFilter:['class']});
  const image='https://res.cloudinary.com/zwdcilnn/image/upload/v1796794151/reference.webp';
  root.querySelector('.entry-eye-wrap').innerHTML=`<svg class="entry-eye-svg" viewBox="0 0 1670 941" aria-hidden="true">
    <defs>
      <filter id="entryMenuInk" color-interpolation-filters="sRGB"><feColorMatrix type="luminanceToAlpha" result="lum"/><feComponentTransfer in="lum" result="ink"><feFuncA type="linear" slope="3" intercept="-.25"/></feComponentTransfer><feComposite in="SourceGraphic" in2="ink" operator="in"/></filter>
      <clipPath id="restoredEyeCut"><ellipse cx="833" cy="371" rx="185" ry="182"/><path d="M827-30H842V135L867 193H799L822 137Z"/></clipPath>
      <clipPath id="restoredEyeOpening"><path d="M700 375Q764 288 835 291Q910 287 968 375Q903 468 835 464Q763 469 700 375Z"/></clipPath>
    </defs>
    <g class="entry-eye-echo entry-eye-echo-far"><use href="#restoredEyeArtwork"/></g>
    <g class="entry-eye-echo entry-eye-echo-near"><use href="#restoredEyeArtwork"/></g>
    <g class="entry-pendulum"><g id="restoredEyeArtwork">
      <image href="${image}" width="1670" height="941" clip-path="url(#restoredEyeCut)"/>
      <g class="entry-eye-ball" clip-path="url(#restoredEyeOpening)">
        <path class="entry-upper-lid" d="M680 267H990V381H680Z" fill="#0d0095"/>
        <path class="entry-lower-lid" d="M680 480H990V374H680Z" fill="#0d0095"/>
      </g>
      <path class="entry-closed-seam" d="M700 375Q835 429 968 375" fill="none" stroke="#02020b" stroke-width="3"/>
      <circle class="entry-pupil restored-pupil" cx="835" cy="375" r="39" fill="#000"/>
    </g></g>
  </svg>`;
  const localize=()=>root.dataset.artLanguage=window.TheatreI18n?.language==='en'?'en':'zh';
  window.addEventListener('theatre-language-change',localize);localize();
})();
