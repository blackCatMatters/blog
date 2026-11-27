import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/source-serif-4/600.css';
import '@fontsource/source-serif-4/700.css';
import './src/styles/global.css';

export const onClientEntry = () => {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark =
    savedTheme === 'dark' || (savedTheme !== 'light' && prefersDark);

  document.documentElement.classList.toggle('dark', isDark);
};
