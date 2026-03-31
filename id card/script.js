// // ১. ছবি আপলোড ফাংশন
function uploadPhoto() {
    let photoInput = document.getElementById('photoInput');
    let cardPhoto = document.getElementById('cardPhoto');
    
    let file = photoInput.files[0];
    
    if (file) {
        let reader = new FileReader();
        
        reader.onload = function(e) {
            // ছবি প্রিভিউতে দেখানো
            cardPhoto.style.backgroundImage = `url(${e.target.result})`;
        };
        
        reader.readAsDataURL(file);
    }
}

// // ২. কার্ড আপডেট ফাংশন (রিয়েল-টাইম)
function updateCard() {
    // ইনপুট থেকে ভ্যালু নেওয়া
    let orgName = document.getElementById('orgName').value;
    let studentName = document.getElementById('studentName').value;
    let className = document.getElementById('className').value;
    let rollNumber = document.getElementById('rollNumber').value;
    let phoneNumber = document.getElementById('phoneNumber').value;
    
    // কার্ডে ভ্যালু সেট করা
    document.getElementById('cardOrgName').innerText = orgName || 'প্রতিষ্ঠানের নাম';
    document.getElementById('cardName').innerText = studentName || 'ছাত্র-ছাত্রীর নাম';
    document.getElementById('cardClass').innerText = 'ক্লাস: ' + (className || '-');
    document.getElementById('cardRoll').innerText = rollNumber || '-';
    document.getElementById('cardPhone').innerText = phoneNumber || '-';
}

// ৩. ডাউনলোড ফাংশন
function downloadCard() {
    let cardElement = document.getElementById('idCard');
    let studentName = document.getElementById('studentName').value || 'Unknown';
    
    // html2canvas দিয়ে ইমেজ তৈরি
    html2canvas(cardElement, {
        scale: 2  // ভালো কোয়ালিটির জন্য
    }).then(function(canvas) {
        // ডাউনলোড লিংক তৈরি
        let link = document.createElement('a');
        link.download = studentName + '-ID-Card.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    });
}

// পেজ লোড হলে একবার আপডেট করে নেওয়া
updateCard();