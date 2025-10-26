# AI Concept Blog

AI가 자동으로 분석하여 개념을 추출하고 시각적 네트워크로 연결하는 블로그 시스템

## 주요 기능

### 1. AI 자동 개념 추출
- 게시물 작성 시 AI가 자동으로 주요 개념 10개를 추출
- TF-IDF 기반 키워드 중요도 분석
- N-gram 분석을 통한 구문 추출
- 제목 가중치 및 단어 길이 기반 스코어링

### 2. 3D 개념 네트워크 시각화
- Force-directed graph를 활용한 인터랙티브 네트워크
- 개념 간 연결 관계를 시각적으로 표현
- 노드 크기는 게시물 수에 비례
- 색상으로 중요도 구분 (빨강 > 주황 > 파랑 > 보라)

### 3. 개념 기반 탐색
- 개념 노드 클릭 시 관련 게시물 표시
- 사이드바에서 주요 개념 목록 확인
- 실시간 통계 (총 게시물, 추출된 개념, 개념 연결)

## 시스템 구조

```
/
├── index.html                 # 메인 페이지 (개념 네트워크)
├── blog/
│   ├── admin.html            # 게시물 작성 및 분석 도구
│   ├── posts/                # 게시물 저장소
│   ├── data/                 # 개념 데이터
│   └── assets/
│       ├── js/
│       │   ├── concept-network.js   # 네트워크 시각화
│       │   └── ai-analyzer.js       # AI 개념 추출 엔진
│       └── css/
│           └── blog.css
└── README.md
```

## 사용 방법

### 1. 게시물 작성

1. 메인 페이지에서 "새 게시물 작성" 클릭
2. 제목, 작성자, 내용 입력 (Markdown 지원)
3. "AI 분석" 버튼 클릭하여 개념 추출
4. 분석 결과 확인 후 "게시하기"

### 2. 개념 네트워크 탐색

- **개념 노드 클릭**: 해당 개념이 포함된 게시물 목록 표시
- **사이드바**: 주요 개념 15개 중요도 순으로 정렬
- **컨트롤**:
  - 🔄 리셋: 네트워크 뷰 초기화
  - ⚡ 물리효과: 노드 물리 시뮬레이션 on/off
  - 🎲 3D/2D: 3D와 2D 뷰 전환

### 3. 게시물 보기

- 메인 페이지 하단의 "최근 게시물" 섹션
- 게시물 카드 클릭 시 상세 보기

## 기술 스택

- **프론트엔드**: HTML5, CSS3, JavaScript (Vanilla)
- **시각화**: Force-Graph (force-directed graph library)
- **Markdown**: marked.js
- **데이터 저장**: localStorage (클라이언트 사이드)

## AI 분석 알고리즘

### 개념 추출 프로세스

1. **텍스트 전처리**
   - Markdown 문법 제거
   - 소문자 변환
   - 토큰화 (한글, 영문, 숫자)

2. **단어 빈도 분석 (TF)**
   - 불용어 필터링
   - 빈도 정규화

3. **N-gram 추출**
   - 2-gram, 3-gram 구문 분석
   - 의미있는 복합어 추출

4. **중요도 스코어링**
   - 기본 빈도 점수
   - 제목 포함 시 가중치 x3
   - 단어 길이 가중치
   - N-gram 가중치 (bigram x15, trigram x20)

5. **Top 10 개념 선택**
   - 스코어 기준 상위 10개 추출
   - 개념 네트워크에 추가

## 데이터 구조

### 게시물 (Post)
```javascript
{
  id: string,
  title: string,
  author: string,
  content: string,
  date: ISO string,
  concepts: string[],
  wordCount: number,
  readingTime: number
}
```

### 개념 네트워크 (Concepts Data)
```javascript
{
  nodes: [
    {
      id: string,
      name: string,
      posts: string[],  // 관련 게시물 ID 목록
      val: number       // 중요도 (게시물 수)
    }
  ],
  links: [
    {
      source: string,   // 개념 ID
      target: string,   // 개념 ID
      value: number     // 연결 강도
    }
  ]
}
```

## 샘플 데이터

시스템에 기본적으로 3개의 샘플 게시물이 포함되어 있습니다:

1. AI와 머신러닝의 차이점
2. 블록체인 기술의 미래
3. 클라우드 컴퓨팅과 엣지 컴퓨팅

## 향후 계획

- [ ] 게시물 상세 페이지 구현
- [ ] 게시물 검색 기능
- [ ] 개념 클러스터링 시각화
- [ ] 시계열 분석 (개념 트렌드)
- [ ] 백엔드 연동 (데이터베이스)
- [ ] 사용자 인증 및 권한 관리
- [ ] 게시물 편집/삭제 기능
- [ ] 댓글 시스템
- [ ] RSS 피드

## 라이선스

MIT License

## 제작자

GilHa - Strategic Intelligence Consulting

---

**Note**: 현재 버전은 클라이언트 사이드 localStorage를 사용합니다. 프로덕션 환경에서는 백엔드 데이터베이스를 권장합니다.
