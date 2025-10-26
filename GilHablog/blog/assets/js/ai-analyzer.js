/**
 * AI Concept Analyzer
 * 게시물에서 주요 개념을 자동으로 추출하는 엔진
 */

// 불용어 리스트 (한국어 + 영어)
const STOPWORDS = new Set([
    // 한국어 불용어
    '이', '그', '저', '것', '수', '등', '및', '약', '또는', '또', '하다', '되다', '있다', '없다',
    '같다', '싶다', '보다', '주다', '받다', '가다', '오다', '하다', '되다', '이다', '아니다',
    '그러나', '그래서', '그리고', '하지만', '때문에', '따라서', '그런데', '그러면',
    '것이다', '있다', '없다', '한다', '된다', '같다', '것', '수', '등', '및', '약',
    // 영어 불용어
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
    'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
    'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
    'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that',
    'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they'
]);

/**
 * 텍스트에서 단어를 추출하고 정규화
 */
function extractWords(text) {
    // Markdown 문법 제거
    text = text.replace(/```[\s\S]*?```/g, ''); // 코드 블록
    text = text.replace(/`[^`]+`/g, ''); // 인라인 코드
    text = text.replace(/#+\s/g, ''); // 제목 마커
    text = text.replace(/[*_~]/g, ''); // 강조 문법
    text = text.replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1'); // 링크
    text = text.replace(/!\[([^\]]*)\]\([^\)]+\)/g, ''); // 이미지

    // 소문자로 변환
    text = text.toLowerCase();

    // 단어 추출 (한글, 영문, 숫자 포함)
    const words = text.match(/[가-힣a-z0-9]+/g) || [];

    return words;
}

/**
 * 단어 빈도 계산 (TF - Term Frequency)
 */
function calculateTermFrequency(words) {
    const frequency = {};
    const total = words.length;

    words.forEach(word => {
        if (word.length < 2) return; // 너무 짧은 단어 제외
        if (STOPWORDS.has(word)) return; // 불용어 제외

        frequency[word] = (frequency[word] || 0) + 1;
    });

    // 빈도를 확률로 정규화
    Object.keys(frequency).forEach(word => {
        frequency[word] = frequency[word] / total;
    });

    return frequency;
}

/**
 * N-gram 추출 (2-gram, 3-gram)
 */
function extractNGrams(words, n = 2) {
    const ngrams = {};

    for (let i = 0; i <= words.length - n; i++) {
        const ngram = words.slice(i, i + n);

        // 불용어가 포함된 n-gram 제외
        if (ngram.some(word => STOPWORDS.has(word) || word.length < 2)) {
            continue;
        }

        const key = ngram.join(' ');
        ngrams[key] = (ngrams[key] || 0) + 1;
    }

    return ngrams;
}

/**
 * 키워드 중요도 계산
 */
function calculateKeywordImportance(words, title) {
    const titleWords = extractWords(title);
    const tf = calculateTermFrequency(words);
    const bigrams = extractNGrams(words, 2);
    const trigrams = extractNGrams(words, 3);

    const scores = {};

    // 1. 단일 단어 점수
    Object.entries(tf).forEach(([word, freq]) => {
        let score = freq * 10; // 기본 빈도 점수

        // 제목에 포함된 단어는 가중치 부여
        if (titleWords.includes(word)) {
            score *= 3;
        }

        // 단어 길이에 따른 가중치 (긴 단어가 더 의미있을 가능성)
        if (word.length >= 4) {
            score *= 1.5;
        }

        scores[word] = score;
    });

    // 2. N-gram 점수 (구문)
    Object.entries(bigrams).forEach(([phrase, count]) => {
        const score = count * 15; // bigram은 더 높은 가중치
        scores[phrase] = score;
    });

    Object.entries(trigrams).forEach(([phrase, count]) => {
        const score = count * 20; // trigram은 가장 높은 가중치
        scores[phrase] = score;
    });

    return scores;
}

/**
 * 상위 N개의 개념 추출
 */
function extractTopConcepts(scores, topN = 10) {
    const sorted = Object.entries(scores)
        .sort((a, b) => b[1] - a[1])
        .slice(0, topN);

    return sorted.map(([name, score]) => ({
        name: name,
        score: score
    }));
}

/**
 * 메인 분석 함수
 */
function analyzeContent(title, content) {
    const words = extractWords(content);
    const uniqueWords = new Set(words.filter(w => !STOPWORDS.has(w) && w.length >= 2));

    // 단어 수 계산
    const wordCount = uniqueWords.size;

    // 읽기 시간 계산 (평균 200 단어/분)
    const readingTime = Math.ceil(words.length / 200);

    // 키워드 중요도 계산
    const scores = calculateKeywordImportance(words, title);

    // 상위 10개 개념 추출
    const concepts = extractTopConcepts(scores, 10);

    return {
        wordCount: wordCount,
        readingTime: readingTime,
        concepts: concepts,
        totalWords: words.length
    };
}

/**
 * 두 게시물 간의 개념 유사도 계산
 */
function calculateSimilarity(concepts1, concepts2) {
    const set1 = new Set(concepts1);
    const set2 = new Set(concepts2);

    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);

    // Jaccard 유사도
    return intersection.size / union.size;
}

/**
 * 개념 클러스터링
 */
function clusterConcepts(allConcepts) {
    const clusters = {};

    allConcepts.forEach(concept => {
        const words = concept.split(' ');
        const key = words[0]; // 첫 단어를 클러스터 키로 사용

        if (!clusters[key]) {
            clusters[key] = [];
        }
        clusters[key].push(concept);
    });

    return clusters;
}
