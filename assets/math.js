"use strict";
/* Hiển thị công thức: viết $...$ trong bất kỳ đoạn chữ nào (kể cả chữ do trò chơi tạo ra),
   KaTeX tự dựng. Dấu phẩy thập phân viết bình thường: $6,24$. */
(() => {
  const opts = {
    delimiters: [{ left: "$", right: "$", display: false }],
    ignoredClasses: ["katex"],
    preProcess: s => s.replace(/(\d),(?=\d)/g, "$1{,}"),
    throwOnError: false
  };
  const draw = node => {
    if (node.nodeType === 3) node = node.parentNode;
    if (node && node.nodeType === 1 && node.textContent.includes("$") && !node.closest("script,style,svg,.katex")) renderMathInElement(node, opts);
  };
  const watch = new MutationObserver(list => {
    new Set(list.filter(m => m.addedNodes.length).map(m => m.target)).forEach(draw);
    watch.takeRecords();
  });
  draw(document.body);
  watch.observe(document.body, { childList: true, subtree: true });
})();
