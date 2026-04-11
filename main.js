// Complete JS for full functionality - Yusr Loan Platform

// Show section navigation
function showSection(id) {
  // Hide all sections
  document.querySelectorAll('#sections > section').forEach(s => s.classList.add('hidden'));
  // Show target
  const targetSection = document.getElementById(id);
  if (targetSection) {
    targetSection.classList.remove('hidden');
  }
  // Close previous modals/tabs if open
  ['waqf-modal', 'donate-modal'].forEach(modal => {
    const modalEl = document.getElementById(modal);
    if (modalEl && !modalEl.classList.contains('hidden')) {
      modalEl.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }
  });
  if (id === 'loans') switchTab('business', null);
}

// Modal controls
function openWaqfModal() {
  document.getElementById('waqf-modal').classList.remove('hidden');
}
function closeWaqfModal() {
  document.getElementById('waqf-modal').classList.add('hidden');
}
function initiateDonation() {
  let amount = prompt('أدخل مبلغ التبرع بالريال (افتراضي 500):') || '500';
  amount = parseInt(amount);
  if (amount > 0) {
    localStorage.setItem('yusrDonationAmount', amount);
    window.location.href = 'payments.html';
  } else {
    alert('يرجى إدخال مبلغ صحيح.');
  }
}

function openDonateModal() {
  initiateDonation();
}
function closeDonateModal() {
  document.getElementById('donate-modal').classList.add('hidden');
}

// Loan tabs switching
function switchTab(tabId, button) {
  // Hide all tabs
  ['business', 'marriage', 'education'].forEach(id => {
    const content = document.getElementById(id);
    if (content) content.style.display = 'none';
  });
  // Show selected tab
  const activeTab = document.getElementById(tabId);
  if (activeTab) activeTab.style.display = 'grid';
  
  // Update button styles
  document.querySelectorAll('[onclick*="switchTab"]').forEach(btn => {
    btn.classList.remove('bg-emerald', 'text-white', 'shadow-lg');
    btn.classList.add('bg-white', 'text-gray-700', 'border-2', 'border-emerald');
  });
  if (button) {
    button.classList.remove('bg-white', 'text-gray-700', 'border-2', 'border-emerald');
    button.classList.add('bg-emerald', 'text-white', 'shadow-lg');
  }
  
  // Animate progress bars on tab switch
  setTimeout(animateProgress, 200);
}

// Progress bar animation
function animateProgress() {
  document.querySelectorAll('.bg-emerald, .bg-gold').forEach(bar => {
    if (bar.style.width) {
      const targetWidth = bar.style.width;
      bar.style.width = '0%';
      bar.style.transition = 'width 1s ease-in-out';
      setTimeout(() => {
        bar.style.width = targetWidth;
      }, 100);
    }
  });
}

// Contract page animation sequence
function startContractAnimation() {
  const steps = [
    { text: 'تم التبرع بنجاح', color: 'text-emerald' },
    { text: 'جاري إنشاء العقد', color: 'text-gold' },
    { text: 'تم توثيق العقد والصك', color: 'text-emerald font-bold' }
  ];
  let stepIndex = 0;
  const stepEl = document.querySelector('#contract .text-xl');
  const titleEl = document.querySelector('#contract h2');
  
  const interval = setInterval(() => {
    if (stepEl && titleEl && stepIndex < steps.length) {
      titleEl.textContent = steps[stepIndex].text;
      titleEl.className = `text-3xl font-bold mb-4 ${steps[stepIndex].color}`;
      stepIndex++;
    } else {
      clearInterval(interval);
      // Final stamp glow
      const stamp = document.querySelector('#contract .glass');
      if (stamp) stamp.classList.add('animate-pulse', 'ring-4', 'ring-emerald/50');
    }
  }, 2000);
}

// Badges hover effects
document.addEventListener('DOMContentLoaded', () => {
  // Badges hover
  document.querySelectorAll('#badges .w-16').forEach(badge => {
    badge.addEventListener('mouseenter', () => {
      badge.style.transform = 'rotate(0deg) scale(1.1)';
      badge.style.transition = 'transform 0.3s ease';
    });
    badge.addEventListener('mouseleave', () => {
      badge.style.transform = 'rotate(12deg) scale(1)';
    });
  });
  
  showSection('home');
  animateProgress();
  
  // Auto slider for home loans
  let slideIndex = 0;
  const homeCards = document.querySelectorAll('#home .glass');
  setInterval(() => {
    homeCards.forEach((card, i) => {
      card.style.transform = i === slideIndex ? 'scale(1.05)' : 'scale(1)';
      card.style.transition = 'transform 0.5s ease';
    });
    slideIndex = (slideIndex + 1) % homeCards.length;
  }, 4000);
  
  // Contact form enhanced
  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const name = e.target.querySelector('input[placeholder*="الاسم"]').value.trim();
      const email = e.target.querySelector('input[placeholder*="البريد"]').value.trim();
      const phone = e.target.querySelector('input[placeholder*="الهاتف"]').value.trim();
      if (name && email && phone.match(/^[0-9]{10,}$/)) {
        alert('تم إرسال استفسارك بنجاح! سنرد عليك قريباً.');
        e.target.reset();
      } else {
        alert('يرجى ملء جميع الحقول بشكل صحيح (رقم الهاتف 10 أرقام على الأقل).');
      }
    });
  }
  
  // Donate modal enhanced
// Old donate modal handler deprecated - now redirects to payments.html
  
  // Waqf validation
});

// Requests data for dropdowns
const yusrRequests = [
  {id: 'business-grocery', name: 'مشروع محل بقالة', amount: 40000, category: 'business'},
  {id: 'business-workshop', name: 'ورشة تصليح سيارات', amount: 25000, category: 'business'},
  {id: 'marriage-dowry', name: 'جهاز زواج', amount: 30000, category: 'marriage'},
  {id: 'education-university', name: 'رسوم جامعية', amount: 35000, category: 'education'},
  {id: 'general', name: 'تبرع عام للصندوق', amount: 0, category: 'general'}
];

// Enhanced waqf donate
function waqfDonate(type = 'general', customRequest = '') {
  const amountInput = document.getElementById('waqf-amount');
  const amount = parseInt(amountInput.value) || 500;
  
  if (amount > 0) {
    const context = type === 'specific' 
      ? `خاص لطلب: ${customRequest || 'غير محدد'}`
      : 'عام لصندوق يسر الوقفي';
    
    localStorage.setItem('yusrDonationAmount', amount);
    localStorage.setItem('yusrDonationContext', context);
    
    const btn = document.querySelector('#waqf-modal button[type="button"]:last-child') || event.target;
    btn.textContent = 'جاري الانتقال للدفع...';
    
    setTimeout(() => {
      alert(`بارك الله فيك! تبرعك الوقفي (${context}) بـ ${amount} ريال جاهز للدفع.`);
      window.location.href = 'waqf-payments.html';
    }, 1500);
  } else {
    alert('يرجى إدخال مبلغ صحيح.');
  }
}

// Enhanced donation for loans/specific
function initiateDonation(requestName = '') {
  let amount = prompt(`أدخل مبلغ التبرع لـ "${requestName || 'الطلب'}" بالريال (افتراضي 500):`) || '500';
  amount = parseInt(amount);
  
  if (amount > 0) {
    const context = requestName ? `تمويل طلب: ${requestName}` : 'تبرع عام';
    localStorage.setItem('yusrDonationAmount', amount);
    localStorage.setItem('yusrDonationContext', context);
    window.location.href = requestName.includes('وقفي') ? 'waqf-payments.html' : 'payments.html';
  } else {
    alert('يرجى إدخال مبلغ صحيح.');
  }
}

// Update openDonateModal to use initiateDonation
function openDonateModal(requestName = '') {
  initiateDonation(requestName);
}




