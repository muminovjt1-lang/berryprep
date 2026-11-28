export const themeKey = "berryprep.theme";
export const deviceTheme = "(prefers-color-scheme: dark)";
export type Theme = "auto" | "light" | "dark";

export const initializeTheme = `(()=>{try{const m=localStorage.getItem(${JSON.stringify(themeKey)});document.documentElement.dataset.theme=m==="light"||m==="dark"?m:matchMedia(${JSON.stringify(deviceTheme)}).matches?"dark":"light"}catch{}})()`;
