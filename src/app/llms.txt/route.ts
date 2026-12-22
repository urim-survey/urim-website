// AI 검색(ChatGPT·Claude·Gemini 등)이 업체 정보를 쉽게 읽도록 정리한 안내 파일 (/llms.txt)
import { getAllPosts } from "../../lib/posts";
import { getCategoryLabel } from "../../lib/categories";
import {
  SITE_URL,
  SITE_NAME,
  PHONE,
  ADDRESS_FULL,
  AREAS_SERVED,
  SERVICES,
} from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts()
    .map((p) => {
      const label = getCategoryLabel(p.category);
      return `- [${p.title}](${SITE_URL}/blog/${p.slug})${label ? ` — ${label} 사례` : ""}`;
    })
    .join("\n");

  const body = `# ${SITE_NAME}

> 강원특별자치도 횡성군에 있는 토지측량·인허가 전문 측량사무소입니다. 횡성군청 10년 실무 경력을 바탕으로 ${SERVICES.join("·")} 업무를 처리합니다.

## 업체 정보
- 상호: ${SITE_NAME} (우림측량)
- 업종: 측량사무소 (토지측량 및 토지 인허가 대행)
- 주소: ${ADDRESS_FULL}
- 전화: ${PHONE}
- 운영시간: 평일 09:00~19:00, 토요일 09:00~13:00 (일요일·공휴일 휴무)
- 업무 지역: ${AREAS_SERVED.join("·")} 등 강원 지역
- 홈페이지: ${SITE_URL}

## 주요 서비스
${SERVICES.map((s) => `- ${s}`).join("\n")}

## 주요 페이지
- [회사소개](${SITE_URL}/about): 횡성군청 10년 실무 경력, 업무 지역
- [서비스안내](${SITE_URL}/services): 서비스 6종 소개
- [업무절차](${SITE_URL}/guide): 상담부터 완료까지 진행 순서
- [FAQ](${SITE_URL}/faq): 측량 비용·인허가 기간 등 자주 묻는 질문
- [문의상담](${SITE_URL}/contact): 전화 상담 안내, 오시는 길

## 실제 업무 사례
${posts || "- (준비 중)"}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
