document.addEventListener('DOMContentLoaded', () => {

    let pledgeIDCounter = 0;
    let pledges = [];

    const form = document.getElementById('climate-form');
    const modal = document.getElementById('certificate-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const tableBody = document.getElementById('pledge-table-body');
    
    const kpiAchieved = document.getElementById('kpi-achieved');
    const kpiStudents = document.getElementById('kpi-students');
    const kpiProfessionals = document.getElementById('kpi-professionals');

    const certName = document.getElementById('cert-name');
    const certRating = document.getElementById('cert-rating');
    
    const downloadPdfBtn = document.getElementById('download-pdf-btn');
    const certificateElement = document.getElementById('certificate');

    
    function updateKPIs() {
        kpiAchieved.textContent = pledges.length;
        
        const students = pledges.filter(p => p.profile === 'Student').length;
        kpiStudents.textContent = students;

        const professionals = pledges.filter(p => p.profile === 'Working Professional').length;
        kpiProfessionals.textContent = professionals;
    }

    function getRating(count) {
        if (count >= 7) return '❤️❤️❤️';
        if (count >= 4) return '❤️❤️';
        if (count >= 1) return '❤️';
        return '🤍';
    }

    function addPledgeToWall(pledge) {
        const row = document.createElement('tr');
        
        row.style.animation = "fadeIn 0.5s ease-out"; 

        row.innerHTML = `
            <td>${pledge.id}</td>
            <td>${pledge.name}</td>
            <td>${pledge.date}</td>
            <td>${pledge.state}</td>
            <td>${pledge.profile}</td>
            <td>${pledge.rating}</td>
        `;
        tableBody.prepend(row);
    }

    function showCertificate(name, rating) {
        certName.textContent = name;
        certRating.textContent = rating;
        modal.style.display = 'flex';
    }

    function handleFormSubmit(e) {
        e.preventDefault(); 

        const formData = new FormData(form);
        const name = formData.get('name');
        const state = formData.get('state') || 'N/A';
        const profile = formData.get('profile');
        const commitments = formData.getAll('commitment');

        if (commitments.length === 0) {
            alert('Please select at least one commitment.');
            return;
        }

        pledgeIDCounter++;
        const pledge = {
            id: pledgeIDCounter.toString().padStart(4, '0'),
            name: name,
            date: new Date().toLocaleDateString(),
            state: state,
            profile: profile,
            rating: getRating(commitments.length)
        };

        pledges.push(pledge);

        updateKPIs();
        addPledgeToWall(pledge);
        showCertificate(pledge.name, pledge.rating);

        form.reset();
    }

    function loadInitialData() {
        const mockPledges = [
            { id: '0001', name: 'Alex Johnson', date: new Date('2025-10-26').toLocaleDateString(), state: 'California', profile: 'Student', rating: '❤️❤️' },
            { id: '0002', name: 'Priya Sharma', date: new Date('2025-10-27').toLocaleDateString(), state: 'Delhi', profile: 'Working Professional', rating: '❤️' },
            { id: '0003', name: 'Kenji Watanabe', date: new Date('2025-10-28').toLocaleDateString(), state: 'Tokyo', profile: 'Working Professional', rating: '❤️❤️❤️' },
        ];

        pledges = mockPledges;
        pledgeIDCounter = mockPledges.length;

        pledges.forEach(addPledgeToWall);
        updateKPIs();
    }

    function downloadCertificateAsPDF() {
        const name = certName.textContent || 'ClimateHero';
        const fileName = `Climate_Pledge_${name.replace(/ /g, '_')}.pdf`;

        html2canvas(certificateElement, { scale: 2 }).then(canvas => {
            const imgData = canvas.toDataURL('image/png');

            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF('p', 'mm', 'a4');
            
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = pdf.internal.pageSize.getHeight();

            const imgWidth = canvas.width;
            const imgHeight = canvas.height;

            const ratio = imgWidth / imgHeight;

            const margin = 10;
            let innerPdfWidth = pdfWidth - (margin * 2);
            let innerPdfHeight = innerPdfWidth / ratio;

            if (innerPdfHeight > (pdfHeight - (margin * 2))) {
                innerPdfHeight = pdfHeight - (margin * 2);
                innerPdfWidth = innerPdfHeight * ratio;
            }

            const x = (pdfWidth - innerPdfWidth) / 2;
            const y = margin;
            
            pdf.addImage(imgData, 'PNG', x, y, innerPdfWidth, innerPdfHeight);
            pdf.save(fileName);
        });
    }

    form.addEventListener('submit', handleFormSubmit);
    
    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    downloadPdfBtn.addEventListener('click', downloadCertificateAsPDF);


    loadInitialData();
});