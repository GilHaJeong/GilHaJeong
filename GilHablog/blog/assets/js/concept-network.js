/**
 * Concept Network Visualization
 * 3D Force-directed graph for concept visualization
 */

let graph = null;
let graphData = { nodes: [], links: [] };
let is3D = true;
let physicsEnabled = true;

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    initializeGraph();
    loadData();
});

/**
 * 그래프 초기화
 */
function initializeGraph() {
    const elem = document.getElementById('network-graph');

    graph = ForceGraph()
        (elem)
        .graphData(graphData)
        .nodeLabel('name')
        .nodeAutoColorBy('group')
        .nodeVal('val')
        .linkColor(() => 'rgba(255,255,255,0.2)')
        .linkWidth('value')
        .onNodeClick(handleNodeClick)
        .onNodeHover(handleNodeHover)
        .backgroundColor('rgba(0,0,0,0)')
        .nodeCanvasObject((node, ctx, globalScale) => {
            // 커스텀 노드 렌더링
            const label = node.name;
            const fontSize = 12 / globalScale;
            ctx.font = `${fontSize}px Sans-Serif`;

            const size = node.val || 1;

            // 노드 원 그리기
            ctx.beginPath();
            ctx.arc(node.x, node.y, size * 4, 0, 2 * Math.PI, false);
            ctx.fillStyle = getNodeColor(node);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.8)';
            ctx.lineWidth = 0.5;
            ctx.stroke();

            // 라벨 그리기
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = 'rgba(255,255,255,0.95)';
            ctx.fillText(label, node.x, node.y + size * 4 + fontSize);
        });
}

/**
 * 노드 색상 결정
 */
function getNodeColor(node) {
    const val = node.val || 1;

    if (val >= 5) return '#e74c3c'; // 빨강 - 매우 중요
    if (val >= 3) return '#f39c12'; // 주황 - 중요
    if (val >= 2) return '#3498db'; // 파랑 - 보통
    return '#9b59b6'; // 보라 - 적음
}

/**
 * 데이터 로드
 */
function loadData() {
    // localStorage에서 데이터 로드
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    const conceptsData = JSON.parse(localStorage.getItem('conceptsData') || '{"nodes": [], "links": []}');

    // 데이터가 없으면 샘플 데이터 로드
    if (posts.length === 0) {
        loadSampleData();
        return;
    }

    graphData = conceptsData;

    // 그래프 업데이트
    if (graph) {
        graph.graphData(graphData);
    }

    // 사이드바 업데이트
    updateSidebar(conceptsData.nodes);

    // 게시물 목록 업데이트
    updatePostsList(posts);

    // 통계 업데이트
    updateStats(posts, conceptsData);
}

/**
 * 샘플 데이터 로드
 */
function loadSampleData() {
    const samplePosts = [
        {
            id: '1',
            title: 'AI와 머신러닝의 차이점',
            author: 'Admin',
            content: '인공지능(AI)과 머신러닝은 자주 혼용되지만 서로 다른 개념입니다. AI는 더 넓은 개념으로, 기계가 인간처럼 사고하고 학습하는 능력을 의미합니다. 반면 머신러닝은 AI의 하위 분야로, 데이터를 통해 학습하는 알고리즘을 다룹니다.',
            date: new Date('2025-01-15').toISOString(),
            concepts: ['인공지능', '머신러닝', '딥러닝', '알고리즘', '데이터'],
            wordCount: 45,
            readingTime: 1
        },
        {
            id: '2',
            title: '블록체인 기술의 미래',
            author: 'Admin',
            content: '블록체인은 분산 원장 기술로, 암호화폐뿐만 아니라 다양한 산업에 적용되고 있습니다. 스마트 컨트랙트, NFT, DeFi 등 새로운 애플리케이션이 등장하면서 블록체인 생태계는 급성장하고 있습니다.',
            date: new Date('2025-01-18').toISOString(),
            concepts: ['블록체인', '암호화폐', '스마트컨트랙트', 'nft', 'defi'],
            wordCount: 38,
            readingTime: 1
        },
        {
            id: '3',
            title: '클라우드 컴퓨팅과 엣지 컴퓨팅',
            author: 'Admin',
            content: '클라우드 컴퓨팅은 중앙 집중식 데이터 처리를 제공하는 반면, 엣지 컴퓨팅은 데이터 소스에 가까운 곳에서 처리를 수행합니다. IoT 기기의 증가로 인해 엣지 컴퓨팅의 중요성이 커지고 있으며, 5G 네트워크와 함께 발전하고 있습니다.',
            date: new Date('2025-01-20').toISOString(),
            concepts: ['클라우드', '엣지컴퓨팅', 'iot', '5g', '데이터'],
            wordCount: 52,
            readingTime: 1
        }
    ];

    // 샘플 개념 네트워크 생성
    const conceptsData = {
        nodes: [
            { id: '인공지능', name: '인공지능', posts: ['1'], val: 3 },
            { id: '머신러닝', name: '머신러닝', posts: ['1'], val: 3 },
            { id: '딥러닝', name: '딥러닝', posts: ['1'], val: 2 },
            { id: '알고리즘', name: '알고리즘', posts: ['1'], val: 2 },
            { id: '데이터', name: '데이터', posts: ['1', '3'], val: 4 },
            { id: '블록체인', name: '블록체인', posts: ['2'], val: 3 },
            { id: '암호화폐', name: '암호화폐', posts: ['2'], val: 2 },
            { id: '스마트컨트랙트', name: '스마트컨트랙트', posts: ['2'], val: 2 },
            { id: 'nft', name: 'NFT', posts: ['2'], val: 2 },
            { id: 'defi', name: 'DeFi', posts: ['2'], val: 2 },
            { id: '클라우드', name: '클라우드', posts: ['3'], val: 3 },
            { id: '엣지컴퓨팅', name: '엣지컴퓨팅', posts: ['3'], val: 3 },
            { id: 'iot', name: 'IoT', posts: ['3'], val: 2 },
            { id: '5g', name: '5G', posts: ['3'], val: 2 }
        ],
        links: [
            { source: '인공지능', target: '머신러닝', value: 2 },
            { source: '인공지능', target: '딥러닝', value: 1 },
            { source: '머신러닝', target: '딥러닝', value: 2 },
            { source: '머신러닝', target: '알고리즘', value: 1 },
            { source: '머신러닝', target: '데이터', value: 1 },
            { source: '알고리즘', target: '데이터', value: 1 },
            { source: '블록체인', target: '암호화폐', value: 2 },
            { source: '블록체인', target: '스마트컨트랙트', value: 1 },
            { source: '암호화폐', target: 'nft', value: 1 },
            { source: '암호화폐', target: 'defi', value: 1 },
            { source: '스마트컨트랙트', target: 'defi', value: 1 },
            { source: '클라우드', target: '엣지컴퓨팅', value: 2 },
            { source: '엣지컴퓨팅', target: 'iot', value: 1 },
            { source: '엣지컴퓨팅', target: '5g', value: 1 },
            { source: 'iot', target: '5g', value: 1 },
            { source: 'iot', target: '데이터', value: 1 }
        ]
    };

    // localStorage에 저장
    localStorage.setItem('posts', JSON.stringify(samplePosts));
    localStorage.setItem('conceptsData', JSON.stringify(conceptsData));

    // 데이터 다시 로드
    loadData();
}

/**
 * 사이드바 업데이트
 */
function updateSidebar(nodes) {
    const conceptList = document.getElementById('concept-list');
    conceptList.innerHTML = '';

    // 중요도 순으로 정렬
    nodes.sort((a, b) => b.val - a.val);

    nodes.slice(0, 15).forEach(node => {
        const li = document.createElement('li');
        li.className = 'concept-item';
        li.innerHTML = `
            <span class="concept-name">${node.name}</span>
            <span class="concept-count">${node.posts.length}</span>
        `;
        li.onclick = () => focusOnNode(node.id);
        conceptList.appendChild(li);
    });
}

/**
 * 게시물 목록 업데이트
 */
function updatePostsList(posts) {
    const postsGrid = document.getElementById('posts-grid');
    postsGrid.innerHTML = '';

    posts.slice(0, 9).forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.onclick = () => viewPost(post.id);

        const excerpt = post.content.substring(0, 100) + '...';
        const date = new Date(post.date).toLocaleDateString('ko-KR');

        card.innerHTML = `
            <h3>${post.title}</h3>
            <div class="post-date">${date} · ${post.author}</div>
            <p class="post-excerpt">${excerpt}</p>
            <div class="post-concepts">
                ${post.concepts.slice(0, 5).map(c =>
                    `<span class="concept-tag">${c}</span>`
                ).join('')}
            </div>
        `;
        postsGrid.appendChild(card);
    });
}

/**
 * 통계 업데이트
 */
function updateStats(posts, conceptsData) {
    document.getElementById('total-posts').textContent = posts.length;
    document.getElementById('total-concepts').textContent = conceptsData.nodes.length;
    document.getElementById('total-connections').textContent = conceptsData.links.length;
}

/**
 * 노드 클릭 핸들러
 */
function handleNodeClick(node) {
    const posts = JSON.parse(localStorage.getItem('posts') || '[]');
    const relatedPosts = posts.filter(p => node.posts.includes(p.id));

    if (relatedPosts.length > 0) {
        showRelatedPosts(node.name, relatedPosts);
    }
}

/**
 * 노드 호버 핸들러
 */
function handleNodeHover(node) {
    if (node) {
        document.body.style.cursor = 'pointer';
    } else {
        document.body.style.cursor = 'default';
    }
}

/**
 * 특정 노드에 포커스
 */
function focusOnNode(nodeId) {
    const node = graphData.nodes.find(n => n.id === nodeId);
    if (node && graph) {
        graph.centerAt(node.x, node.y, 1000);
        graph.zoom(2, 1000);

        // 노드 하이라이트
        setTimeout(() => {
            handleNodeClick(node);
        }, 1000);
    }
}

/**
 * 관련 게시물 표시
 */
function showRelatedPosts(conceptName, posts) {
    const postsGrid = document.getElementById('posts-grid');
    postsGrid.innerHTML = `<h3 style="grid-column: 1 / -1; color: var(--accent-color);">"${conceptName}" 관련 게시물</h3>`;

    posts.forEach(post => {
        const card = document.createElement('div');
        card.className = 'post-card';
        card.onclick = () => viewPost(post.id);

        const excerpt = post.content.substring(0, 100) + '...';
        const date = new Date(post.date).toLocaleDateString('ko-KR');

        card.innerHTML = `
            <h3>${post.title}</h3>
            <div class="post-date">${date} · ${post.author}</div>
            <p class="post-excerpt">${excerpt}</p>
            <div class="post-concepts">
                ${post.concepts.slice(0, 5).map(c =>
                    `<span class="concept-tag">${c}</span>`
                ).join('')}
            </div>
        `;
        postsGrid.appendChild(card);
    });

    // 스크롤
    document.getElementById('posts').scrollIntoView({ behavior: 'smooth' });
}

/**
 * 게시물 보기
 */
function viewPost(postId) {
    alert(`게시물 ${postId}를 표시합니다. (상세 페이지 구현 예정)`);
}

/**
 * 뷰 리셋
 */
function resetView() {
    if (graph) {
        graph.zoomToFit(400);
    }
    loadData();
}

/**
 * 물리 효과 토글
 */
function togglePhysics() {
    physicsEnabled = !physicsEnabled;
    if (graph) {
        if (physicsEnabled) {
            graph.d3Force('charge').strength(-120);
        } else {
            graph.d3Force('charge').strength(0);
        }
        graph.numDimensions(is3D ? 3 : 2);
    }
}

/**
 * 3D/2D 토글
 */
function toggle3D() {
    is3D = !is3D;

    // 그래프 재생성
    const elem = document.getElementById('network-graph');
    elem.innerHTML = '';

    if (is3D) {
        graph = ForceGraph3D()
            (elem)
            .graphData(graphData)
            .nodeLabel('name')
            .nodeAutoColorBy('group')
            .nodeVal('val')
            .linkColor(() => 'rgba(255,255,255,0.2)')
            .onNodeClick(handleNodeClick)
            .backgroundColor('rgba(0,0,0,0)');
    } else {
        initializeGraph();
    }
}
