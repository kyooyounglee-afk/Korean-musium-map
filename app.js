/* ============================================================
   대한민국 미술관 & 박물관 지도 - Application Logic
   ============================================================ */

// ============================================================
// 상태 관리
// ============================================================
const state = {
    map: null,
    markers: {},
    currentFilter: 'all',
    currentSearch: '',
    selectedId: null,
    markersGroup: null
};

// DOM 요소 캐싱
const dom = {
    loading: document.getElementById('loading-screen'),
    map: document.getElementById('map'),
    detailPanel: document.getElementById('detail-panel'),
    dpCategory: document.getElementById('dp-category'),
    dpName: document.getElementById('dp-name'),
    dpAddress: document.getElementById('dp-address'),
    dpHours: document.getElementById('dp-hours'),
    dpAdmission: document.getElementById('dp-admission'),
    dpPhone: document.getElementById('dp-phone'),
    dpDescription: document.getElementById('dp-description'),
    dpExhibitions: document.getElementById('dp-exhibitions'),
    dpHighlights: document.getElementById('dp-highlights'),
    dpWebsite: document.getElementById('dp-website'),
    dpDirection: document.getElementById('dp-direction'),
    dpClose: document.getElementById('dp-close'),
    sidebar: document.getElementById('sidebar'),
    sidebarClose: document.getElementById('sidebar-close'),
    menuToggle: document.getElementById('menu-toggle'),
    listContainer: document.getElementById('list-container'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    resultCount: document.getElementById('result-count'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    myLocationBtn: document.getElementById('my-location-btn'),
    modal: document.getElementById('detail-modal'),
    modalClose: document.querySelector('.modal-close'),
    modalBackdrop: document.querySelector('.modal-backdrop'),
    detailContent: document.getElementById('detail-content'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
};

// ============================================================
// 초기화
// ============================================================
function init() {
    initMap();
    initMarkers();
    initEventListeners();
    initSidebar();
    
    // 로딩 화면 제거
    setTimeout(() => {
        dom.loading.classList.add('hidden');
    }, 800);
    
    updateResultCount();
}

// ============================================================
// 지도 초기화
// ============================================================
function initMap() {
    const center = [36.5, 127.8];
    
    state.map = L.map('map', {
        center: center,
        zoom: 7.5,
        zoomControl: false,
        attributionControl: false
    });
    
    L.control.zoom({ position: 'bottomright' }).addTo(state.map);
    L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(state.map);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 19,
        minZoom: 6
    }).addTo(state.map);
    
    state.markersGroup = L.layerGroup().addTo(state.map);
}

// ============================================================
// 마커 및 팝업 생성
// ============================================================
function createCategoryLabel(category) {
    switch(category) {
        case '미술관': return { icon: 'fa-palette', cls: 'marker-museum', markerCls: 'museum' };
        case '박물관': return { icon: 'fa-archway', cls: 'marker-박물관', markerCls: 'gallery' };
        case '과학관': return { icon: 'fa-flask', cls: 'marker-과학관', markerCls: 'science' };
        case '공연/전시': return { icon: 'fa-theater-masks', cls: 'marker-공연', markerCls: 'performance' };
        default: return { icon: 'fa-landmark', cls: 'marker-박물관', markerCls: 'gallery' };
    }
}

function createMarkerIcon(museum) {
    const cat = createCategoryLabel(museum.category);
    return L.divIcon({
        className: `custom-marker ${cat.cls}`,
        html: `<i class="fas ${cat.icon}"></i>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -40]
    });
}

function createPopupContent(museum) {
    const cat = createCategoryLabel(museum.category);
    const hours = museum.hours.weekday || '';
    
    return `
        <div class="popup-content">
            <h3>${escapeHtml(museum.name)}</h3>
            <span class="popup-category ${cat.markerCls}">${museum.category}</span>
            <div class="popup-address">
                <i class="fas fa-map-pin" style="font-size:0.75rem;color:var(--text-light)"></i> 
                ${escapeHtml(museum.address)}
            </div>
            <div class="popup-hours">
                <i class="far fa-clock" style="font-size:0.75rem"></i> 
                ${hours}
                ${museum.hours.holiday ? `<br><span style="color:var(--accent)">${escapeHtml(museum.hours.holiday)}</span>` : ''}
            </div>
            <button class="popup-btn" onclick="showDetailPanel(${museum.id})">
                <i class="fas fa-info-circle"></i> 상세정보
            </button>
        </div>
    `;
}

function initMarkers() {
    museums.forEach(museum => {
        const marker = L.marker([museum.lat, museum.lng], {
            icon: createMarkerIcon(museum)
        });
        
        marker.bindPopup(createPopupContent(museum), {
            className: 'custom-popup',
            closeButton: true,
            maxWidth: 320,
            minWidth: 280
        });
        
        marker.on('click', function() {
            showDetailPanel(museum.id);
            highlightSidebarItem(museum.id);
            state.selectedId = museum.id;
        });
        
        museum._marker = marker;
        state.markers[museum.id] = marker;
        state.markersGroup.addLayer(marker);
    });
}

// ============================================================
// 우측 상세 정보 패널
// ============================================================
function showDetailPanel(id) {
    const museum = museums.find(m => m.id === id);
    if (!museum) return;
    
    // 카테고리 배지
    dom.dpCategory.textContent = museum.category;
    dom.dpCategory.className = `category-badge ${museum.category}`;
    
    // 이름
    dom.dpName.textContent = museum.name;
    
    // 주소
    dom.dpAddress.querySelector('span').textContent = museum.address;
    
    // 운영시간
    dom.dpHours.innerHTML = `
        <div class="hours-item"><span class="hours-label">평일</span><span>${museum.hours.weekday}</span></div>
        <div class="hours-item"><span class="hours-label">주말</span><span>${museum.hours.weekend}</span></div>
        <div class="hours-item"><span class="hours-label">휴관일</span><span style="color:var(--accent)">${museum.hours.holiday}</span></div>
        ${museum.hours.note ? `<div class="hours-item"><span class="hours-label">비고</span><span>${museum.hours.note}</span></div>` : ''}
    `;
    
    // 입장료
    dom.dpAdmission.textContent = museum.admission;
    
    // 전화
    dom.dpPhone.textContent = museum.phone;
    
    // 설명
    dom.dpDescription.textContent = museum.description;
    
    // 전시
    if (museum.exhibitions && museum.exhibitions.length > 0) {
        dom.dpExhibitions.innerHTML = museum.exhibitions.map(ex => `
            <div class="ex-item">
                <div class="ex-name">${escapeHtml(ex.name)}</div>
                <div class="ex-desc">${escapeHtml(ex.description)}</div>
            </div>
        `).join('');
    } else {
        dom.dpExhibitions.innerHTML = '<div class="ex-item"><div class="ex-name">전시 정보 없음</div></div>';
    }
    
    // 하이라이트
    if (museum.highlights && museum.highlights.length > 0) {
        dom.dpHighlights.innerHTML = museum.highlights.map(h => 
            `<span class="hl-tag">${escapeHtml(h)}</span>`
        ).join('');
    } else {
        dom.dpHighlights.innerHTML = '';
    }
    
    // 웹사이트
    dom.dpWebsite.href = museum.website;
    
    // 길찾기 버튼
    dom.dpDirection.onclick = () => showDirection(museum.id);
    
    // 패널 표시
    dom.detailPanel.classList.remove('hidden');
}

function hideDetailPanel() {
    dom.detailPanel.classList.add('hidden');
    state.activeInfoId = null;
}

// ============================================================
// 사이드바 (목록)
// ============================================================
function getFilteredMuseums() {
    let result = [...museums];
    
    if (state.currentFilter !== 'all') {
        result = result.filter(m => m.category === state.currentFilter);
    }
    
    if (state.currentSearch.trim()) {
        const q = state.currentSearch.trim().toLowerCase();
        result = result.filter(m => 
            m.name.toLowerCase().includes(q) || 
            m.address.toLowerCase().includes(q) ||
            (m.nameEn && m.nameEn.toLowerCase().includes(q)) ||
            (m.region && m.region.toLowerCase().includes(q))
        );
    }
    
    return result;
}

function highlightText(text, query) {
    if (!query.trim()) return escapeHtml(text);
    const q = query.trim().toLowerCase();
    const idx = text.toLowerCase().indexOf(q);
    if (idx === -1) return escapeHtml(text);
    
    const before = escapeHtml(text.substring(0, idx));
    const matched = escapeHtml(text.substring(idx, idx + q.length));
    const after = escapeHtml(text.substring(idx + q.length));
    
    return `${before}<span class="matched">${matched}</span>${after}`;
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function initSidebar() {
    renderSidebarList(getFilteredMuseums());
}

function renderSidebarList(items) {
    const container = dom.listContainer;
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding:40px 20px;text-align:center">
                <i class="fas fa-search" style="font-size:2rem;color:var(--text-light);margin-bottom:12px;display:block"></i>
                <p style="color:var(--text-secondary);font-size:0.9rem">검색 결과가 없습니다.</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    items.forEach(museum => {
        const cat = createCategoryLabel(museum.category);
        const isActive = state.selectedId === museum.id ? 'active' : '';
        const nameDisplay = state.currentSearch ? highlightText(museum.name, state.currentSearch) : escapeHtml(museum.name);
        
        html += `
            <div class="list-item ${isActive}" data-id="${museum.id}" onclick="onListItemClick(${museum.id})">
                <div class="list-item-icon ${cat.markerCls}">
                    <i class="fas ${cat.icon}"></i>
                </div>
                <div class="list-item-info">
                    <div class="list-item-name">${nameDisplay}</div>
                    <div class="list-item-address">${escapeHtml(museum.address)}</div>
                </div>
                <span class="list-item-category ${cat.markerCls}">${museum.category}</span>
            </div>
        `;
    });
    
    container.innerHTML = html;
    updateResultCount();
}

function onListItemClick(id) {
    const museum = museums.find(m => m.id === id);
    if (!museum) return;
    
    state.map.setView([museum.lat, museum.lng], 12, { animate: true });
    museum._marker.openPopup();
    
    showDetailPanel(museum.id);
    state.selectedId = id;
    highlightSidebarItem(id);
    
    if (window.innerWidth <= 768) {
        dom.sidebar.classList.add('collapsed');
    }
}

function highlightSidebarItem(id) {
    document.querySelectorAll('.list-item').forEach(el => {
        el.classList.toggle('active', parseInt(el.dataset.id) === id);
    });
}

function updateResultCount() {
    const filtered = getFilteredMuseums();
    dom.resultCount.textContent = `총 ${filtered.length}곳`;
}

// ============================================================
// 상세 정보 모달 (전체 화면)
// ============================================================
function openDetail(id) {
    const museum = museums.find(m => m.id === id);
    if (!museum) return;
    
    const hoursHtml = `
        <div class="info-item">
            <span class="info-label">평일</span>
            <span class="info-value">${museum.hours.weekday}</span>
        </div>
        <div class="info-item">
            <span class="info-label">주말</span>
            <span class="info-value">${museum.hours.weekend}</span>
        </div>
        <div class="info-item">
            <span class="info-label">휴관일</span>
            <span class="info-value" style="color:var(--accent)">${museum.hours.holiday}</span>
        </div>
        <div class="info-item">
            <span class="info-label">비고</span>
            <span class="info-value">${museum.hours.note || '-'}</span>
        </div>
    `;
    
    const exhibitionsHtml = museum.exhibitions && museum.exhibitions.length > 0 
        ? museum.exhibitions.map(ex => `
            <div class="exhibition-item">
                <div class="exhibition-name">${escapeHtml(ex.name)}</div>
                <div class="exhibition-desc">${escapeHtml(ex.description)}</div>
            </div>
        `).join('')
        : '<div class="exhibition-item">전시 정보가 없습니다.</div>';
    
    const highlightsHtml = museum.highlights && museum.highlights.length > 0
        ? museum.highlights.map(h => `<span class="highlight-tag">${escapeHtml(h)}</span>`).join('')
        : '';
    
    const regionDisplay = museum.region ? ` | ${museum.region}` : '';
    
    const content = `
        <div class="detail-banner">
            <div class="detail-banner-overlay"></div>
            <div class="detail-banner-content">
                <span class="detail-category">${museum.category}</span>
                <h2>${escapeHtml(museum.name)}</h2>
                <div class="detail-en">${museum.nameEn || ''}</div>
            </div>
        </div>
        <div class="detail-body">
            <div class="detail-section">
                <p class="detail-description">${escapeHtml(museum.description)}</p>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-info-circle"></i> 운영 정보</h3>
                <div class="info-grid">
                    ${hoursHtml}
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-map-pin"></i> 위치${regionDisplay}</h3>
                <div class="info-grid">
                    <div class="info-item">
                        <span class="info-label">주소</span>
                        <span class="info-value">${escapeHtml(museum.address)}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">입장료</span>
                        <span class="info-value">${escapeHtml(museum.admission)}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">전화</span>
                        <span class="info-value">${museum.phone}</span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">웹사이트</span>
                        <span class="info-value"><a href="${museum.website}" target="_blank" rel="noopener">홈페이지 방문 <i class="fas fa-external-link-alt" style="font-size:0.75rem"></i></a></span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h3><i class="fas fa-images"></i> 전시 및 시설</h3>
                <div class="exhibition-list">
                    ${exhibitionsHtml}
                </div>
            </div>
            
            ${highlightsHtml ? `
            <div class="detail-section">
                <h3><i class="fas fa-star"></i> 주요 작품 /看点</h3>
                <div class="highlights-list">
                    ${highlightsHtml}
                </div>
            </div>
            ` : ''}
            
            <div class="detail-actions">
                <a href="${museum.website}" target="_blank" rel="noopener" class="btn-primary">
                    <i class="fas fa-globe"></i> 공식 홈페이지
                </a>
                <button class="btn-secondary" onclick="showDirection(${museum.id})">
                    <i class="fas fa-directions"></i> 길찾기
                </button>
            </div>
        </div>
    `;
    
    dom.detailContent.innerHTML = content;
    dom.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function showDirection(id) {
    const museum = museums.find(m => m.id === id);
    if (!museum) return;
    
    const url = `https://www.google.com/maps/dir/?api=1&destination=${museum.lat},${museum.lng}`;
    window.open(url, '_blank');
    showToast('Google Maps에서 길찾기를 시작합니다.');
}

function closeModal() {
    dom.modal.classList.add('hidden');
    document.body.style.overflow = '';
}

// ============================================================
// 필터링 기능
// ============================================================
function applyFilter(category) {
    state.currentFilter = category;
    state.selectedId = null;
    hideDetailPanel();
    
    dom.filterBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === category);
    });
    
    state.markersGroup.clearLayers();
    const filtered = getFilteredMuseums();
    
    filtered.forEach(museum => {
        state.markersGroup.addLayer(state.markers[museum.id]);
    });
    
    renderSidebarList(filtered);
    
    const total = filtered.length;
    if (total === 0) {
        showToast('해당 카테고리에 검색 결과가 없습니다.');
    } else {
        showToast(`총 ${total}곳을 찾았습니다.`);
    }
}

// ============================================================
// 검색 기능
// ============================================================
function handleSearch() {
    state.currentSearch = dom.searchInput.value;
    state.selectedId = null;
    hideDetailPanel();
    
    if (state.currentSearch.trim()) {
        dom.searchClear.classList.remove('hidden');
    } else {
        dom.searchClear.classList.add('hidden');
    }
    
    state.markersGroup.clearLayers();
    const filtered = getFilteredMuseums();
    
    filtered.forEach(museum => {
        state.markersGroup.addLayer(state.markers[museum.id]);
    });
    
    renderSidebarList(filtered);
}

function clearSearch() {
    dom.searchInput.value = '';
    dom.searchClear.classList.add('hidden');
    handleSearch();
}

// ============================================================
// 내 위치 찾기
// ============================================================
function goToMyLocation() {
    if (!navigator.geolocation) {
        showToast('이 브라우저는 위치 정보를 지원하지 않습니다.');
        return;
    }
    
    showToast('위치를 확인하는 중...');
    
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            state.map.setView([latitude, longitude], 13, { animate: true });
            
            state.map.eachLayer(layer => {
                if (layer._isMyLocation) {
                    state.map.removeLayer(layer);
                }
            });
            
            const myIcon = L.divIcon({
                className: 'my-location-marker',
                html: '<div style="width:16px;height:16px;background:#4285f4;border:3px solid white;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>',
                iconSize: [16, 16],
                iconAnchor: [8, 8]
            });
            
            const myMarker = L.marker([latitude, longitude], { icon: myIcon }).addTo(state.map);
            myMarker._isMyLocation = true;
            
            showToast('현재 위치를 찾았습니다.');
        },
        (error) => {
            let msg = '위치를 찾을 수 없습니다.';
            switch(error.code) {
                case error.PERMISSION_DENIED:
                    msg = '위치 권한이 거부되었습니다. 브라우저 설정을 확인해주세요.';
                    break;
                case error.POSITION_UNAVAILABLE:
                    msg = '위치 정보를 사용할 수 없습니다.';
                    break;
                case error.TIMEOUT:
                    msg = '위치 확인 시간이 초과되었습니다.';
                    break;
            }
            showToast(msg);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
}

// ============================================================
// 토스트 메시지
// ============================================================
let toastTimer = null;

function showToast(message) {
    dom.toastMessage.textContent = message;
    dom.toast.classList.remove('hidden');
    
    if (toastTimer) clearTimeout(toastTimer);
    
    toastTimer = setTimeout(() => {
        dom.toast.classList.add('hidden');
    }, 3000);
}

// ============================================================
// 이벤트 리스너
// ============================================================
function initEventListeners() {
    // 사이드바 토글
    dom.menuToggle.addEventListener('click', () => {
        dom.sidebar.classList.toggle('collapsed');
    });
    
    dom.sidebarClose.addEventListener('click', () => {
        dom.sidebar.classList.add('collapsed');
    });
    
    // 필터 버튼
    dom.filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            applyFilter(btn.dataset.filter);
        });
    });
    
    // 검색
    dom.searchInput.addEventListener('input', handleSearch);
    dom.searchClear.addEventListener('click', clearSearch);
    
    // 내 위치
    dom.myLocationBtn.addEventListener('click', goToMyLocation);
    
    // 상세 패널 닫기
    dom.dpClose.addEventListener('click', () => {
        hideDetailPanel();
        state.selectedId = null;
        highlightSidebarItem(-1);
    });
    
    // 모달 닫기
    dom.modalClose.addEventListener('click', closeModal);
    dom.modalBackdrop.addEventListener('click', closeModal);
    
    // ESC 키로 모달 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // 지도 클릭 시 패널 닫기
    state.map.on('click', () => {
        hideDetailPanel();
        state.selectedId = null;
        highlightSidebarItem(-1);
    });
    
    // 반응형 처리
    if (window.innerWidth <= 768) {
        dom.sidebar.classList.add('collapsed');
    }
    
    window.addEventListener('resize', () => {
        if (window.innerWidth <= 768) {
            dom.sidebar.classList.add('collapsed');
        }
    });
}

// ============================================================
// 전역 함수
// ============================================================
window.openDetail = openDetail;
window.showDirection = showDirection;
window.onListItemClick = onListItemClick;
window.showDetailPanel = showDetailPanel;

// ============================================================
// 앱 시작
// ============================================================
document.addEventListener('DOMContentLoaded', init);