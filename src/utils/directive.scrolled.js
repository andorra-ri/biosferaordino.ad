const handlers = new WeakMap();

export default {
  mounted(el, { value, arg = 80 }) {
    const threshold = Number(arg);
    const onScroll = () => {
      if (window.scrollY > threshold) el.classList.add(value);
      else el.classList.remove(value);
    };

    handlers.set(el, onScroll);
    onScroll();
    document.addEventListener('scroll', onScroll);
  },
  unmounted(el) {
    const onScroll = handlers.get(el);
    if (onScroll) {
      document.removeEventListener('scroll', onScroll);
      handlers.delete(el);
    }
  },
};
