import labguardImg from '../assets/projectImg/labguard.webp';
import portfolioImg from '../assets/projectImg/portfolio.webp';
import tripTellerImg from '../assets/projectImg/tripTeller.webp';
import pageoneImg from '../assets/projectImg/pageone.webp';
import influencerFinderImg from '../assets/projectImg/influencerFinder.webp';
import Github from '../assets/projectIcon/github.png';
import Velog from '../assets/projectIcon/velog.png';

export const modalData = [
    {
        id: 1,
        title: '[Influencer Finder]',
        period: '2026.2 ~ 진행 중',
        teamInfo: '개인 프로젝트',
        summary: '',
        description: [ `마케터가 키워드로 유튜브 채널을 검색해 구독자 수와 영상 평균 조회수를 비교하고, 마음에 드는 채널을 저장해 컨택 진행 상황까지 관리할 수 있는 인플루언서 탐색·아카이빙 서비스입니다.
YouTube Data API로 채널명 검색과 영상 제목 검색을 병렬 처리하는 하이브리드 검색 구조를 설계했고, 배치 요청과 캐싱으로 API 호출 횟수를 줄였습니다.
(테스트 계정은 GitHub README에서 확인할 수 있습니다.)`,
        ],
        features: [
            '키워드 기반 유튜브 채널 검색',
            '채널 상세 정보 및 최근 영상 조회수 차트',
            '컨택 상태(미컨택/컨택/지원) 관리 및 개인 인플루언서 리스트 CRUD',
        ],
        techStack: [
            'Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'YouTube Data API', 'Recharts', 'React Hook Form', 'Zod'],
        contributions: [
            {
                title: '사용자 피드백 기반 UX 개선',
                description: [
                    '실제 마케터의 피드백을 바탕으로 카테고리 탭, 페이지네이션 기능 추가',
                    '배포 후 받은 피드백으로 마이페이지에 카테고리 선택·직접 입력, 채널 바로가기 링크 추가',
                ],
            },
            {
                title: '하이브리드 검색 구조 설계 및 구현',
                description: [
                    'YouTube Data API를 활용해 채널명 검색과 영상 제목 검색을 병렬로 처리하는 searchChannelsHybrid 함수 설계',
                    'Map 자료구조를 활용해 중복 채널 제거',
                    '검색 결과를 Map으로 캐싱하여 동일 키워드 재검색 시 API 호출 없이 즉시 반환',
                    'pageToken 기반 페이지네이션 구현 및 더보기 UI 연동',
                ],
            },
            {
                title: 'API 호출 최적화',
                description: [
                    '채널 상세 정보를 채널마다 개별 호출하던 방식을 콤마 구분 배치 요청으로 변경해 요청 수 최소화',
                    'Promise.all을 활용해 채널명 검색과 영상 검색을 병렬로 처리',
                    '채널 ID 단위 Map 캐시를 추가해 페이지네이션 시 중복 채널 재조회 방지',
                ],
            },
            {
                title: '채널 성과 시각화',
                description: [
                    'Recharts로 최근 영상 10개의 조회수 막대 차트와 평균 조회수 기준선 구현',
                    '평균 조회수 계산 기준과 차트 데이터를 최근 영상 10개로 통일해 지표 일관성 확보',
                    '숫자 표기를 소수점 한 자리(1.5만 등)까지 표시하도록 개선해 반올림 오차 해소',
                ],
            },
            {
                title: '서버 측 인증 및 회원탈퇴',
                description: [
                    '@supabase/ssr로 세션을 쿠키 기반으로 전환해 서버에서도 로그인 상태를 확인할 수 있도록 구성',
                    'Next.js proxy에서 렌더링 전 로그인 여부를 확인해 비로그인 사용자의 마이페이지 접근 차단',
                    '로그인 후 원래 가려던 페이지로 돌아가도록 redirect 파라미터 처리',
                    '서버 API로 회원탈퇴를 구현해 관리자 키가 브라우저에 노출되지 않도록 처리',
                ],
            },
            {
                title: '컨택 관리 마이페이지 구현 (CRM형 데이터 관리 UI)',
                description: [
                    'Supabase(PostgreSQL) 기반으로 저장한 인플루언서 정보의 조회/등록 CRUD 구현',
                    'RLS 정책을 적용해 사용자가 본인의 데이터만 조회·수정할 수 있도록 설정',
                    '컨택 상태(미컨택/컨택/지원) 탭 필터, 구독자순/조회수순 정렬, 이름 검색을 조합한 다중 조건 필터링 UI 설계',
                    'useMemo를 활용해 필터링 무관한 state 변경 시 불필요한 재계산 방지',
                ],
            },
            {
                title: 'SEO 및 웹 분석 설정',
                description: [
                    'Next.js metadata로 페이지별 제목·설명과 Open Graph 설정',
                    'robots·sitemap으로 검색 노출 범위를 정하고, 로그인·마이페이지는 검색 제외(noindex) 처리',
                    'GA4를 연결해 페이지 방문 데이터를 수집하고 네트워크 요청으로 수집 여부 확인',
                ],
           },
        ],

        troubleShooting: [
            {
                title: '채널 상세 정보를 채널마다 개별 호출하며 API 요청이 과도하게 발생하던 문제',
                description: [
                    '[문제] 검색 결과로 나온 채널 수만큼 channels.list API를 개별 호출하여 네트워크 요청이 최대 20회 이상 발생',
                    '[해결] YouTube API의 id 파라미터가 콤마로 여러 값을 받을 수 있다는 점을 활용해 배치 조회 함수로 통합',
                    '[결과] 채널 상세 조회 요청 수를 최대 20회 이상에서 1~2회로 감소',
                ],
            },
            {
                title: '서버에서 로그인 여부를 확인할 수 없던 문제',
                description: [
                    '[문제] 세션이 브라우저 localStorage에만 저장되어, 렌더링 전 서버(proxy)에서 로그인 여부를 확인할 수 없고 마이페이지 진입 시 빈 화면이 잠깐 노출됨',
                    '[해결] @supabase/ssr로 세션을 쿠키에 저장하도록 전환하고, proxy에서 getUser()로 로그인 여부를 확인해 리다이렉트',
                    '[결과] 렌더링 전에 접근을 제어해 빈 화면 깜빡임 제거',
                ],
            },
            {
                title: '더보기 클릭 시 새 데이터가 없는데도 버튼이 계속 노출되던 문제',
                description: [
                    '[문제] YouTube API의 nextPageToken이 남아있어도 실제로는 중복된 채널만 반환되어, 더보기를 눌러도 목록이 늘어나지 않는 현상 발생',
                    '[해결] 응답 병합 후 실제로 새로 추가된 채널이 있는지 확인하는 로직을 추가해, 없으면 자동으로 다음 페이지를 재시도하고 최종적으로 종료 상태로 전환',
                    '[결과] 불러올 데이터가 없을 때 더보기 버튼이 정상적으로 사라져 의미 없는 클릭 방지',
                ],
            },
            {
                title: '배포 환경에서만 채널 검색이 되지 않던 문제',
                description: [
                    '[문제] 로컬에서는 정상이던 채널 검색이 배포 환경에서만 실패',
                    '[해결] Chrome DevTools Network 탭에서 응답을 확인해 API 키의 리퍼러 제한에 걸린 것을 찾고, 막힌 주소가 운영 주소가 아닌 배포마다 새로 생성되는 미리보기 주소임을 파악해 허용 주소 정리',
                    '[결과] 운영 주소에서 검색이 정상 동작하도록 해결',
                ],
            },
        ],

        links: [
            {
                label: 'GitHub',
                url: 'https://github.com/yurim1205/influencer-finder',
                icon: Github,
            },
        ],
        url: 'https://influencer-finder-eight.vercel.app',
        image: influencerFinderImg,
    },
    {
        id: 2,
        title: '[Pageone]',
        period: '2025.8',
        teamInfo: '개인 프로젝트',
        summary: '',
        description: [
            `사용자가 책을 검색하고, 개인 책장에 스크랩하며 독서 취향 및 기록을 관리할 수 있는 책 기반 기록·추천 서비스입니다.
SSR 환경에서의 인증 이슈, 검색 조건 변경 시 데이터 일관성 문제, 외부 API 응답 지연 및 중복 요청 문제 등 실제 서비스 환경에서 발생할 수 있는 문제를 직접 겪고 해결하는 것을 목표로 개발했습니다.`,
        ],
        features: ['도서 검색 및 개인 책장 관리'],
        techStack: [
            'Next.js',
            'TypeScript',
            'Zustand',
            'Tailwind CSS',
            'Supabase',
            'React Query',  
        ],
        contributions: [
            {
                title: '도서 검색 및 개인 책장 페이지 관리',
                description: [
                    '카카오 도서 검색 API를 연동하여 도서 검색 결과를 fetch 및 렌더링',
                    'Supabase(PostgreSQL) 기반으로 개인 책장 스크랩/삭제 CRUD 기능 구현',
                    '이미지 로딩 실패 시 fallback UI 제공, 로딩·에러 상태 분리 처리로 UX 안정성 강화',
                ],
            },
            {
                title: '회원 인증 및 세션 관리',
                description: [
                    'Supabase Auth를 활용해 회원가입 기능 구현',
                    'SSR 환경에서 Supabase Auth 세션이 불안정하던 문제를 디버깅해, 인증 로직을 CSR 기반 구조로 분리하고 초기 렌더링 시 인증 상태 안정화',
                ],
            },
            {
                title: '전역 상태 관리 구조 개선',
                description: [
                    'Zustand를 사용해 검색 조건, 책장 상태, 사용자 정보를 중앙 집중식으로 관리',
                    'React Query를 활용해 API 응답 캐싱 및 재사용 구조 설계',
                    '불필요한 중복 fetch를 제거하고, 상태 변경 시 예측 가능한 데이터 흐름 유지',
                ],
            },
        ],
        troubleShooting: [
            {
                title: 'SSR 환경에서 인증이 동작하지 않던 문제',
                description: [
                    '[문제] Next.js SSR 환경에서 Supabase Auth 세션이 정상적으로 유지되지 않아 인증 상태에 따라 오류 발생',
                    '[해결] 인증 로직을 CSR 기반으로 분리하고, 클라이언트에서 세션을 명확히 관리하도록 구조 변경',
                    '[결과] 초기 렌더링 안정성 확보, 인증 관련 버그 감소 및 코드 구조 명확화',
                ],
            },
            {
                title: '외부 API 응답 지연 및 중복 요청 문제',
                description: [
                    '[문제] 카카오 도서 API 호출 시 응답 지연 및 중복 fetch 발생',
                    '[해결] React Query 캐싱을 통해 동일 조건의 요청을 재사용하고 불필요한 API 호출 최소화',
                    '[결과] 네트워크 요청 감소 및 검색 응답 체감 속도 개선',
                ],
            },
        ],
        links: [
            {
                label: 'GitHub',
                url: 'https://github.com/yurim1205/pageone/tree/main/pageone',
                icon: Github,
            },
        ],
        image: pageoneImg,
    },

    {
        id: 3,
        title: '[랩 가드]',
        period: '2025.5 ~ 2025.7',
        teamInfo: '팀 프로젝트 (프론트엔드 1명, 백엔드 3명)',
        summary: 'AI 기반 실험실 안전 보조 서비스',
        description: `화학 분야쪽 신입 사원을 대상으로 기획한 서비스입니다. (현재 배포 종료)`,
        features: [
            '실험별 매뉴얼 등록 및 등록된 매뉴얼 분석',
            '실험 위험도 분석 및 위험 요소 사전 브리핑',
            '실시간 채팅을 통한 실험 로그 저장',
            '채팅 로그 기반 실험 레포트 생성',
        ],
        techStack: ['React', 'Vite', 'JavaScript', 'WebSocket', 'Zustand', 'Zod', 'Tailwind CSS', 'MySQL'],
        contributions: [
            {
                title: '로그인, 회원가입 기능 구현',
                description: [
                    'Zustand를 활용하여 사용자 인증 상태를 전역에서 관리',
                    'JWT 및 리프레시 토큰을 세션에 저장하여 인증 흐름 유지',
                    '필요할 때만 Zustand에서 인증 상태를 불러와 불필요한 렌더링 최소화',
                    'Zod를 활용한 회원가입/로그인 입력값 유효성 검사로 안정성 확보',
                    '유효성 검사 실패 시 에러 메시지 제공으로 UX 개선',
                ],
            },
            {
                title: 'WebSocket 기반 AI 음성 채팅 인터랙션 구현',
                description: [
                    '음성 입력(STT) → 서버 질의 → 텍스트·TTS 응답까지의 흐름을 WebSocket 기반 실시간 인터랙션으로 구현',
                    '마이크 on/off 상태와 음성 스트림 흐름을 반영한 채팅 UI 설계',
                    'STT/TTS API 연동 과정에서 요청·응답 구조를 개선하며 음성 응답 처리 로직 고도화',
                    '채팅 로그 저장 및 조회 기능을 추가하여 실험 기록 관리 지원',
                ],
            },
            {
                title: 'UI/UX 디자인 설계',
                description: [
                    'Figma를 활용해 로그인, 회원가입 페이지 레이아웃 및 UX 흐름 설계',
                    '메인 페이지 디자인 설계',
                ],
            },
            {
                title: '프론트엔드 환경 세팅 및 구조 설계',
                description: [
                    'React + Vite 기반 프로젝트 초기 환경 구성',
                    '컴포넌트 구조 및 상태 관리 흐름(Zustand) 설계',
                    '재사용 가능한 UI 컴포넌트 설계 및 스타일링 구조(Tailwind CSS) 적용',
                    '코드 유지보수성과 확장성을 고려한 폴더 구조 설계',
                ],
            },
        ],
        troubleShooting: [
            {
                title: '텍스트 응답과 음성 응답의 타이밍이 어긋나던 문제',
                description: [
                    '[문제] 채팅 UI에서 텍스트 응답이 먼저 렌더링되고 음성 응답이 약 2초 늦게 도착해, 텍스트와 음성이 따로 노는 것처럼 느껴짐',
                    '[해결] 타이핑 애니메이션 UI와 비동기(async) 처리를 결합해 텍스트 출력 속도를 음성 응답 도착 시점에 맞춰 동기화',
                    '[결과] 텍스트와 음성이 함께 출력되어 끊김 없는 채팅 UI 구현',
                ],
            },
            {
                title: '프론트와 백엔드 API 연동 시 테이블 설계 문제',
                description: [
                    '[문제] 중간 저장된 실험을 이어서 진행하는 기능에 필요한 데이터를 저장할 테이블이 없어 프론트에서 구현 불가',
                    '[해결] 화면에서 필요한 데이터와 추가 근거를 정리해 백엔드 팀에 테이블 추가를 제안하고, 회의를 거쳐 테이블 추가 후 API 연동',
                    '[결과] 프론트엔드에서 실험 이어하기 기능 구현',
                ],
            },
        ],
        links: [
            {
                label: 'GitHub',
                url: 'https://github.com/yurim1205/labguard_front',
                icon: Github,
            },
        ],
        image: labguardImg,
    },

    {
        id: 4,
        title: '[포트폴리오 웹사이트]',
        period: '2025.3 ~ 리팩토링 진행 중',
        teamInfo: '개인 프로젝트',
        summary: '개인 포트폴리오 사이트',
        description: `노션이나 PDF 형태로 포트폴리오를 제작할 수도 있지만, 프론트엔드 개발자로서 직접 만든 포트폴리오 사이트를 가지고 싶어 제작하게 됐습니다.
저를 잘 나타낼 수 있는 UI를 직접 설계했으며, 현재도 계속 업데이트하고 있습니다.`,
        features: [
            '자기소개 및 인적사항',
            '기술 스택',
            'GitHub 및 블로그 링크',
            '프로젝트 경험',
        ],
        techStack: [
            'React',
            'Vite',
            'JavaScript',
            'Tailwind CSS',
            'Framer Motion',
        ],
        contributions: [
            {
                title: '정보 우선순위를 고려한 페이지 구성',
                description: [
                    '소개, 기술 스택, 프로젝트 순으로 섹션을 구성해 필요한 정보를 빠르게 확인할 수 있도록 설계',
                    '메인 화면은 이름·직무·주요 링크만 남겨 첫 화면에서 핵심 정보에 바로 접근하도록 구성',
                ],
            },
            {
                title: 'UI 디자인 및 반응형 구현',
                description: [
                    '일관된 색상 체계 적용',
                    '모바일·태블릿·데스크톱 화면 크기별 반응형 적용',
                    'Framer Motion을 활용해 스크롤 애니메이션 적용',
                ],
            },
            {
                title: '데이터와 UI 분리',
                description: [
                    '프로젝트 정보를 데이터 파일로 분리해, 내용을 수정할 때 컴포넌트를 건드리지 않고 반영할 수 있도록 구성',
                ],
            },
        ],
        links: [
            {
                label: 'GitHub',
                url: 'https://github.com/yurim1205/yurim_portfolio',
                icon: Github,
            },
            {
                label: 'Velog',
                url: 'https://velog.io/@yurimi/%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4-%EC%82%AC%EC%9D%B4%ED%8A%B8-%ED%9A%8C%EA%B3%A0',
                icon: Velog,
            },
        ],
        url: 'https://yurim-portfolio-one.vercel.app/',
        image: portfolioImg,
    },

    {
        id: 5,
        title: '[트립 텔러]',
        period: '2024.04.01~04.19',
        teamInfo: '팀 프로젝트 (프론트엔드 4명, 백엔드 2명)',
        summary:
            '여행 일정을 계획하고, 다른 사용자들과 여행 로그를 공유하는 서비스',
        description: `여행 일정을 계획하고, 다른 사용자들과 여행 로그를 공유하는 서비스입니다.
            프론트엔드 개발을 맡아 진행했습니다. (현재 배포 종료)`,
        features: [
            '새로운 여행 일정 생성 및 일정 관리',
            '예산 / 지출 관리',
            '여행 로그 작성',
            '다른 사용자의 여행 로그 확인',
            '일반 로그인, 소셜 로그인 및 회원정보 수정',
        ],
        techStack: [
            'React',
            'Vite',
            'JavaScript',
            'Styled Components',
            'NestJS',
            'MongoDB',
        ],
        contributions: [
            {
                title: '메인 페이지 및 나의 여행 페이지 구현',
                description: [
                    'Intersection Observer 기반 무한 스크롤 구현으로 스크롤 이벤트와 데이터 로딩 흐름 연동',
                    '뷰포트 진입 시점에 맞춰 API 호출을 제어하여 자연스러운 피드 데이터 로딩 구현',
                    '여행 일정 생성 API 연동 및 생성된 데이터가 피드·상세 페이지에 반영되도록 상태 흐름 설계',
                ],
            },
            {
                title: '서비스 디자인에 맞춘 데이트피커 커스텀',
                description: [
                    'react-datepicker의 기본 입력창 대신 서비스 디자인에 맞춘 입력창과 달력 팝업을 styled-components로 구현',
                    '날짜 선택 시 달력이 자동으로 닫히도록 해 선택 흐름 단순화',
                ],
            },
            {
                title: '근거를 바탕으로 백엔드 팀원에게 API 구현 제안',
                description: [
                    '피드를 불러오는 페이지에서 무한 스크롤을 위한 페이지네이션 데이터가 필요해, 필요한 응답 형태를 정리해 백엔드 팀원에게 제안하고 연동',
                ],
            },
        ],
        troubleShooting: [
            {
                title: '서비스 특성이 드러나지 않던 메인 화면 초기 설계 개선',
                description: [
                    '[문제] 초기 메인 화면이 최신순 피드만 보여줘 서비스의 특성이 잘 드러나지 않음',
                    '[해결] 팀원들과 회의를 하며 서비스 특성을 고려해 메인 화면 상단에 배너를 추가하도록 디자인 수정',
                    '[결과] 첫 화면에서 서비스 성격을 바로 파악할 수 있도록 UX 개선',
                ],
            },
            {
                title: '모달 이벤트 분리를 통한 불필요한 데이터 생성 문제 해결',
                description: [
                    '[문제] 여행 생성 모달을 열 때마다 API가 호출되어 불필요한 FeedID와 피드 데이터가 DB에 쌓임',
                    '[해결] 팀원들과 회의를 통해 모달을 열 때가 아닌, 여행 일정 작성을 완료한 시점에 API를 호출하도록 변경',
                    '[결과] 불필요한 API 호출과 DB 데이터 생성 방지',
                ],
            },
        ],
        links: [
            {
                label: 'GitHub',
                url: 'https://github.com/TripTeller-repository',
                icon: Github,
            },
        ],
        image: tripTellerImg,
    },
];
