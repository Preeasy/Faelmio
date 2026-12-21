const CANONICAL_HOST = "www.faelmio.com";
const APEX_HOST = "faelmio.com";
const IMAGE_HOST = "images.faelmio.com";

// 统一主机名：
// 1) 根域 301 到 www，避免与 www 重复收录
// 2) images 子域只保留 /images/ 与 /fonts/，其余 301 回 www，避免整站副本被索引
export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;

  if (host === APEX_HOST) {
    return Response.redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301);
  }

  if (
    host === IMAGE_HOST &&
    !url.pathname.startsWith("/images/") &&
    !url.pathname.startsWith("/fonts/")
  ) {
    return Response.redirect(`https://${CANONICAL_HOST}${url.pathname}${url.search}`, 301);
  }

  return context.next();
}
