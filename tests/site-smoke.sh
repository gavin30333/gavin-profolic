#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://127.0.0.1:3000}"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

fetch() {
  local path="$1"
  local file="$2"
  curl -fsS "$BASE_URL$path" -o "$file"
}

status() {
  local path="$1"
  curl -sS -o /dev/null -w '%{http_code}' "$BASE_URL$path"
}

assert_contains() {
  local file="$1"
  local expected="$2"
  if ! grep -Fq "$expected" "$file"; then
    printf 'expected to find %q in %s\n' "$expected" "$file" >&2
    exit 1
  fi
}

assert_not_matches() {
  local file="$1"
  local pattern="$2"
  if grep -Eq "$pattern" "$file"; then
    printf 'expected not to match %q in %s\n' "$pattern" "$file" >&2
    exit 1
  fi
}

assert_not_contains() {
  local file="$1"
  local unexpected="$2"
  if grep -Fq "$unexpected" "$file"; then
    printf 'expected not to find %q in %s\n' "$unexpected" "$file" >&2
    exit 1
  fi
}

home="$TMP_DIR/home.html"
fetch "/" "$home"
assert_contains "$home" 'AI 全栈工程师'
assert_contains "$home" '京东海外金融创新事业部'
assert_contains "$home" 'RWA 资产数字化平台'
assert_contains "$home" 'Alaya 企业级 AI Agent 协作平台'

for slug in rwa-asset-platform alaya-agent-platform yisu-hotel-platform flipped-social-platform; do
  assert_contains "$home" "href=\"/projects/$slug\""
done

for slug in jd-tech insta360 iflytek; do
  assert_contains "$home" "href=\"/experience/$slug\""
done

for category in '前端与跨端' '后端与数据' 'AI Agent 工程' '工程化与稳定性'; do
  assert_contains "$home" "$category"
done

for keyword in Redis Kafka SSE Temporal MCP RAG Harness 'Agent 评测'; do
  assert_contains "$home" "$keyword"
done

for visual in rwa agent hotel social; do
  assert_contains "$home" "data-project-visual=\"$visual\""
done

for visual in frontend backend agent stability; do
  assert_contains "$home" "data-skill-visual=\"$visual\""
done

for metric in 'LCP 5s → 1.69s' 'SSE + Operation ID' '直通 Offer' 'DAU 1w+'; do
  assert_contains "$home" "$metric"
done

for stale_category in 'RWA 与 Web3' '工程质量' '全栈交付'; do
  assert_not_contains "$home" "$stale_category"
done

assert_not_matches "$home" '消费金融|借钱平台|信用卡|车抵贷|家庭影响'

for path in \
  /projects/rwa-asset-platform \
  /projects/alaya-agent-platform \
  /projects/yisu-hotel-platform \
  /projects/flipped-social-platform \
  /experience/jd-tech \
  /experience/insta360 \
  /experience/iflytek; do
  [[ "$(status "$path")" == "200" ]]
done

project="$TMP_DIR/project.html"
fetch "/projects/rwa-asset-platform" "$project"
assert_contains "$project" 'RWA 资产数字化与资金管理平台'
assert_contains "$project" 'href="/experience/jd-tech"'
assert_contains "$project" 'href="/#portfolio"'
assert_contains "$project" '更多内容持续补充'

experience="$TMP_DIR/experience.html"
fetch "/experience/jd-tech" "$experience"
assert_contains "$experience" '海外金融创新事业部'
assert_contains "$experience" 'RWA 资产数字化与资金管理平台'
assert_contains "$experience" 'Alaya 企业级 AI Agent 协作平台'
assert_contains "$experience" 'href="/#experience"'
assert_contains "$experience" '更多内容持续补充'
assert_not_matches "$experience" '消费金融|借钱平台|信用卡|车抵贷'

iflytek="$TMP_DIR/iflytek.html"
fetch "/experience/iflytek" "$iflytek"
assert_contains "$iflytek" '2025.09 - 2025.11'

hotel="$TMP_DIR/hotel.html"
fetch "/projects/yisu-hotel-platform" "$hotel"
assert_contains "$hotel" 'data-hotel-case-study="true"'
assert_contains "$hotel" '搜索与场景切换'
assert_contains "$hotel" '地图组件设计'
assert_contains "$hotel" 'MongoDB 2dsphere 空间索引'
assert_contains "$hotel" 'Pusher WebSocket 长连接'
assert_contains "$hotel" '/images/projects/hotel/user-home.png'
assert_contains "$hotel" '/images/projects/hotel/admin-dashboard.png'
assert_contains "$hotel" 'https://hotel-booking-platform-two.vercel.app'
assert_contains "$hotel" 'https://hotel-management-system-topaz-tau.vercel.app'

[[ "$(status "/projects/not-a-real-project")" == "404" ]]
[[ "$(status "/experience/not-a-real-experience")" == "404" ]]

printf 'site smoke tests passed\n'
