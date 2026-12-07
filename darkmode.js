(() => {
  const key='sosweet-theme';
  function apply(theme){document.documentElement.setAttribute('data-theme',theme);localStorage.setItem(key,theme);const icon=document.querySelector('#themeToggle i');if(icon){icon.className=theme==='dark'?'fa-solid fa-sun':'fa-solid fa-moon';}}
  document.addEventListener('DOMContentLoaded',()=>{
    const saved=localStorage.getItem(key);const preferred=window.matchMedia?.('(prefers-color-scheme: dark)').matches?'dark':'light';apply(saved||preferred);
    document.getElementById('themeToggle')?.addEventListener('click',()=>apply(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'));
  });
})();
