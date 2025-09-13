document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navigation a');
    const contentSections = document.querySelectorAll('.content-section');
    
    // --- Mock Data ---
    const allCases = [
        { id: 'CASE-001', name: 'Jane Doe', type: 'Breast', stage: 'II', data: { demographics: 'Age: 56, Gender: Female', pathology: 'File: path_001.svs - Invasive Ductal Carcinoma', genomics: 'BRCA1 Mutation Detected', timeline: 'Diagnosis: Jan 2023, Treatment Start: Feb 2023' } },
        { id: 'CASE-002', name: 'John Smith', type: 'Lung', stage: 'IV', data: { demographics: 'Age: 68, Gender: Male', pathology: 'File: path_002.svs - Adenocarcinoma', genomics: 'EGFR Exon 19 Deletion', timeline: 'Diagnosis: Mar 2023, Chemo Start: Apr 2023' } },
        { id: 'CASE-003', name: 'Emily Jones', type: 'Brain', stage: 'I', data: { demographics: 'Age: 45, Gender: Female', pathology: 'File: path_003.svs - Glioblastoma', genomics: 'IDH1 Wild-Type', timeline: 'Diagnosis: May 2022, Surgery: Jun 2022' } }
    ];

    // --- Main Navigation ---
    navLinks.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');
            contentSections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- Dashboard ---
    const caseStatisticsCtx = document.getElementById('caseStatisticsChart')?.getContext('2d');
    if (caseStatisticsCtx) {
        new Chart(caseStatisticsCtx, { type: 'bar', data: { labels: ['Breast', 'Lung', 'Brain', 'Prostate'], datasets: [{ label: '# of Cases', data: [120, 95, 43, 78], backgroundColor: 'rgba(0, 123, 255, 0.6)' }] }, options: { scales: { y: { beginAtZero: true } } } });
    }
    const dataQualityIndicators = document.getElementById('dataQualityIndicators');
    if (dataQualityIndicators) dataQualityIndicators.innerHTML = `<p><strong>Incomplete Patient Data:</strong> 5 cases</p><p><strong>Missing Reports:</strong> 12 cases</p>`;
    const auditTrailTable = document.querySelector('#auditTrailTable tbody');
    if (auditTrailTable) auditTrailTable.innerHTML = `<tr><td>2025-08-25 12:34</td><td>Dr. Smith</td><td>Query</td><td>Searched for "Breast Cancer"</td></tr><tr><td>2025-08-25 12:30</td><td>Admin</td><td>Data Entry</td><td>Added new case CASE-123</td></tr>`;

    // --- Search & Retrieval ---
    const searchView = document.getElementById('search-view');
    const caseDetailView = document.getElementById('case-detail-view');
    const searchResultsTableBody = document.querySelector('#searchResultsTable tbody');
    
    const renderSearchResults = (results) => {
        searchResultsTableBody.innerHTML = '';
        results.forEach(caseData => {
            const row = searchResultsTableBody.insertRow();
            row.innerHTML = `<td>${caseData.id}</td><td>${caseData.name}</td><td>${caseData.type}</td><td>${caseData.stage}</td>`;
            row.dataset.caseId = caseData.id;
            row.addEventListener('click', () => showCaseDetails(caseData.id));
        });
    };

    const showCaseDetails = (caseId) => {
        const caseData = allCases.find(c => c.id === caseId);
        if (!caseData) return;

        // Populate details
        document.getElementById('case-detail-title').textContent = `Case Details: ${caseData.id} (${caseData.name})`;
        document.getElementById('demographics').innerHTML = `<p>${caseData.data.demographics.replace(/, /g, '</p><p>')}</p>`;
        document.getElementById('pathology').innerHTML = `<p>${caseData.data.pathology}</p>`;
        document.getElementById('genomics').innerHTML = `<p>${caseData.data.genomics}</p>`;
        document.getElementById('timeline').innerHTML = `<p>${caseData.data.timeline}</p>`;

        // Switch views
        searchView.classList.add('hidden');
        caseDetailView.classList.remove('hidden');
    };

    document.getElementById('backToSearchBtn').addEventListener('click', () => {
        caseDetailView.classList.add('hidden');
        searchView.classList.remove('hidden');
    });

    document.getElementById('searchButton').addEventListener('click', () => {
        const organ = document.getElementById('organFilter').value;
        const filtered = allCases.filter(c => !organ || c.type === organ);
        renderSearchResults(filtered);
    });

    // Search tabs
    const searchTabLinks = document.querySelectorAll('.search-tab-link');
    const searchTabContents = document.querySelectorAll('.search-tab-content');
    searchTabLinks.forEach(link => {
        link.addEventListener('click', function() {
            searchTabLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            searchTabContents.forEach(c => c.classList.remove('active'));
            document.getElementById(this.dataset.tab).classList.add('active');
        });
    });
    
    // --- Cohort Builder ---
    const cohortCases = [
        { id: 'TCGA-A1-A0SD', organ: 'Breast', diagnosis: 'Invasive Ductal Carcinoma', stage: 'Stage II', age: 61, files: { clinical: 2, pathology: 1, genomics: 3 } },
        { id: 'TCGA-A2-A0CM', organ: 'Breast', diagnosis: 'Invasive Lobular Carcinoma', stage: 'Stage II', age: 59, files: { clinical: 1, pathology: 2, genomics: 1 } },
        { id: 'TCGA-A2-A0ST', organ: 'Breast', diagnosis: 'Invasive Ductal Carcinoma', stage: 'Stage I', age: 72, files: { clinical: 2, pathology: 1, genomics: 1 } },
        { id: 'TCGA-05-4244', organ: 'Lung', diagnosis: 'Squamous Cell Carcinoma', stage: 'Stage I', age: 70, files: { clinical: 1, pathology: 1, genomics: 1 } },
        { id: 'TCGA-05-4382', organ: 'Lung', diagnosis: 'Adenocarcinoma', stage: 'Stage IV', age: 68, files: { clinical: 3, pathology: 2, genomics: 2 } },
        { id: 'TCGA-05-4384', organ: 'Lung', diagnosis: 'Adenocarcinoma', stage: 'Stage III', age: 81, files: { clinical: 1, pathology: 1, genomics: 2 } },
        { id: 'TCGA-06-0125', organ: 'Brain', diagnosis: 'Glioblastoma', stage: 'Stage IV', age: 44, files: { clinical: 2, pathology: 3, genomics: 4 } },
        { id: 'TCGA-06-0152', organ: 'Brain', diagnosis: 'Glioblastoma', stage: 'Stage IV', age: 29, files: { clinical: 2, pathology: 1, genomics: 1 } },
        { id: 'TCGA-E9-A1RH', organ: 'Breast', diagnosis: 'Invasive Ductal Carcinoma', stage: 'Stage III', age: 41, files: { clinical: 1, pathology: 1, genomics: 2 } }
    ];

    const diagnosisByOrgan = {
        Breast: ['Invasive Ductal Carcinoma', 'Invasive Lobular Carcinoma'],
        Lung: ['Squamous Cell Carcinoma', 'Adenocarcinoma'],
        Brain: ['Glioblastoma']
    };

    const filterOrgan = document.getElementById('filterOrgan');
    const filterDiagnosis = document.getElementById('filterDiagnosis');
    const filterStage = document.getElementById('filterStage');
    const filterAgeMin = document.getElementById('filterAgeMin');
    const filterAgeMax = document.getElementById('filterAgeMax');
    const ageValue = document.getElementById('ageValue');
    const caseCountEl = document.getElementById('caseCount');
    const fileCountEl = document.getElementById('fileCount');
    const cohortResultsTableBody = document.querySelector('#cohort-results-table tbody');

    function updateCohortView() {
        const organ = filterOrgan.value;
        const diagnosis = filterDiagnosis.value;
        const stage = filterStage.value;
        const minAge = parseInt(filterAgeMin.value, 10);
        const maxAge = parseInt(filterAgeMax.value, 10);

        if (minAge > maxAge) {
            filterAgeMin.value = maxAge;
        }
        ageValue.textContent = `${minAge} - ${maxAge}`;

        const filteredCases = cohortCases.filter(c => {
            return (organ === 'all' || c.organ === organ) &&
                   (diagnosis === 'all' || c.diagnosis === diagnosis) &&
                   (stage === 'all' || c.stage === stage) &&
                   (c.age >= minAge && c.age <= maxAge);
        });

        renderCohortResults(filteredCases);
    }

    function renderCohortResults(cases) {
        cohortResultsTableBody.innerHTML = '';
        let totalFiles = 0;

        if (cases.length === 0) {
            cohortResultsTableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No cases match the selected criteria.</td></tr>`;
        } else {
            cases.forEach(c => {
                const fileSummary = `C:${c.files.clinical}, P:${c.files.pathology}, G:${c.files.genomics}`;
                totalFiles += Object.values(c.files).reduce((a, b) => a + b, 0);
                
                const row = cohortResultsTableBody.insertRow();
                row.innerHTML = `
                    <td>${c.id}</td>
                    <td>${c.organ}</td>
                    <td>${c.diagnosis}</td>
                    <td>${c.stage}</td>
                    <td>${c.age}</td>
                    <td>${fileSummary}</td>
                `;
            });
        }
        caseCountEl.textContent = cases.length;
        fileCountEl.textContent = totalFiles;
    }

    filterOrgan.addEventListener('change', () => {
        const selectedOrgan = filterOrgan.value;
        filterDiagnosis.innerHTML = '<option value="all">All</option>';
        if (selectedOrgan !== 'all' && diagnosisByOrgan[selectedOrgan]) {
            diagnosisByOrgan[selectedOrgan].forEach(diag => {
                const option = document.createElement('option');
                option.value = diag;
                option.textContent = diag;
                filterDiagnosis.appendChild(option);
            });
            filterDiagnosis.disabled = false;
        } else {
            filterDiagnosis.disabled = true;
        }
        updateCohortView();
    });

    [filterDiagnosis, filterStage, filterAgeMin, filterAgeMax].forEach(el => {
        el.addEventListener('change', updateCohortView);
        el.addEventListener('input', updateCohortView); // For sliders
    });
    
    // --- Modal Logic ---
    const bucketModal = document.getElementById('bucketModal');
    const viewerModal = document.getElementById('viewerModal');
    const closeBtns = document.querySelectorAll('.close-btn');

    document.getElementById('addToBucketBtn').addEventListener('click', () => bucketModal.style.display = 'block');
    closeBtns.forEach(btn => btn.addEventListener('click', () => {
        bucketModal.style.display = 'none';
        viewerModal.style.display = 'none';
    }));
    window.addEventListener('click', e => {
        if (e.target == bucketModal) bucketModal.style.display = 'none';
        if (e.target == viewerModal) viewerModal.style.display = 'none';
    });

    const openViewer = (fileName) => {
        document.getElementById('viewer-title').textContent = `Viewing: ${fileName}`;
        viewerModal.style.display = 'block';
    }

    // --- Initialize default views ---
    renderSearchResults(allCases);
    updateCohortView(); // Also initialize the cohort builder view
});