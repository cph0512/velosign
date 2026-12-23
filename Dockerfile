# VeloSign：由官方 Documenso v2.23.1 重建（不是 Documenso 官方產品）。授權 AGPL-3.0，見 LICENSE。
# zhtw8：docker build -t velosign:2.23.1-zhtw8 .
# zhtw9：docker build --build-arg SOURCE_URL=https://github.com/cph0512/velosign -t velosign:2.23.1-zhtw9 .
FROM documenso/documenso@sha256:0a3221a7075fd88f029bfb132c1bf863f70cc8b2c2302535b983b6b47eca52c2 AS official

# 第一階段：簡轉繁、語系與字型修改（需要 Python 與固定版本的 OpenCC）
FROM python@sha256:2d97f6910b16bd338d3060f261f53f144965f755599aab1acda1e13cf1731b1b AS patched
RUN pip install --no-cache-dir opencc-python-reimplemented==0.1.7
COPY --from=official /app/apps/remix/build /build
COPY scripts/ /patch/scripts/
COPY data/ /patch/data/
RUN /patch/scripts/patch_pre.sh /build

# 第二階段：換上 VeloSign 標題與標誌
FROM official
USER root
COPY --from=patched --chown=nodejs:nodejs /build/ /app/apps/remix/build/
ENV EXPECT_OPQMLJ_FILES=57
COPY scripts/replace-zhtw8.mjs /opt/velosign-zhtw8/replace-zhtw8.mjs
RUN node /opt/velosign-zhtw8/replace-zhtw8.mjs
# 原始碼連結與白牌修正（zhtw9）。不帶 SOURCE_URL 時不做任何事，建出來就是線上的 zhtw8。
ARG SOURCE_URL=""
COPY scripts/add-source-link.mjs scripts/brand-public.mjs /opt/velosign-zhtw9/
COPY brand/velosign-og.jpg brand/velosign-share-frame.png /opt/velosign-zhtw9/assets/
COPY brand/icons/ /opt/velosign-zhtw9/assets/icons/
RUN node /opt/velosign-zhtw9/add-source-link.mjs
USER nodejs
