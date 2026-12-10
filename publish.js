'use strict';
/* 保留模板的独立脚本文件；主链接直接写在 HTML 中，不依赖脚本或随机域名。 */
const hint = document.getElementById('bookmark-hint');
if (hint && matchMedia('(pointer: fine)').matches) {
    const key = /Mac/.test(navigator.platform) ? '⌘ D' : 'Ctrl + D';
    hint.textContent = '按 ' + key + ' 收藏本页。';
}
