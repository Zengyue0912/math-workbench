/**
 * API 地址拼装
 *
 * 背景：发布到平台后，访问链接带 ?sharecode=xxx，网关只放行带该参数的请求。
 * 直接 fetch('api/xxx') 会被拦，返回一个 403 的 HTML 页。
 * 表现很迷惑：页面能打开（因为它带了参数），但所有接口都挂。
 *
 * 取值顺序：
 *   ① URL 里的 sharecode（记进 localStorage 供后续使用）
 *   ② localStorage 里上次记下的（用户从书签进入也能用）
 *   ③ 本地开发环境（localhost / 局域网）补一个占位 —— 本地没有网关，不该拦自己人
 *   ④ 都没有 → apiUrl 返回 null，由调用方给出对应场景的说明
 */

(function () {
  const KEY = 'wb_sharecode';

  /* 本地 dev server 用的占位参数：服务端不校验，纯粹为了保持 URL 形状一致 */
  const LOCAL_DEV_SC = 'js-local-dev';

  function isLocalDev() {
    const h = location.hostname;
    return h === 'localhost' || h === '127.0.0.1' || h === '[::1]'
        || /^192\.168\./.test(h) || /^10\./.test(h) || /^172\.(1[6-9]|2\d|3[01])\./.test(h);
  }

  /* 只有 WorkBuddy 分享网关才强制要求 sharecode；
     部署到 Render / Railway / 自有公网 HTTPS 域名时直接直连同源接口 */
  function requiresSharecodeGateway() {
    return /\.workbuddy\.host$/i.test(location.hostname);
  }

  function currentSharecode() {
    let fromUrl = '';
    try {
      fromUrl = new URLSearchParams(location.search).get('sharecode') || '';
    } catch (_) { /* 极老浏览器 */ }

    if (fromUrl) {
      try { localStorage.setItem(KEY, fromUrl); } catch (_) {}
      return fromUrl;
    }

    try {
      const saved = localStorage.getItem(KEY) || '';
      if (saved) return saved;
    } catch (_) { /* 隐私模式 */ }

    return isLocalDev() ? LOCAL_DEV_SC : '';
  }

  /**
   * @returns {string|null} 拼好的地址；在需要 sharecode 的网关拿不到时返回 null
   */
  function apiUrl(path) {
    if (location.protocol === 'file:') return null;
    const sc = currentSharecode();
    if (sc) {
      return path + (path.includes('?') ? '&' : '?') + 'sharecode=' + encodeURIComponent(sc);
    }
    if (!requiresSharecodeGateway()) {
      return path;
    }
    return null;
  }

  /* 失败原因要分场景说 —— 三种情况用户该做的事完全不同，不能一句话糊过去：
     ① file:// 双击打开：浏览器根本不允许发请求，怎么重试都没用
     ② 本地服务但连不上：多半是 node server.js 没起
     ③ 线上丢了 sharecode：网关会拦，只能换完整链接 */
  function whyNoApi() {
    if (location.protocol === 'file:') {
      return {
        title: '讲解需要后端服务',
        body: '你是直接双击打开的网页，浏览器不允许这种页面发网络请求。'
            + '先在这个目录下运行 <code>node server.js</code>，再从 '
            + '<code>http://127.0.0.1:3000</code> 打开，就能听老师讲了。',
      };
    }
    if (isLocalDev()) {
      return {
        title: '讲解服务连不上',
        body: '后端服务可能没在运行，先在项目目录执行 <code>node server.js</code>，然后刷新页面。',
      };
    }
    return {
      title: '讲解服务连不上',
      body: '访问链接可能不完整（缺 sharecode），或者后端服务没在运行。'
          + '请用完整的分享链接重新打开页面。',
    };
  }

  window.apiUrl = apiUrl;
  window.hasSharecode = () => !!currentSharecode();
  window.whyNoApi = whyNoApi;

  /** 带 sharecode 的 fetch。拿不到参数时抛一个能直接给用户看的错误（带结构化字段）。 */
  window.apiFetch = function (path, opts) {
    const url = apiUrl(path);
    if (!url) {
      const w = whyNoApi();
      const e = new Error(w.body.replace(/<[^>]+>/g, ''));  // 纯文本兜底（老调用方）
      e.title = w.title;
      e.html = w.body;
      e.kind = location.protocol === 'file:' ? 'no-server' : 'no-sharecode';
      return Promise.reject(e);
    }
    return fetch(url, opts);
  };
})();
