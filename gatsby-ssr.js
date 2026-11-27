import React from 'react';

export const onRenderBody = ({ setHtmlAttributes, setPreBodyComponents }) => {
  setHtmlAttributes({ lang: 'en' });

  setPreBodyComponents([
    <script
      key="dark-mode-script"
      dangerouslySetInnerHTML={{
        __html: `
          (function() {
            function getInitialColorMode() {
              const savedTheme = window.localStorage.getItem('theme');
              if (savedTheme === 'dark' || savedTheme === 'light') {
                return savedTheme;
              }
              return window.matchMedia('(prefers-color-scheme: dark)').matches
                ? 'dark'
                : 'light';
            }
            const colorMode = getInitialColorMode();
            document.documentElement.classList.toggle(
              'dark',
              colorMode === 'dark'
            );
          })();
        `,
      }}
    />,
  ]);
};
