// 1. قاعدة البيانات التجريبية
const medicinesData = [
    { name: "Panadol", pharmacy: "صيدلية الطرشوبي", location: "مدينة نصر - الحي الثامن", phone: "19xxx", status: "متوفر" },
    { name: "Panadol", pharmacy: "صيدلية مصر", location: "المعادي - شارع 9", phone: "19xxx", status: "متوفر" },
    { name: "Augmentin", pharmacy: "صيدلية سالي", location: "الدقي", phone: "19xxx", status: "متوفر" },
    { name: "Brufen", pharmacy: "صيدلية الشفاء", location: "التجمع الخامس", phone: "01xxxx", status: "متوفر" },
    { name: "Congestal", pharmacy: "صيدلية النور", location: "شبرا الخيمة", phone: "01xxxx", status: "نقص حاد" }
];

// 2. الوصول للعناصر
const searchInput = document.getElementById('med-search');
const searchBtn = document.querySelector('.search-btn');
const resultsContainer = document.getElementById('results-container');
const resultStatus = document.getElementById('result-status');
const modal = document.getElementById('orderModal');
const closeBtn = document.querySelector('.close-btn');
const orderForm = document.getElementById('orderForm');

// 3. وظيفة البحث والعرض
function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    resultsContainer.innerHTML = "";

    if (query === "") {
        resultStatus.innerText = "من فضلك اكتب اسم الدواء أولاً!";
        return;
    }

    const filteredResults = medicinesData.filter(med => 
        med.name.toLowerCase().includes(query)
    );

    if (filteredResults.length > 0) {
        resultStatus.innerText = `وجدنا ${filteredResults.length} صيدلية توفر هذا الدواء:`;
        
        filteredResults.forEach(med => {
            const card = document.createElement('div');
            card.className = 'card';
            // الربط هنا: أضفنا onclick للزر لينادي openOrderModal
            card.innerHTML = `
                <h4>${med.pharmacy}</h4>
                <p><strong><i class="fas fa-capsules"></i> الدواء:</strong> ${med.name}</p>
                <p><strong><i class="fas fa-map-marker-alt"></i> العنوان:</strong> ${med.location}</p>
                <p><strong><i class="fas fa-phone"></i> تواصل:</strong> ${med.phone}</p>
                <button onclick="openOrderModal('${med.name}', '${med.pharmacy}')" class="btn-order">حجز الدواء</button>
            `;
            resultsContainer.appendChild(card);
        });
    } else {
        resultStatus.innerText = "عذراً، هذا الدواء غير متوفر في قاعدة بياناتنا حالياً.";
    }
}

// 4. وظائف الـ Modal
function openOrderModal(medName, pharmacyName) {
    modal.style.display = "block";
    document.getElementById('modal-med-name').innerText = `طلب دواء: ${medName} من ${pharmacyName}`;
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => { if (event.target == modal) modal.style.display = "none"; }

orderForm.onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('patientName').value;
    alert(`شكراً يا ${name}! تم إرسال طلبك لصيدلية بنجاح.`);
    modal.style.display = "none";
    orderForm.reset();
};
// دالة تتبع الطلب
function trackOrder() {
    const phoneInput = document.getElementById('track-phone').value.trim();
    const resultDiv = document.getElementById('track-result');

    if (phoneInput === "") {
        alert("يرجى إدخال رقم الهاتف المسجل");
        return;
    }

    // هنا نقوم بمحاكاة رد السيرفر (في الحقيقة سنستخدم fetch)
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
        <h4 style="color: #17a2b8; margin-bottom: 10px;">تفاصيل الطلب:</h4>
        <p><strong>الدواء:</strong> Panadol Extra</p>
        <p><strong>الصيدلية:</strong> صيدلية الطرشوبي</p>
        <p><strong>حالة الطلب:</strong> <span class="status-badge">جاري التجهيز</span></p>
        <hr style="margin: 10px 0; opacity: 0.2;">
        <p style="font-size: 12px; color: #888;">يمكنك التوجه للصيدلية فور استلام رسالة جاهزية الطلب.</p>
    `;
}

// 5. ربط الأحداث
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});