export const load = (key, fallback, store = "localStorage") => {
  try {
    return JSON.parse(window[store].getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
export const save = (key, value, store = "localStorage") => {
  try {
    window[store].setItem(key, JSON.stringify(value));
  } catch {
    /* private browsing: keep working without persistence */
  }
};
